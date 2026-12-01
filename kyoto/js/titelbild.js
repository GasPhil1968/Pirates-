/* titelbild.js — das Titelbild als bewegtes Tuschebild: Kyōto in der Abenddämmerung nach Regen.
   Ebenen von hinten nach vorn: Himmel, Higashiyama, Pagode, Dächer der Unterstadt mit Laternen, Dunst, ein Tor,
   Jūbei als Silhouette mit Strohhut auf der nassen Straße, vorn eine Laterne und ein Vorhang. Statische Ebenen
   werden einmal pro Größe gemalt; pro Bild bewegen sich nur Regen, Dunst, Rauch, Laternenlicht und Stoff. */
(function (K) {
'use strict';
const T = {}; K.Titelbild = T;
let cv = null, ctx = null, W = 0, H = 0, dpr = 1, lauf = false, t0 = 0, schichten = null, regen = [], rauch = [];
function zufall(s) { return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
function leinwand(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
// Pinselkante: Linie mit leichtem Zittern
function zitterPfad(g, pts, r, rnd) { g.beginPath(); pts.forEach(function (p, i) { const x = p[0] + (rnd() - 0.5) * r, y = p[1] + (rnd() - 0.5) * r; if (i) g.lineTo(x, y); else g.moveTo(x, y); }); }
function berg(g, y0, amp, farbe, seed, w, h) {
  const rnd = zufall(seed); g.fillStyle = farbe; g.beginPath(); g.moveTo(0, h);
  let y = y0; for (let x = 0; x <= w + 20; x += w / 60) { y += (rnd() - 0.5) * amp * 0.35; y = Math.max(y0 - amp, Math.min(y0 + amp * 0.3, y)); g.lineTo(x, y + Math.sin(x / w * 5 + seed) * amp * 0.25); }
  g.lineTo(w, h); g.closePath(); g.fill();
}
// Dach im Profil: geschwungene Traufe
function dach(g, x, y, b, hoch, farbe) {
  g.fillStyle = farbe; g.beginPath();
  g.moveTo(x - b * 0.08, y + hoch * 0.1);
  g.quadraticCurveTo(x + b * 0.1, y + hoch * 0.05, x + b * 0.22, y - hoch * 0.7);
  g.lineTo(x + b * 0.78, y - hoch * 0.7);
  g.quadraticCurveTo(x + b * 0.9, y + hoch * 0.05, x + b * 1.08, y + hoch * 0.1);
  g.lineTo(x + b, y + hoch * 0.25); g.lineTo(x, y + hoch * 0.25); g.closePath(); g.fill();
}
function pagode(g, x, y, s, farbe) {
  g.fillStyle = farbe;
  for (let i = 0; i < 5; i++) {
    const b = s * (1.0 - i * 0.13), yy = y - i * s * 0.36;
    g.fillRect(x - b * 0.28, yy - s * 0.3, b * 0.56, s * 0.3);
    g.beginPath(); g.moveTo(x - b * 0.62, yy - s * 0.24); g.quadraticCurveTo(x - b * 0.4, yy - s * 0.3, x - b * 0.3, yy - s * 0.42);
    g.lineTo(x + b * 0.3, yy - s * 0.42); g.quadraticCurveTo(x + b * 0.4, yy - s * 0.3, x + b * 0.62, yy - s * 0.24); g.lineTo(x + b * 0.5, yy - s * 0.2); g.lineTo(x - b * 0.5, yy - s * 0.2); g.closePath(); g.fill();
  }
  g.fillRect(x - s * 0.015, y - s * 2.2, s * 0.03, s * 0.5);
  for (let i = 0; i < 6; i++) g.fillRect(x - s * 0.05, y - s * 1.75 - i * s * 0.07, s * 0.1, s * 0.018);
}
function malen() {
  const w = W, h = H, rnd = zufall(7);
  schichten = {};
  // Himmel: Indigo oben, verblasstes Zinnober am Horizont, Papierkorn
  const him = leinwand(w, h), g = him.getContext('2d');
  const v = g.createLinearGradient(0, 0, 0, h * 0.75);
  v.addColorStop(0, '#141a29'); v.addColorStop(0.35, '#2a3046'); v.addColorStop(0.62, '#6b4f4a'); v.addColorStop(0.78, '#b0735a'); v.addColorStop(1, '#c99b78');
  g.fillStyle = v; g.fillRect(0, 0, w, h);
  // Wolkenbänder in Tusche
  g.globalAlpha = 0.18; g.fillStyle = '#10131d';
  for (let i = 0; i < 7; i++) { const y = h * (0.08 + i * 0.07), x = rnd() * w; g.beginPath(); g.ellipse(x, y, w * (0.25 + rnd() * 0.3), h * 0.012 + rnd() * h * 0.012, 0, 0, Math.PI * 2); g.fill(); }
  g.globalAlpha = 1;
  // Mond, halb verhangen
  const mx = w * 0.7, my = h * 0.2, mr = Math.min(w, h) * 0.05;
  const mg = g.createRadialGradient(mx, my, mr * 0.5, mx, my, mr * 4); mg.addColorStop(0, 'rgba(244,230,200,.35)'); mg.addColorStop(1, 'rgba(244,230,200,0)');
  g.fillStyle = mg; g.fillRect(0, 0, w, h);
  g.fillStyle = '#efe2c4'; g.beginPath(); g.arc(mx, my, mr, 0, Math.PI * 2); g.fill();
  g.globalAlpha = 0.5; g.fillStyle = '#2a3046'; g.beginPath(); g.ellipse(mx - mr * 0.3, my + mr * 0.25, mr * 2.2, mr * 0.28, -0.05, 0, Math.PI * 2); g.fill(); g.globalAlpha = 1;
  schichten.himmel = him;
  // Higashiyama: zwei Bergketten, die hintere fast im Dunst
  const fern = leinwand(w, h), f = fern.getContext('2d');
  berg(f, h * 0.5, h * 0.08, 'rgba(70,64,78,.75)', 3, w, h);
  berg(f, h * 0.56, h * 0.06, 'rgba(48,44,56,.9)', 9, w, h);
  pagode(f, w * 0.64, h * 0.6, h * 0.11, '#2a2630');
  schichten.fern = fern;
  // Unterstadt: Dächerreihen, Laternenpunkte
  const stadt = leinwand(w, h), s = stadt.getContext('2d');
  for (let reihe = 0; reihe < 3; reihe++) {
    const y = h * (0.62 + reihe * 0.04), farbe = ['#2b2730', '#221f26', '#1a171c'][reihe];
    s.fillStyle = farbe; s.fillRect(0, y + h * 0.01, w, h);
    let x = -rnd() * 60;
    while (x < w) { const b = w * (0.05 + rnd() * 0.06), hh = h * (0.025 + rnd() * 0.02); dach(s, x, y - rnd() * h * 0.01, b, hh, farbe); x += b * (0.85 + rnd() * 0.3); }
  }
  // Tor (Rōmon) links
  s.fillStyle = '#141116';
  const tx = w * 0.16, ty = h * 0.66, ts = h * 0.16;
  s.fillRect(tx - ts * 0.55, ty - ts * 0.15, ts * 0.08, ts * 0.6); s.fillRect(tx + ts * 0.47, ty - ts * 0.15, ts * 0.08, ts * 0.6);
  dach(s, tx - ts * 0.75, ty - ts * 0.15, ts * 1.5, ts * 0.32, '#141116');
  dach(s, tx - ts * 0.6, ty - ts * 0.42, ts * 1.2, ts * 0.26, '#141116');
  schichten.stadt = stadt;
  // Vordergrund: nasse Straße, Hauswand rechts mit Noren und Laterne, Jūbei
  const vorn = leinwand(w, h), d = vorn.getContext('2d');
  const sv = d.createLinearGradient(0, h * 0.72, 0, h);
  sv.addColorStop(0, '#1b1715'); sv.addColorStop(1, '#0c0a09');
  d.fillStyle = sv; d.beginPath(); d.moveTo(0, h * 0.76); d.lineTo(w, h * 0.73); d.lineTo(w, h); d.lineTo(0, h); d.closePath(); d.fill();
  // Spiegelungen im Nassen
  d.globalAlpha = 0.18; d.fillStyle = '#c99b78';
  for (let i = 0; i < 40; i++) { const x = rnd() * w, y = h * (0.78 + rnd() * 0.2); d.fillRect(x, y, w * (0.01 + rnd() * 0.05), 1.2 * dpr); }
  d.globalAlpha = 1;
  // Machiya rechts: Wand, Gitter, Vordach
  const hx = w * 0.82;
  d.fillStyle = '#100d0c'; d.fillRect(hx, h * 0.34, w - hx, h * 0.5);
  dach(d, hx - w * 0.06, h * 0.36, w * 0.3, h * 0.07, '#0d0b0a');
  d.strokeStyle = '#231c18'; d.lineWidth = 2 * dpr;
  for (let x = hx + w * 0.01; x < w; x += w * 0.012) { d.beginPath(); d.moveTo(x, h * 0.48); d.lineTo(x, h * 0.74); d.stroke(); }
  // Jūbei: Silhouette mit Kasa, zwei Schwertern, leicht im Profil
  const jx = w * 0.58, jy = h * 0.83, js = h * 0.26;
  d.fillStyle = '#0a0808';
  d.beginPath(); // Körper mit Hakama
  d.moveTo(jx - js * 0.1, jy - js * 0.62); d.quadraticCurveTo(jx - js * 0.17, jy - js * 0.35, jx - js * 0.2, jy);
  d.lineTo(jx + js * 0.19, jy); d.quadraticCurveTo(jx + js * 0.15, jy - js * 0.35, jx + js * 0.11, jy - js * 0.62); d.closePath(); d.fill();
  d.beginPath(); d.ellipse(jx, jy - js * 0.66, js * 0.055, js * 0.06, 0, 0, Math.PI * 2); d.fill(); // Kopf
  d.beginPath(); d.moveTo(jx - js * 0.21, jy - js * 0.66); d.quadraticCurveTo(jx, jy - js * 0.86, jx + js * 0.21, jy - js * 0.66); d.quadraticCurveTo(jx, jy - js * 0.71, jx - js * 0.21, jy - js * 0.66); d.fill(); // Strohhut
  d.lineWidth = js * 0.02; d.lineCap = 'round'; d.strokeStyle = '#0a0808';
  d.beginPath(); d.moveTo(jx - js * 0.05, jy - js * 0.4); d.lineTo(jx - js * 0.42, jy - js * 0.3); d.stroke(); // Katana
  d.beginPath(); d.moveTo(jx - js * 0.03, jy - js * 0.37); d.lineTo(jx - js * 0.3, jy - js * 0.3); d.stroke(); // Wakizashi
  // Spiegelbild
  d.globalAlpha = 0.12; d.save(); d.translate(0, jy * 2); d.scale(1, -1);
  d.beginPath(); d.moveTo(jx - js * 0.2, jy); d.lineTo(jx + js * 0.19, jy); d.lineTo(jx + js * 0.11, jy - js * 0.62); d.lineTo(jx - js * 0.1, jy - js * 0.62); d.closePath(); d.fill(); d.restore(); d.globalAlpha = 1;
  schichten.vorn = vorn; schichten.jubei = [jx, jy, js]; schichten.laterne = [hx - w * 0.02, h * 0.47];
  // Papierkorn über allem (sehr leise)
  const korn = leinwand(256, 256), k = korn.getContext('2d'); const id = k.createImageData(256, 256);
  for (let i = 0; i < id.data.length; i += 4) { const n = rnd() * 255; id.data[i] = id.data[i + 1] = id.data[i + 2] = n; id.data[i + 3] = 14; }
  k.putImageData(id, 0, 0); schichten.korn = ctx.createPattern(korn, 'repeat');
  regen = []; for (let i = 0; i < 140; i++) regen.push([rnd() * w, rnd() * h, 0.6 + rnd() * 0.8]);
  rauch = [];
}
function groesse() {
  dpr = Math.min(2, window.devicePixelRatio || 1);
  W = Math.round(cv.clientWidth * dpr); H = Math.round(cv.clientHeight * dpr);
  if (!W || !H) return;
  cv.width = W; cv.height = H; malen();
}
function bild(t) {
  if (!lauf) return;
  requestAnimationFrame(bild);
  if (!schichten) return;
  const z = (t - t0) / 1000, w = W, h = H;
  // langsame Kamerafahrt: die Ebenen gleiten verschieden schnell
  const fahrt = Math.sin(z * 0.05) * w * 0.012;
  ctx.drawImage(schichten.himmel, 0, 0);
  ctx.drawImage(schichten.fern, fahrt * 0.3, 0);
  ctx.drawImage(schichten.stadt, fahrt * 0.6, 0);
  // Laternenpunkte der Stadt flackern
  const rnd = zufall(31);
  for (let i = 0; i < 22; i++) {
    const x = rnd() * w + fahrt * 0.6, y = h * (0.64 + rnd() * 0.1), f = 0.55 + 0.45 * Math.sin(z * (2 + rnd() * 3) + i);
    ctx.globalAlpha = 0.35 + f * 0.4; ctx.fillStyle = '#e8a35a'; ctx.beginPath(); ctx.arc(x, y, 1.6 * dpr, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = 0.08 * f; ctx.beginPath(); ctx.arc(x, y, 9 * dpr, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  // Dunstbänder über der Stadt
  for (let i = 0; i < 3; i++) {
    const y = h * (0.6 + i * 0.05), x = ((z * (8 + i * 5) * dpr) % (w * 1.6)) - w * 0.3;
    const gr = ctx.createRadialGradient(x, y, 0, x, y, w * 0.45); gr.addColorStop(0, 'rgba(160,140,140,.16)'); gr.addColorStop(1, 'rgba(160,140,140,0)');
    ctx.fillStyle = gr; ctx.fillRect(0, y - h * 0.1, w, h * 0.2);
  }
  // Rauch aus einem Küchendach
  if (Math.random() < 0.08) rauch.push([w * 0.36 + fahrt * 0.6, h * 0.62, 0, Math.random()]);
  for (let i = rauch.length - 1; i >= 0; i--) { const r = rauch[i]; r[2] += 0.016; r[1] -= 0.35 * dpr; r[0] += Math.sin(z + r[3] * 6) * 0.25 * dpr + 0.15 * dpr; if (r[2] > 1) { rauch.splice(i, 1); continue; }
    ctx.globalAlpha = 0.12 * (1 - r[2]); ctx.fillStyle = '#8c8088'; ctx.beginPath(); ctx.arc(r[0], r[1], (4 + r[2] * 22) * dpr, 0, Math.PI * 2); ctx.fill(); }
  ctx.globalAlpha = 1;
  ctx.drawImage(schichten.vorn, fahrt * 1.2 - w * 0.01, 0);
  // Laterne am Haus: Licht, Schein auf der Straße
  const L = schichten.laterne, lf = 0.85 + Math.sin(z * 7) * 0.05 + Math.sin(z * 13.3) * 0.04, lx = L[0] + fahrt * 1.2 - w * 0.01, ly = L[1];
  const sch = ctx.createRadialGradient(lx, ly, 0, lx, ly, h * 0.35); sch.addColorStop(0, 'rgba(232,163,90,' + (0.32 * lf) + ')'); sch.addColorStop(1, 'rgba(232,163,90,0)');
  ctx.fillStyle = sch; ctx.fillRect(lx - h * 0.4, ly - h * 0.4, h * 0.8, h * 0.8);
  ctx.save(); ctx.translate(lx, ly); ctx.rotate(Math.sin(z * 1.3) * 0.04);
  ctx.fillStyle = '#d98a47'; ctx.beginPath(); ctx.ellipse(0, h * 0.04, h * 0.018, h * 0.032, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(255,214,150,' + (0.6 * lf) + ')'; ctx.beginPath(); ctx.ellipse(0, h * 0.04, h * 0.01, h * 0.022, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#1a1210'; ctx.fillRect(-h * 0.012, h * 0.006, h * 0.024, h * 0.004); ctx.fillRect(-h * 0.012, h * 0.072, h * 0.024, h * 0.004); ctx.fillRect(-0.6 * dpr, 0, 1.2 * dpr, h * 0.008);
  ctx.restore();
  // Noren am Haus weht leicht
  const nx = w * 0.86 + fahrt * 1.2 - w * 0.01, ny = h * 0.5;
  for (let i = 0; i < 3; i++) { const b = w * 0.028, x = nx + i * (b + w * 0.003), wehen = Math.sin(z * 1.7 + i * 0.8) * h * 0.006;
    ctx.fillStyle = '#1c2436'; ctx.beginPath(); ctx.moveTo(x, ny); ctx.lineTo(x + b, ny); ctx.lineTo(x + b + wehen, ny + h * 0.15); ctx.lineTo(x + wehen, ny + h * 0.15); ctx.closePath(); ctx.fill(); }
  ctx.strokeStyle = 'rgba(232,220,196,.5)'; ctx.lineWidth = 1.4 * dpr; ctx.beginPath(); ctx.arc(nx + w * 0.045, ny + h * 0.05, h * 0.016, 0, Math.PI * 2); ctx.stroke();
  // Regen: feine, schräge Tuschestriche
  ctx.strokeStyle = 'rgba(200,205,215,.22)'; ctx.lineWidth = 1 * dpr; ctx.beginPath();
  for (let i = 0; i < regen.length; i++) { const r = regen[i]; r[1] += 9 * r[2] * dpr; r[0] -= 1.8 * dpr; if (r[1] > h) { r[1] = -10; r[0] = Math.random() * w * 1.1; } ctx.moveTo(r[0], r[1]); ctx.lineTo(r[0] - 2.5 * dpr, r[1] + 11 * r[2] * dpr); }
  ctx.stroke();
  // leichte Vignette, Korn
  const vg = ctx.createRadialGradient(w * 0.5, h * 0.55, h * 0.3, w * 0.5, h * 0.55, h * 1.0); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(6,5,4,.55)');
  ctx.fillStyle = vg; ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = schichten.korn; ctx.fillRect(0, 0, w, h);
}
T.start = function (c) {
  cv = c; ctx = cv.getContext('2d');
  groesse(); t0 = performance.now();
  if (!lauf) { lauf = true; requestAnimationFrame(bild); }
  if (!T._r) { T._r = true; window.addEventListener('resize', function () { if (lauf) groesse(); }); }
};
T.stop = function () { lauf = false; };
})(K);
