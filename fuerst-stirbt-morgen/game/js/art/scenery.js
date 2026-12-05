/* scenery.js — Malhelfer für die Burgstadt: Himmel, Dächer, Pfosten, Putz, Dielen, Tatami, Wandschirme,
   Reisballen, Boote, Burgturm, Laternenlicht; dazu das Titelbild. */
(function (FS) {
'use strict';
const F = FS.F, T = FS.T, R = FS.R, Img = FS.Img, ramp = FS.ramp, hash = FS.hash, bayer = FS.bayer, tex = FS.tex;
const sc = FS.sc = {};
sc.sky = function (b, w, y1, kind) {
  const P = { dusk: 'n0 n1 n2 n3 i3 v2 q2 r4', day: 't3 t4 t5 t6 t7', night: 'k0 n0 n1 n2 n3', dawn: 'n1 n2 n3 v2 g3 q3 q4', storm: 'k1 g0 g1 g2 g3', grey: 'g1 g2 g3 g4 g5' }[kind || 'day'];
  FS.grad(b, 0, 0, w, y1, R(P), { pow: kind === 'night' ? 0.8 : 1.2, noise: 0.15 });
  if (kind === 'night') FS.stars(b, 0, 0, w, y1 * 0.8, Math.round(w / 6), 11);
  if (kind === 'dusk' || kind === 'day' || kind === 'dawn' || kind === 'grey' || kind === 'storm') {
    const r = FS.rng(w + y1); for (let i = 0; i < w / 40; i++) { const cx = r() * w, cy = 6 + r() * y1 * 0.5, rx = 14 + r() * 30; b.ellipse(cx, cy, rx, 3 + r() * 3, function (x, y) { return bayer(x, y) < 0.5 ? FS.UP[b.get(x, y)] : b.get(x, y); }); }
  }
};
sc.hills = function (b, w, base, R0, seed, amp) { FS.mountains(b, 0, w, base, amp || 22, R(R0 || 'n2 n3 n4 g2'), seed || 2, 0.01); };
sc.pillar = function (b, x, y0, y1, w, R0) { const Rr = R(R0 || 'b1 b2 b3 b4'); for (let y = y0; y < y1; y++) for (let i = 0; i < w; i++) b.px(x + i, y, ramp(Rr, (i === 0 ? 0.1 : (i === w - 1 ? 0.25 : 0.55 + (i === 1 ? 0.2 : 0))) + (hash(x + i, y >> 2) - 0.5) * 0.1, x + i, y)); };
sc.beam = function (b, x0, x1, y, h, R0) { const Rr = R(R0 || 'b1 b2 b3 b4'); for (let j = 0; j < h; j++) for (let x = x0; x < x1; x++) b.px(x, y + j, ramp(Rr, (j === 0 ? 0.75 : (j === h - 1 ? 0.1 : 0.45)) + (hash(x >> 3, y) - 0.5) * 0.15, x, y + j)); };
sc.plaster = function (b, x, y, w, h, R0, base) { const Rr = R(R0 || 'w0 w1 w2 w3'); for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) b.px(i, j, tex.plaster(i, j, Rr, base)); };
sc.boards = function (b, x0, x1, y0, y1, R0, vanish) {  // Dielen in Perspektive (Fluchtpunkt x)
  const Rr = R(R0 || 'b1 b2 b3 b4 b5'), vx = vanish === undefined ? (x0 + x1) / 2 : vanish;
  for (let y = y0; y < y1; y++) { const k = (y - y0) / (y1 - y0), sp = 6 + k * 14; for (let x = x0; x < x1; x++) { const u = (x - vx) / (0.35 + k), col = Math.floor(u / sp * 2.2), fx = u / sp * 2.2 - col; let v = 0.35 + hash(col, 7) * 0.3 + (FS.noise(x * 0.04, y * 0.6) - 0.5) * 0.2 + k * 0.1; if (fx < 0.06) v = 0.08; b.px(x, y, ramp(Rr, v, x, y)); } }
};
sc.tatami = function (b, x0, x1, y0, y1, vanish) {
  const Rr = R('m2 m3 m4 c3 c4'), vx = vanish === undefined ? (x0 + x1) / 2 : vanish;
  for (let y = y0; y < y1; y++) { const k = (y - y0) / (y1 - y0), mh = 6 + k * 10, row = Math.floor((y - y0) / (4 + k * 8)); for (let x = x0; x < x1; x++) { const u = (x - vx) / (0.4 + k * 0.9), cw = 26, col = Math.floor((u + row * 13) / cw), fx = (u + row * 13) / cw - col; let v = 0.5 + ((x + y) & 1 ? 0.06 : -0.04) + (hash(col, row) - 0.5) * 0.1; if (fx < 0.05) v = 0.12; const ry = ((y - y0) % Math.max(4, Math.round(4 + k * 8))); if (ry === 0) { b.px(x, y, F.k2); continue; } b.px(x, y, ramp(Rr, v, x, y)); } }
};
sc.roof = function (b, x0, x1, yTop, yEave, R0, up) {   // Ziegeldach mit geschwungener Traufe
  const Rr = R(R0 || 'k1 g0 g1 g2 g3');
  for (let x = x0; x < x1; x++) { const k = (x - x0) / (x1 - x0), curve = up ? Math.pow(Math.abs(k - 0.5) * 2, 3) * up : 0; const yb = yEave - curve; for (let y = yTop; y <= yb; y++) b.px(x, y, tex.roof(x, y, Rr)); b.px(x, Math.round(yb), Rr[Rr.length - 1]); b.px(x, Math.round(yb) + 1, F.k1); }
};
sc.castle = function (b, cx, base, s, R0) {  // Burgturm (Tenshu) in Silhouette mit Licht
  const Rw = R(R0 || 'w0 w1 w2 w3'), Rr = R('k1 g0 g1 g2');
  for (let lvl = 0; lvl < 4; lvl++) { const w = (36 - lvl * 7) * s, h = 10 * s, y = base - (lvl + 1) * h * 1.15; for (let yy = Math.round(y + h * 0.3); yy < y + h; yy++) for (let x = Math.round(cx - w / 2 + 2 * s); x < cx + w / 2 - 2 * s; x++) b.px(x, yy, ramp(Rw, 0.6 - (x - cx) / (w * 2), x, yy)); sc.roof(b, Math.round(cx - w / 2 - 3 * s), Math.round(cx + w / 2 + 3 * s), Math.round(y), Math.round(y + h * 0.35), 'k1 g0 g1 g2', 3 * s); }
  const sb = base; for (let y = sb; y < sb + 10 * s; y++) for (let x = Math.round(cx - 22 * s - (y - sb) * 0.6); x < cx + 22 * s + (y - sb) * 0.6; x++) b.px(x, y, tex.stone(x, y, R('g0 g1 g2 g3')));
};
sc.screenPanel = function (b, x, y, w, h, motif, aged) {   // Byōbu: Goldgrund, Kiefer und Wellen
  const gold = R(aged ? 'y1 y2 y3' : 'y2 y3 y4 y5');
  for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) b.px(i, j, ramp(gold, 0.6 + (hash(i >> 2, j >> 2) - 0.5) * 0.25 + (((i - x) % 8 === 0 || (j - y) % 8 === 0) ? -0.15 : 0), i, j));
  if (motif === 'waves' || motif === 'both') for (let i = x; i < x + w; i++) { for (let k = 0; k < 3; k++) { const wy = y + h - 6 - k * 5 + Math.round(Math.sin((i + k * 7) * 0.35) * 2); b.px(i, wy, F.i3); b.px(i, wy + 1, F.i2); if ((i + k * 3) % 9 < 2) b.px(i, wy - 1, F.w4); } }
  if (motif === 'pine' || motif === 'both') { const tmp = new Img(b.w, b.h); FS.pine(tmp, x + w * 0.45, y + h - 4, Math.min(h * 0.75, w * 1.6), R('p0 p1 p2 p3 p4'), F.b1); b.blit(tmp, 0, 0, false, null, function (xx, yy) { return xx > x && xx < x + w - 1 && yy > y && yy < y + h - 1; }); }
  if (motif === 'moon') { b.ellipse(x + w * 0.65, y + h * 0.3, h * 0.12, h * 0.12, F.w4); for (let i = x; i < x + w; i++) for (let k = 0; k < 2; k++) { const wy = y + h - 5 - k * 6 + Math.round(Math.sin((i + k * 9) * 0.3) * 2); b.px(i, wy, F.i3); } }
  if (motif === 'crane') { b.line(x + w * 0.3, y + h * 0.4, x + w * 0.6, y + h * 0.3, F.w4); b.line(x + w * 0.45, y + h * 0.35, x + w * 0.5, y + h * 0.55, F.k1); b.px(Math.round(x + w * 0.62), Math.round(y + h * 0.29), F.r4); }
  b.vl(x, y, y + h - 1, F.b1); b.vl(x + w - 1, y, y + h - 1, F.b1); b.hl(x, x + w - 1, y, F.b1); b.hl(x, x + w - 1, y + h - 1, F.b1);
};
sc.tawara = function (b, x, y, w, h) {  // Reisballen aus Stroh
  b.ellipse(x + w / 2, y + h / 2, w / 2, h / 2, function (xx, yy) { return ramp(R('c0 c1 c2 c3 c4'), 0.75 - Math.abs(yy - y - h / 2) / h - (xx - x) / (w * 3) + (hash(xx, yy >> 1) - 0.5) * 0.25, xx, yy); });
  [0.25, 0.75].forEach(function (k) { b.vl(Math.round(x + w * k), y + 1, y + h - 2, F.c0); });
  b.ellipse(x + 1.5, y + h / 2, 1.5, h / 2 - 1, F.c1);
};
sc.boat = function (b, x, y, w, R0) { const Rr = R(R0 || 'b1 b2 b3 b4'); b.poly([[x, y], [x + w, y - 2], [x + w - 4, y + 5], [x + 4, y + 6]], function (xx, yy) { return ramp(Rr, 0.6 - (yy - y) / 10, xx, yy); }); b.hl(x + 1, x + w - 1, y, Rr[3]); };
sc.noren = function (b, x, y, w, h, R0, mark) { const Rr = R(R0 || 'i1 i2 i3 i4'); const n = 3; for (let i = 0; i < n; i++) { const px = x + Math.round(i * w / n); for (let yy = y; yy < y + h; yy++) for (let xx = px; xx < x + Math.round((i + 1) * w / n) - 1; xx++) b.px(xx, yy, ramp(Rr, 0.55 - (yy - y) / (h * 3) + (xx === px ? -0.2 : 0), xx, yy)); } if (mark) { b.ellipse(x + w / 2, y + h / 2, 3, 3, F.w3); b.px(Math.round(x + w / 2), Math.round(y + h / 2), Rr[1]); } };
sc.lampGlow = function (b, cx, cy, r, s) { FS.light(b, FS.lf.circle(cx, cy, r, r * 0.8, s || 2)); };
sc.warm = function () { };   // früher: großflächiger Orange-Braun-Filter. Entfernt – Wärme entsteht nur noch an echten Lichtquellen (world.js).
sc.night = function (b, keep) { const nt = FS.LUT.night; for (let y = 0; y < b.h; y++) for (let x = 0; x < b.w; x++) { const k = y * b.w + x; if (keep && keep(x, y)) continue; b.d[k] = nt[b.d[k]]; } };
sc.sign = function (b, x, y, w, h, Rbg, glyphs) { b.rect(x, y, w, h, F.b1); b.rect(x + 1, y + 1, w - 2, h - 2, R(Rbg || 'c3')[0]); for (let i = 0; i < glyphs; i++) { const gx = x + 3 + i * Math.floor((w - 6) / glyphs); b.vl(gx + 1, y + 3, y + h - 4, F.k1); b.hl(gx, gx + 2, y + 4, F.k1); b.px(gx + 2, y + h - 5, F.k1); } };
sc.bush = function (b, x, y, rx, ry, R0) { b.ellipse(x, y, rx, ry, function (xx, yy) { return ramp(R(R0 || 'p0 p1 p2 p3 p4'), 0.4 + (y - yy) / (ry * 2) + (hash(xx >> 1, yy >> 1) - 0.5) * 0.4, xx, yy); }); };
sc.water = function (b, x0, x1, y0, y1, R0) { const Rr = R(R0 || 't1 t2 t3 t4 t5'); for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) b.px(x, y, ramp(Rr, 0.3 + (y - y0) / (y1 - y0) * 0.25 + Math.sin(x * 0.2 + y) * 0.06, x, y)); };

// ------------------------------------------------------------------ Titelbild: Burg über dem Fluss in der Dämmerung, Ahornblätter, die Maske im Mondlicht
let titleBg = null;
FS.drawTitle = function (fb, t) {
  if (!titleBg) {
    const b = new Img(320, 144, F.k0); sc.sky(b, 320, 100, 'dusk');
    FS.moon(b, 248, 30, 9, 20);
    sc.hills(b, 320, 92, 'v0 v1 n2 n3', 4, 26); sc.hills(b, 320, 100, 'k1 n1 v1 n2', 9, 16);
    sc.castle(b, 92, 78, 1.0);
    for (let x = 0; x < 320; x++) for (let y = 98; y < 144; y++) b.px(x, y, ramp(R('k0 n0 n1 v1 q1 r3 o3'), 0.15 + (144 - y) / 140 + (Math.abs(x - 248) < 18 - (y - 98) * 0.2 && bayer(x, y) < 0.5 ? 0.35 : 0) + Math.sin(x * 0.2 + y) * 0.05, x, y));
    for (let i = 0; i < 6; i++) FS.maple(b, 10 + i * 9 + (i % 2) * 4, 112 + (i % 3) * 3, 18, i + 3);
    b.rect(160, 104, 160, 3, F.b1); for (let x = 166; x < 320; x += 22) b.rect(x, 104, 2, 12, F.b0);
    titleBg = b;
  }
  fb.copyFrom(titleBg, 0, 0);
  FS.water(fb, 0, 118, 320, 26, t, R('k0 n0 n1 v1 q1'), 0);
  for (let i = 0; i < 28; i++) { const x = (hash(i, 1) * 360 + t * (10 + hash(i, 2) * 14)) % 340 - 10, y = (hash(i, 3) * 150 + t * (8 + hash(i, 4) * 10)) % 150, a = t * 2 + i; fb.px(Math.round(x), Math.round(y), i % 3 ? F.r4 : F.o3); fb.px(Math.round(x + Math.cos(a)), Math.round(y + Math.sin(a)), F.r3); }
  // die Maske, schwebend im Mondlicht
  const mx = 248, my = 62 + Math.sin(t * 0.8) * 2;
  fb.ellipse(mx, my, 9, 11, function (x, y) { return ramp(R('w1 w2 w3 w4 l0'), 0.85 - Math.hypot(x - mx + 3, y - my + 4) / 18, x, y); });
  fb.ellipse(mx - 3.5, my - 1, 2, 1.2, F.k1); fb.ellipse(mx + 3.5, my - 1, 2, 1.2, F.k1); fb.hl(mx - 2, mx + 2, my + 6, F.r3); fb.line(mx + 1, my - 10, mx - 1, my - 1, F.y3);
  FS.glow(fb, mx, my, 22, t, 0.6, 144);
};
// ------------------------------------------------------------------ Materialien (2.4): gezielt gezeichnet statt Filter
// Jedes Material hat eine eigene Antwort auf Licht: Holz zeigt Maserung und eine helle Kante zur Lichtseite, Papier leuchtet
// diffus von hinten, Lack hat dunkle Fläche und eine scharfe Glanzkante, Putz bleibt matt. lit: -1 Licht von links, 1 von rechts.
const mat = FS.mat = {};
mat.wood = function (b, x, y, w, h, o) {
  o = o || {}; const Rr = R(o.R || 'k0 b0 b1 b2 b3 b4 b5'), vert = o.vert !== undefined ? o.vert : h > w, base = o.v === undefined ? 0.45 : o.v, lit = o.lit || 0, sd = o.seed || (x * 7 + y * 3);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const X = x + i, Y = y + j, ac = vert ? i : j, n = vert ? w : h, al = vert ? Y : X, u = n > 1 ? ac / (n - 1) : 0.5;
    let v = base + Math.sin((vert ? X : Y) * 1.3 + FS.noise(al * 0.045 + sd, ac * 0.5) * 5.5) * 0.07 + (FS.noise(al * 0.02 + sd * 0.3, ac * 0.8 + sd) - 0.5) * 0.2;
    if (lit) v += (lit < 0 ? 0.5 - u : u - 0.5) * 0.3;
    if (ac === 0) v += (vert ? (lit < 0 ? 0.32 : -0.18) : 0.3); else if (ac === n - 1) v += (vert ? (lit > 0 ? 0.32 : -0.22) : -0.28);
    if (o.knots && FS.hash(Math.floor(al / 23) + sd, 3) > 0.82 && Math.abs((al % 23) - 11) < 1.5 && Math.abs(ac - n / 2) < 1) v -= 0.25;
    b.px(X, Y, ramp(Rr, v, X, Y));
  }
};
// hinterleuchtetes Shoji-Papier mit Kumiko-Gitter; hot = hellste Stelle (Sonne hinter dem Papier)
mat.paper = function (b, x, y, w, h, o) {
  o = o || {}; const Rr = R(o.R || 'w0 w1 w2 w3 w4 l0'), hx = o.hx === undefined ? x + w / 2 : o.hx, hy = o.hy === undefined ? y + h * 0.3 : o.hy, k = o.k === undefined ? 0.75 : o.k;
  for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) { const d = Math.hypot((i - hx) / (w * 1.2), (j - hy) / (h * 0.9)); b.px(i, j, ramp(Rr, k - d * 0.45 + (FS.hash(i, j) - 0.5) * 0.06 + ((j * 5 + i) % 23 === 0 ? 0.04 : 0), i, j)); }
  const cw = o.cw || 6, ch = o.ch || 8, L = o.lat === undefined ? F.b2 : o.lat;
  for (let i = x + cw; i < x + w - 1; i += cw) for (let j = y; j < y + h; j++) b.px(i, j, FS.bayer(i, j) < 0.25 ? FS.DOWN[b.get(i, j)] : L);
  for (let j = y + ch; j < y + h - 1; j += ch) for (let i = x; i < x + w; i++) b.px(i, j, L);
};
// Lack: tiefe Fläche, eine Glanzkante oben, ein Reflexpunkt auf der Lichtseite
mat.lacquer = function (b, x, y, w, h, o) {
  o = o || {}; const Rr = R(o.R || 'k0 k1 k2 g0 g1'), lit = o.lit || -1;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const X = x + i, Y = y + j; let v = 0.3 - j / h * 0.15 + (lit < 0 ? (1 - i / w) : i / w) * 0.12; b.px(X, Y, ramp(Rr, v, X, Y)); }
  b.hl(x, x + w - 1, y, Rr[Rr.length - 1]); const gx = lit < 0 ? x + 2 : x + w - 4; b.hl(gx, gx + 1, y, o.glint === undefined ? F.g4 : o.glint);
};
// Lichtbahn auf dem Boden: Parallelogramm von der Öffnung (x0..x1 an der Wandlinie y0) nach vorn versetzt um dx bis y1; weiche Kanten
mat.shaftField = function (x0, x1, y0, y1, dx, s) {
  return function (x, y) { if (y < y0 || y > y1) return 0; const t = (y - y0) / (y1 - y0), a = x0 + dx * t, c = x1 + dx * t; const e = Math.min(x - a, c - x); if (e < -3) return 0; return s * Math.min(1, (e + 3) / 6) * (1 - t * 0.45); };
};

})(FS);
