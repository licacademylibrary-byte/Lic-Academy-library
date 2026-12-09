// Phoenix Academy service worker: lets the library open without internet and keeps what students already opened.
// The build replaces 20261203175533 so each new publish takes over cleanly.
const VERSION = '20261209160254';
const SHELL = `lic-shell-${VERSION}`;
const DATA = 'lic-data-v1'; // transcripts, quizzes, fonts, icons: kept across versions
const PICS = 'lic-pictures-v1'; // story pictures from YouTube
const SHELL_FILES = ['./', './index.html', './app.js', './index.css', './manifest.webmanifest', './icons/icon-192.png'];
// Always try the network first for these, so new accounts, stories and settings appear at once.
const FRESH = [/\/$/, /index\.html$/, /app\.js$/, /index\.css$/, /accounts\.json$/, /academy\.db\.gz\.txt$/, /site-config\.json$/, /catalog\.json$/, /kgs-voice\/manifest\.json$/];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(SHELL).then((c) => c.addAll(SHELL_FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('lic-shell-') && k !== SHELL).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

async function networkFirst(req, cacheName) {
  const cache = await caches.open(cacheName);
  try {
    const res = await fetch(req, { cache: 'no-cache' }); // ask the server, never a stale browser copy
    if (res.ok) cache.put(req, res.clone());
    return res;
  } catch (err) {
    const hit = await cache.match(req, { ignoreSearch: true });
    if (hit) return hit;
    if (req.mode === 'navigate') {
      const shell = await cache.match('./index.html');
      if (shell) return shell;
    }
    throw err;
  }
}

async function cacheFirst(req, cacheName, limit) {
  const cache = await caches.open(cacheName);
  const hit = await cache.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok || res.type === 'opaque') {
    await cache.put(req, res.clone());
    if (limit) {
      const keys = await cache.keys();
      for (const k of keys.slice(0, Math.max(0, keys.length - limit))) await cache.delete(k);
    }
  }
  return res;
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return; // quiz marks and everything else that sends data go straight out
  const url = new URL(req.url);
  // Videos stream in pieces (range requests, especially on iPhone): leave them to the network/HTTP cache.
  if (/\.(mp4|mov|webm)$/.test(url.pathname)) return;
  if (url.origin === self.location.origin) {
    if (req.mode === 'navigate' || FRESH.some((r) => r.test(url.pathname))) {
      // School data (accounts, database, settings) is kept across updates, so a dropped connection can fall back
      // to the last copy; the app's own files belong to this version.
      const keep = /(accounts\.json|academy\.db\.gz\.txt|site-config\.json|catalog\.json|manifest\.json)$/.test(url.pathname);
      e.respondWith(networkFirst(req, keep ? DATA : SHELL));
    } else {
      e.respondWith(cacheFirst(req, DATA, 600));
    }
  } else if (url.hostname === 'i.ytimg.com') {
    e.respondWith(cacheFirst(req, PICS, 300));
  }
  // Everything else (YouTube player, the marks sheet) is left to the network.
});
