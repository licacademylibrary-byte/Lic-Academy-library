// Daily reminders for the season journey. Firebase Cloud Messaging delivers a standard web push here;
// this worker shows it and opens the site when it is tapped. It is separate from the site's offline worker.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

const SITE = self.registration.scope.replace(/push\/$/, '');

self.addEventListener('push', (e) => {
  let d = {};
  try {
    d = e.data ? e.data.json() : {};
  } catch (err) {
    d = { data: { body: e.data ? e.data.text() : '' } };
  }
  const n = d.data || d.notification || {};
  e.waitUntil(
    self.registration.showNotification(n.title || 'Phoenix · فينيكس', {
      body: n.body || '',
      icon: SITE + 'icons/icon-192.png',
      badge: SITE + 'icons/favicon-32.png',
      tag: n.tag || 'lic-daily',
      data: { link: n.link || SITE },
    }),
  );
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const link = (e.notification.data && e.notification.data.link) || SITE;
  e.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
      for (const c of list) if (c.url.indexOf(SITE) === 0 && 'focus' in c) return c.focus();
      return self.clients.openWindow(link);
    }),
  );
});
