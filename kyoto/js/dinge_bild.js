/* dinge_bild.js — Gegenstände auf dem Tragetuch, die acht Mino-Schalen (Seite, Fuß, Tuschezeichnung),
   Jūbeis Hand mit der Schale, Titelbild, Aktbilder und der Stadtplan von 1586. */
(function (K) {
'use strict';
const B = K.BAU;

// ------------------------------------------------------------ Die acht Schalen
// Merkmale am Fuß und auf der Schauseite (siehe docs/A_Konzept_und_Chronologie.md)
const SCHALEN = {
  1: { ton: 'c5', fuss: 'spirale', hoehe: 1.0, rand: 'welle', fenster: false, lauf: [0.2, 0.7] },
  2: { ton: 'c5', fuss: 'kerben', hoehe: 0.95, rand: 'gerade', fenster: false, lauf: [0.5] },
  3: { ton: 'g4', fuss: 'kantig', hoehe: 1.05, rand: 'welle', fenster: true, lauf: [0.75] },
  4: { ton: 'c5', fuss: 'doppelt', hoehe: 0.92, rand: 'gerade', fenster: false, lauf: [0.3, 0.55] },
  5: { ton: 'c3', fuss: 'breit', hoehe: 0.9, rand: 'welle', fenster: false, lauf: [0.4], tropfen: true },
  6: { ton: 'c5', fuss: 'ritz', hoehe: 1.0, rand: 'gerade', fenster: false, lauf: [0.65] },
  7: { ton: 'c5', fuss: 'korn', hoehe: 1.02, rand: 'welle', fenster: false, lauf: [0.25] },
  8: { ton: 'c5', fuss: 'mond', hoehe: 1.05, rand: 'welle', fenster: true, lauf: [0.75] }
};
K.SCHALEN = SCHALEN;
// Schauseite: zylindrische schwarze Schale, Glasur endet über dem Fuß
K.schaleSeite = function (g, cx, by, s, nr, opt) {
  opt = opt || {}; const d = SCHALEN[nr] || SCHALEN[1];
  const w = Math.round(21 * s), h = Math.round(25 * s * d.hoehe), top = by - h, eh = Math.max(2, Math.round(w * 0.22));
  const fh = Math.max(2, Math.round(5 * s)), fw = Math.round(w * 0.6);
  // Körper: leicht gebaucht, unten eingezogen, Glasur endet über dem Fuß
  const pts = [[cx - w, top + eh / 2], [cx + w, top + eh / 2], [cx + w + 1, top + h * 0.45], [cx + w - 1, by - fh - 3], [cx + fw + 2, by - fh], [cx - fw - 2, by - fh], [cx - w + 1, by - fh - 3], [cx - w - 1, top + h * 0.45]];
  g.poly(pts, 'i1');
  // weicher Glanz: breiter Streifen links, schmaler Lichtpunkt, Schatten rechts
  g.poly([[cx - w * 0.62, top + eh], [cx - w * 0.38, top + eh], [cx - w * 0.42, by - fh - 4], [cx - w * 0.66, by - fh - 5]], 'i2');
  g.vl(Math.round(cx - w * 0.52), top + eh + 2, Math.round(by - h * 0.45), 'g1');
  g.poly([[cx + w * 0.55, top + eh], [cx + w, top + eh], [cx + w, by - fh - 3], [cx + w * 0.6, by - fh - 2]], 'i0');
  // Öffnung von leicht oben: Randring und dunkles Inneres mit Tee-Schimmer
  g.ell(cx, top + eh / 2, w, eh / 2, 'i2'); g.ell(cx, top + eh / 2, w - 2, Math.max(1, eh / 2 - 1), 'i0');
  if (d.rand === 'welle') { g.px(cx - Math.round(w * 0.4), top, 'i3'); g.px(cx + Math.round(w * 0.3), top + 1, 'i3'); }
  g.hl(cx - w + 2, cx - Math.round(w * 0.3), Math.round(top), 'g1');
  // Glasurläufe
  d.lauf.forEach(function (f) { const lx = Math.round(cx - w + w * 2 * f); g.vl(lx, by - fh - Math.round(9 * s), by - fh - 1, 'i0'); g.px(lx, by - fh, 'i0'); });
  // Glasurfenster – Nr. 3 und 8
  if (d.fenster) { const fx = Math.round(cx + w * 0.15), fy = Math.round(top + h * 0.48); g.ell(fx, fy, Math.max(1, Math.round(3 * s)), Math.max(1, Math.round(2 * s)), 'c4'); g.px(fx - 1, fy - 1, 'c5'); }
  // unglasierter Fuß
  g.rect(cx - fw, by - fh, fw * 2, fh, d.ton); g.hl(cx - fw, cx + fw - 1, by - fh, K.stufe(d.ton, -1)); g.hl(cx - fw + 1, cx + fw - 2, by - 1, K.stufe(d.ton, -2));
  g.vl(cx - fw, by - fh, by - 1, K.stufe(d.ton, 1));
  if (d.tropfen) g.rect(cx + fw - 4, by - fh, 2, Math.max(1, fh - 2), 'i1');
};
// Fußansicht (Unterseite) – das entscheidende Bild
K.schaleFuss = function (g, cx, cy, r, nr, opt) {
  opt = opt || {}; const d = SCHALEN[nr] || SCHALEN[1];
  // äußerer Körper (schwarze Glasur am Rand)
  g.ell(cx, cy, r, r, 'i1'); g.ell(cx - 1, cy - 1, r - 2, r - 2, 'i2');
  for (let a = 0; a < 6.28; a += 0.05) { if (a > 3.6 && a < 5.4) g.px(Math.round(cx + Math.cos(a) * (r - 1)), Math.round(cy + Math.sin(a) * (r - 1)), 'g1'); }
  // unglasierte Zone
  const rz = Math.round(r * 0.74); g.ell(cx, cy, rz, rz, d.ton);
  g.korn(cx - rz, cy - rz, rz * 2, rz * 2, [K.stufe(d.ton, -1), K.stufe(d.ton, 1)], 0.12, nr * 13);
  // Glasurgrenze unregelmäßig
  for (let a = 0; a < 6.28; a += 0.08) { const rr = rz + Math.round(Math.sin(a * 5 + nr) * 1.5); g.px(Math.round(cx + Math.cos(a) * rr), Math.round(cy + Math.sin(a) * rr), 'i1'); }
  // Standring
  const rf = d.fuss === 'breit' ? Math.round(r * 0.6) : Math.round(r * 0.5), wf = Math.max(2, Math.round(r * 0.09));
  const ringC = K.stufe(d.ton, 1), innen = K.stufe(d.ton, -1);
  if (d.fuss === 'kantig') {
    g.rect(cx - rf, cy - rf, rf * 2, rf * 2, ringC); g.rect(cx - rf + wf, cy - rf + wf, (rf - wf) * 2, (rf - wf) * 2, innen);
    g.hl(cx - rf, cx + rf - 1, cy - rf, K.stufe(d.ton, 2)); g.vl(cx + rf - 1, cy - rf, cy + rf - 1, K.stufe(d.ton, -2));
  } else {
    g.ell(cx, cy, rf, rf, ringC); g.ell(cx, cy, rf - wf, rf - wf, innen);
    for (let a = 3.4; a < 5.6; a += 0.04) g.px(Math.round(cx + Math.cos(a) * rf), Math.round(cy + Math.sin(a) * rf), K.stufe(d.ton, 2));
    for (let a = 0.2; a < 2.6; a += 0.04) g.px(Math.round(cx + Math.cos(a) * (rf - wf)), Math.round(cy + Math.sin(a) * (rf - wf)), K.stufe(d.ton, 2));
  }
  // Mitte: Drehspuren
  const ri = rf - wf - 1;
  if (d.fuss === 'spirale') { for (let t = 0; t < 14; t += 0.05) { const rr = ri * t / 14; g.px(Math.round(cx + Math.cos(t) * rr), Math.round(cy + Math.sin(t) * rr), K.stufe(d.ton, -2)); } }
  else { for (let k = 2; k < ri; k += 3) for (let a = 0; a < 6.28; a += 0.3) if (((a * 10 + k) | 0) % 3 === 0) g.px(Math.round(cx + Math.cos(a) * k), Math.round(cy + Math.sin(a) * k), K.stufe(d.ton, -2)); }
  // Merkmale
  if (d.fuss === 'kerben') { [0.5, 2.6, 4.7].forEach(function (a) { for (let k = -1; k <= 1; k++) { const aa = a + k * 0.06; g.line(cx + Math.cos(aa) * (rf - wf), cy + Math.sin(aa) * (rf - wf), cx + Math.cos(aa) * (rf + 1), cy + Math.sin(aa) * (rf + 1), K.stufe(d.ton, -2)); } }); }
  if (d.fuss === 'doppelt') { g.ell(cx, cy, Math.round(rf * 0.55), Math.round(rf * 0.55), ringC); g.ell(cx, cy, Math.round(rf * 0.55) - wf, Math.round(rf * 0.55) - wf, innen); }
  if (d.fuss === 'breit' && d.tropfen) { g.ell(Math.round(cx + rf * 0.7), Math.round(cy - rf * 0.6), Math.max(1, Math.round(r * 0.06)), Math.max(1, Math.round(r * 0.05)), 'i1'); }
  if (d.fuss === 'ritz') g.line(cx - ri * 0.6, cy + ri * 0.2, cx + ri * 0.5, cy - ri * 0.3, K.stufe(d.ton, -3));
  if (d.fuss === 'korn') { [[0.8, 1], [0.95, 1.6], [4.1, 0.8]].forEach(function (p) { const x = cx + Math.cos(p[0]) * (rf - wf / 2), y = cy + Math.sin(p[0]) * (rf - wf / 2); g.rect(Math.round(x), Math.round(y), Math.max(1, Math.round(r * 0.05 * p[1])), Math.max(1, Math.round(r * 0.05 * p[1])), 'g1'); g.px(Math.round(x), Math.round(y), 'g4'); }); }
  if (d.fuss === 'mond') {
    // Halbmondförmiger Ausbruch im Standring bei etwa „vier Uhr“ – original (Zeichnung) oder glattgeschliffen (heute)
    const a0 = 0.45, a1 = 1.0;
    for (let a = a0; a < a1; a += 0.02) {
      const tief = Math.sin((a - a0) / (a1 - a0) * Math.PI);
      for (let k = 0; k <= wf + 1; k++) {
        const rr = rf - k;
        if (k / (wf + 1) < tief * 0.95) g.px(Math.round(cx + Math.cos(a) * rr), Math.round(cy + Math.sin(a) * rr), opt.geschliffen ? 'c6' : K.stufe(d.ton, -3));
      }
    }
    if (opt.geschliffen) { for (let a = a0; a < a1; a += 0.03) g.px(Math.round(cx + Math.cos(a) * (rf + 1)), Math.round(cy + Math.sin(a) * (rf + 1)), 'g5'); }
  }
};
// Tuschezeichnung (Nuis Blätter): Linien auf Papier, Maßstab, Notizen sind im Text
K.schaleZeichnung = function (g, x, y, w, h, nr, teil) {
  g.rect(x, y, w, h, 'g6'); g.dith(x, y, w, h, null, 'k5', 'e');
  const tmp = K.leinwand(w, h), tg = K.maler(tmp);
  if (teil !== 'seite') K.schaleFuss(tg, Math.round(w * (teil === 'fuss' ? 0.5 : 0.7)), Math.round(h * 0.5), Math.round(Math.min(w, h) * (teil === 'fuss' ? 0.4 : 0.3)), nr);
  if (teil !== 'fuss') K.schaleSeite(tg, Math.round(w * (teil === 'seite' ? 0.5 : 0.28)), Math.round(h * 0.82), Math.min(w, h) / (teil === 'seite' ? 40 : 70), nr);
  // in Tusche umsetzen: dunkle Pixel -> Tusche, helle -> Papier, mittlere -> Raster
  const d = tmp.getContext('2d').getImageData(0, 0, w, h).data;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const k = (j * w + i) * 4; if (!d[k + 3]) continue; const L = d[k] * 0.3 + d[k + 1] * 0.59 + d[k + 2] * 0.11;
    if (L < 60) { if (((i + j) & 1) === 0 || L < 30) g.px(x + i, y + j, 'i2'); }
    else if (L < 140) { if ((i % 2 === 0 && j % 2 === 0)) g.px(x + i, y + j, 'g2'); }
    else if (L < 200) { if ((i + j) % 4 === 0) g.px(x + i, y + j, 'g4'); }
  }
  // Umrisslinien kräftig nachziehen (Kanten)
  for (let j = 1; j < h - 1; j++) for (let i = 1; i < w - 1; i++) {
    const k = (j * w + i) * 4; if (!d[k + 3]) continue; const a = d[k + 3 - 4], b = d[k + 3 + 4], c = d[k + 3 - w * 4], e = d[k + 3 + w * 4];
    if (!a || !b || !c || !e) g.px(x + i, y + j, 'i1');
  }
};

// ------------------------------------------------------------ Jūbeis Hand hält die Schale (Unterseite sichtbar)
K.handMitSchale = function (g, cx, cy, r, nr, opt) {
  const haut = 's3', hS = 's2', hD = 's1', hL = 's4';
  // Ärmel und Unterarm von unten links
  g.poly([[cx - r * 2.4, cy + r * 2.4], [cx - r * 1.2, cy + r * 0.9], [cx - r * 0.45, cy + r * 1.35], [cx - r * 1.4, cy + r * 2.8]], 'n3');
  g.line(cx - r * 2.4, cy + r * 2.4, cx - r * 1.2, cy + r * 0.9, 'n4', 2); g.line(cx - r * 1.4, cy + r * 2.8, cx - r * 0.45, cy + r * 1.35, 'n2', 2);
  // Handballen unter der Schale
  g.ell(Math.round(cx - r * 0.55), Math.round(cy + r * 0.95), Math.round(r * 0.5), Math.round(r * 0.38), haut);
  g.ell(Math.round(cx - r * 0.6), Math.round(cy + r * 1.05), Math.round(r * 0.35), Math.round(r * 0.22), hS);
  K.schaleFuss(g, cx, cy, r, nr, opt);
  // Daumen über dem Rand links
  const tx = cx - r * 0.98, ty = cy - r * 0.25;
  g.poly([[tx - r * 0.12, ty + r * 0.35], [tx + r * 0.05, ty - r * 0.35], [tx + r * 0.28, ty - r * 0.42], [tx + r * 0.22, ty + r * 0.1]], haut);
  g.line(tx + r * 0.05, ty - r * 0.35, tx + r * 0.28, ty - r * 0.42, hL);
  g.line(tx + r * 0.22, ty + r * 0.1, tx + r * 0.28, ty - r * 0.42, hS);
  g.ell(Math.round(tx + r * 0.2), Math.round(ty - r * 0.34), Math.max(1, Math.round(r * 0.06)), Math.max(1, Math.round(r * 0.05)), 's5');
  // vier Finger, die unten um den Rand greifen
  for (let i = 0; i < 4; i++) {
    const a = 1.15 + i * 0.27, fx = cx + Math.cos(a) * (r + r * 0.04), fy = cy + Math.sin(a) * (r + r * 0.04);
    const lw = Math.max(2, Math.round(r * 0.11)), lh = Math.max(2, Math.round(r * 0.15));
    g.ell(Math.round(fx), Math.round(fy), lw, lh, i % 2 ? hS : haut);
    g.px(Math.round(fx - lw * 0.3), Math.round(fy - lh * 0.6), 's5');
    g.line(fx - lw, fy + lh * 0.2, fx + lw, fy + lh * 0.2, hD);
  }
};
// ------------------------------------------------------------ Symbole für das Tragetuch (24×24)
const IKON = {
  krugfuss: function (g) { g.ell(12, 15, 8, 4, 'c3'); g.rect(4, 11, 17, 4, 'c3'); g.ell(12, 11, 8, 3, 'c4'); g.korn(5, 9, 15, 8, ['c2', 'c5'], 0.2, 3); g.line(5, 11, 9, 8, 'c2'); g.line(17, 8, 20, 12, 'c2'); },
  oelscherbe: function (g) { g.poly([[3, 15], [20, 12], [18, 17], [6, 19]], 'c4'); g.line(3, 15, 20, 12, 'i1'); g.line(4, 14, 19, 11, 'g1'); g.korn(6, 14, 12, 4, ['c3', 'c5'], 0.2, 7); },
  beschlag: function (g) { g.line(4, 6, 12, 10, 'g2', 3); g.line(12, 10, 19, 18, 'g2', 3); g.line(4, 5, 12, 9, 'g4'); g.px(7, 7, 'i1'); g.px(16, 14, 'i1'); g.px(6, 6, 'r2'); g.px(14, 13, 'r2'); },
  vorschuss: function (g) { for (let i = 0; i < 7; i++) { const x = 4 + i * 2.4, y = 6 + i * 1.8; g.ell(Math.round(x), Math.round(y), 2, 2, 'y2'); g.px(Math.round(x), Math.round(y), 'i1'); } g.line(3, 4, 20, 18, 'c3'); g.ell(19, 19, 2, 2, 'y3'); },
  schadensliste: function (g) { g.rect(5, 3, 14, 18, 'g6'); g.rect(5, 3, 14, 1, 'g4'); for (let i = 0; i < 7; i++) g.hl(7, 16 - (i % 3), 6 + i * 2, 'i2'); g.rect(14, 17, 3, 3, 'v2'); },
  zeichnung: function (g) { g.rect(3, 4, 18, 16, 'g6'); g.ell(12, 12, 6, 6, 'i2'); g.ell(12, 12, 5, 5, 'g6'); g.ell(12, 12, 3, 3, 'i2'); g.ell(12, 12, 2, 2, 'g6'); g.hl(4, 9, 19, 'i2'); },
  gutachten: function (g) { g.rect(4, 5, 16, 14, 'g5'); g.rect(4, 5, 16, 2, 'n2'); for (let i = 0; i < 4; i++) g.hl(6, 17, 9 + i * 2, 'i2'); g.rect(15, 15, 3, 3, 'v2'); },
  pfandmarke: function (g) { g.rect(7, 4, 10, 16, 'w5'); g.hl(7, 16, 4, 'w6'); g.ell(12, 7, 1, 1, 'i1'); g.vl(12, 10, 17, 'i2'); g.hl(9, 15, 12, 'i2'); g.line(12, 2, 12, 5, 'c3'); },
  pfandmarken: function (g) { g.rect(4, 5, 8, 14, 'w5'); g.rect(12, 7, 8, 14, 'w4'); g.vl(8, 9, 16, 'i2'); g.vl(16, 11, 18, 'i2'); g.ell(8, 7, 1, 1, 'i1'); g.ell(16, 9, 1, 1, 'i1'); },
  gebuehrenbuch: function (g) { g.rect(4, 4, 16, 17, 'n2'); g.rect(5, 5, 14, 15, 'g6'); g.vl(5, 5, 19, 'n1'); for (let i = 0; i < 5; i++) g.hl(8, 17, 8 + i * 2, 'i2'); g.rect(4, 4, 2, 17, 'n1'); },
  fetzen: function (g) { g.poly([[4, 6], [11, 4], [10, 12], [3, 13]], 'g6'); g.poly([[13, 5], [20, 7], [19, 14], [12, 12]], 'g5'); g.poly([[6, 14], [15, 15], [13, 21], [5, 20]], 'g6'); g.hl(5, 9, 8, 'i2'); g.hl(14, 18, 9, 'i2'); g.hl(7, 12, 17, 'i2'); },
  widerruf: function (g) { g.rect(4, 3, 16, 18, 'g6'); g.line(4, 11, 20, 12, 'g3'); g.line(11, 3, 12, 21, 'g3'); for (let i = 0; i < 6; i++) g.hl(6, 17, 5 + i * 3, 'i2'); },
  einladung: function (g) { g.rect(3, 7, 18, 11, 'g6'); g.line(3, 7, 12, 13, 'g4'); g.line(21, 7, 12, 13, 'g4'); g.rect(10, 12, 4, 3, 'v2'); },
  fukusa: function (g) { g.poly([[3, 12], [12, 4], [21, 12], [12, 20]], 'v1'); g.poly([[6, 12], [12, 7], [18, 12], [12, 17]], 'v2'); },
  krug: function (g) { B.krug(g, 12, 21, 7, 'c4'); g.line(9, 7, 12, 14, 'i1'); g.px(10, 10, 'c2'); },
  plektron: function (g) { g.poly([[5, 18], [19, 4], [21, 8], [9, 20]], 'y4'); g.line(5, 18, 19, 4, 'y2'); g.line(13, 11, 15, 13, 'i2'); },
  faecherzettel: function (g) { g.rect(6, 4, 12, 16, 'w5'); for (let i = 0; i < 4; i++) g.line(8, 7 + i * 3, 15, 7 + i * 3, 'w2'); g.vl(12, 4, 19, 'w3'); },
  kerbholz: function (g) { g.rect(10, 2, 5, 20, 'w4'); g.vl(10, 2, 21, 'w5'); for (let i = 0; i < 6; i++) g.hl(10, 13, 4 + i * 3, 'w1'); },
  schluessel: function (g) { g.ell(7, 8, 4, 4, 'g3'); g.ell(7, 8, 2, 2, null); g.line(9, 10, 19, 18, 'g3', 2); g.rect(16, 17, 3, 4, 'g3'); },
  schale8: function (g) { g.rect(3, 8, 18, 12, 'w4'); g.hl(3, 20, 8, 'w5'); g.rect(10, 8, 3, 12, 'n3'); g.rect(6, 4, 12, 4, 'w3'); },
  lohnzettel: function (g) { g.rect(6, 5, 12, 14, 'g6'); g.hl(8, 15, 8, 'i2'); g.hl(8, 13, 11, 'i2'); g.hl(8, 15, 14, 'i2'); g.ell(14, 17, 2, 2, 'y2'); },
  tusche: function (g) { g.rect(6, 6, 12, 12, 'i1'); g.rect(8, 8, 8, 6, 'i0'); g.rect(8, 15, 8, 2, 'i3'); }
};
const ICACHE = {};
K.dingIcon = function (id) {
  const def = K.DINGE[id]; const key = (def && def.icon) || id;
  if (!ICACHE[key]) { const c = K.leinwand(24, 24), g = K.maler(c); (IKON[key] || IKON.zeichnung)(g); K.kontur(c, 'i0'); ICACHE[key] = c; }
  const c = K.leinwand(24, 24); c.getContext('2d').drawImage(ICACHE[key], 0, 0); return c;
};
K.IKON = IKON;

// ------------------------------------------------------------ Titelbild
K.titelBild = function () {
  const c = K.leinwand(384, 216), g = K.maler(c);
  B.himmel(g, 0, 0, 384, 120, ['q1', 'q2', 'q3', 'n2', 'n3', 'k0'], 9);
  B.berge(g, 0, 70, 384, 40, 'p1', 'p0', 3);
  g.rect(300, 34, 8, 60, 'p0'); for (let j = 0; j < 5; j++) g.rect(291 - j, 38 + j * 11, 26 + j * 2, 3, 'p0'); g.vl(304, 20, 36, 'p0');
  for (let i = 0; i < 6; i++) B.brettdach(g, -10 + i * 70, 96 + (i % 2) * 6, 72, 18, 40 + i, i % 2 === 0);
  K.toenen(c, 'abend');
  // Holzboden, Streiflicht von links
  g.rect(0, 120, 384, 96, 'w1'); g.bretter(0, 120, 384, 96, false, 9, ['w1', 'w2', 'w0'], 5);
  g.dith(0, 120, 384, 6, null, 'i0', 'h');
  // niedriger Tisch
  g.rect(150, 168, 150, 6, 'w0'); g.hl(150, 299, 168, 'w3'); g.rect(156, 174, 4, 10, 'i1'); g.rect(290, 174, 4, 10, 'i1');
  // Schale klein und edel, mit Schatten
  g.dith(186, 166, 42, 2, null, 'i0', 'h');
  K.schaleSeite(g, 206, 166, 0.95, 8);
  // Tuschblatt mit der Fußzeichnung
  K.schaleZeichnung(g, 236, 136, 50, 32, 8, 'fuss'); g.rect(236, 136, 50, 1, 'g4');
  // abgelegtes Schwert
  g.line(40, 204, 170, 192, 'i1', 2); g.line(40, 205, 170, 193, 'g0'); g.rect(150, 190, 3, 5, 'y2'); g.line(153, 192, 178, 190, 'r1', 2);
  K.veredeln(c, { boden: 120 });
  return c;
};
// ------------------------------------------------------------ Aktbilder
K.aktBild = function (n) {
  const c = K.leinwand(384, 150), g = K.maler(c);
  if (n === 1) {
    B.himmel(g, 0, 0, 384, 150, ['k2', 'k3', 'k4', 'k5'], 3);
    g.rect(0, 100, 384, 50, 'c2'); B.gasse(g, 0, 100, 384, 50, 3);
    g.rect(140, 40, 104, 60, 'k4'); B.brettdach(g, 138, 40, 108, 14, 7); g.rect(144, 54, 96, 30, 'w2'); for (let i = 0; i < 9; i++) { g.rect(150 + i * 10, 76, 6, 5, 'i1'); g.rect(151 + i * 10, 75, 4, 1, 'c6'); }
    [[90, 70], [120, 90], [270, 80], [300, 60]].forEach(function (p) { g.rect(p[0], 100 - p[1], 7, p[1] + 10, 'i1'); g.dith(p[0], 100 - p[1], 7, 10, null, 'i0', 'h'); });
    g.line(80, 40, 320, 110, 'i0', 5); g.line(60, 120, 200, 70, 'i1', 4);
    g.korn(40, 104, 300, 40, ['i1', 'g0', 'g1'], 0.2, 9);
  } else if (n === 2) {
    g.rect(0, 0, 384, 150, 'w1'); g.bretter(0, 0, 384, 150, true, 10, ['w1', 'w2', 'w0'], 3);
    g.rect(30, 100, 324, 6, 'w4'); g.hl(30, 353, 100, 'w5');
    for (let i = 0; i < 8; i++) { if (i === 7) { g.dith(52 + i * 38, 70, 30, 30, null, 'w3', 'q'); continue; } K.schaleSeite(g, 66 + i * 38, 99, 0.9, i + 1); }
    for (let i = 0; i < 8; i++) { g.rect(56 + i * 38, 110, 20, 26, 'w5'); g.vl(66 + i * 38, 112, 132, 'w3'); }
  } else if (n === 3) {
    B.himmel(g, 0, 0, 384, 150, ['q0', 'q1', 'q2', 'q3'], 7);
    g.rect(0, 105, 384, 45, 'q1'); g.dith(0, 105, 384, 45, null, 'q2', 'z');
    g.ell(200, 80, 22, 34, 'c1'); g.ell(200, 80, 19, 31, 'c2'); g.line(200, 48, 206, 4, 'w1', 3); g.ell(200, 88, 6, 6, 'i1');
    for (let i = 0; i < 4; i++) g.line(196 + i * 2, 50, 196 + i * 2, 110, 'y4');
    B.laterne(g, 300, 60, true); B.schein(g, 302, 64, 30, 'l0');
    const r = K.zufall(3); for (let i = 0; i < 50; i++) g.px(Math.round(r() * 384), Math.round(r() * 60), 'k3');
  } else if (n === 4) {
    g.rect(0, 0, 384, 150, 'c4'); g.korn(0, 0, 384, 150, ['c3', 'c5', 'y2'], 0.08, 4);
    g.rect(0, 110, 384, 40, 'y2'); g.dith(0, 110, 384, 40, null, 'y3', 'z');
    const hc = K.leinwand(120, 120); K.handMitSchale(K.maler(hc), 60, 56, 30, 8, { geschliffen: true }); g.bild(hc, 132, 10);
  } else {
    g.rect(0, 0, 384, 150, 'g2'); g.rect(0, 0, 384, 40, 'w1');
    for (let i = 0; i < 6; i++) B.fusuma(g, 10 + i * 62, 8, 60, 30, i % 2 ? 'wolke' : 'kiefer', true);
    B.kies(g, 0, 60, 384, 90, ['g5', 'g6', 'g4'], 5);
    for (let i = 0; i < 4; i++) { const x = 70 + i * 66; g.rect(x, 104, 48, 5, 'i2'); g.rect(x + 3, 109, 3, 10, 'i1'); g.rect(x + 42, 109, 3, 10, 'i1'); B.schale(g, x + 16, 104, 'i1'); B.schale(g, x + 32, 104, 'i1'); }
    K.toenen(c, 'regen');
    for (let i = 0; i < 260; i++) { const r = K.zufall(i + 9); const x = Math.round(r() * 384), y = Math.round(r() * 150); g.line(x, y, x - 1, y + 4, r() < 0.5 ? 'k2' : 'k1'); }
  }
  K.veredeln(c, { boden: 105 });
  return c;
};

// ------------------------------------------------------------ Stadtplan (Papier, Tusche)
K.karteBild = function () {
  const c = K.leinwand(384, 216), g = K.maler(c);
  g.rect(0, 0, 384, 216, 'g6'); g.korn(0, 0, 384, 216, ['k5', 'g5', 'c6'], 0.08, 3);
  // Kamo-Fluss im Osten
  for (let j = 0; j < 216; j++) { const x = 300 + Math.round(Math.sin(j / 30) * 6); g.hl(x, x + 18, j, 'a4'); g.px(x + 4 + (j % 7), j, 'a3'); }
  // Higashiyama
  for (let i = 0; i < 5; i++) { g.line(330 + i * 10, 216 - i * 40, 384, 200 - i * 40, 'm4'); g.line(330 + i * 10, 216 - i * 40, 345 + i * 10, 186 - i * 40, 'm4'); }
  // Kamigyō (Norden) und Shimogyō (Süden) als zwei Stadtkerne mit Straßenraster, verbunden über die Muromachi
  function kern(x, y, w, h) { g.rect(x, y, w, h, 'c6'); for (let i = x; i <= x + w; i += 14) g.vl(i, y, y + h, 'c4'); for (let j = y; j <= y + h; j += 12) g.hl(x, x + w, j, 'c4'); g.rect(x - 1, y - 1, w + 2, 1, 'i2'); g.rect(x - 1, y + h, w + 2, 1, 'i2'); g.vl(x - 1, y, y + h, 'i2'); g.vl(x + w + 1, y, y + h, 'i2'); }
  kern(80, 14, 180, 70); kern(90, 130, 190, 70);
  g.rect(168, 84, 4, 46, 'c4'); g.vl(168, 84, 130, 'i2'); g.vl(171, 84, 130, 'i2');
  // Baustelle des Palastes (Westen von Kamigyō)
  g.rect(20, 30, 46, 40, 'g5'); for (let i = 22; i < 64; i += 6) g.vl(i, 32, 68, 'g3'); for (let j = 34; j < 68; j += 6) g.hl(22, 64, j, 'g3');
  return c;
};
})(K);
