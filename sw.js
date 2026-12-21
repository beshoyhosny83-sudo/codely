/* Codely service worker: real offline for the app shell, the fonts and any runtime the learner has used. */
const V = 'codely-v6';
const CORE = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "pwa/apple-touch-icon.png",
  "pwa/icon-192.png",
  "pwa/icon-512.png",
  "pwa/icon-maskable-512.png",
  "vendor/fonts/JetBrainsMono-400-latin.woff2",
  "vendor/fonts/JetBrainsMono-500-latin.woff2",
  "vendor/fonts/Tajawal-400-arabic.woff2",
  "vendor/fonts/Tajawal-400-latin.woff2",
  "vendor/fonts/Tajawal-500-arabic.woff2",
  "vendor/fonts/Tajawal-500-latin.woff2",
  "vendor/fonts/Tajawal-700-arabic.woff2",
  "vendor/fonts/Tajawal-700-latin.woff2",
  "vendor/fonts/Tajawal-800-arabic.woff2",
  "vendor/fonts/Tajawal-800-latin.woff2"
];

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const c = await caches.open(V);
    await Promise.all(CORE.map((u) => c.add(new Request(u, {cache: 'reload'})).catch(() => {})));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k !== V).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', (e) => {
  const d = e.data || {};
  if (d.type === 'cache' && Array.isArray(d.urls)) {
    e.waitUntil((async () => {
      try {
        const c = await caches.open(V);
        await c.addAll(d.urls);
      } catch (err) {}
      if (e.ports && e.ports[0]) e.ports[0].postMessage('ok');
    })());
  }
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;

  if (req.mode === 'navigate') {
    e.respondWith((async () => {
      try {
        const fresh = await fetch(req, {cache: 'no-store'});
        const c = await caches.open(V);
        c.put('index.html', fresh.clone());
        return fresh;
      } catch (err) {
        const c = await caches.open(V);
        return (await c.match('index.html')) || (await c.match('./')) || Response.error();
      }
    })());
    return;
  }

  e.respondWith((async () => {
    const c = await caches.open(V);
    const hit = await c.match(req);
    if (hit) return hit;
    try {
      const res = await fetch(req);
      if (res && res.ok) c.put(req, res.clone());
      return res;
    } catch (err) {
      return hit || Response.error();
    }
  })());
});
