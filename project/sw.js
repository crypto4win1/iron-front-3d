/* Iron Front — v52: always-fresh worker. It keeps the app installable, but it
   never stores a response: every load asks the network for the newest build. */
const BUILD = 'v56';
const wipe = () => caches.keys().then(keys => Promise.all(keys.map(k => caches.delete(k)))).catch(() => {});

self.addEventListener('install', e => {
  e.waitUntil(wipe().then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(wipe()
    .then(() => self.clients.claim())
    .then(() => self.clients.matchAll({ type: 'window' }).then(cs => cs.forEach(c => { try { c.postMessage({ type: 'IF_UPDATED', build: BUILD }) } catch (_) {} })))
    .catch(() => {}));
});
self.addEventListener('message', e => { if (e.data && e.data.type === 'IF_SKIP') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  let u; try { u = new URL(r.url) } catch (_) { return }
  if (u.origin !== location.origin) return;
  /* network-only, no cache read and no cache write */
  e.respondWith(
    fetch(new Request(r, { cache: 'no-store', credentials: r.credentials })).catch(() =>
      new Response('لا يوجد اتصال بالإنترنت — أعد المحاولة / No connection, retry', {
        status: 503, headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' }
      }))
  );
});
