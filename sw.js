const CACHE = 'guide-v5-3';
const FILES = [
  './', './index.html', './manifest.webmanifest', './assets/styles.css',
  './src/main.js', './src/content.js', './src/figure.js', './src/hand.js', './src/scenes.js', './src/situations.js', './src/diagrams.js',
  './assets/icons/icon-180.png', './assets/icons/icon-192.png', './assets/icons/icon-512.png', './assets/icons/icon-maskable.png',
  './assets/shots/layers.webp', './assets/shots/menu.webp', './assets/shots/clipA.webp', './assets/shots/clipB.webp',
  './assets/shots/brushlib.webp', './assets/shots/color.webp', './assets/shots/drop.webp', './assets/shots/side.webp'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
    const copy = res.clone();
    caches.open(CACHE).then(c => c.put(e.request, copy));
    return res;
  }).catch(() => caches.match('./index.html'))));
});
