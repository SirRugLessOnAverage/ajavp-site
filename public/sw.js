// AJAVP - Service Worker (PWA)
// Versão do Cache
const CACHE_NAME = 'ajavp-pwa-v30';

// Recursos essenciais para pré-cache (App Shell - Next.js App Router)
const PRECACHE_ASSETS = [
  '/',
  '/favicon.ico',
  '/jif',
  '/jif/futsal',
  '/jif/classificacao',
  '/modalidades',
  '/associacao',
  '/patrocinadores',
  '/multimedia',
  '/contactos',
  '/acessibilidade',
  '/manifest.webmanifest',
  '/assets/css/a11y.css',
  '/assets/js/a11y.js',
  '/assets/js/pwa.js',
  '/assets/images/logo.webp',
  '/assets/images/logo_white.webp',
  '/assets/images/hero-amalgama.webp',
  '/assets/images/jif/hero-portal-jif.webp',
  '/assets/images/jif/hero-classificacao-jif.webp',
  '/assets/images/jif/jif-atletas-medalhas.webp',
  '/assets/images/jif/jif-fairplay-equipa.webp',
  '/assets/images/jif/jif-medalha-individual.webp',
  '/assets/images/futsal/hero-futsal-ajavp.webp',
  '/assets/icons/icon-192.png',
  '/assets/icons/icon-512.png',
  '/assets/icons/apple-touch-icon.png',
  '/assets/icons/icon-maskable-512.png',
  '/assets/icons/favicon-32.png'
];

// Instalação do Service Worker & Pre-cache
self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return Promise.allSettled(
        PRECACHE_ASSETS.map((url) =>
          cache.add(url).catch((err) => console.warn(`[SW] Falha ao pre-carregar ${url}:`, err))
        )
      );
    })
  );
});

// Ativação e Limpeza de caches antigas
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            console.log(`[SW] A remover cache antiga: ${cacheName}`);
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Interceção de pedidos de rede (Fetch)
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Ignorar pedidos que não sejam GET, externos ou payloads dinâmicos RSC do Next.js App Router
  if (
    request.method !== 'GET' ||
    !url.protocol.startsWith('http') ||
    url.origin !== self.location.origin ||
    url.searchParams.has('_rsc') ||
    request.headers.get('RSC') === '1' ||
    url.pathname.startsWith('/_next/data/')
  ) {
    return;
  }

  // 1. Pedidos de Navegação (Páginas HTML) e Scripts/CSS locais: Estratégia Network First
  if (
    request.mode === 'navigate' ||
    url.pathname.startsWith('/assets/js/') ||
    url.pathname.startsWith('/assets/css/')
  ) {
    event.respondWith(
      fetch(request, { cache: 'no-cache' })
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const responseClone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, responseClone));
          }
          return networkResponse;
        })
        .catch(async () => {
          const cachedResponse = await caches.match(request, { ignoreSearch: true });
          if (cachedResponse) {
            return cachedResponse;
          }
          if (request.mode === 'navigate') {
            return caches.match('/');
          }
        })
    );
    return;
  }

  // 2. Pedidos de API (ex: /api/instagram): Network First com Cache Fallback
  if (url.pathname.startsWith('/api/')) {
    event.respondWith(
      fetch(request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const responseClone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, responseClone));
          }
          return networkResponse;
        })
        .catch(() => caches.match(request))
    );
    return;
  }

  // 3. Recursos Estáticos (Imagens, Ícones, Fontes): Stale-While-Revalidate
  event.respondWith(
    caches.match(request).then((cachedResponse) => {
      const fetchPromise = fetch(request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const responseClone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, responseClone));
          }
          return networkResponse;
        })
        .catch(() => {});

      return cachedResponse || fetchPromise;
    })
  );
});

// =============================================================
// GESTÃO DE NOTIFICAÇÕES PUSH (WEB PUSH)
// =============================================================
self.addEventListener('push', (event) => {
  let data = {};
  try {
    data = event.data ? event.data.json() : {};
  } catch (e) {
    data = { title: 'AJAVP', body: event.data ? event.data.text() : 'Nova notificação da AJAVP' };
  }

  const title = data.title || 'AJAVP • Convocatória / Alerta';
  const options = {
    body: data.body || 'Tens uma nova informação oficial da AJAVP.',
    icon: '/assets/icons/icon-192.png',
    badge: '/assets/icons/icon-192.png',
    vibrate: [200, 100, 200],
    tag: data.tag || 'ajavp-notification',
    renotify: true,
    data: {
      url: data.url || '/'
    }
  };

  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const targetUrl = event.notification.data?.url || '/';

  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((windowClients) => {
      for (const client of windowClients) {
        if ('focus' in client) {
          client.navigate(targetUrl);
          return client.focus();
        }
      }
      if (clients.openWindow) {
        return clients.openWindow(targetUrl);
      }
    })
  );
});
