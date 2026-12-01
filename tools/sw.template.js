// Learnify service worker: one SW for the hub and both worlds. Network-first for app files, cache-first for CDN runtimes.
const V = 'learnify-__VERSION__';
const SHELL = ['./', 'index.html', 'qbank.js', 'cards.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'shukr/', 'shukr/index.html', 'code/', 'code/index.html', 'husband/', 'husband/index.html', 'husband/css/style.css?v=2', 'husband/js/content-a.js?v=2', 'husband/js/content-b.js?v=2', 'husband/js/content-c.js?v=2', 'husband/js/app.js?v=2'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V && k !== 'learnify-cdn').map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  if (u.hostname === 'cdn.jsdelivr.net' || (u.hostname === 'www.themealdb.com' && u.pathname.startsWith('/images/'))) {
    e.respondWith(caches.open('learnify-cdn').then(c => c.match(e.request).then(r => r || fetch(e.request).then(res => { if (res.ok) c.put(e.request, res.clone()); return res; }))));
    return;
  }
  if (u.origin !== location.origin) return; // Supabase API calls are never cached
  e.respondWith(fetch(e.request).then(res => { const cl = res.clone(); caches.open(V).then(c => c.put(e.request, cl)); return res; })
    .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('index.html'))));
});
