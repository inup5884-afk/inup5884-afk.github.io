// Populated by scripts/generate-precache.mjs after the Vite build.
const VERSION = 'test-057be3e79da5098d';
const PRECACHE = ["./alpine.webp","./assets/barlow-condensed-latin-800-italic-B5BpsPSY.woff","./assets/barlow-condensed-latin-800-italic-Cnej2eWp.woff2","./assets/index-D3aTxRbR.js","./assets/index-DamkdvRw.css","./assets/orbitron-latin-900-normal-BbJatbhp.woff","./assets/orbitron-latin-900-normal-DrIi7unX.woff2","./assets/rajdhani-latin-700-normal-BPDUZo87.woff2","./assets/rajdhani-latin-700-normal-e0Uj8ZlN.woff","./bay.webp","./cars/asagiri-mask.webp","./cars/asagiri.bin","./cars/asagiri.webp","./cars/kurogane-mask.webp","./cars/kurogane.bin","./cars/kurogane.webp","./cars/kusabi-mask.webp","./cars/kusabi.bin","./cars/kusabi.webp","./cars/tamaki-mask.webp","./cars/tamaki.bin","./cars/tamaki.webp","./cars/yako-mask.webp","./cars/yako.bin","./cars/yako.webp","./cedar.webp","./comic/after.webp","./comic/bay.webp","./comic/cast.webp","./comic/crew.webp","./comic/detail.webp","./comic/flag.webp","./comic/motion.webp","./comic/pass.webp","./comic/pit.webp","./dusk.webp","./harbor.webp","./icons/icon-192.png","./icons/icon-512.png","./index.html","./licenses.txt","./manifest.webmanifest","./midnight.webp","./panels/anzu.webp","./panels/hakurei.webp","./panels/homura.webp","./panels/kagero.webp","./panels/raijin.webp","./panels/shiden.webp","./panels/wakaba.webp","./panels/yoimi.webp","./previews/aerolithe.webp","./previews/akari.webp","./previews/altair.webp","./previews/anzu.webp","./previews/asagiri.webp","./previews/astra.webp","./previews/blitzen.webp","./previews/blower.webp","./previews/enrai.webp","./previews/firebird.webp","./previews/fuji.webp","./previews/guren.webp","./previews/hakurei.webp","./previews/halo.webp","./previews/hayate.webp","./previews/homura.webp","./previews/hpx.webp","./previews/ibuki.webp","./previews/kagero.webp","./previews/kiri.webp","./previews/kurogane.webp","./previews/kusabi.webp","./previews/lumen.webp","./previews/marzal.webp","./previews/momo.webp","./previews/nagi.webp","./previews/reika.webp","./previews/rx500.webp","./previews/s76.webp","./previews/seto.webp","./previews/shiden.webp","./previews/sora.webp","./previews/ssk.webp","./previews/t35.webp","./previews/tamaki.webp","./previews/tsuki.webp","./previews/wakaba.webp","./previews/yako.webp","./previews/yoimi.webp","./previews/zenith.webp","./title.webp","./works.webp","./workshop.webp"];
const CACHE = `nr400-playtest-${VERSION}`;
const BASE = new URL('./', self.registration.scope);

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(PRECACHE.map(path => new URL(path, BASE).href))));
  self.skipWaiting();
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith('nr400-playtest-') && key !== CACHE).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== BASE.origin || !url.pathname.startsWith(BASE.pathname)) return;
  if (event.request.mode === 'navigate') {
    event.respondWith(fetch(event.request).catch(() => caches.match(new URL('index.html', BASE).href)));
    return;
  }
  event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request)));
});
