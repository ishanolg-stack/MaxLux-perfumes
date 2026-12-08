const CACHE_NAME = 'max-noir-v1';
const urlsToCache = [
  '/MaxAuro26/',
  '/MaxAuro26/index.html',
  '/MaxAuro26/logo.jpg'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request);
    })
  );
});
