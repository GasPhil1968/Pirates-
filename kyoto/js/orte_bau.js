/* orte_bau.js — Bauteile für das Kyōto von 1586, nach dem Vorbild der Stellschirme gezeichnet, aber eigenständig:
   Bretterdächer mit Steinen und Latten (Shimogyō), Erdmauern mit Ziegelkappe und Rindendächer (Kamigyō), Speicher mit
   dickem Lehmputz, offene Verkaufsfronten mit niedriger Auslage, Noren, Bambusrollos, Schiebetüren, Tatami, Bäume, Gefäße. */
(function (K) {
'use strict';
const B = {}; K.BAU = B;

B.himmel = function (g, x, y, w, h, farben, seed) {
  g.verlauf(x, y, w, h, farben);
  const r = K.zufall(seed || 11);
  // flache Wolkenbänder
  for (let i = 0; i < 6; i++) {
    const cx = x + r() * w, cy = y + 6 + r() * h * 0.55, cw = 30 + r() * 70;
    g.dith(Math.round(cx), Math.round(cy), Math.round(cw), 2, null, farben[farben.length - 1], 'h');
    g.dith(Math.round(cx + 8), Math.round(cy - 2), Math.round(cw * 0.6), 2, null, farben[farben.length - 1], 'q');
  }
};
B.berge = function (g, x, y, w, h, c1, c2, seed) {
  const r = K.zufall(seed || 5); const pts = [[x, y + h]];
  let yy = y + h * 0.5;
  for (let i = 0; i <= w; i += 8) { yy = K.clamp(yy + (r() - 0.5) * 6, y, y + h * 0.8); pts.push([x + i, yy]); }
  pts.push([x + w, y + h]); g.poly(pts, c1);
  if (c2) for (let i = 0; i < w; i += 3) { const yh = pts[Math.min(pts.length - 2, 1 + Math.floor(i / 8))][1]; g.px(x + i, Math.round(yh + 2 + r() * 4), c2); }
};
// Brettdach (Shimogyō): Schräge von der Traufe nach hinten oben, Bretter längs, Latten quer, Steine darauf
B.brettdach = function (g, x, y, w, h, seed, alt) {
  const r = K.zufall(seed || 21);
  const c = alt ? ['w2', 'w3', 'w1'] : ['w3', 'w4', 'w2'];
  g.poly([[x - 2, y + h], [x + w + 2, y + h], [x + w - 2, y], [x + 2, y]], c[0]);
  for (let i = x; i < x + w; i += 3) { g.vl(i + Math.floor(r() * 2), y + 1, y + h - 1, r() < 0.5 ? c[2] : c[1]); }
  g.dith(x, y, w, h, null, c[2], 'e');
  // Latten
  for (let j = y + 3; j < y + h - 1; j += 5) { g.hl(x, x + w - 1, j, 'w1'); g.hl(x, x + w - 1, j - 1, 'w4'); }
  // Steine
  for (let j = y + 2; j < y + h - 2; j += 5) for (let i = x + 3 + Math.floor(r() * 6); i < x + w - 4; i += 9 + Math.floor(r() * 9)) {
    if (r() < 0.25) continue; const s = r() < 0.5 ? 'g2' : 'g3'; g.rect(i, j - 2, 3, 2, s); g.px(i, j - 2, 'g4'); g.px(i + 2, j - 1, 'g1');
  }
  // Traufkante
  g.hl(x - 2, x + w + 1, y + h, 'w0'); g.hl(x - 2, x + w + 1, y + h + 1, 'w1');
};
// Rindendach (Kamigyō, Residenz): dick geschichtete Zypressenrinde, weiche Kante
B.rindendach = function (g, x, y, w, h, seed) {
  g.poly([[x - 6, y + h], [x + w + 6, y + h], [x + w - 4, y], [x + 4, y]], 'c1');
  g.verlauf(x + 2, y + 1, w - 4, h - 4, ['c0', 'c1', 'c2']);
  const r = K.zufall(seed || 7);
  for (let j = y + 2; j < y + h - 3; j += 2) for (let i = x; i < x + w; i += 4 + Math.floor(r() * 4)) g.hl(i, i + 2, j, r() < 0.5 ? 'c2' : 'c0');
  g.rect(x - 6, y + h - 4, w + 12, 4, 'c2'); g.hl(x - 6, x + w + 5, y + h - 4, 'c3'); g.hl(x - 6, x + w + 5, y + h - 1, 'c0');
  g.rect(x - 7, y + h - 3, 1, 2, 'c1'); g.rect(x + w + 6, y + h - 3, 1, 2, 'c1');
};
// Ziegeldach (Speicher, Tor): Rinnen und Kappen
B.ziegeldach = function (g, x, y, w, h, farbe) {
  const c = farbe || 'g1';
  g.poly([[x - 4, y + h], [x + w + 4, y + h], [x + w - 2, y], [x + 2, y]], c);
  for (let i = x - 2; i < x + w + 3; i += 4) { g.vl(i, y + 1, y + h - 1, K.stufe(c, 1)); g.vl(i + 1, y + 1, y + h - 1, K.stufe(c, -1)); }
  for (let i = x - 3; i < x + w + 4; i += 4) g.rect(i, y + h - 2, 3, 3, K.stufe(c, 1));
  g.rect(x, y - 3, w, 3, K.stufe(c, -1)); g.hl(x, x + w - 1, y - 3, K.stufe(c, 1));
};
// Erdmauer mit Ziegelkappe (Tsuiji)
B.erdmauer = function (g, x, y, w, h, putz, seed) {
  const p = putz || 'c5';
  g.rect(x, y + 5, w, h - 5, p);
  g.dith(x, y + 5 + Math.floor(h * 0.55), w, Math.ceil(h * 0.45) - 5, null, K.stufe(p, -1), 'q');
  g.korn(x, y + 6, w, h - 6, [K.stufe(p, -1), K.stufe(p, 1)], 0.04, seed || 17);
  // Ziegelkappe
  g.rect(x - 2, y, w + 4, 5, 'g1'); for (let i = x - 2; i < x + w + 2; i += 3) g.vl(i, y + 1, y + 4, 'g2');
  g.hl(x - 2, x + w + 1, y, 'g3'); g.hl(x - 2, x + w + 1, y + 5, 'g0');
  // Sockel
  g.rect(x, y + h - 4, w, 4, 'g2'); g.hl(x, x + w - 1, y + h - 4, 'g3');
  for (let i = x + 4; i < x + w; i += 11) g.vl(i, y + h - 3, y + h - 1, 'g1');
};
// Lehmspeicher (Dosō) mit dickem Putz
B.speicher = function (g, x, y, w, h, seed) {
  B.ziegeldach(g, x - 2, y, w + 4, 12, 'g1');
  g.rect(x, y + 12, w, h - 12, 'g6'); g.dith(x, y + h - 22, w, 22, null, 'g5', 'h');
  g.korn(x, y + 14, w, h - 16, ['g5', 'k4'], 0.03, seed || 3);
  g.rect(x, y + h - 10, w, 10, 'g2'); for (let i = x; i < x + w; i += 6) { g.vl(i, y + h - 10, y + h - 1, 'g1'); g.hl(i, i + 5, y + h - 5, 'g1'); }
  g.vl(x, y + 12, y + h - 1, 'g4'); g.vl(x + w - 1, y + 12, y + h - 1, 'g4');
};
B.speicherTuer = function (g, x, y, w, h) {
  g.rect(x - 3, y - 3, w + 6, h + 3, 'g5'); g.rect(x - 2, y - 2, w + 4, h + 2, 'g4');
  g.rect(x, y, w, h, 'w1'); g.bretter(x, y, w, h, true, 4, ['w2', 'w1', 'w0'], 9);
  g.rect(x + w / 2 - 1, y + h / 2 - 2, 3, 5, 'g3');
};
// Pfosten und Balken
B.pfosten = function (g, x, y, h, b, farbe) { const c = farbe || 'w2'; g.rect(x, y, b || 4, h, c); g.vl(x, y, y + h - 1, K.stufe(c, 1)); g.vl(x + (b || 4) - 1, y, y + h - 1, K.stufe(c, -1)); };
B.balken = function (g, x, y, w, d, farbe) { const c = farbe || 'w2'; g.rect(x, y, w, d || 4, c); g.hl(x, x + w - 1, y, K.stufe(c, 1)); g.hl(x, x + w - 1, y + (d || 4) - 1, K.stufe(c, -2)); };
// Noren: Stoffbahnen am Eingang, schlichtes rundes Zeichen (keine Schrift)
B.noren = function (g, x, y, w, h, farbe, bahnen, zeichen, wind) {
  const c = farbe || 'n2', n = bahnen || 3, bw = Math.floor(w / n);
  g.rect(x - 1, y - 1, w + 2, 2, 'w1');
  for (let i = 0; i < n; i++) {
    const bx = x + i * bw, dx = wind ? Math.round(Math.sin(i + wind) * 1.5) : 0;
    g.poly([[bx, y], [bx + bw - 1, y], [bx + bw - 1 + dx, y + h], [bx + dx, y + h]], c);
    g.vl(bx, y, y + h - 1, K.stufe(c, -1)); g.hl(bx + dx, bx + bw - 1 + dx, y + h - 1, K.stufe(c, -1));
    g.hl(bx, bx + bw - 1, y + 1, K.stufe(c, 1));
  }
  if (zeichen) {
    const cx = x + Math.floor(w / 2), cy = y + Math.floor(h * 0.45), zc = zeichen === true ? 'g6' : zeichen;
    g.ell(cx, cy, 4, 4, zc); g.ell(cx, cy, 2, 2, c); g.px(cx, cy, zc);
  }
};
// Bambusrollo (Sudare)
B.sudare = function (g, x, y, w, h, farbe) {
  const c = farbe || 'y2'; g.rect(x, y, w, h, c);
  for (let j = y; j < y + h; j += 2) g.hl(x, x + w - 1, j, K.stufe(c, -1));
  for (let i = x + 3; i < x + w; i += Math.max(6, Math.floor(w / 4))) g.vl(i, y, y + h - 1, K.stufe(c, -2));
  g.hl(x, x + w - 1, y, 'w1'); g.hl(x, x + w - 1, y + h - 1, 'w1');
};
// Schiebetür mit Papier (Shōji)
B.shoji = function (g, x, y, w, h, licht) {
  g.rect(x, y, w, h, licht ? 'g6' : 'g5');
  if (licht) g.dith(x, y + h - 6, w, 6, null, 'g5', 'q');
  for (let i = x; i < x + w; i += 6) g.vl(i, y, y + h - 1, 'w4');
  for (let j = y; j < y + h; j += 8) g.hl(x, x + w - 1, j, 'w4');
  g.rect(x, y + h - 6, w, 6, 'w3'); g.hl(x, x + w - 1, y + h - 6, 'w5');
  g.rect(x - 1, y - 1, w + 2, 1, 'w2'); g.vl(x - 1, y, y + h - 1, 'w2'); g.vl(x + w, y, y + h - 1, 'w2');
};
// Bemalte Schiebewand (Fusuma) – Motiv: Kiefer, Wellen, Wolkenband
B.fusuma = function (g, x, y, w, h, motiv, gold) {
  g.rect(x, y, w, h, gold ? 'y3' : 'g5');
  if (gold) { g.dith(x, y, w, h, null, 'y4', 'q'); for (let j = y + 3; j < y + h; j += 7) g.hl(x, x + w - 1, j, 'y2'); }
  if (motiv === 'kiefer') { g.line(x + w * 0.3, y + h - 2, x + w * 0.45, y + h * 0.3, 'w1', 2); g.ell(Math.round(x + w * 0.5), Math.round(y + h * 0.28), 9, 3, 'm1'); g.ell(Math.round(x + w * 0.32), Math.round(y + h * 0.48), 7, 2, 'm2'); g.ell(Math.round(x + w * 0.6), Math.round(y + h * 0.42), 6, 2, 'm1'); }
  else if (motiv === 'wellen') { for (let j = y + h * 0.45; j < y + h; j += 5) for (let i = x + 1; i < x + w - 4; i += 8) { g.px(i, j, 'n3'); g.px(i + 1, j - 1, 'n3'); g.px(i + 2, j - 1, 'n3'); g.px(i + 3, j, 'n3'); } }
  else if (motiv === 'wolke') { g.ell(Math.round(x + w * 0.5), Math.round(y + h * 0.35), Math.round(w * 0.4), 4, gold ? 'y4' : 'g6'); }
  else if (motiv === 'gras') { for (let i = x + 2; i < x + w - 2; i += 3) g.line(i, y + h - 2, i + 2, y + h - 8 - (i % 5), 'm3'); }
  g.rect(x, y, w, 1, 'i1'); g.rect(x, y + h - 1, w, 1, 'i1'); g.vl(x, y, y + h - 1, 'i1'); g.vl(x + w - 1, y, y + h - 1, 'i1');
  g.rect(Math.round(x + w - 5), Math.round(y + h * 0.5), 2, 3, 'i2');
};
// Tatami in leichter Aufsicht
B.tatami = function (g, x, y, w, h, reihen) {
  // gealterte Matten: strohig-oliv, nicht leuchtend gelb; Ränder in dunklem Leinen
  g.verlauf(x, y, w, h, ['t2', 't3', 't3']); g.dith(x, y, w, h, null, 't2', 'z');
  g.korn(x, y, w, h, ['y1', 't1'], 0.02, w + h);
  const n = reihen || 2, rh = h / n;
  for (let i = 0; i <= n; i++) g.rect(x, Math.round(y + i * rh) - 1, w, 2, 'w0');
  for (let i = 0; i < n; i++) { const yy = Math.round(y + i * rh); for (let xx = x + (i % 2 ? 0 : 30); xx < x + w; xx += 60) g.rect(xx, yy, 2, Math.round(rh), 'w0'); }
};
// Lehmboden (Doma), Bretterboden, Kies
B.lehm = function (g, x, y, w, h, seed) { g.verlauf(x, y, w, h, ['c1', 'c2', 'c2']); g.korn(x, y, w, h, ['c3', 'c1', 'c0'], 0.06, seed || 5); };
B.boden = function (g, x, y, w, h, seed) { g.verlauf(x, y, w, h, ['w2', 'w3']); for (let j = y + 3; j < y + h; j += Math.max(3, Math.round((j - y) / 6) + 3)) g.hl(x, x + w - 1, j, 'w1'); g.korn(x, y, w, h, ['w4', 'w1'], 0.02, seed || 8); };
B.kies = function (g, x, y, w, h, farben, seed) { const f = farben || ['g3', 'g4', 'g2', 'g5']; g.rect(x, y, w, h, f[0]); g.korn(x, y, w, h, f, 0.35, seed || 31); };
B.gasse = function (g, x, y, w, h, seed) { g.verlauf(x, y, w, h, ['c2', 'c3', 'c3']); g.korn(x, y, w, h, ['c4', 'c2', 'c1', 'w3'], 0.08, seed || 41); for (let i = 0; i < 9; i++) { const r = K.zufall(seed + i); g.hl(Math.round(x + r() * w), Math.round(x + r() * w * 0.2 + r() * w), Math.round(y + r() * h), 'c2'); } };
// Bäume
B.kiefer = function (g, x, y, h, seed) {
  const r = K.zufall(seed || 13);
  g.line(x, y, x + 3, y - h * 0.5, 'w1', 3); g.line(x + 3, y - h * 0.5, x - 2, y - h, 'w1', 2);
  const wolken = [[0.95, -2, 12], [0.75, 8, 14], [0.55, -8, 12], [0.4, 10, 9]];
  wolken.forEach(function (wk) { const cx = Math.round(x + wk[1]), cy = Math.round(y - h * wk[0]); g.line(x + 2, Math.round(y - h * wk[0] + 4), cx, cy + 2, 'w1', 2); g.ell(cx, cy, wk[2], 3, 'm1'); g.ell(cx, cy - 1, wk[2] - 2, 2, 'm2'); for (let i = 0; i < wk[2]; i += 2) g.px(cx - wk[2] + 2 + i * 2, cy - 2 + Math.round(r()), 'm3'); });
};
B.ahorn = function (g, x, y, h, seed, farben) {
  const r = K.zufall(seed || 19), f = farben || ['r2', 'r3', 'r4', 'v2'];
  g.line(x, y, x + 1, y - h * 0.55, 'w1', 2); g.line(x + 1, y - h * 0.55, x - 6, y - h * 0.8, 'w1'); g.line(x + 1, y - h * 0.55, x + 8, y - h * 0.75, 'w1');
  for (let i = 0; i < 160; i++) { const a = r() * Math.PI * 2, d = r(); const px = Math.round(x + Math.cos(a) * d * h * 0.45), py = Math.round(y - h * 0.72 + Math.sin(a) * d * h * 0.28); g.px(px, py, f[Math.floor(r() * f.length)]); if (r() < 0.4) g.px(px + 1, py, f[Math.floor(r() * f.length)]); }
};
B.weide = function (g, x, y, h, seed) {
  const r = K.zufall(seed || 23);
  g.line(x, y, x - 2, y - h * 0.7, 'w1', 3);
  for (let i = 0; i < 18; i++) { const sx = x - 14 + r() * 28, sy = y - h * (0.6 + r() * 0.35); const len = h * (0.3 + r() * 0.4); for (let k = 0; k < len; k += 1) g.px(Math.round(sx + Math.sin(k / 6 + i) * 1.5), Math.round(sy + k), k % 3 ? 'm3' : 'm4'); }
};
B.bambus = function (g, x, y, h, n, seed) { const r = K.zufall(seed || 29); for (let i = 0; i < n; i++) { const bx = x + Math.round(r() * n * 4); g.vl(bx, y - h + Math.round(r() * 10), y, 'm3'); g.vl(bx + 1, y - h + Math.round(r() * 10), y, 'm2'); for (let j = y - h; j < y; j += 7) g.px(bx, j, 'm1'); for (let k = 0; k < 3; k++) { const ly = y - h + Math.round(r() * h * 0.7); g.line(bx, ly, bx + (r() < 0.5 ? -5 : 5), ly - 2, 'm4'); } } };
// Gefäße und Waren
B.krug = function (g, x, y, s, farbe, glasur) { const c = farbe || 'c3'; g.ell(x, y - s, Math.round(s * 0.8), s, c); g.rect(x - Math.round(s * 0.4), y - s * 2 - 1, Math.round(s * 0.8) + 1, 2, c); g.px(x - Math.round(s * 0.4), y - s * 2 - 1, K.stufe(c, 1)); if (glasur) g.ell(x, y - s - 2, Math.round(s * 0.7), Math.round(s * 0.6), glasur); g.vl(x - Math.round(s * 0.5), y - s - 2, y - s + 1, K.stufe(c, 1)); g.hl(x - Math.round(s * 0.5), x + Math.round(s * 0.5), y - 1, K.stufe(c, -1)); };
B.schale = function (g, x, y, farbe, umgedreht) {
  const c = farbe || 'i1';
  if (umgedreht) { g.rect(x - 3, y - 4, 7, 4, c); g.rect(x - 2, y - 5, 5, 1, c); g.rect(x - 1, y - 6, 3, 1, 'c5'); g.px(x - 1, y - 6, 'c6'); g.hl(x - 3, x + 3, y - 1, K.stufe(c, -1)); }
  else { g.rect(x - 3, y - 4, 7, 4, c); g.hl(x - 3, x + 3, y - 4, K.stufe(c, 1)); g.rect(x - 1, y, 3, 1, 'c5'); }
};
B.fass = function (g, x, y, w, h) { g.rect(x, y, w, h, 'c3'); g.vl(x, y, y + h - 1, 'c4'); g.vl(x + w - 1, y, y + h - 1, 'c2'); g.hl(x, x + w - 1, y + 2, 'y1'); g.hl(x, x + w - 1, y + h - 3, 'y1'); g.ell(Math.round(x + w / 2), y, Math.round(w / 2), 2, 'c4'); g.hl(x + 1, x + w - 2, y + Math.round(h / 2), 'g6'); };
B.ballen = function (g, x, y, w, h, farbe) { const c = farbe || 'y3'; g.ell(Math.round(x + w / 2), Math.round(y + h / 2), Math.round(w / 2), Math.round(h / 2), c); for (let i = x + 2; i < x + w - 1; i += 2) g.vl(i, y + 1, y + h - 2, K.stufe(c, -1)); g.vl(Math.round(x + w * 0.3), y, y + h - 1, 'w1'); g.vl(Math.round(x + w * 0.7), y, y + h - 1, 'w1'); };
B.kiste = function (g, x, y, w, h, farbe, beschlag) { const c = farbe || 'w4'; g.rect(x, y, w, h, c); g.hl(x, x + w - 1, y, K.stufe(c, 1)); g.hl(x, x + w - 1, y + 2, K.stufe(c, -1)); g.vl(x + w - 1, y, y + h - 1, K.stufe(c, -1)); if (beschlag) { g.rect(x, y, 2, 2, 'g2'); g.rect(x + w - 2, y, 2, 2, 'g2'); g.rect(x, y + h - 2, 2, 2, 'g2'); g.rect(x + w - 2, y + h - 2, 2, 2, 'g2'); } g.rect(Math.round(x + w / 2) - 1, y + 3, 2, h - 3, 'n3'); };
B.korb = function (g, x, y, w, h) { g.rect(x, y, w, h, 'y2'); for (let j = y; j < y + h; j += 2) for (let i = x + ((j >> 1) & 1); i < x + w; i += 2) g.px(i, j, 'y1'); g.hl(x - 1, x + w, y, 'y3'); };
B.laterne = function (g, x, y, an) { g.vl(x + 2, y - 4, y, 'w1'); g.rect(x, y, 5, 8, an ? 'l1' : 'g5'); g.rect(x, y, 5, 1, 'i1'); g.rect(x, y + 7, 5, 1, 'i1'); if (an) { g.vl(x + 2, y + 2, y + 5, 'l2'); } };
B.andon = function (g, x, y, an) { g.rect(x, y, 6, 10, an ? 'l1' : 'g5'); g.rect(x - 1, y, 8, 1, 'w1'); g.rect(x - 1, y + 10, 8, 1, 'w1'); g.vl(x - 1, y, y + 14, 'w1'); g.vl(x + 6, y, y + 14, 'w1'); if (an) g.dith(x + 1, y + 2, 4, 6, null, 'l2', 'h'); };
// Lichtkegel/Leuchten (nach dem Tönen für Nacht- und Regenbilder)
B.schein = function (g, x, y, r, farbe) { const c = farbe || 'l0'; for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const d = Math.hypot(i, j) / r; if (d > 1) continue; if ((d < 0.45 && ((i + j) & 1) === 0) || (d < 0.8 && (i & 1) === 0 && (j & 1) === 0) || (d <= 1 && (i % 4 === 0) && (j % 4 === 0))) g.px(x + i, y + j, c); } };
// Menschenmenge in der Ferne (kleine Silhouetten)
B.ferneLeute = function (g, x, y, n, seed) {
  const r = K.zufall(seed || 37), farben = ['n2', 'c2', 'w2', 'n4', 'p1', 't1', 'g1'];
  for (let i = 0; i < n; i++) { const px = Math.round(x + r() * 120), c = farben[Math.floor(r() * farben.length)]; g.rect(px, y - 9, 3, 7, c); g.rect(px, y - 11, 3, 2, 's2'); g.px(px + 1, y - 12, 'i1'); g.vl(px, y - 2, y, 'i2'); g.vl(px + 2, y - 2, y, 'i2'); if (r() < 0.3) g.rect(px - 2, y - 13, 7, 1, 'c4'); }
};
// Schatten auf dem Boden unter Dachvorsprung
B.traufschatten = function (g, x, y, w, h) { g.dith(x, y, w, h, null, 'i1', 'h'); g.dith(x, y + h, w, 2, null, 'i1', 'q'); };
})(K);
