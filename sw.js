const CACHE_NAME = 'petualangan-pulau-3d-v1';
const ASSETS_TO_CACHE = [
  '/',
  '/index.html',
  '/three.module.js',
  '/GLTFLoader.js',
  '/manifest.json',
  '/hero.glb',
  '/kastil.glb',
  '/icon-192.png',
  '/icon-512.png'
];

// 1. Tahap Instalasi: Simpan semua file game ke penyimpanan lokal HP
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
  self.skipWaiting();
});

// 2. Tahap Aktivasi: Bersihkan cache versi lama jika ada pembaruan
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

// 3. Tahap Fetch: Ambil file dari internet dulu, jika offline ambil dari cache
self.addEventListener('fetch', (event) => {
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        const resClone = response.clone();
        caches.open(CACHE_NAME).then((cache) => {
          if (event.request.method === 'GET' && event.request.url.startsWith('http')) {
            cache.put(event.request, resClone);
          }
        });
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
