/* Chef Khaled Abu Sultan PWA service worker */
const CACHE_NAME = 'abusultan-v15';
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
  './offers.html',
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
      : url.pathname.endsWith('/offers.html')
      ? './offers.html'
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

// Web Push: shows the notification even when the app is closed.
self.addEventListener('push', (event) => {
  let data = {};
  try {
    data = event.data ? event.data.json() : {};
  } catch {
    data = {};
  }

  event.waitUntil(
    (async () => {
      // 1) Always show the notification first, with a minimal fallback.
      try {
        await self.registration.showNotification(data.title || 'الشيف خالد أبو سلطان', {
          body: data.body || '',
          icon: './icons/icon-192.png',
          badge: './favicon.png',
          data: { url: data.url || './' },
        });
      } catch {
        try {
          await self.registration.showNotification('الشيف خالد أبو سلطان', {
            body: data.body || '',
          });
        } catch {
          // nothing else we can do
        }
      }

      // 2) Diagnostics must never affect the notification.
      try {
        const cache = await caches.open('abusultan-push-log');
        const keys = await cache.keys();
        if (keys.length >= 20) await cache.delete(keys[0]);
        await cache.put(
          new Request(`/push-log/${Date.now()}`),
          new Response(JSON.stringify(data), {
            headers: { 'Content-Type': 'application/json' },
          })
        );
      } catch {
        // ignore
      }

      try {
        const clients = await self.clients.matchAll({
          type: 'window',
          includeUncontrolled: true,
        });
        clients.forEach((client) => {
          try {
            client.postMessage({ type: 'push-received', data });
          } catch {
            // ignore a closed client
          }
        });
      } catch {
        // ignore
      }
    })()
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const url = (event.notification.data && event.notification.data.url) || './';
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
      for (const client of list) {
        if ('focus' in client) {
          client.navigate(url);
          return client.focus();
        }
      }
      return clients.openWindow(url);
    })
  );
});
