const CACHE_NAME = 'planeja-inclusao-v1';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './manifest.json',
  // O Tailwind é externo, então o app tentará buscá-lo se tiver internet.
  // Se estiver offline, ele usará o que estiver em cache se o navegador já tiver baixado.
  'https://cdn.tailwindcss.com', 
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css'
];

// Instalação do Service Worker
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('[Service Worker] Caching files');
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
});

// Interceptar requisições (Offline First)
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      // Retorna do cache se existir, senão busca na rede
      return response || fetch(event.request);
    })
  );
});