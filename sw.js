/* حكاية كل يوم — service worker
   شبكة أولاً للصفحات، وكاش للصور والصوت، ومسح النسخ القديمة عند التحديث */
const V = 'hekaya-2026-12-08-13';

self.addEventListener('install', () => { self.skipWaiting(); });

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== V).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', e => {
  if (e.data && e.data.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;

  if (req.mode === 'navigate') {
    e.respondWith((async () => {
      try {
        const fresh = await fetch(req, { cache: 'reload' });
        const c = await caches.open(V); c.put(req, fresh.clone());
        return fresh;
      } catch (_) {
        const c = await caches.open(V);
        return (await c.match(req)) || (await c.match('index.html')) || Response.error();
      }
    })());
    return;
  }

  e.respondWith((async () => {
    const c = await caches.open(V);
    const hit = await c.match(req);
    if (hit) {
      fetch(req).then(r => { if (r.ok) c.put(req, r.clone()); }).catch(() => {});
      return hit;
    }
    const r = await fetch(req);
    if (r.ok) c.put(req, r.clone());
    return r;
  })());
});
