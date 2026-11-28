/* Offline support for the web version: cache the game files, update in the background. */
const CACHE = 'koi-leap-v2';
const FILES = ['./', 'index.html', 'privacy.html', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png',
  'fonts/bvp-vi-400.woff2', 'fonts/bvp-la-400.woff2', 'fonts/bvp-vi-600.woff2', 'fonts/bvp-la-600.woff2',
  'fonts/bvp-vi-800.woff2', 'fonts/bvp-la-800.woff2', 'fonts/bvp-vi-800i.woff2', 'fonts/bvp-la-800i.woff2',
  'fonts/vt323-vi.woff2', 'fonts/vt323-la.woff2'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => {
    const net = fetch(e.request).then(r => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); } return r; }).catch(() => hit);
    return hit || net;
  }));
});
