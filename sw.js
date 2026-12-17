/* HVqube: Window Protocol · Service Worker
 * 只在 http/https 下由 index.html 注册；file:// 本地双击打开时不注册。
 * 策略：缓存优先，缓存没有时再走网络。
 */
const CACHE_NAME = 'hvqube-v1';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './assets/levels/level9.js',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request).then((res) => res || fetch(e.request))
  );
});
