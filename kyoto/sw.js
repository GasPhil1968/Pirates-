// Offline-Speicher für „Die achte Schale von Kyōto“. tools/build.py setzt Version und Dateiliste.
var VERSION = 'kyoto-2.1.1-77f9acc2';
var DATEIEN = ["./", "./index.html", "./manifest.webmanifest", "./icon-180.png", "./icon-192.png", "./icon-512.png", "./css/spiel.css", "./css/stil.css", "./js/besetzung.js", "./js/beweisbuch.js", "./js/bildnis_svg.js", "./js/bildnisse.js", "./js/dinge_bild.js", "./js/fassung.js", "./js/figuren.js", "./js/film.js", "./js/kampf.js", "./js/kern.js", "./js/leben.js", "./js/motor.js", "./js/nahansicht.js", "./js/oberflaeche.js", "./js/orte_bau.js", "./js/orte_kamigyo.js", "./js/orte_shimogyo.js", "./js/orte_ufer_masuya.js", "./js/start.js", "./js/titelbild.js", "./js/ton.js", "./js/welt.js", "./js/inhalt/ablauf.js", "./js/inhalt/akt1.js", "./js/inhalt/akt2.js", "./js/inhalt/akt3.js", "./js/inhalt/akt4.js", "./js/inhalt/akt5.js", "./js/inhalt/beweise.js", "./js/inhalt/dinge.js", "./js/inhalt/duelle.js", "./js/inhalt/filme.js", "./js/inhalt/kaempfe.js", "./js/inhalt/raetsel.js", "./js/inhalt/raetsel2.js", "./fonts/atkinson-400-latin.woff2", "./fonts/atkinson-400-latinext.woff2", "./fonts/atkinson-700-latin.woff2", "./fonts/atkinson-700-latinext.woff2", "./fonts/zen-old-mincho-kanji-0.woff2", "./fonts/zen-old-mincho-kanji-1.woff2", "./fonts/zen-old-mincho-kanji-2.woff2", "./fonts/zen-old-mincho-kanji-3.woff2", "./fonts/zen-old-mincho-kanji-4.woff2", "./fonts/zen-old-mincho-kanji-5.woff2", "./fonts/zen-old-mincho-kanji-6.woff2", "./fonts/zen-old-mincho-kanji-7.woff2", "./fonts/zen-old-mincho-kanji-8.woff2", "./fonts/zen-old-mincho-kanji-9.woff2", "./fonts/zen-old-mincho-kanji-kyo.woff2", "./fonts/zen-old-mincho-kanji-to.woff2", "./fonts/zen-old-mincho-latin-600-normal.woff2", "./fonts/zen-old-mincho-latin-900-normal.woff2", "./fonts/zen-old-mincho-latin-ext-600-normal.woff2", "./fonts/zen-old-mincho-latin-ext-900-normal.woff2"];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(DATEIEN.map(function (u) { return new Request(u, { cache: 'reload' }); })); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); })); })
    .then(function () { return self.clients.claim(); }).then(meldeBereit));
});
function meldeBereit() {
  return caches.open(VERSION).then(function (c) { return c.keys(); }).then(function (ks) {
    if (ks.length < DATEIEN.length) return;
    return self.clients.matchAll({ includeUncontrolled: true }).then(function (cl) { cl.forEach(function (x) { x.postMessage('offline-bereit'); }); });
  });
}
self.addEventListener('message', function (e) { if (e.data === 'pruefen') e.waitUntil(meldeBereit()); });
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(function (t) {
    return t || fetch(e.request).catch(function () { if (e.request.mode === 'navigate') return caches.match('./index.html'); });
  }));
});
