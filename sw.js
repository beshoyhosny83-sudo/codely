/* Codely service worker: real offline for the app shell, the fonts and any runtime the learner has used. */
const V = 'codely-v7';
const putting = new Set();
const CORE = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "logo/signature-header-gold.svg",
  "logo/mark-gold.svg",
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

async function putFull(c, req, res){
  try{
    const buf = await res.clone().arrayBuffer();
    const h = new Headers(res.headers);
    h.delete('content-encoding');
    h.delete('content-length');
    await c.put(req, new Response(buf, {status: res.status, statusText: res.statusText, headers: h}));
  }catch(e){}
}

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
    e.waitUntil(caches.open(V).then((c) => c.addAll(d.urls)).catch(() => {}));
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
        putFull(c, 'index.html', fresh);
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
    /* never serve an entry that is still being written: a half-stored 10 MB runtime
       is what breaks the Python load */
    if (!putting.has(req.url)) {
      const hit = await c.match(req);
      if (hit) return hit;
    }
    try {
      const res = await fetch(req);
      if (res && res.ok) {
        putting.add(req.url);
        putFull(c, req, res).finally(() => putting.delete(req.url));
      }
      return res;
    } catch (err) {
      const hit = await c.match(req);
      return hit || Response.error();
    }
  })());
});
