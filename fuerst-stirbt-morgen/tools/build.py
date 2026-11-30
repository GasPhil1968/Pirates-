#!/usr/bin/env python3
"""Baut die auslieferbare Fassung: Version setzen, sw.js mit allen Dateien und Prüfsumme erzeugen,
Netlify-ZIP (index.html in der Wurzel) und Quellstand-ZIP schreiben."""
import hashlib, os, zipfile, datetime, json, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
GAME = os.path.join(ROOT, 'game'); DIST = os.path.join(ROOT, 'dist')
VERSION = sys.argv[1] if len(sys.argv) > 1 else '1.0.0'
os.makedirs(DIST, exist_ok=True)
stand = datetime.date.today().strftime('%d.%m.%Y')
with open(os.path.join(GAME, 'js', 'version.js'), 'w', encoding='utf-8') as f:
    f.write('/* version.js — von tools/build.py erzeugt */\nwindow.FS = window.FS || {}; FS.VERSION = %s;\n' % json.dumps(VERSION + ' · ' + stand))
files = []
for d, _, fs in os.walk(GAME):
    for n in sorted(fs):
        p = os.path.relpath(os.path.join(d, n), GAME).replace(os.sep, '/')
        if p == 'sw.js': continue
        files.append(p)
files.sort()
h = hashlib.sha256()
for p in files:
    with open(os.path.join(GAME, p), 'rb') as f: h.update(p.encode()); h.update(f.read())
digest = h.hexdigest()[:10]
liste = ['./'] + ['./' + p for p in files]
sw = """/* sw.js — Offline-Speicher für „Der Fürst stirbt erst morgen“. Von tools/build.py erzeugt.
   Neue Fassung = neuer Cache-Name; alte Caches werden beim Aktivieren gelöscht. */
var CACHE = 'fsm-%s-%s';
var DATEIEN = %s;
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
""" % (VERSION, digest, json.dumps(liste, indent=0))
with open(os.path.join(GAME, 'sw.js'), 'w', encoding='utf-8') as f: f.write(sw)
net = os.path.join(DIST, 'Der_Fuerst_stirbt_erst_morgen_netlify.zip')
with zipfile.ZipFile(net, 'w', zipfile.ZIP_DEFLATED) as z:
    for p in files + ['sw.js']: z.write(os.path.join(GAME, p), p)
    z.write(os.path.join(ROOT, 'docs', 'LIESMICH.txt'), 'LIESMICH.txt')
src = os.path.join(DIST, 'Der_Fuerst_stirbt_erst_morgen_Quellstand.zip')
with zipfile.ZipFile(src, 'w', zipfile.ZIP_DEFLATED) as z:
    for d, _, fs in os.walk(ROOT):
        if os.path.relpath(d, ROOT).split(os.sep)[0] in ('dist', 'node_modules'): continue
        for n in fs:
            full = os.path.join(d, n); z.write(full, os.path.join('der-fuerst-stirbt-erst-morgen', os.path.relpath(full, ROOT)))
print('Fassung', VERSION, digest, '-', len(files) + 1, 'Dateien')
print(net, os.path.getsize(net) // 1024, 'KB'); print(src, os.path.getsize(src) // 1024, 'KB')
