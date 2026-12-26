// RostoNoCanto — cache do app para abrir offline depois de instalado.
const CACHE = 'rostonocanto-v8.3';
const FILES = ['./', './index.html', './manifest.webmanifest', './logo.svg'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  // Lib do desfoque de fundo (MediaPipe): guarda na primeira vez que baixar,
  // para o efeito funcionar offline nas próximas. Só guarda resposta boa:
  // guardar um erro (404/5xx) envenenava o cache e o desfoque nunca mais
  // carregava, mesmo com internet.
  if (e.request.url.includes('@mediapipe/selfie_segmentation')) {
    e.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const hit = await cache.match(e.request);
      if (hit && hit.ok) return hit;
      if (hit) await cache.delete(e.request);
      const res = await fetch(e.request);
      if (res.ok) cache.put(e.request, res.clone()).catch(() => {});
      return res;
    })());
    return;
  }
  e.respondWith(
    fetch(e.request)
      .then(res => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
