const CACHE_NAME = 'hvqube-v1.10.1-fixdpr';
const ASSETS = [
  './',
  './index.html',
  './bridge.html',
  './manifest.json',
  './assets/levels/level9.js',
  './assets/levels/level9-purple.js',
  './assets/levels/level10.js',
  './assets/levels/level11.js',
  './assets/vendor/workbuddy-cloud-sdk.global.js',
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
  // 只接管同源 GET：云服务 RPC / Auth 请求一律直达网络，绝不经过缓存
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;

  // HTML 页面导航：网络优先，离线时回退对应页面缓存
  if (e.request.mode === 'navigate' || url.pathname.endsWith('.html')) {
    e.respondWith(
      fetch(e.request)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(e.request, copy));
          }
          return res;
        })
        .catch(() => caches.match(e.request).then((r) => r || caches.match('./index.html')))
    );
    return;
  }

  // 静态资源：缓存优先，网络兜底并写入缓存（失败不回退成 index.html）
  e.respondWith(
    caches.match(e.request).then((res) => res || fetch(e.request).then((netRes) => {
      if (netRes && netRes.ok) {
        const copy = netRes.clone();
        caches.open(CACHE_NAME).then((c) => c.put(e.request, copy));
      }
      return netRes;
    }))
  );
});
