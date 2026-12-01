#!/usr/bin/env python3
"""Baut die auslieferbare Fassung: setzt die Fassungsnummer, erzeugt sw.js mit allen Dateien und einer
Inhalts-Prüfsumme und packt ein Netlify-ZIP (index.html im Wurzelverzeichnis) sowie ein Quell-ZIP.
Aufruf: python3 tools/build.py [fassung]"""
import hashlib, os, sys, zipfile, datetime, json

WURZEL = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FASSUNG = sys.argv[1] if len(sys.argv) > 1 else '1.5.0'
SPIEL = ['index.html', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'css/spiel.css', 'css/stil.css']
for d in ['js', 'js/inhalt', 'fonts']:
    for f in sorted(os.listdir(os.path.join(WURZEL, d))):
        p = d + '/' + f
        if os.path.isfile(os.path.join(WURZEL, p)) and (f.endswith('.js') or f.endswith('.woff2')):
            SPIEL.append(p)

# Fassung in start.js setzen
p = os.path.join(WURZEL, 'js/fassung.js')
stand = datetime.date.today().isoformat()
open(p, 'w', encoding='utf-8').write("/* fassung.js — wird von tools/build.py geschrieben */\nwindow.K = window.K || {}; K.VERSION = '%s'; K.STAND = '%s';\n" % (FASSUNG, stand))
if 'js/fassung.js' not in SPIEL:
    SPIEL.append('js/fassung.js')

h = hashlib.sha256()
for f in SPIEL:
    h.update(open(os.path.join(WURZEL, f), 'rb').read())
pruef = h.hexdigest()[:8]
sw = """// Offline-Speicher für „Die achte Schale von Kyōto“. tools/build.py setzt Version und Dateiliste.
var VERSION = 'kyoto-%s-%s';
var DATEIEN = %s;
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
""" % (FASSUNG, pruef, json.dumps(['./'] + ['./' + f for f in SPIEL], ensure_ascii=False))
open(os.path.join(WURZEL, 'sw.js'), 'w', encoding='utf-8').write(sw)

dist = os.path.join(os.path.dirname(WURZEL), 'dist')
os.makedirs(dist, exist_ok=True)
netlify = os.path.join(dist, 'Achte_Schale_Kyoto_netlify.zip')
with zipfile.ZipFile(netlify, 'w', zipfile.ZIP_DEFLATED) as z:
    for f in SPIEL + ['sw.js']:
        z.write(os.path.join(WURZEL, f), f)
    z.write(os.path.join(WURZEL, 'docs/LIESMICH.txt'), 'LIESMICH.txt')
quelle = os.path.join(dist, 'Achte_Schale_Kyoto_Quellstand.zip')
with zipfile.ZipFile(quelle, 'w', zipfile.ZIP_DEFLATED) as z:
    for wurzel, dirs, files in os.walk(WURZEL):
        dirs[:] = [d for d in dirs if d not in ('node_modules', '.git')]
        for f in files:
            voll = os.path.join(wurzel, f)
            z.write(voll, os.path.join('kyoto', os.path.relpath(voll, WURZEL)))
print('Fassung', FASSUNG, 'Prüfsumme', pruef, '·', len(SPIEL) + 1, 'Dateien')
print(netlify, os.path.getsize(netlify) // 1024, 'KB')
print(quelle, os.path.getsize(quelle) // 1024, 'KB')
