// Planner 2027 — service worker: makes the app open instantly and work offline.
// Your planner data is never cached here (it lives in the browser and in Supabase).
const CACHE = 'planner-2027-v12';
const SHELL = [
  './',
  './index.html',
  './config.js',
  './manifest.webmanifest',
  './fonts/mona-sans.woff2',
  './icons/icon-192.png',
  './icons/apple-touch-icon.png'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

const putInCache = (req, res) => {
  if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
  return res;
};

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Never cache the database / auth API.
  if (/supabase\.(co|in)$/.test(url.hostname)) return;

  // App files: try the network first so updates show up, fall back to the cache offline.
  if (url.origin === self.location.origin) {
    event.respondWith(
      // cache: 'no-cache' asks the server every time, so a new version shows on the next open (not 10 minutes later).
      fetch(req, { cache: 'no-cache' }).then(res => putInCache(req, res))
        .catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match('./index.html')))
    );
    return;
  }

  // The sync library from the CDN: cache it so the app still boots offline.
  if (url.hostname === 'cdn.jsdelivr.net') {
    event.respondWith(caches.match(req).then(r => r || fetch(req).then(res => putInCache(req, res))));
  }
});

// Tapping a reminder opens (or focuses) the planner.
self.addEventListener('notificationclick', event => {
  event.notification.close();
  const url = new URL((event.notification.data && event.notification.data.url) || './#today', self.location).href;
  event.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    const c = list.find(w => 'focus' in w);
    return c ? c.focus() : self.clients.openWindow(url);
  }));
});

// A reminder sent by the server (works even when the planner is closed).
self.addEventListener('push', event => {
  let d = {};
  try { d = event.data ? event.data.json() : {}; } catch (e) { d = { title: 'Planner 2027', body: event.data ? event.data.text() : '' }; }
  event.waitUntil(self.registration.showNotification(d.title || 'Planner 2027', {
    body: d.body || '', tag: d.tag || undefined, renotify: !!d.tag,
    icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', vibrate: [180, 80, 180],
    data: { url: './#today' }
  }));
});
