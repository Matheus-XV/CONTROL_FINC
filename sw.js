const CACHE_NAME = 'financas-app-v3'; // Versão atualizada para v3
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon.png'
];

// Instalação: Guarda os novos ficheiros no cache
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    })
  );
  self.skipWaiting(); 
});

// Ativação: Limpa caches antigos (v1, v2, etc)
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key); 
          }
        })
      );
    })
  );
  self.clients.claim();
});

// Fetch: Serve o conteúdo do cache ou busca na rede
self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((response) => {
      return response || fetch(e.request);
    })
  );
});