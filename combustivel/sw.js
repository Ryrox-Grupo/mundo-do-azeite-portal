// Registo de Combustível: funciona sem rede depois da primeira abertura.
const C = 'combustivel-v1';
const BASE = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './img/logo-agro-neg.png', './img/logo-crew-neg.png', './img/logo-grupo-neg.png', './img/logo-grupo-vertical-neg.png', './img/logo-grupo-vertical.png', './img/logo-industria-neg.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(BASE))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  const guardar = r => { const c2 = r.clone(); caches.open(C).then(c => c.put(e.request, c2)); return r; };
  if (u.origin === location.origin) {
    e.respondWith(fetch(e.request).then(guardar).catch(() => caches.match(e.request, { ignoreSearch: true })));
  } else if (u.hostname === 'cdn.jsdelivr.net' || u.hostname.endsWith('gstatic.com') || u.hostname === 'fonts.googleapis.com' || u.hostname.endsWith('projectnaptha.com')) {
    e.respondWith(caches.match(e.request).then(m => m || fetch(e.request).then(guardar)));
  }
});
