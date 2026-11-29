/* Iron Front — installable app shell (network-first for code, cache fallback offline) */
const CACHE = 'if-shell-v26';
const SHELL = ['./', './index.html', './css/style.css', './js/game.js', './js/three.min.js', './js/mp.js', './js/assets2d.js', './sprites.json', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).catch(() => {}).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  let u; try { u = new URL(r.url) } catch (_) { return }
  if (u.origin !== location.origin) return;
  const fresh = r.mode === 'navigate' || /\.(js|css|webmanifest|json)$/.test(u.pathname) || u.pathname === '/' || u.pathname.endsWith('/');
  const put = x => { if (x && x.ok) { const c = x.clone(); caches.open(CACHE).then(q => q.put(r, c)).catch(() => {}) } return x };
  if (fresh) {
    e.respondWith(fetch(r).then(put).catch(() => caches.match(r).then(x => x || (r.mode === 'navigate' ? caches.match('./index.html') : undefined))));
    return;
  }
  e.respondWith(caches.match(r).then(hit => hit || fetch(r).then(put).catch(() => undefined)));
});
