/* film.js — Zwischensequenzen als Tuschebilder in der Art einer Bildrolle (Emaki): Jede Szene ist ein gemaltes Bild,
   über das die Kamera langsam fährt; dazu Textzeilen wie die Beischriften einer Rolle. Gemalt wird mit wenigen
   Mitteln: Lavierungen in Indigo und Anthrazit, Tuschesilhouetten, gebrochenes Weiß; warm ist nur Feuer und Laternenlicht.
   Antippen blättert weiter, „überspringen“ beendet die Sequenz. */
(function (K) {
'use strict';
const F = {}; K.Film = F;
K.FILME = {};
let el = null, cv = null, ctx = null, W = 0, H = 0, dpr = 1, lauf = false, film = null, si = 0, sStart = 0, aufl = null, korn = null, blende = 0, wechsel = 0, letzteT = 0;
// ------------------------------------------------------------ Malmittel
function zufall(s) { return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
const Z = {};
Z.zufall = zufall;
Z.himmel = function (c, w, h, stops) { const g = c.createLinearGradient(0, 0, 0, h); stops.forEach(function (s, i) { g.addColorStop(i / (stops.length - 1), s); }); c.fillStyle = g; c.fillRect(-w, -h, w * 3, h * 3); };
Z.berge = function (c, w, h, y, amp, farbe, seed) {
  const r = zufall(seed); c.fillStyle = farbe; c.beginPath(); c.moveTo(-w * 0.5, h * 1.5); let yy = y;
  for (let x = -w * 0.5; x <= w * 1.5; x += w / 50) { yy += (r() - 0.5) * amp * 0.4; yy = Math.max(y - amp, Math.min(y + amp * 0.3, yy)); c.lineTo(x, yy + Math.sin(x / w * 5 + seed) * amp * 0.25); }
  c.lineTo(w * 1.5, h * 1.5); c.closePath(); c.fill();
};
Z.dach = function (c, x, y, b, hh, farbe) {
  c.fillStyle = farbe; c.beginPath(); c.moveTo(x - b * 0.08, y + hh * 0.1); c.quadraticCurveTo(x + b * 0.1, y + hh * 0.05, x + b * 0.22, y - hh * 0.7);
  c.lineTo(x + b * 0.78, y - hh * 0.7); c.quadraticCurveTo(x + b * 0.9, y + hh * 0.05, x + b * 1.08, y + hh * 0.1); c.lineTo(x + b, y + hh * 0.25); c.lineTo(x, y + hh * 0.25); c.closePath(); c.fill();
};
Z.daecher = function (c, w, h, y, farbe, seed, gr) {
  const r = zufall(seed); c.fillStyle = farbe; c.fillRect(-w * 0.5, y + h * 0.012, w * 2, h); let x = -w * 0.5 - r() * 60;
  while (x < w * 1.5) { const b = w * (0.05 + r() * 0.06) * (gr || 1), hh = h * (0.025 + r() * 0.02) * (gr || 1); Z.dach(c, x, y - r() * h * 0.01, b, hh, farbe); x += b * (0.85 + r() * 0.3); }
};
Z.mond = function (c, x, y, r, a) { const g = c.createRadialGradient(x, y, r * 0.5, x, y, r * 4); g.addColorStop(0, 'rgba(214,224,236,' + (0.28 * (a || 1)) + ')'); g.addColorStop(1, 'rgba(214,224,236,0)'); c.fillStyle = g; c.fillRect(x - r * 4, y - r * 4, r * 8, r * 8); c.fillStyle = 'rgba(228,231,230,' + (a || 1) + ')'; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };
Z.nebel = function (c, w, h, t, y, a, tempo) { for (let i = 0; i < 3; i++) { const x = ((t * (tempo || 0.012) * (1 + i * 0.5)) % (w * 1.6)) - w * 0.3, yy = y + i * h * 0.04; const g = c.createRadialGradient(x, yy, 0, x, yy, w * 0.5); g.addColorStop(0, 'rgba(160,172,194,' + a + ')'); g.addColorStop(1, 'rgba(160,172,194,0)'); c.fillStyle = g; c.fillRect(x - w * 0.5, yy - h * 0.15, w, h * 0.3); } };
Z.regen = function (c, w, h, t, n, a) { const r = zufall(7); c.strokeStyle = 'rgba(200,208,220,' + (a || 0.2) + ')'; c.lineWidth = Math.max(1, w / 1400); c.beginPath(); for (let i = 0; i < (n || 120); i++) { const x = (r() * w * 1.2 - (t * 0.12) % (w * 0.2)) , y = (r() * h + t * (0.5 + r() * 0.4)) % (h * 1.1) - h * 0.05; c.moveTo(x, y); c.lineTo(x - w * 0.004, y + h * 0.03); } c.stroke(); };
Z.ahorn = function (c, w, h, t, n) { const r = zufall(31); for (let i = 0; i < (n || 18); i++) { const x = (r() * w * 1.2 + Math.sin(t / 900 + i) * w * 0.03 - t * 0.01 * (0.5 + r())) % (w * 1.2), y = (r() * h + t * 0.03 * (0.6 + r())) % h; c.save(); c.translate(x < 0 ? x + w * 1.2 : x, y); c.rotate(t / 700 + i); c.fillStyle = ['#8f3b2a', '#a8402c', '#7a3322', '#9a5a3c'][i % 4]; const s = w * 0.006; c.beginPath(); for (let k = 0; k < 5; k++) { const wi = k / 5 * Math.PI * 2; c.lineTo(Math.cos(wi) * s * 1.6, Math.sin(wi) * s * 1.6); c.lineTo(Math.cos(wi + 0.6) * s * 0.6, Math.sin(wi + 0.6) * s * 0.6); } c.fill(); c.restore(); } };
Z.flammen = function (c, x, y, b, hh, t) {
  for (let i = 0; i < 9; i++) {
    const fx = x + (i / 8 - 0.5) * b, fh = hh * (0.55 + 0.45 * Math.abs(Math.sin(t / 230 + i * 1.7))), fw = b * 0.16;
    const g = c.createLinearGradient(fx, y, fx, y - fh); g.addColorStop(0, 'rgba(230,140,60,.95)'); g.addColorStop(0.5, 'rgba(200,80,40,.75)'); g.addColorStop(1, 'rgba(120,40,30,0)');
    c.fillStyle = g; c.beginPath(); c.moveTo(fx - fw, y); c.quadraticCurveTo(fx - fw * 0.6 + Math.sin(t / 160 + i) * fw * 0.5, y - fh * 0.6, fx + Math.sin(t / 200 + i) * fw * 0.4, y - fh); c.quadraticCurveTo(fx + fw * 0.6, y - fh * 0.5, fx + fw, y); c.fill();
  }
  const s = c.createRadialGradient(x, y - hh * 0.4, 0, x, y - hh * 0.4, b * 1.4); s.addColorStop(0, 'rgba(230,140,70,.32)'); s.addColorStop(1, 'rgba(230,140,70,0)'); c.fillStyle = s; c.fillRect(x - b * 1.4, y - hh * 0.4 - b * 1.4, b * 2.8, b * 2.8);
};
Z.funken = function (c, x, y, b, t) { const r = zufall(3); c.fillStyle = 'rgba(240,180,110,.9)'; for (let i = 0; i < 26; i++) { const p = ((t / 1600 + r()) % 1), fx = x + (r() - 0.5) * b + Math.sin(t / 300 + i) * b * 0.1, fy = y - p * b * 1.6; c.globalAlpha = 1 - p; c.fillRect(fx, fy, Math.max(1.2, b * 0.008), Math.max(1.2, b * 0.008)); } c.globalAlpha = 1; };
Z.rauch = function (c, x, y, b, t, farbe) { for (let i = 0; i < 7; i++) { const p = ((t / 4200 + i / 7) % 1), rx = x + Math.sin(t / 1500 + i) * b * 0.25 + p * b * 0.4, ry = y - p * b * 1.8; c.globalAlpha = 0.16 * (1 - p); c.fillStyle = farbe || '#8a90a0'; c.beginPath(); c.arc(rx, ry, b * (0.12 + p * 0.45), 0, 7); c.fill(); } c.globalAlpha = 1; };
Z.laterne = function (c, x, y, s, t) { const f = 0.85 + Math.sin(t / 140) * 0.06 + Math.sin(t / 77) * 0.04; const g = c.createRadialGradient(x, y, 0, x, y, s * 7); g.addColorStop(0, 'rgba(232,163,90,' + (0.3 * f) + ')'); g.addColorStop(1, 'rgba(232,163,90,0)'); c.fillStyle = g; c.fillRect(x - s * 7, y - s * 7, s * 14, s * 14); c.fillStyle = '#d98a47'; c.beginPath(); c.ellipse(x, y, s * 0.8, s * 1.3, 0, 0, 7); c.fill(); c.fillStyle = 'rgba(255,222,160,' + (0.6 * f) + ')'; c.beginPath(); c.ellipse(x, y, s * 0.45, s * 0.9, 0, 0, 7); c.fill(); c.fillStyle = '#16130f'; c.fillRect(x - s * 0.55, y - s * 1.45, s * 1.1, s * 0.22); c.fillRect(x - s * 0.55, y + s * 1.25, s * 1.1, s * 0.22); };
// Tuschesilhouette einer Figur. o: { farbe, kasa, eboshi, zopf, frau, knien, arm: 'vor'|'hoch'|'schale', schwert, gebeugt }
Z.figur = function (c, x, y, s, o) {
  o = o || {}; c.save(); c.translate(x, y); if (o.links) c.scale(-1, 1);
  c.fillStyle = o.farbe || '#0b0c10';
  const kh = o.knien ? 0.55 : 1, g = o.gebeugt ? 0.12 : 0;
  // Gewand
  c.beginPath();
  if (o.knien) {
    c.moveTo(-s * 0.05, -s * 0.34); c.quadraticCurveTo(-s * 0.16, -s * 0.34, -s * 0.18, -s * 0.26); c.lineTo(-s * 0.27, -s * 0.07); c.quadraticCurveTo(-s * 0.3, 0, -s * 0.23, 0);
    c.lineTo(s * 0.26, 0); c.quadraticCurveTo(s * 0.31, 0, s * 0.23, -s * 0.08); c.lineTo(s * 0.16, -s * 0.26); c.quadraticCurveTo(s * 0.14, -s * 0.34, s * 0.05, -s * 0.34);
  } else {
    const sa = o.frau ? 0.12 : 0.15, fl = o.frau ? 0.13 : 0.21;
    c.moveTo(-s * 0.045, -s * 0.6); c.quadraticCurveTo(-s * sa, -s * 0.6, -s * (sa + 0.02), -s * 0.53); c.lineTo(-s * (sa + 0.05), -s * 0.3); c.lineTo(-s * (sa - 0.01), -s * 0.27);
    c.quadraticCurveTo(-s * (sa - 0.02), -s * 0.12, -s * fl, 0); c.lineTo(s * fl, 0); c.quadraticCurveTo(s * (sa - 0.02), -s * 0.12, s * (sa - 0.01), -s * 0.27);
    c.lineTo(s * (sa + 0.05), -s * 0.3); c.lineTo(s * (sa + 0.02), -s * 0.53); c.quadraticCurveTo(s * sa, -s * 0.6, s * 0.045, -s * 0.6);
  }
  c.closePath(); c.fill();
  // Kopf
  const kx = s * g, ky = -s * 0.67 * kh;
  c.beginPath(); c.ellipse(kx, ky, s * 0.058, s * 0.064, 0, 0, 7); c.fill();
  if (o.zopf) { c.beginPath(); c.ellipse(kx - s * 0.01, ky - s * 0.07, s * 0.018, s * 0.035, -0.3, 0, 7); c.fill(); }
  if (o.frau) { c.beginPath(); c.moveTo(kx - s * 0.06, ky); c.quadraticCurveTo(kx - s * 0.08, ky + s * 0.2, kx - s * 0.04, ky + s * 0.3); c.lineTo(kx - s * 0.01, ky + s * 0.3); c.quadraticCurveTo(kx - s * 0.03, ky + s * 0.1, kx - s * 0.01, ky); c.fill(); }
  if (o.eboshi) { c.beginPath(); c.moveTo(kx - s * 0.05, ky - s * 0.04); c.quadraticCurveTo(kx - s * 0.04, ky - s * 0.2, kx + s * 0.06, ky - s * 0.18); c.lineTo(kx + s * 0.05, ky - s * 0.04); c.closePath(); c.fill(); }
  if (o.kasa) { c.beginPath(); c.moveTo(kx - s * 0.2, ky + s * 0.005); c.quadraticCurveTo(kx, ky - s * 0.2, kx + s * 0.2, ky + s * 0.005); c.quadraticCurveTo(kx, ky - s * 0.04, kx - s * 0.2, ky + s * 0.005); c.fill(); }
  // Arme
  c.lineCap = 'round'; c.strokeStyle = c.fillStyle; c.lineWidth = s * 0.07;
  if (o.arm === 'vor') { c.beginPath(); c.moveTo(s * 0.06, -s * 0.52 * kh); c.lineTo(s * 0.28, -s * 0.45 * kh); c.stroke(); }
  if (o.arm === 'hoch') { c.beginPath(); c.moveTo(s * 0.06, -s * 0.55 * kh); c.lineTo(s * 0.22, -s * 0.8 * kh); c.stroke(); }
  if (o.arm === 'schale') { c.beginPath(); c.moveTo(s * 0.05, -s * 0.5 * kh); c.lineTo(s * 0.2, -s * 0.42 * kh); c.stroke(); Z.schale(c, s * 0.26, -s * 0.42 * kh, s * 0.12, { farbe: '#121317', rand: 'rgba(220,226,232,.5)' }); }
  if (o.schwert) { c.lineWidth = s * 0.02; c.beginPath(); c.moveTo(-s * 0.05, -s * 0.38 * kh); c.lineTo(-s * 0.4, -s * 0.3 * kh); c.stroke(); }
  c.restore();
};
// Teeschale im Profil: Fuß (Standring), Leib, Rand, Glasur mit Fenster
Z.schale = function (c, x, y, s, o) {
  o = o || {}; c.save(); c.translate(x, y);
  c.fillStyle = o.farbe || '#141519';
  c.beginPath(); c.moveTo(-s * 0.5, -s * 0.62); c.quadraticCurveTo(-s * 0.56, -s * 0.1, -s * 0.22, s * 0.02); c.lineTo(-s * 0.2, s * 0.14); c.lineTo(s * 0.2, s * 0.14); c.lineTo(s * 0.22, s * 0.02); c.quadraticCurveTo(s * 0.56, -s * 0.1, s * 0.5, -s * 0.62); c.closePath(); c.fill();
  if (o.fenster) { c.fillStyle = 'rgba(150,120,100,.55)'; c.beginPath(); c.ellipse(s * 0.18, -s * 0.28, s * 0.1, s * 0.13, 0.3, 0, 7); c.fill(); }
  c.strokeStyle = o.rand || 'rgba(220,226,232,.35)'; c.lineWidth = Math.max(1, s * 0.03); c.beginPath(); c.moveTo(-s * 0.5, -s * 0.62); c.quadraticCurveTo(0, -s * 0.66, s * 0.5, -s * 0.62); c.stroke();
  if (o.fuss) { c.fillStyle = o.fuss; c.fillRect(-s * 0.2, s * 0.02, s * 0.4, s * 0.12); }
  c.restore();
};
Z.haus = function (c, x, y, b, hh, o) {
  o = o || {}; c.fillStyle = o.farbe || '#121419'; c.fillRect(x, y - hh, b, hh);
  Z.dach(c, x - b * 0.08, y - hh, b * 1.16, hh * 0.32, o.dach || '#0c0e13');
  c.strokeStyle = o.gitter || '#1c212c'; c.lineWidth = Math.max(1, b * 0.006); for (let i = x + b * 0.06; i < x + b * 0.94; i += b * 0.035) { c.beginPath(); c.moveTo(i, y - hh * 0.62); c.lineTo(i, y - hh * 0.08); c.stroke(); }
  if (o.noren) { c.fillStyle = o.noren; for (let i = 0; i < 3; i++) c.fillRect(x + b * (0.58 + i * 0.12), y - hh * 0.62, b * 0.11, hh * 0.24); }
};
Z.menge = function (c, x, y, n, s, seed, farbe) { const r = zufall(seed); for (let i = 0; i < n; i++) Z.figur(c, x + (i / n) * s * 6 + (r() - 0.5) * s * 0.4, y + r() * s * 0.08, s * (0.85 + r() * 0.25), { farbe: farbe || '#0e1016', zopf: r() < 0.5, frau: r() < 0.3, links: r() < 0.5 }); };
Z.wasser = function (c, w, h, y, t, farbe) { c.fillStyle = farbe || '#121a28'; c.fillRect(-w * 0.5, y, w * 2, h); c.strokeStyle = 'rgba(170,186,210,.12)'; c.lineWidth = Math.max(1, w / 900); for (let i = 0; i < 26; i++) { const yy = y + (i / 26) * (h - y), x = ((i * 137 + t * 0.02 * (1 + i % 3)) % (w * 1.4)) - w * 0.2; c.beginPath(); c.moveTo(x, yy); c.lineTo(x + w * (0.04 + (i % 4) * 0.02), yy); c.stroke(); } };
Z.text = function (c, s, x, y, gr, farbe, ausr) { c.fillStyle = farbe || 'rgba(232,234,234,.9)'; c.font = '900 ' + gr + 'px MinchoKanji, Mincho, Georgia, serif'; c.textAlign = ausr || 'center'; c.fillText(s, x, y); };
Z.siegel = function (c, x, y, s) { c.save(); c.translate(x, y); c.rotate(-0.06); c.fillStyle = '#ad3f2c'; c.fillRect(-s / 2, -s / 2, s, s); c.strokeStyle = 'rgba(236,238,237,.8)'; c.lineWidth = s * 0.06; c.strokeRect(-s * 0.36, -s * 0.36, s * 0.72, s * 0.72); c.beginPath(); c.moveTo(-s * 0.2, -s * 0.18); c.lineTo(s * 0.2, -s * 0.18); c.moveTo(-s * 0.2, 0); c.lineTo(s * 0.2, 0); c.moveTo(-s * 0.2, s * 0.18); c.lineTo(s * 0.2, s * 0.18); c.moveTo(0, -s * 0.26); c.lineTo(0, s * 0.26); c.stroke(); c.restore(); };
F.Z = Z;
// ------------------------------------------------------------ Abspielen
function groesse() {
  dpr = Math.min(2, window.devicePixelRatio || 1);
  const vw = window.innerWidth, vh = window.innerHeight, w = Math.min(vw, vh * 16 / 9), h = w * 9 / 16;
  cv.style.width = w + 'px'; cv.style.height = h + 'px'; cv.style.left = ((vw - w) / 2) + 'px'; cv.style.top = ((vh - h) / 2) + 'px';
  W = Math.round(w * dpr); H = Math.round(h * dpr); cv.width = W; cv.height = H;
  if (!korn) { const k = document.createElement('canvas'); k.width = k.height = 200; const kx = k.getContext('2d'), id = kx.createImageData(200, 200), r = zufall(5); for (let i = 0; i < id.data.length; i += 4) { const n = r() * 255; id.data[i] = id.data[i + 1] = id.data[i + 2] = n; id.data[i + 3] = 13; } kx.putImageData(id, 0, 0); korn = k; }
}
function textSetzen(sz) {
  const t = el.querySelector('.fText');
  t.classList.remove('da'); void t.offsetWidth;
  t.innerHTML = (sz.wer ? '<b>' + K.esc(sz.wer) + '</b>' : '') + (sz.text ? '<span>' + K.esc(sz.text).replace(/\*([^*]+)\*/g, '<em>$1</em>') + '</span>' : '');
  if (sz.text) t.classList.add('da');
  t.classList.toggle('kursiv', !sz.wer);
}
function szeneStart(i) {
  si = i; sStart = performance.now();
  const sz = film.szenen[i]; textSetzen(sz);
  if (sz.ton && K.Ton) K.Ton.effekt(sz.ton);
  if (sz.floete && K.Ton && K.Ton.floete) K.Ton.floete(sz.floete);
  if (sz.biwa && K.Ton && K.Ton.biwa) K.Ton.biwa(sz.biwa);
}
function weiter() { if (si + 1 >= film.szenen.length) { beenden(); return; } wechsel = performance.now(); }
function bild(t) {
  if (!lauf) return; requestAnimationFrame(bild);
  const sz = film.szenen[si], dt = t - sStart, dauer = sz.dauer || 6000, p = Math.min(1, dt / dauer);
  if (!wechsel && dt > dauer) weiter();
  // Kamera: langsame Fahrt
  const k = sz.kamera || { von: [0, 1], nach: [0.04, 1.06] }, e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
  const kx = (k.von[0] + (k.nach[0] - k.von[0]) * e) * W, ks = k.von[1] + (k.nach[1] - k.von[1]) * e;
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#07080c'; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.translate(W / 2, H / 2); ctx.scale(ks, ks); ctx.translate(-W / 2 - kx, -H / 2);
  sz.malen(ctx, W, H, dt, p, Z, K.GS);
  ctx.restore();
  // Tuschlavierung, Korn, Vignette
  const vg = ctx.createRadialGradient(W / 2, H * 0.55, H * 0.3, W / 2, H * 0.55, H); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(4,5,9,.55)'); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = ctx.createPattern(korn, 'repeat'); ctx.fillRect(0, 0, W, H);
  // Blende zwischen Szenen
  if (wechsel) { const q = (t - wechsel) / 420; if (q >= 1 && !blende) { blende = 1; szeneStart(si + 1); } const a = q < 1 ? q : Math.max(0, 2 - q); ctx.fillStyle = 'rgba(8,10,16,' + a + ')'; ctx.fillRect(0, 0, W, H); if (q >= 2) { wechsel = 0; blende = 0; } }
  else if (dt < 500 && si === 0) { ctx.fillStyle = 'rgba(8,10,16,' + (1 - dt / 500) + ')'; ctx.fillRect(0, 0, W, H); }
}
function beenden() {
  if (!lauf) return; lauf = false;
  el.classList.add('weg'); K.Ton && K.Ton.musikDaempfen && K.Ton.musikDaempfen(false);
  setTimeout(function () { el.remove(); el = null; const r = aufl; aufl = null; if (r) r(); }, 450);
}
// Gesehene Zwischensequenzen merken (über alle Spielstände hinweg); vom Epilog auch die Fassung, die man gesehen hat
const GESEHEN = 'kyoto.filme';
F.liste = function () { try { return JSON.parse(localStorage.getItem(GESEHEN) || '{}') || {}; } catch (e) { return {}; } };
F.merken = function (id, S) {
  const l = F.liste();
  l[id] = id === 'epilog' ? { epilog: S.flags && S.flags.epilog, vertrauen: S.nuiVertrauen || 0, weg: S.weg || {}, kintsugi: !!(S.flags && S.flags.kintsugi) } : true;
  try { localStorage.setItem(GESEHEN, JSON.stringify(l)); } catch (e) { /* ohne Speicher: dann eben nicht */ }
};
// Zustand für eine Wiedergabe aus dem Menü: beim Epilog die gemerkte Fassung
F.zustandFuer = function (id) {
  const e = F.liste()[id];
  if (id !== 'epilog') return K.GS;
  if (e && typeof e === 'object') return { flags: { epilog: e.epilog, kintsugi: e.kintsugi }, nuiVertrauen: e.vertrauen, weg: e.weg || {} };
  // noch kein Ende erreicht: die Fassung „öffentlich, mit Gold, Nui vertraut ihm“
  return { flags: { epilog: 'oeffentlich', kintsugi: true }, nuiVertrauen: 2, weg: { makoto: 1 } };
};
F.ausMenue = function (id) { return F.spielen(id, F.zustandFuer(id), true); };
// Standbild einer Szene für die Übersicht im Hauptmenü
F.vorschau = function (id, c, szene) {
  const f = K.FILME[id]; if (!f) return;
  const S = F.zustandFuer(id), fm = typeof f === 'function' ? f(S) : f, sz = fm.szenen[Math.min(szene || 0, fm.szenen.length - 1)];
  const x = c.getContext('2d'), w = c.width, h = c.height;
  x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = '#07080c'; x.fillRect(0, 0, w, h);
  x.save(); sz.malen(x, w, h, 2600, 0.4, Z, S); x.restore();
  const vg = x.createRadialGradient(w / 2, h * 0.55, h * 0.3, w / 2, h * 0.55, h); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(4,5,9,.6)'); x.fillStyle = vg; x.fillRect(0, 0, w, h);
};
F.titel = function (id) { const f = K.FILME[id]; if (!f) return ''; return (typeof f === 'function' ? f(F.zustandFuer(id)) : f).titel || ''; };
F.spielen = function (id, S2, ausMenue) {
  const f = K.FILME[id]; if (!f || K.schnell || lauf) return Promise.resolve();
  if (!ausMenue) F.merken(id, S2 || K.GS);
  return new Promise(function (res) {
    aufl = res; film = typeof f === 'function' ? f(S2 || K.GS) : f;
    try { if (document.fonts) { document.fonts.load('900 40px MinchoKanji', '終'); document.fonts.load('900 40px Mincho', 'Fuß'); } } catch (e) { /* egal */ }
    el = document.createElement('div'); el.id = 'film'; el.className = 'offen';
    el.innerHTML = '<canvas></canvas><div class="fTitel"></div><div class="fText"></div><button id="filmSkip">überspringen</button>';
    document.body.appendChild(el);
    cv = el.querySelector('canvas'); ctx = cv.getContext('2d'); groesse();
    const ti = el.querySelector('.fTitel'); if (film.titel) { ti.textContent = film.titel; ti.classList.add('da'); }
    el.querySelector('#filmSkip').addEventListener('click', function (e) { e.stopPropagation(); beenden(); });
    el.addEventListener('pointerup', function (e) { if (e.target.id === 'filmSkip') return; if (!wechsel) weiter(); });
    lauf = true; wechsel = 0; blende = 0; szeneStart(0); requestAnimationFrame(bild);
    if (!F._r) { F._r = true; window.addEventListener('resize', function () { if (lauf) groesse(); }); document.addEventListener('keydown', function (e) { if (!lauf) return; if (e.key === 'Escape') { e.stopPropagation(); beenden(); } else if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); if (!wechsel) weiter(); } }, true); }
  });
};
F.aktiv = function () { return lauf; };
})(K);
