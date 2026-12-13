const CACHE_NAME = 'us-hyfen8ed-v14';
const META_CACHE = 'us-hyfen8ed-meta';
const RTDB_BASE = 'https://ushyfen8edcom-default-rtdb.firebaseio.com';
const ASSETS = ['/', '/index.html', '/manifest.json', '/icon-192.png', '/icon-512.png', '/apple-touch-icon.png', '/favicon.png', '/firebase-config.js', '/push-config.js'];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).catch(() => {}));
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME && k !== META_CACHE).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (res && res.status === 200 && event.request.url.startsWith(self.location.origin)) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});

self.addEventListener('push', (event) => {
  event.waitUntil((async () => {
    let title = 'US — Unified Source';
    let body = 'Your partner posted an update in US.';
    try {
      const metaCache = await caches.open(META_CACHE);
      const metaRes = await metaCache.match('/__us_room_meta');
      if (metaRes) {
        const { roomCode } = await metaRes.json();
        if (roomCode) {
          const alertRes = await fetch(`${RTDB_BASE}/us_spaces/${encodeURIComponent(roomCode)}/lastAlert.json`);
          if (alertRes.ok) {
            const alert = await alertRes.json();
            if (alert && alert.title) title = alert.title;
            if (alert && alert.body) body = alert.body;
          }
        }
      }
    } catch {}

    await self.registration.showNotification(title, {
      body,
      icon: '/icon-192.png',
      badge: '/icon-192.png',
      tag: 'us-hyfen8ed-alert',
      renotify: true,
      data: { url: '/' }
    });
  })());
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clients) => {
      for (const client of clients) {
        if ('focus' in client) return client.focus();
      }
      if (self.clients.openWindow) return self.clients.openWindow('/');
    })
  );
});
