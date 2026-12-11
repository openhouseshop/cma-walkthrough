// PriceDeck Walkthrough: keeps the app working with a weak signal.
// Bump CACHE when any app file changes so phones pick up the new version.
const CACHE = 'cma-walk-1.11';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'pricedeck-logo.png', 'pricedeck-icon-192.png', 'pricedeck-icon-512.png', 'pricedeck-icon-maskable-512.png', 'pricedeck-touch-icon.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return; // lookups go straight to the network
  // App files: network first (so updates arrive), cache when offline.
  e.respondWith(fetch(e.request).then(r => {
    const copy = r.clone();
    caches.open(CACHE).then(c => c.put(e.request, copy));
    return r;
  }).catch(() => caches.match(e.request).then(r => r || caches.match('index.html'))));
});
