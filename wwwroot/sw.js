// Lets the installed app open without a connection. Always tries the network first, so updates show straight away.
// Only public files are kept. Account pages and /api answers are never stored on the device.
const CACHE = 'emaswati-v1', HOME = './';
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.add(HOME))); self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('emaswati-') && x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url), base = new URL('./', self.location).pathname;
  if (r.method !== 'GET' || u.origin !== location.origin) return;
  const isHome = r.mode === 'navigate' && u.pathname === base, isFile = u.pathname.startsWith(base + 'app/') || u.pathname.startsWith(base + 'img/');
  if (r.mode !== 'navigate' && !isFile) return;
  e.respondWith(fetch(r).then(res => {
    if (res.ok && (isHome || isFile)) { const copy = res.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(isHome ? HOME : u.pathname, copy))); }
    return res;
  }).catch(async () => (await caches.match(isFile ? u.pathname : HOME)) || Response.error()));
});
