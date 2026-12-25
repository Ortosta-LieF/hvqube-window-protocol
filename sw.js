const CACHE_NAME = 'hvqube-v1.7-audio2';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './assets/levels/level9.js',
  './assets/levels/level9-purple.js',
  './assets/levels/level10.js',
  './assets/levels/level11.js',
  './icon-192.png',
  './icon-512.png',
  './assets/audio/bgm_menu.mp3',
  './assets/audio/bgm_level.mp3',
  './assets/audio/bgm_dark.mp3',
  './assets/audio/sfx_jump.mp3',
  './assets/audio/sfx_land.mp3',
  './assets/audio/sfx_hurt_red.mp3',
  './assets/audio/sfx_hurt_purple.mp3',
  './assets/audio/sfx_void_loop.mp3',
  './assets/audio/sfx_green.mp3',
  './assets/audio/sfx_snap.mp3',
  './assets/audio/sfx_grab.mp3',
  './assets/audio/sfx_tween.mp3',
  './assets/audio/sfx_die.mp3',
  './assets/audio/sfx_clear.mp3',
  './assets/audio/sfx_click.mp3',
  './assets/audio/sfx_sign.mp3'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => Promise.all(ASSETS.map((u) => cache.add(u).catch(() => null))))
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
    caches.match(e.request).then((res) => res || fetch(e.request).catch(() => caches.match('./index.html')))
  );
});
