/* 서비스 워커 — 오프라인에서도 기능 안내 전체를 열 수 있도록 앱 껍데기와 콘텐츠를 미리 캐시한다.
   캐시 버전을 올리면 새 버전 배포 시 이전 캐시가 정리된다. */
const VERSION = 'procreate-guide-v4.0.0-2026-12-21';
const CACHE = `pfg-cache-${VERSION}`;

const CORE = [
  './',
  './index.html',
  './manifest.webmanifest',
  './assets/styles.css',
  './assets/icons/icon-180.png',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/icons/icon-maskable.png',
  './src/app/main.js',
  './src/app/views.js',
  './src/app/state.js',
  './src/app/ui-state.js',
  './src/app/banner.js',
  './src/screen/repro.js',
  './src/screen/zoom.js',
  './src/utils/dom.js',
  './src/utils/logs.js',
  './src/content/index.js',
  './src/content/registry.js',
  './src/content/gestures.js',
  './src/content/features/interface.js',
  './src/content/features/brushes.js',
  './src/content/features/colors.js',
  './src/content/features/layers.js',
  './src/content/features/edit.js',
  './src/content/features/adjustments.js',
  './src/content/features/prefs.js'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(CORE)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;

  // 페이지 이동은 캐시 우선, 없으면 index.html
  if (req.mode === 'navigate') {
    event.respondWith(
      caches.match('./index.html').then(hit => hit || fetch(req).catch(() => caches.match('./index.html')))
    );
    return;
  }

  // 그 외: 캐시 우선 → 네트워크 → 캐시에 저장
  event.respondWith(
    caches.match(req).then(hit => {
      if (hit) return hit;
      return fetch(req).then(res => {
        if (res && res.status === 200 && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(req, copy));
        }
        return res;
      }).catch(() => caches.match('./index.html'));
    })
  );
});
