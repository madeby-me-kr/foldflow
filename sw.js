const CACHE_NAME = 'foldflow-v3-diorama-cache-v1';
const CORE_ASSETS = [
  './',
  './index.html',
  './styles.css',
  './admobClient.js',
  './js/dioramaCatalog.js',
  './js/dioramaRenderer.js',
  './js/iconStudio.js',
  './js/photoStudio.js',
  './js/app.js',
  './assets/dioramas/diorama_cozy_matcha.jpg',
  './assets/dioramas/diorama_cozy_cafe.jpg',
  './assets/dioramas/diorama_dark_desk.jpg',
  './assets/dioramas/diorama_dark_jazz.jpg',
  './assets/dioramas/diorama_cozy_matcha_thumb.jpg',
  './assets/dioramas/diorama_cozy_cafe_thumb.jpg',
  './assets/dioramas/diorama_dark_desk_thumb.jpg',
  './assets/dioramas/diorama_dark_jazz_thumb.jpg',
  './icons/icon.svg',
  './manifest.webmanifest',
  './privacy.html',
  './terms.html'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((res) => {
        if (res && res.status === 200 && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return res;
      }).catch(() => cached);
    })
  );
});
