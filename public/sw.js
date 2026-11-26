// Wonder Resume service worker: installable app + works offline.
// Bump VERSION when you ship new files so old caches are removed.
const VERSION = 'wr-v1';
const CORE = ['/', '/index.html', '/css/app.css', '/css/resume.css', '/css/wonder.css', '/js/app.js', '/manifest.webmanifest', '/img/logo.svg', '/img/tiny-sad.webp', '/404.html'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => Promise.all(CORE.map((u) => c.add(u).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.pathname.startsWith('/api/')) return;            // AI and exports always need the internet
  const sameOrigin = url.origin === self.location.origin;
  const cdn = /(^|\.)(cdnjs\.cloudflare\.com|fonts\.googleapis\.com|fonts\.gstatic\.com)$/.test(url.hostname);

  if (req.mode === 'navigate') {                           // pages: network first, then the saved copy
    e.respondWith(fetch(req).then((r) => { if (r.ok && sameOrigin) caches.open(VERSION).then((c) => c.put(req, r.clone())); return r; })
      .catch(() => caches.match(req).then((m) => m || caches.match('/index.html'))));
    return;
  }
  if (sameOrigin || cdn) {                                 // files: show saved copy fast, update in background
    e.respondWith(caches.match(req).then((hit) => {
      const net = fetch(req).then((r) => { if (r && (r.ok || r.type === 'opaque')) caches.open(VERSION).then((c) => c.put(req, r.clone())); return r; }).catch(() => hit);
      return hit || net;
    }));
  }
});
