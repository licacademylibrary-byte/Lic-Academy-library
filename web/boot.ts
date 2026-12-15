// Starts the library app fully inside the browser:
// 1. loads the bundled SQLite database (academy.db) with sql.js,
// 2. replays every change saved since (shared through the artifact's db capability, or this browser if not available),
// 3. runs the app's own server routes in-page and answers the app's fetch('/api/...') calls,
// 4. starts the React app.
import { Buffer } from 'buffer';
import initSqlJs from 'sql.js/dist/sql-asm-memory-growth.js';
import { scryptAsync } from '@noble/hashes/scrypt';
import { applyActivityReset } from '../src/activityReset.ts';

const g = globalThis as any;
g.Buffer = Buffer;
// The browser Buffer has no 'base64url' encoding, which the app's sign-in tokens use.
{
  const B: any = Buffer;
  const toStr = B.prototype.toString;
  B.prototype.toString = function (enc?: string, ...rest: any[]) {
    if (enc === 'base64url') return toStr.call(this, 'base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    return toStr.call(this, enc, ...rest);
  };
  const from = B.from;
  B.from = function (v: any, enc?: any, ...rest: any[]) {
    if (enc === 'base64url' && typeof v === 'string') {
      const b64 = v.replace(/-/g, '+').replace(/_/g, '/');
      return from.call(B, b64 + '='.repeat((4 - (b64.length % 4)) % 4), 'base64');
    }
    return from.call(B, v, enc, ...rest);
  };
}
g.process = g.process || { env: {}, cwd: () => '/', versions: {}, platform: 'browser' };
g.process.env.SESSION_SECRET = 'lic-adam-academy-web-version-session';
g.process.env.NODE_ENV = 'production';

type Op = { sql: string; params: unknown };
type OpDoc = { ts: number; ops: string };
const LOCAL_KEY = 'lic-library-local-ops';

const statusEl = () => document.getElementById('boot-status');
function setStatus(t: string) { const el = statusEl(); if (el) el.textContent = t; }

function readLocalOps(): Array<{ ts: number; ops: Op[] }> {
  try { return JSON.parse(localStorage.getItem(LOCAL_KEY) || '[]'); } catch { return []; }
}
function writeLocalOps(list: Array<{ ts: number; ops: Op[] }>) {
  try { localStorage.setItem(LOCAL_KEY, JSON.stringify(list)); } catch { /* storage unavailable */ }
}

function applyOps(raw: any, ops: Op[]) {
  for (const op of ops) {
    try {
      if (op.params == null) raw.exec(op.sql);
      else raw.run(op.sql, op.params as any);
    } catch (e) { console.warn('Skipped a saved change that no longer applies', e); }
  }
}

async function getSharedDb(): Promise<any | null> {
  const c = g.claude;
  if (!c?.use) return null;
  try {
    const timeout = new Promise((r) => setTimeout(() => r(null), 6000));
    return (await Promise.race([c.use('db'), timeout])) as any;
  } catch { return null; }
}

async function loadSharedOps(shared: any): Promise<Array<{ id: string; ts: number; ops: Op[] }>> {
  const out: Array<{ id: string; ts: number; ops: Op[] }> = [];
  let cursor = 0;
  for (let page = 0; page < 30; page++) {
    const snap = await shared.collection('changes').where('ts', '>', cursor).orderBy('ts').limit(1000).get();
    const docs = snap.docs ?? [];
    for (const d of docs) {
      const data = (typeof d.data === 'function' ? d.data() : d.data) as OpDoc;
      try { out.push({ id: d.id, ts: data.ts, ops: JSON.parse(data.ops) }); } catch { /* bad row */ }
      cursor = Math.max(cursor, data.ts);
    }
    if (docs.length < 1000) break;
  }
  return out;
}

const realFetchBoot = window.fetch.bind(window);

async function boot() {
  applyActivityReset(); // a school-wide reset clears this device's old activity once
  setStatus('Opening the library…');
  // Start both downloads at once, instead of one after the other.
  const isPublicSite = !!document.querySelector('meta[name="lic-public"]');
  const dbText = fetch('academy.db.gz.txt').then((r) => r.text());
  const firstAccounts: Promise<Response | null> = realFetchBoot('accounts.json', { cache: 'no-cache' }).catch(() => null);
  const SQL = await initSqlJs();
  // The database ships as gzip + base64 text (academy.db.gz.txt), since artifacts serve text but not .db files.
  const b64 = (await dbText).trim();
  const gz = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
  const bytes = new Uint8Array(await new Response(new Blob([gz]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
  const raw = new SQL.Database(bytes);
  raw.exec('PRAGMA foreign_keys = ON');
  // The story list counts each story's quiz questions; without this index that read every question again for
  // every story (about 750,000 rows), which kept phones on a blank screen for several seconds before sign-in.
  raw.exec('CREATE INDEX IF NOT EXISTS idx_quiz_questions_story ON quiz_questions(story_id)');
  g.__sqljsDb = raw;

  // Replay saved changes.
  setStatus('Loading saved progress…');
  const shared = await getSharedDb();
  const seen = new Set<string>();
  let lastTs = 0;
  let sharedOk = false;
  if (shared) {
    try {
      const docs = await Promise.race([
        loadSharedOps(shared),
        new Promise<never>((_r, rej) => setTimeout(() => rej(new Error('timeout')), 10000)),
      ]);
      for (const d of docs) { applyOps(raw, d.ops); seen.add(d.id); lastTs = Math.max(lastTs, d.ts); }
      sharedOk = true;
    } catch (e) { console.warn('Shared progress unavailable, using this browser only', e); }
  }
  const local = readLocalOps();
  for (const l of local) applyOps(raw, l.ops);

  // Start the app's server routes inside the page.
  setStatus('Starting…');
  const { app } = await import('../server.ts');
  const { BrowserResponse } = await import('./shims/express.ts');

  // Public websites ship real accounts locked (accounts.json): each account opens only with its own password.
  // The public site marks itself (index.html meta "lic-public"): there, the school's accounts always come from
  // accounts.json, and the first-run "create an administrator" screen must never appear, even when the phone's
  // connection drops while the list downloads. So retry, and retry again when someone signs in.
  const isPublic = isPublicSite;
  let lockedAccounts: any = null;
  let early: Promise<Response | null> | null = firstAccounts; // the download started at the top of boot()
  async function loadAccounts(tries: number): Promise<void> {
    for (let k = 0; k < tries && !lockedAccounts; k++) {
      if (k) await new Promise((r) => setTimeout(r, 800 * k));
      try {
        const pending = early;
        early = null;
        const r = (pending ? await pending : null) ?? (await realFetchBoot('accounts.json', { cache: 'no-cache' }));
        if (r.ok) lockedAccounts = await r.json();
        else if (r.status === 404 && !isPublic) return; // a local build without locked accounts
      } catch { /* offline for a moment: try again */ }
    }
  }
  await loadAccounts(isPublic ? 3 : 1);
  if (lockedAccounts || isPublic) raw.exec('PRAGMA foreign_keys = OFF'); // saved progress may refer to accounts not unlocked yet

  const fromB64 = (s: string) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
  async function openSealed(key: Uint8Array, sealed: { iv: string; ct: string }): Promise<any> {
    const k = await crypto.subtle.importKey('raw', new Uint8Array(key), 'AES-GCM', false, ['decrypt']);
    const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: fromB64(sealed.iv) }, k, fromB64(sealed.ct));
    return JSON.parse(new TextDecoder().decode(plain));
  }
  function putUsers(rows: Array<Record<string, unknown>>) {
    const before = g.__dbLogging;
    g.__dbLogging = false; // unlocked accounts are never saved anywhere
    try {
      for (const row of rows) {
        const cols = Object.keys(row);
        raw.run(`INSERT OR REPLACE INTO users (${cols.join(',')}) VALUES (${cols.map(() => '?').join(',')})`, cols.map((c) => row[c] as any));
      }
    } finally { g.__dbLogging = before; }
  }
  // "Stay signed in": after a successful sign-in this device keeps the account's unlock key (never the password),
  // so reopening the site or the app signs the same person back in. Signing out forgets it.
  const REMEMBER = 'lic-remember';
  const toB64 = (b: Uint8Array) => btoa(String.fromCharCode(...b));
  async function entryHash(username: string): Promise<string> {
    const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('lic-account:' + username.trim().toLowerCase()));
    return [...new Uint8Array(digest)].map((x) => x.toString(16).padStart(2, '0')).join('');
  }
  // Opens one account with its derived key; returns its row, or null when the key no longer fits.
  async function openWithKey(h: string, key: Uint8Array): Promise<any | null> {
    const entry = lockedAccounts?.entries.find((e: any) => e.h === h);
    if (!entry) return null;
    try {
      const payload = await openSealed(key, entry);
      // A temporary account stops working at its expiry time (the account is also removed from the file then).
      if (payload.expires && !(Date.now() < Date.parse(payload.expires))) return null;
      // Extra levels the school gave a student (accounts.json "grants", found by the same username hash).
      const grant = lockedAccounts.grants?.[h];
      if (grant && typeof grant.scope === 'string' && payload.row?.role === 'student') payload.row.scope = grant.scope;
      putUsers([payload.row]);
      if (payload.rosterKey) putUsers(await openSealed(fromB64(payload.rosterKey), lockedAccounts.roster));
      if (payload.marksKey) g.__licMarksKey = payload.marksKey; // staff only: read quiz marks (memory only)
      g.__licReadOnly = !!payload.readOnly; // view-only staff: may look at everything, change nothing
      if (g.__licReadOnly) showViewOnly();
      if (payload.retellKey) g.__licRetellKey = payload.retellKey; // students: their own story-retelling key (memory only)
      return payload.row;
    } catch {
      return null;
    }
  }
  function showViewOnly() {
    if (document.getElementById('lic-view-only')) return;
    const b = document.createElement('div');
    b.id = 'lic-view-only';
    b.textContent = 'View only · للعرض فقط';
    b.setAttribute('role', 'status');
    b.style.cssText = 'position:fixed;left:50%;bottom:12px;transform:translateX(-50%);z-index:2147483000;background:#1e293b;color:#fff;font:600 13px/1 system-ui,sans-serif;padding:8px 14px;border-radius:999px;box-shadow:0 4px 14px rgba(0,0,0,.25);pointer-events:none';
    (document.body || document.documentElement).appendChild(b);
  }
  async function unlockAccount(username: string, password: string): Promise<void> {
    if (!lockedAccounts || !username || !password) return;
    const h = await entryHash(username);
    const entry = lockedAccounts.entries.find((e: any) => e.h === h);
    if (!entry) return;
    const { N, r, p } = lockedAccounts.kdf;
    const key = await scryptAsync(new TextEncoder().encode(password), fromB64(entry.s), { N, r, p, dkLen: 32 });
    const row = await openWithKey(h, key); // wrong password: the account stays locked and sign-in fails normally
    if (row) { try { localStorage.setItem(REMEMBER, JSON.stringify({ h, k: toB64(key) })); } catch { /* storage unavailable */ } }
  }
  const { signSessionToken } = await import('../server/db.ts');
  async function resumeSession(): Promise<Response> {
    const forget = () => { try { localStorage.removeItem(REMEMBER); } catch { /* ignore */ } };
    const fail = () => new Response(JSON.stringify({ error: 'Please sign in.' }), { status: 401, headers: { 'content-type': 'application/json' } });
    let saved: { h?: string; k?: string } | null = null;
    try { saved = JSON.parse(localStorage.getItem(REMEMBER) || 'null'); } catch { saved = null; }
    if (!saved?.h || !saved.k) return fail();
    if (!lockedAccounts) await loadAccounts(3);
    if (!lockedAccounts) return new Response(JSON.stringify({ error: 'offline' }), { status: 503, headers: { 'content-type': 'application/json' } });
    const row = await openWithKey(saved.h, fromB64(saved.k));
    if (!row || row.id == null) { forget(); return fail(); } // password changed or account removed
    const token = signSessionToken(row.id, row.role);
    const me = await window.fetch('/api/auth/me', { headers: { authorization: `Bearer ${token}` } });
    if (!me.ok) { forget(); return fail(); } // account switched off
    const { user } = await me.json();
    return new Response(JSON.stringify({ token, user }), { status: 200, headers: { 'content-type': 'application/json' } });
  }

  // Writes made from now on are saved.
  let canWriteShared = sharedOk;
  g.__onDbWrite = (ops: Op[]) => {
    const ts = Date.now() + Math.random();
    const save = () => { const list = readLocalOps(); list.push({ ts, ops }); writeLocalOps(list); };
    if (!canWriteShared) { save(); return; }
    const ref = shared.collection('changes').doc();
    seen.add(ref.id);
    ref.set({ ts, ops: JSON.stringify(ops) }).catch((e: unknown) => {
      console.warn('Could not save to shared storage; keeping it in this browser', e);
      canWriteShared = false; save();
    });
  };
  g.__dbLogging = true;

  // Live: apply other people's changes as they arrive.
  if (sharedOk) {
    shared.collection('changes').where('ts', '>', lastTs).orderBy('ts').limit(1000).onSnapshot(
      (snap: any) => {
        for (const d of snap.docs ?? []) {
          if (seen.has(d.id)) continue;
          seen.add(d.id);
          const data = (typeof d.data === 'function' ? d.data() : d.data) as OpDoc;
          g.__dbLogging = false;
          try { applyOps(raw, JSON.parse(data.ops)); } catch { /* ignore */ } finally { g.__dbLogging = true; }
        }
      },
      () => { /* live updates stopped; a reload picks up the rest */ },
    );
  }

  // Answer the app's /api calls in-page.
  const realFetch = window.fetch.bind(window);
  const fixUrls = (s: string) => s.split('/api/media/images/').join('media/').split('"/src/assets/').join('"src/assets/');
  window.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
    const u = new URL(url, 'http://app.local');
    if (!u.pathname.startsWith('/api/') || (u.host !== 'app.local' && u.origin !== location.origin)) return realFetch(input as any, init);
    const headers: Record<string, string> = {};
    new Headers(init?.headers).forEach((v, k) => (headers[k] = v));
    // View-only staff: every change in the Admin Panel and Teacher Hub is refused.
    if (g.__licReadOnly && (init?.method || 'GET').toUpperCase() !== 'GET' && /^\/api\/(admin|teacher)\//.test(u.pathname)) {
      return new Response(JSON.stringify({ error: 'This is a view-only account, so changes are not allowed.' }), { status: 403, headers: { 'content-type': 'application/json' } });
    }

    // Picture uploads: store the file in the page's own file storage, then record its address in the database.
    const uploadMatch = /^\/api\/admin\/stories\/(\d+)\/upload-image$/.exec(u.pathname);
    if (uploadMatch && init?.body instanceof FormData) {
      return handleUpload(uploadMatch[1], init.body, headers);
    }
    let body: unknown = undefined;
    if (typeof init?.body === 'string') { try { body = JSON.parse(init.body); } catch { body = init.body; } }
    if ((lockedAccounts || isPublic) && u.pathname === '/api/auth/status') {
      return new Response(JSON.stringify({ needsAdminSetup: false, hasEnvAdminPasscode: false }), { status: 200, headers: { 'content-type': 'application/json' } });
    }
    if (isPublic && !lockedAccounts && u.pathname === '/api/auth/login') {
      await loadAccounts(3);
      if (!lockedAccounts) {
        return new Response(JSON.stringify({ error: "Couldn't reach the school's account list. Check your internet connection and try again." }), { status: 503, headers: { 'content-type': 'application/json' } });
      }
    }
    if (u.pathname === '/api/auth/resume') return resumeSession();
    if (lockedAccounts && u.pathname === '/api/auth/login' && body && typeof body === 'object') {
      const b = body as { username?: string; password?: string };
      await unlockAccount(String(b.username ?? ''), String(b.password ?? ''));
    }
    const req: any = { method: (init?.method || 'GET').toUpperCase(), path: u.pathname, url: u.pathname + u.search, headers,
      body: body ?? {}, query: Object.fromEntries(u.searchParams), params: {} };
    const res = new BrowserResponse();
    await Promise.race([(app as any).handle(req, res).then(() => res.finished), res.finished]);
    const text = fixUrls(res.body ?? '');
    return new Response(text, { status: res.statusCode, headers: { 'content-type': res.headers['content-type'] || 'application/json' } });
  };

  const jsonResponse = (status: number, obj: unknown) =>
    new Response(JSON.stringify(obj), { status, headers: { 'content-type': 'application/json' } });

  async function shrinkPicture(file: File): Promise<Blob> {
    // Large photos are resized to at most 1600 px and saved as JPEG so pages load fast on phones.
    try {
      const bmp = await createImageBitmap(file);
      const scale = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
      if (scale === 1 && file.size < 600_000) return file;
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(bmp.width * scale);
      canvas.height = Math.round(bmp.height * scale);
      canvas.getContext('2d')!.drawImage(bmp, 0, 0, canvas.width, canvas.height);
      const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, 'image/jpeg', 0.85));
      return blob ?? file;
    } catch {
      return file;
    }
  }

  async function handleUpload(storyId: string, form: FormData, headers: Record<string, string>): Promise<Response> {
    const file = form.get('image');
    const target = String(form.get('target') ?? '');
    if (!(file instanceof File)) return jsonResponse(400, { error: 'Please choose a picture file.' });
    // Check the sign-in first, so nothing is stored for someone who is not an administrator.
    const check = await window.fetch(`/api/admin/users`, { headers });
    if (!check.ok) return jsonResponse(check.status, { error: 'Only administrators can upload pictures.' });
    let assets: any = null;
    try { assets = await g.claude?.use?.('assets'); } catch { assets = null; }
    if (!assets) {
      return jsonResponse(403, {
        error: 'Uploading pictures needs edit access to this page. Open it as its owner or an editor and try again.',
      });
    }
    let stored: { id: string };
    try {
      const blob = await shrinkPicture(file);
      stored = await assets.upload(blob, { type: blob.type || file.type || 'image/jpeg' });
    } catch (e: any) {
      const code = e?.code ? ` (${e.code})` : '';
      return jsonResponse(502, { error: `The picture could not be stored${code}. Please try again.` });
    }
    return window.fetch(`/api/admin/stories/${storyId}/illustration`, {
      method: 'POST',
      headers: { ...headers, 'content-type': 'application/json' },
      body: JSON.stringify({ target, imageUrl: '/_blob/' + stored.id }),
    });
  }

  document.getElementById('boot')?.remove();
  await import('../src/main.tsx');
}

// Phone apps (and phones generally) keep the page in memory for hours, so names, new stories and site updates
// would not show until the app was fully closed. Coming back after a long break loads the latest copy; "stay
// signed in" signs the same person straight back in.
{
  const AWAY_MS = 15 * 60 * 1000;
  let hiddenAt = 0;
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') { hiddenAt = Date.now(); return; }
    if (hiddenAt && Date.now() - hiddenAt >= AWAY_MS && navigator.onLine !== false) location.reload();
    hiddenAt = 0;
  });
}

boot().catch((e) => {
  console.error(e);
  setStatus('The library could not start: ' + (e instanceof Error ? e.message : String(e)));
});
