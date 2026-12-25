// Morning reminders as real phone notifications (Firebase Cloud Messaging, free). The site keeps the Firebase web
// settings in site-config.json ("push"); they are public by design. The private sending key lives only in the marks
// sheet's script settings. The browser asks the child for permission; the token goes to the marks sheet.
import { loadConfig } from '../quizzes';
import type { UserAccount } from '../types';
import { journeyAuth } from './api';

interface PushConfig { enabled?: boolean; apiKey: string; projectId: string; messagingSenderId: string; appId: string; vapidKey: string }
export type PushState = 'off' | 'unsupported' | 'ios-home' | 'ask' | 'on' | 'denied';

const FB = '10.12.2';
const base = () => import.meta.env.BASE_URL;
const doneKey = (u: UserAccount) => `lic-push:${u.username.toLowerCase()}`;

async function pushConfig(): Promise<PushConfig | null> {
  const c = (await loadConfig()) as { push?: PushConfig };
  return c.push && c.push.enabled && c.push.vapidKey && c.push.appId ? c.push : null;
}

const isIos = () => /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const standalone = () => window.matchMedia('(display-mode: standalone)').matches || (navigator as { standalone?: boolean }).standalone === true;

export async function pushState(user: UserAccount): Promise<PushState> {
  if (!(await pushConfig())) return 'off';
  if (isIos() && !standalone()) return 'ios-home';
  if (!('serviceWorker' in navigator) || !('PushManager' in window) || !('Notification' in window)) return 'unsupported';
  if (Notification.permission === 'denied') return 'denied';
  let saved = false;
  try {
    saved = !!localStorage.getItem(doneKey(user));
  } catch {
    /* ignore */
  }
  return Notification.permission === 'granted' && saved ? 'on' : 'ask';
}

function script(src: string): Promise<void> {
  return new Promise((ok, fail) => {
    if (document.querySelector(`script[src="${src}"]`)) return ok();
    const s = document.createElement('script');
    s.src = src;
    s.onload = () => ok();
    s.onerror = () => fail(new Error('load'));
    document.head.appendChild(s);
  });
}

async function activeWorker(reg: ServiceWorkerRegistration): Promise<void> {
  if (reg.active) return;
  const w = reg.installing || reg.waiting;
  if (!w) return;
  await new Promise<void>((ok) => {
    const on = () => w.state === 'activated' && (w.removeEventListener('statechange', on), ok());
    w.addEventListener('statechange', on);
    on();
  });
}

/** Asks for permission, gets this phone's address from Firebase and sends it to the marks sheet. */
export async function turnOnPush(user: UserAccount): Promise<PushState> {
  const cfg = await pushConfig();
  const { marksUrl } = await loadConfig();
  const a = journeyAuth(user);
  if (!cfg || !marksUrl || !a) return 'off';
  const perm = await Notification.requestPermission();
  if (perm !== 'granted') return perm === 'denied' ? 'denied' : 'ask';
  const reg = await navigator.serviceWorker.register(`${base()}push-sw.js`, { scope: `${base()}push/` });
  await activeWorker(reg);
  await script(`https://www.gstatic.com/firebasejs/${FB}/firebase-app-compat.js`);
  await script(`https://www.gstatic.com/firebasejs/${FB}/firebase-messaging-compat.js`);
  const fb = (window as unknown as { firebase: { apps: unknown[]; initializeApp: (c: object) => void; messaging: () => { getToken: (o: object) => Promise<string> } } }).firebase;
  if (!fb.apps.length) fb.initializeApp({ apiKey: cfg.apiKey, projectId: cfg.projectId, messagingSenderId: cfg.messagingSenderId, appId: cfg.appId });
  const token = await fb.messaging().getToken({ vapidKey: cfg.vapidKey, serviceWorkerRegistration: reg });
  if (!token) return 'ask';
  await fetch(marksUrl, {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ action: 'push-subscribe', ...a, token }),
  });
  try {
    localStorage.setItem(doneKey(user), new Date().toISOString());
  } catch {
    /* ignore */
  }
  return 'on';
}

/** After the marks sheet is remade ("journeyRestore" in site-config.json), a phone that already had reminders on
 *  sends its address again once, without asking the child anything. */
export async function renewPush(user: UserAccount): Promise<void> {
  const c = (await loadConfig()) as { journeyRestore?: unknown };
  const id = typeof c.journeyRestore === 'string' ? c.journeyRestore : '';
  if (!id || Notification.permission !== 'granted') return;
  const k = `lic-push-renewed:${user.username.toLowerCase()}`;
  try {
    if (!localStorage.getItem(doneKey(user)) || localStorage.getItem(k) === id) return;
  } catch {
    return;
  }
  if ((await turnOnPush(user)) === 'on') {
    try {
      localStorage.setItem(k, id);
    } catch {
      /* ignore */
    }
  }
}
