// Guarda una copia de cada archivo que se pide, para que CotaLab abra sin conexión.
// Primero intenta la red (así siempre se ve la última versión) y, si falla, usa la copia.
const CACHE = 'cotalab-v11';

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))),
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  // La página se pide siempre a la web, sin usar la copia que guarda el navegador por unos minutos.
  const opciones = event.request.mode === 'navigate' ? { cache: 'no-cache' } : {};
  event.respondWith(
    fetch(event.request, opciones)
      .then((response) => {
        const copy = response.clone();
        caches.open(CACHE).then((cache) => cache.put(event.request, copy));
        return response;
      })
      .catch(() => caches.match(event.request)),
  );
});
