const CACHE_NAME = 'nettrace-forensic-pwa-v2';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon.svg',
  './fonts/plus-jakarta-sans-latin.woff2',
  './fonts/jetbrains-mono-latin.woff2'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  // Ne pas mettre en cache les appels API temps réel (DoH, GeoIP, crt.sh)
  if (
    url.hostname.includes('dns.google') ||
    url.hostname.includes('ipwho.is') ||
    url.hostname.includes('crt.sh')
  ) {
    event.respondWith(fetch(event.request));
    return;
  }

  // Stratégie Cache-First avec mise à jour réseau pour l'interface et les librairies
  event.respondWith(
    caches.match(event.request).then((cached) => {
      const fetchPromise = fetch(event.request)
        .then((networkRes) => {
          if (networkRes && networkRes.status === 200 && event.request.method === 'GET') {
            const clone = networkRes.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return networkRes;
        })
        .catch(() => cached);
      return cached || fetchPromise;
    })
  );
});
