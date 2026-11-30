// KGS World sound: every effect and instrument is synthesised in the browser (Web Audio), and spoken
// instructions use the recorded narrator clips in public/kgs-voice (device voice when a clip is missing).

const PREF_KEY = 'lic-kgs-sound';
export interface SoundPrefs { sfx: boolean; voice: boolean }

export function loadPrefs(): SoundPrefs {
  try {
    return { sfx: true, voice: true, ...JSON.parse(localStorage.getItem(PREF_KEY) || '{}') };
  } catch {
    return { sfx: true, voice: true };
  }
}
let prefs = typeof window === 'undefined' ? { sfx: true, voice: true } : loadPrefs();
const listeners = new Set<() => void>();
export function getPrefs() {
  return prefs;
}
export function setPrefs(p: Partial<SoundPrefs>) {
  prefs = { ...prefs, ...p };
  try {
    localStorage.setItem(PREF_KEY, JSON.stringify(prefs));
  } catch {
    /* not remembered */
  }
  if (!prefs.voice) stopSpeaking();
  listeners.forEach((f) => f());
}
export function onPrefs(f: () => void) {
  listeners.add(f);
  return () => {
    listeners.delete(f);
  };
}

/** 0.05 s of silence, used to unlock audio on phones. */
const SILENT_CLIP = 'data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYwLjE2LjEwMAAAAAAAAAAAAAAA//OEwAAAAAAAAAAAAEluZm8AAAAPAAAABQAAAqAAbW1tbW1tbW1tbW1tbW1tbW1tbZKSkpKSkpKSkpKSkpKSkpKSkpKStra2tra2tra2tra2tra2tra2trbb29vb29vb29vb29vb29vb29vb2///////////////////////////AAAAAExhdmM2MC4zMQAAAAAAAAAAAAAAACQEUAAAAAAAAAKgvT9A1gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//NExAAAAANIAAAAAExBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMu//NExFMAAANIAAAAADEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMu//NExKYAAANIAAAAADEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NExKwAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NExKwAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV';
let ctx: AudioContext | null = null;
// iPhones play synthesised sound (Web Audio) as "ambient" sound, which the ring/silent switch mutes, while
// recorded clips still play. Asking for "playback" (Safari 17+) makes the music and effects play like the narrator.
function playbackSession() {
  try {
    const nav = navigator as Navigator & { audioSession?: { type: string } };
    if (nav.audioSession && nav.audioSession.type !== 'playback') nav.audioSession.type = 'playback';
  } catch {
    /* not supported */
  }
}
function ac(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  try {
    playbackSession();
    if (!ctx) {
      const C = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!C) return null;
      ctx = new C();
    }
    if (ctx.state !== 'running') void ctx.resume(); // "suspended", or "interrupted" on iPhone after a call or another app
    return ctx;
  } catch {
    return null;
  }
}

/** One note. `force` plays even when effects are muted (instruments the child is playing). */
export function tone(freq: number, dur = 0.25, type: OscillatorType = 'sine', vol = 0.18, when = 0, force = false) {
  if (!prefs.sfx && !force) return;
  const a = ac();
  if (!a) return;
  const t = a.currentTime + when;
  const o = a.createOscillator();
  const g = a.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(a.destination);
  o.start(t);
  o.stop(t + dur + 0.05);
}

/** A drum: filtered noise burst (kick if low). */
export function drum(kind: 'kick' | 'snare' | 'hat' | 'tom' = 'snare', when = 0, force = false, vol = 0.5) {
  if (!prefs.sfx && !force) return;
  const a = ac();
  if (!a) return;
  const t = a.currentTime + when;
  if (kind === 'tom') {
    // A clear "boom" that small phone speakers can play (a kick drum is too deep for them).
    const o = a.createOscillator();
    const g = a.createGain();
    o.type = 'triangle';
    o.frequency.setValueAtTime(320, t);
    o.frequency.exponentialRampToValueAtTime(150, t + 0.22);
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.32);
    o.connect(g).connect(a.destination);
    o.start(t);
    o.stop(t + 0.34);
    drum('hat', when, force, vol * 0.6); // the stick hitting the drum
    return;
  }
  if (kind === 'kick') {
    const o = a.createOscillator();
    const g = a.createGain();
    o.frequency.setValueAtTime(150, t);
    o.frequency.exponentialRampToValueAtTime(45, t + 0.25);
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
    o.connect(g).connect(a.destination);
    o.start(t);
    o.stop(t + 0.32);
    return;
  }
  const len = kind === 'hat' ? 0.06 : 0.18;
  const buf = a.createBuffer(1, Math.ceil(a.sampleRate * len), a.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
  const src = a.createBufferSource();
  src.buffer = buf;
  const f = a.createBiquadFilter();
  f.type = kind === 'hat' ? 'highpass' : 'bandpass';
  f.frequency.value = kind === 'hat' ? 7000 : 1800;
  const g = a.createGain();
  g.gain.value = vol * (kind === 'hat' ? 0.5 : 0.9);
  src.connect(f).connect(g).connect(a.destination);
  src.start(t);
}

export const sfx = {
  tap: () => tone(660, 0.08, 'triangle', 0.12),
  pop: () => { tone(520, 0.07, 'sine', 0.16); tone(880, 0.08, 'sine', 0.1, 0.05); },
  correct: () => { tone(660, 0.14, 'triangle', 0.18); tone(880, 0.14, 'triangle', 0.18, 0.1); tone(1320, 0.22, 'triangle', 0.16, 0.2); },
  wrong: () => { tone(220, 0.18, 'square', 0.07); tone(180, 0.22, 'square', 0.07, 0.12); },
  star: () => [1047, 1319, 1568, 2093].forEach((f, i) => tone(f, 0.18, 'sine', 0.13, i * 0.07)),
  win: () => [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, i === 5 ? 0.45 : 0.16, 'triangle', 0.17, i * 0.12)),
  flip: () => tone(420, 0.06, 'triangle', 0.1),
};

// ---------- Speech ----------
let voices: SpeechSynthesisVoice[] = [];
function loadVoices() {
  try {
    voices = window.speechSynthesis?.getVoices() ?? [];
  } catch {
    voices = [];
  }
}
if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  loadVoices();
  window.speechSynthesis.onvoiceschanged = loadVoices;
}
export const canSpeak = () => typeof window !== 'undefined' && 'speechSynthesis' in window;
export const hasArabicVoice = () => voices.some((v) => v.lang?.toLowerCase().startsWith('ar'));

// ---------- Recorded narrator ----------
// public/kgs-voice/manifest.json maps each spoken sentence to a recorded clip (one fixed voice on every device).
// Sentences without a recording fall back to the device's own voice.
type Manifest = Record<'en' | 'ar', Record<string, string>>;
let manifest: Manifest | null = null;
let manifestLoad: Promise<Manifest | null> | null = null;
export function loadNarrator(): Promise<Manifest | null> {
  if (!manifestLoad) {
    manifestLoad = fetch(`${import.meta.env.BASE_URL}kgs-voice/manifest.json`)
      .then((r) => (r.ok ? r.json() : null))
      .then((m: Manifest | null) => (manifest = m && typeof m === 'object' ? { en: m.en ?? {}, ar: m.ar ?? {} } : null))
      .catch(() => null);
  }
  return manifestLoad;
}
if (typeof window !== 'undefined') void loadNarrator();
let sayToken = 0;
let speaking = false; // a sentence is being fetched or spoken
let pending: (() => void) | null = null; // an automatic prompt waiting for the current sentence to end
let pendingTimer = 0;

// One audio player for every clip. Phones (iPhone above all) only let a page start sound right after a tap;
// a player that has played once inside a tap may play again later on its own. So the first tap anywhere
// "unlocks" this player with a tiny silent sound, and every clip after that plays through it.
let player: HTMLAudioElement | null = null;
function getPlayer(): HTMLAudioElement | null {
  if (!player && typeof Audio !== 'undefined') {
    player = new Audio();
    player.preload = 'auto';
  }
  return player;
}
if (typeof window !== 'undefined') {
  let mediaDone = false;
  const unlock = () => {
    const p = getPlayer();
    if (!mediaDone && p && !speaking) {
      p.src = SILENT_CLIP;
      void p.play().catch(() => undefined);
    }
    try {
      if (!mediaDone && canSpeak() && !speaking) {
        const u = new SpeechSynthesisUtterance(' ');
        u.volume = 0;
        window.speechSynthesis.speak(u);
      }
    } catch {
      /* no device voice */
    }
    mediaDone = true;
    // Start the sound engine inside this tap with one silent sample: older iPhones and some Android
    // browsers only let it make sound after something was started during a tap.
    const a = ac();
    if (a) {
      try {
        const src = a.createBufferSource();
        src.buffer = a.createBuffer(1, 1, 22050);
        src.connect(a.destination);
        src.start(0);
      } catch {
        /* not needed here */
      }
    }
    if (!a || a.state === 'running') ['pointerdown', 'touchend', 'keydown'].forEach((e) => window.removeEventListener(e, unlock, true));
  };
  ['pointerdown', 'touchend', 'keydown'].forEach((e) => window.addEventListener(e, unlock, true));
}

function finished(token: number) {
  if (token !== sayToken || !speaking) return;
  speaking = false;
  const next = pending;
  pending = null;
  window.clearTimeout(pendingTimer);
  next?.();
}

// Clips are fetched whole (no streaming range requests), so the offline helper can keep them for later.
const clipUrls = new Map<string, Promise<string>>();
function clipUrl(path: string): Promise<string> {
  let p = clipUrls.get(path);
  if (!p) {
    p = fetch(path).then((r) => {
      if (!r.ok) throw new Error('no clip');
      return r.blob();
    }).then((b) => URL.createObjectURL(b));
    p.catch(() => clipUrls.delete(path));
    clipUrls.set(path, p);
  }
  return p;
}
function playClip(file: string, lang: 'en' | 'ar', text: string, opts: { rate?: number }, token: number) {
  const fallback = () => {
    if (token === sayToken) speakDevice(text, lang, opts, token);
  };
  clipUrl(`${import.meta.env.BASE_URL}kgs-voice/${lang}/${file}`)
    .then((url) => {
      if (token !== sayToken) return; // something newer was said meanwhile
      const a = getPlayer();
      if (!a) return fallback();
      a.onended = () => finished(token);
      a.src = url;
      return a.play().catch(fallback);
    })
    .catch(fallback); // no clip yet (e.g. offline): use the device voice instead
}

function speakDevice(text: string, lang: 'en' | 'ar', opts: { rate?: number }, token: number): boolean {
  if (!canSpeak()) {
    finished(token);
    return false;
  }
  try {
    const s = window.speechSynthesis;
    s.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang === 'ar' ? 'ar-SA' : 'en-US';
    const v = voices.find((x) => x.lang?.toLowerCase().startsWith(lang)) ?? null;
    if (v) u.voice = v;
    u.rate = opts.rate ?? (lang === 'ar' ? 0.85 : 0.88);
    u.pitch = 1.15;
    u.onend = u.onerror = () => finished(token);
    s.speak(u);
    return true;
  } catch {
    finished(token);
    return false;
  }
}

/** Says the text with the recorded narrator when there is a clip for it, otherwise with the device voice.
 *  `queue`: wait for the sentence being spoken to finish instead of cutting it off (automatic prompts). */
export function say(text: string, lang: 'en' | 'ar' = 'en', opts: { force?: boolean; rate?: number; queue?: boolean } = {}): boolean {
  if ((!prefs.voice && !opts.force) || !text) return false;
  if (opts.queue && speaking) {
    pending = () => say(text, lang, { ...opts, queue: false });
    window.clearTimeout(pendingTimer);
    pendingTimer = window.setTimeout(() => {
      // never wait forever (e.g. a clip that stalls)
      const next = pending;
      pending = null;
      speaking = false;
      next?.();
    }, 12000);
    return true;
  }
  stopSpeaking();
  const token = ++sayToken;
  speaking = true;
  const go = (m: Manifest | null) => {
    if (token !== sayToken) return; // something newer was said meanwhile
    const file = m?.[lang]?.[text];
    if (file) playClip(file, lang, text, opts, token);
    else speakDevice(text, lang, opts, token);
  };
  if (manifest || !manifestLoad) go(manifest);
  else void manifestLoad.then(go);
  return true;
}
export function stopSpeaking() {
  sayToken++; // anything still loading for the old sentence is dropped
  pending = null;
  speaking = false;
  try {
    window.clearTimeout(pendingTimer);
    player?.pause();
    window.speechSynthesis?.cancel();
  } catch {
    /* nothing to stop */
  }
}
