// Offline: sparar sidans filer i telefonen. Ändra VERSION när du ändrat något.
const VERSION = 'bandtraning-v2';
const FILES = ['./', 'index.html', 'style.css', 'data.js', 'engine.js', 'app.js', 'manifest.webmanifest', 'icon.svg', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'bilder/bild-01.webp', 'bilder/bild-02.webp', 'bilder/bild-03.webp', 'bilder/bild-04.webp', 'bilder/bild-05.webp', 'bilder/bild-06.webp', 'bilder/bild-07.webp', 'bilder/bild-08.webp', 'bilder/bild-09.webp', 'bilder/bild-10.webp', 'bilder/bild-11.webp', 'bilder/bild-12.webp', 'bilder/bild-13.webp', 'bilder/bild-14.webp', 'bilder/bild-15.webp', 'bilder/bild-16.webp', 'bilder/bild-17.webp', 'bilder/bild-18.webp'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => {
    const net = fetch(e.request).then(r => { if (r && (r.ok || r.type === 'opaque')) { const c = r.clone(); caches.open(VERSION).then(x => x.put(e.request, c)); } return r; }).catch(() => hit);
    return hit || net;
  }));
});
