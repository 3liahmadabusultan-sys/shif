/* Chef Khaled Abu Sultan PWA service worker */
const CACHE_NAME = 'abusultan-v12';
const SHELL = [
  './',
  './index.html',
  './admin.html',
  './menu.html',
  './contact.html',
  './cart.html',
  './account.html',
  './app.html',
  './download.html',
  './track.html',
  './manifest.webmanifest',
  './logo.png',
  './favicon.png',
  './apple-touch-icon.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/maskable-192.png',
  './icons/maskable-512.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Always take the freshest manifest & service worker from the network.
  if (url.pathname.endsWith('/manifest.webmanifest') || url.pathname.endsWith('/sw.js')) return;

  // App pages: always try the network first, then fall back to the cached shell.
  if (request.mode === 'navigate') {
    const fallback = url.pathname.endsWith('/admin.html')
      ? './admin.html'
      : url.pathname.endsWith('/menu.html')
      ? './menu.html'
      : url.pathname.endsWith('/contact.html')
      ? './contact.html'
      : url.pathname.endsWith('/cart.html')
      ? './cart.html'
      : url.pathname.endsWith('/account.html')
      ? './account.html'
      : url.pathname.endsWith('/app.html')
      ? './app.html'
      : url.pathname.endsWith('/download.html')
      ? './download.html'
      : url.pathname.endsWith('/track.html')
      ? './track.html'
      : './index.html';
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(fallback, copy));
          return response;
        })
        .catch(() => caches.match(fallback))
    );
    return;
  }

  // Static assets: cache-first with a background network fill.
  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request).then((response) => {
        if (response.ok && (response.type === 'basic' || response.type === 'default')) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        }
        return response;
      });
    })
  );
});
