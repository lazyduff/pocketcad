// PocketCAD offline cache. Version changes on every build so phones pick up updates.
const V = 'pocketcad-20261210213324';
const FILES = ["./", "./app.js", "./apple-touch-icon.png", "./chunk-5PO2TSZP.js", "./chunk-6IHOOFAW.js", "./chunk-ZDEHW7E5.js", "./dwg-engine.1.bin", "./dwg-engine.2.bin", "./dwg-engine.3.bin", "./icon-192.png", "./icon-512.png", "./index.html", "./libredwg-web-SJFTQ6GU.js", "./manifest.webmanifest", "./maskable-192.png", "./maskable-512.png", "./pdf.worker.min.js", "./pdfmod-PCN2A7EJ.js", "./pdfout-IUANENNE.js"];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request).then(res => {
    if (res.ok) { const cp = res.clone(); caches.open(V).then(c => c.put(e.request, cp)); }
    return res;
  }).catch(() => e.request.mode === 'navigate' ? caches.match('./index.html') : Response.error())));
});
