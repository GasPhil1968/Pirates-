/* main.js — Start, Service Worker, Testschnittstelle (nur Lesen: Positionen und Zustände für die Durchläufe). */
(function (FS) {
'use strict';
FS.VERSION = FS.VERSION || '1.0.0';
FS.UI.renderInv();
FS.G.toTitle();
FS.G.start();
if ('serviceWorker' in navigator && /^https?:/.test(location.protocol)) {
  navigator.serviceWorker.addEventListener('message', function (e) { if (e.data === 'offline-bereit') { FS.offlineReady = true; FS.UI.offline(); } });
  navigator.serviceWorker.register('sw.js').then(function (reg) {
    const ask = function () { if (navigator.serviceWorker.controller) navigator.serviceWorker.controller.postMessage('pruefen'); };
    if (navigator.serviceWorker.controller) ask(); navigator.serviceWorker.ready.then(function () { setTimeout(ask, 500); });
  }).catch(function () { });
}
// Testschnittstelle: liefert nur Positionen (Bildschirmanteile) und Zustände, verändert nichts.
window.FSDBG = {
  state: function () { const s = FS.G.state(); s.act = FS.GS.act; s.inv = FS.GS.inv.slice(); s.flags = Object.assign({}, FS.GS.flags); s.heart = Object.assign({}, FS.GS.heart); s.errors = FS.ERRORS.slice(); s.speaking = FS.UI.speaking(); s.dlg = FS.UI.dlgOpen(); s.modal = document.getElementById('modal').classList.contains('on'); s.wahl4 = FS.GS.wahl4; s.zeugnis = FS.GS.zeugnis; s.reis = FS.GS.reis; s.zeit = FS.GS.zeit; s.night = Object.assign({}, FS.GS.night); s.ending = FS.GS.ending; return s; },
  hot: function (id) { const h = FS.G.hotspots().filter(function (x) { return x.id === id; })[0]; if (!h) return null; const r = FS.G.hsRect(h); if (!r) return null; const cx = r[0] + r[2] / 2, cy = r[1] + r[3] / 2; const p = FS.G.toScreen(cx, Math.min(cy, 140)); return { fx: p[0], fy: p[1], rx: cx, ry: cy, name: FS.G.hsName(h) }; },
  hots: function () { return FS.G.hotspots().map(function (h) { return h.id; }); },
  ren: function () { const a = FS.ACTORS.ren; const p = FS.G.toScreen(a.x, a.y); return { x: a.x, y: a.y, fx: p[0], fy: p[1] }; },
  floor: function (x, y) { const p = FS.G.toScreen(x, y); return { fx: p[0], fy: p[1] }; }
};
})(FS);
