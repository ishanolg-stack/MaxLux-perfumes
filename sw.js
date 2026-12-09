const CACHE_NAME = 'max-noir-v3';
const urlsToCache = [
  '/MaxLux-perfumes/',
  '/MaxLux-perfumes/index.html',
  '/MaxLux-perfumes/logo.jpg',
  '/MaxLux-perfumes/10ml.jpg',
  '/MaxLux-perfumes/20ml.jpg',
  '/MaxLux-perfumes/50ml.jpg'
];

self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cache => {
          if (cache !== CACHE_NAME) {
            return caches.delete(cache);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request);
    })
  );
});
