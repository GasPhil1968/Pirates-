/* sw.js — Offline-Speicher für „Der Fürst stirbt erst morgen“. Von tools/build.py erzeugt.
   Neue Fassung = neuer Cache-Name; alte Caches werden beim Aktivieren gelöscht. */
var CACHE = 'fsm-2.1.1-d4966af2b0';
var DATEIEN = [
"./",
"./css/game.css",
"./fonts/OFL-CormorantGaramond.txt",
"./fonts/OFL-ShipporiMincho.txt",
"./fonts/OFL.txt",
"./fonts/cormorantgaramond-500-italic-latin-ext.woff2",
"./fonts/cormorantgaramond-500-italic-latin.woff2",
"./fonts/cormorantgaramond-500-normal-latin-ext.woff2",
"./fonts/cormorantgaramond-500-normal-latin.woff2",
"./fonts/cormorantgaramond-600-normal-latin-ext.woff2",
"./fonts/cormorantgaramond-600-normal-latin.woff2",
"./fonts/shipporimincho-500-normal-latin-ext.woff2",
"./fonts/shipporimincho-500-normal-latin.woff2",
"./fonts/shipporimincho-700-kanji.woff2",
"./fonts/shipporimincho-700-normal-latin-ext.woff2",
"./fonts/shipporimincho-700-normal-latin.woff2",
"./icon-180.png",
"./icon-192.png",
"./icon-512.png",
"./index.html",
"./js/art/cast.js",
"./js/art/cineart.js",
"./js/art/icons.js",
"./js/art/portraits.js",
"./js/art/scenery.js",
"./js/art/world.js",
"./js/content/act1.js",
"./js/content/act2.js",
"./js/content/act3.js",
"./js/content/act4.js",
"./js/content/act5.js",
"./js/content/choreo.js",
"./js/content/cines.js",
"./js/content/districts.js",
"./js/content/endings.js",
"./js/content/fights.js",
"./js/content/fights2.js",
"./js/content/items.js",
"./js/content/notebook.js",
"./js/content/raetsel.js",
"./js/engine/audio.js",
"./js/engine/book.js",
"./js/engine/cine.js",
"./js/engine/engine.js",
"./js/engine/figure.js",
"./js/engine/main.js",
"./js/engine/pix.js",
"./js/engine/ui.js",
"./js/version.js",
"./manifest.webmanifest"
];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(DATEIEN.map(function (u) { return new Request(u, { cache: 'reload' }); })); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }).then(melde));
});
function melde() { return caches.open(CACHE).then(function (c) { return c.keys(); }).then(function (ks) { if (ks.length < DATEIEN.length) return; return self.clients.matchAll({ includeUncontrolled: true }).then(function (cl) { cl.forEach(function (x) { x.postMessage('offline-bereit'); }); }); }); }
self.addEventListener('message', function (e) { if (e.data === 'pruefen') e.waitUntil(melde()); });
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(function (t) { return t || fetch(e.request).catch(function () { if (e.request.mode === 'navigate') return caches.match('./index.html'); }); }));
});
