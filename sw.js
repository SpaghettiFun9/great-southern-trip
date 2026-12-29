// Saves the whole site on the phone so it opens with no signal.
// Change VERSION whenever any file below changes, or phones keep the old copy.
const VERSION = '459c2903a0';
const CACHE = 'gsrt-' + VERSION;
const FILES = [
  "index.html",
  "app.css",
  "app.js",
  "data.js",
  "map.js",
  "mapdata.js",
  "manifest.webmanifest",
  "fonts/overpass-latin-wght-normal.woff2",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/maskable-512.png",
  "icons/apple-touch-icon.png"
];
const fill = async () => (await caches.open(CACHE)).addAll(FILES.map(f => new Request(f, { cache: 'reload' })));

self.addEventListener('install', e => e.waitUntil(fill()));
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('gsrt-') && k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('message', e => {
  if (e.data === 'skip') self.skipWaiting();
  if (e.data === 'refill') e.waitUntil(fill().catch(() => {}));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || !u.href.startsWith(self.registration.scope)) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    const hit = await c.match(e.request.mode === 'navigate' ? 'index.html' : e.request, { ignoreSearch: true });
    return hit || fetch(e.request);
  })());
});
