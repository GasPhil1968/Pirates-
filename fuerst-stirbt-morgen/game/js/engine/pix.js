/* pix.js — indizierte Palette mit Rampen, Raster-Dithering, Bildpuffer, Lichtfelder, Malhelfer.
   Alles Gemalte sind Palettenindizes. Licht heißt: auf der eigenen Rampe hinauf- oder hinabrutschen. */
var FS = window.FS || {};
window.FS = FS;
(function (FS) {
'use strict';

const PAL = [
  // Palette „Sumi, Indigo, Washi“: Tusche und Anthrazit, tiefes Indigo, kühles Naturpapier, dunkles Naturholz,
  // gedämpftes Moos; Zinnober nur sparsam. Gelb, Ocker und Creme sind keine Grundfarben mehr, nur noch Licht und Einzeldinge.
  ['k0','0b0c0f'],['k1','14161b'],['k2','1e2128'],
  ['g0','292c33'],['g1','393d45'],['g2','4f535c'],['g3','6a6e77'],['g4','8b8f96'],['g5','b2b5ba'],['g6','dcdee0'],
  // Washi / Putz: kühles Grauweiß, keine Cremetöne
  ['w0','7a7e82'],['w1','9da1a4'],['w2','b6b9b9'],['w3','cbcecc'],['w4','dfe1de'],
  // Naturholz: Zeder, dunkel gebeizt, kühle Schatten
  ['b0','151110'],['b1','221b18'],['b2','312722'],['b3','43362d'],['b4','574638'],['b5','6c5847'],['b6','836d59'],
  // Verwittertes Holz, Stroh, Lehm: graustichig statt Ocker
  ['c0','37352f'],['c1','4e4b44'],['c2','67635a'],['c3','827d71'],['c4','9f9a8c'],['c5','bcb7a9'],
  // Zinnober
  ['r0','270c0c'],['r1','471414'],['r2','6f1d19'],['r3','9b2c20'],['r4','b8402a'],['r5','d3613f'],['r6','e58c66'],
  // Laternen- und Feuerlicht (nur als Lichtquelle)
  ['o0','3f2109'],['o1','6e3912'],['o2','a2571c'],['o3','cf8530'],['o4','eeb055'],['o5','fbd48c'],['o6','fff0cf'],
  // Blattgold, gedämpft
  ['y0','2b2717'],['y1','4c4327'],['y2','75683e'],['y3','9f8c58'],['y4','c2ad78'],['y5','ddd2ac'],
  ['h0','4a2a20'],['h1','7a4634'],['h2','a8664b'],['h3','cf8d6a'],['h4','e8b18f'],['h5','f7d2b4'],
  ['s0','3a2318'],['s1','603b26'],['s2','8a5834'],['s3','b07b4d'],['s4','d4a170'],['s5','eac59a'],
  // Nachtblau und Indigo: die tragenden Farben
  ['n0','0a0e22'],['n1','111836'],['n2','1a2450'],['n3','263269'],['n4','384684'],['n5','5462a2'],['n6','818cc0'],
  ['i0','0e1226'],['i1','172040'],['i2','22305e'],['i3','304284'],['i4','4559a3'],
  // Kiefer und Moos, gedämpft
  ['p0','0c1813'],['p1','14261c'],['p2','1f3a29'],['p3','2e5037'],['p4','426a45'],['p5','618856'],['p6','8fac7c'],
  ['m0','1d2117'],['m1','2f3626'],['m2','444e37'],['m3','5b674b'],['m4','768463'],
  ['t0','07151a'],['t1','0d2830'],['t2','143b44'],['t3','1e505a'],['t4','2d6971'],['t5','4b8a8c'],['t6','7aafaa'],['t7','b0d3cb'],
  ['v0','1f1429'],['v1','342043'],['v2','4e3163'],['v3','6c4683'],['v4','8f63a2'],['v5','b58fc2'],
  // gedecktes Rosé (Stoffe)
  ['q0','3d1824'],['q1','5f2638'],['q2','86374f'],['q3','ad546d'],['q4','c98196'],['q5','e3b6c3'],
  ['l0','eceeea'],['l1','ffffff']
];
const F = {}, RGB = [];
PAL.forEach(function (p, i) { F[p[0]] = i; RGB.push([parseInt(p[1].substr(0, 2), 16), parseInt(p[1].substr(2, 2), 16), parseInt(p[1].substr(4, 2), 16)]); });
const T = 255;
FS.F = F; FS.RGB = RGB; FS.T = T; FS.NAMES = PAL.map(function (p) { return p[0]; });
FS.HEX = PAL.map(function (p) { return '#' + p[1]; });

const RAMPS = [
  'k0 k1 k2 g0', 'k0 g0 g1 g2 g3 g4 g5 g6 l1', 'w0 w1 w2 w3 w4 l0', 'k0 b0 b1 b2 b3 b4 b5 b6 c5',
  'b1 c0 c1 c2 c3 c4 c5 w4', 'k0 r0 r1 r2 r3 r4 r5 r6 o5', 'k0 o0 o1 o2 o3 o4 o5 o6 l1', 'k0 y0 y1 y2 y3 y4 y5 l0',
  'b0 h0 h1 h2 h3 h4 h5 l0', 'b0 s0 s1 s2 s3 s4 s5 h5', 'k0 n0 n1 n2 n3 n4 n5 n6 g5', 'k0 i0 i1 i2 i3 i4 n6',
  'k0 p0 p1 p2 p3 p4 p5 p6 y5', 'k0 m0 m1 m2 m3 m4 c4', 'k0 t0 t1 t2 t3 t4 t5 t6 t7 l1', 'k0 v0 v1 v2 v3 v4 v5 q5',
  'k0 q0 q1 q2 q3 q4 q5 l1', 'o6 l0 l1'
];
const UP = new Uint8Array(256), DOWN = new Uint8Array(256), home = {};
for (let i = 0; i < 256; i++) { UP[i] = i; DOWN[i] = i; }
RAMPS.forEach(function (r) {
  const a = r.split(' ').map(function (n) { return F[n]; });
  a.forEach(function (c, j) { if (home[c]) return; home[c] = 1; UP[c] = a[Math.min(a.length - 1, j + 1)]; DOWN[c] = a[Math.max(0, j - 1)]; });
});
FS.UP = UP; FS.DOWN = DOWN;
FS.step = function (c, n) { if (c === T) return T; while (n > 0) { c = UP[c]; n--; } while (n < 0) { c = DOWN[c]; n++; } return c; };
FS.R = function (names) { return names.split(' ').map(function (n) { if (F[n] === undefined) throw new Error('Farbe fehlt: ' + n); return F[n]; }); };
function lum(c) { const q = RGB[c]; return q[0] * 0.3 + q[1] * 0.59 + q[2] * 0.11; }
FS.lum = lum;
FS.toneLut = function (ramp, gain, bias) {
  const r = typeof ramp === 'string' ? FS.R(ramp) : ramp, l = new Uint8Array(256);
  for (let i = 0; i < 256; i++) {
    if (i >= PAL.length) { l[i] = i; continue; }
    const L = lum(i) * (gain === undefined ? 1 : gain) + (bias || 0); let best = r[0], bd = 1e9;
    r.forEach(function (c) { const d = Math.abs(lum(c) - L); if (d < bd) { bd = d; best = c; } }); l[i] = best;
  }
  return l;
};
const STEPS = {};
FS.stepLut = function (n) {
  n = Math.max(-7, Math.min(5, n | 0)); if (n === 0) return null;
  if (!STEPS[n]) { const l = new Uint8Array(256); for (let i = 0; i < 256; i++) l[i] = FS.step(i, n); STEPS[n] = l; }
  return STEPS[n];
};
FS.LUT = {
  night: FS.toneLut('k0 n0 n1 n2 n3 n4 n5 n6', 0.95, 4),
  moon: FS.toneLut('k0 n1 n2 n3 n4 n5 n6 g5', 1.0, 10),
  sepia: FS.toneLut('k0 k1 g0 g1 g2 g3 g4 g5 w3', 0.95, 4),   // alter Name, jetzt Tusche statt Sepia
  fire: FS.toneLut('k0 r0 r1 r2 r3 o2 o3 o4 o5', 1.0, 0),
  shadow: FS.toneLut('k0 k1 k2', 0.4, 0),
  dawn: FS.toneLut('k0 v0 v1 q1 q2 r4 o3 o4 o5 o6', 1.0, 6),
  grey: FS.toneLut('k0 g0 g1 g2 g3 g4 g5 g6', 1.0, 0)
};

// ------------------------------------------------------------------ Raster und Zufall
const BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
FS.bayer = function (x, y) { return (BAY[(y & 3) * 4 + (x & 3)] + 0.5) / 16; };
FS.hash = function (x, y) { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123; return s - Math.floor(s); };
FS.rng = function (seed) { let s = (seed >>> 0) || 1; return function () { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; };
FS.ramp = function (r, v, x, y) {
  const f = Math.max(0, Math.min(0.9999, v)) * (r.length - 1), i = Math.floor(f);
  return r[Math.min(r.length - 1, i + ((f - i) > FS.bayer(x, y) ? 1 : 0))];
};
FS.noise = function (x, y) {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, h = FS.hash;
  const a = h(xi, yi), b = h(xi + 1, yi), c = h(xi, yi + 1), d = h(xi + 1, yi + 1), u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
};
FS.fbm = function (x, y, o) { let s = 0, a = 0.5, f = 1; for (let i = 0; i < (o || 3); i++) { s += FS.noise(x * f, y * f) * a; f *= 2; a *= 0.5; } return s / (1 - Math.pow(0.5, o || 3)); };

// ------------------------------------------------------------------ Bild: indizierter Puffer
class Img {
  constructor(w, h, fill) { this.w = w; this.h = h; this.d = new Uint8Array(w * h); this.d.fill(fill === undefined ? T : fill); }
  px(x, y, c) { x |= 0; y |= 0; if (c === T || c === undefined || x < 0 || y < 0 || x >= this.w || y >= this.h) return; this.d[y * this.w + x] = c; }
  get(x, y) { x |= 0; y |= 0; if (x < 0 || y < 0 || x >= this.w || y >= this.h) return T; return this.d[y * this.w + x]; }
  col(c, x, y) { return typeof c === 'function' ? c(x, y) : c; }
  rect(x, y, w, h, c) { const x0 = Math.max(0, x | 0), y0 = Math.max(0, y | 0), x1 = Math.min(this.w, (x + w) | 0), y1 = Math.min(this.h, (y + h) | 0); for (let j = y0; j < y1; j++) for (let i = x0; i < x1; i++) this.px(i, j, this.col(c, i, j)); }
  hl(x0, x1, y, c) { if (x0 > x1) { const t = x0; x0 = x1; x1 = t; } for (let i = x0 | 0; i <= (x1 | 0); i++) this.px(i, y, this.col(c, i, y)); }
  vl(x, y0, y1, c) { if (y0 > y1) { const t = y0; y0 = y1; y1 = t; } for (let j = y0 | 0; j <= (y1 | 0); j++) this.px(x, j, this.col(c, x, j)); }
  line(x0, y0, x1, y1, c) {
    x0 = Math.round(x0); y0 = Math.round(y0); x1 = Math.round(x1); y1 = Math.round(y1);
    const dx = Math.abs(x1 - x0), sx = x0 < x1 ? 1 : -1, dy = -Math.abs(y1 - y0), sy = y0 < y1 ? 1 : -1; let e = dx + dy, n = 0;
    for (;;) { this.px(x0, y0, this.col(c, x0, y0)); if ((x0 === x1 && y0 === y1) || ++n > 2000) break; const e2 = 2 * e; if (e2 >= dy) { e += dy; x0 += sx; } if (e2 <= dx) { e += dx; y0 += sy; } }
  }
  thick(x0, y0, x1, y1, r, c) {   // Kapsel
    const minx = Math.floor(Math.min(x0, x1) - r), maxx = Math.ceil(Math.max(x0, x1) + r), miny = Math.floor(Math.min(y0, y1) - r), maxy = Math.ceil(Math.max(y0, y1) + r);
    const dx = x1 - x0, dy = y1 - y0, L = dx * dx + dy * dy || 1, rr = r * r;
    for (let y = miny; y <= maxy; y++) for (let x = minx; x <= maxx; x++) {
      const px = x + 0.5 - x0, py = y + 0.5 - y0; let t = (px * dx + py * dy) / L; t = t < 0 ? 0 : (t > 1 ? 1 : t);
      const ex = px - dx * t, ey = py - dy * t; if (ex * ex + ey * ey <= rr) this.px(x, y, this.col(c, x, y));
    }
  }
  poly(pts, c) {
    let y0 = 1e9, y1 = -1e9; const n = pts.length;
    for (let i = 0; i < n; i++) { y0 = Math.min(y0, pts[i][1]); y1 = Math.max(y1, pts[i][1]); }
    y0 = Math.max(0, Math.floor(y0)); y1 = Math.min(this.h - 1, Math.ceil(y1));
    for (let y = y0; y <= y1; y++) {
      const yc = y + 0.5, xs = [];
      for (let i = 0, j = n - 1; i < n; j = i++) { const a = pts[i], b = pts[j]; if ((a[1] > yc) !== (b[1] > yc)) xs.push(a[0] + (yc - a[1]) * (b[0] - a[0]) / (b[1] - a[1])); }
      xs.sort(function (p, q) { return p - q; });
      for (let k = 0; k + 1 < xs.length; k += 2) { const xa = Math.ceil(xs[k] - 0.5), xb = Math.floor(xs[k + 1] - 0.5); for (let x = xa; x <= xb; x++) this.px(x, y, this.col(c, x, y)); }
    }
  }
  ellipse(cx, cy, rx, ry, c) {
    if (rx <= 0 || ry <= 0) return;
    for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) {
      const dx = (x + 0.5 - cx) / rx, dy = (y + 0.5 - cy) / ry; if (dx * dx + dy * dy <= 1) this.px(x, y, this.col(c, x, y));
    }
  }
  ring(cx, cy, rx, ry, c) { const n = Math.max(12, Math.round((rx + ry) * 3)); for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; this.px(Math.round(cx + Math.cos(a) * rx - 0.5), Math.round(cy + Math.sin(a) * ry - 0.5), c); } }
  blit(src, ox, oy, mirror, lut, mask) {
    ox = Math.round(ox); oy = Math.round(oy);
    for (let j = 0; j < src.h; j++) { const y = oy + j; if (y < 0 || y >= this.h) continue;
      for (let i = 0; i < src.w; i++) { let c = src.d[j * src.w + (mirror ? src.w - 1 - i : i)]; if (c === T) continue; const x = ox + i; if (x < 0 || x >= this.w) continue; if (mask && !mask(x, y)) continue; if (lut) c = lut[c]; this.d[y * this.w + x] = c; } }
  }
  map(x, y, w, h, lut, mask) {
    for (let j = Math.max(0, y | 0); j < Math.min(this.h, (y + h) | 0); j++) for (let i = Math.max(0, x | 0); i < Math.min(this.w, (x + w) | 0); i++) {
      if (mask && !mask(i, j)) continue; const k = j * this.w + i, c = this.d[k]; if (c !== T) this.d[k] = lut[c];
    }
  }
  copyFrom(src, sx, sy) { for (let y = 0; y < this.h; y++) { const yy = sy + y; if (yy < 0 || yy >= src.h) continue; for (let x = 0; x < this.w; x++) { const xx = sx + x; if (xx < 0 || xx >= src.w) continue; this.d[y * this.w + x] = src.d[yy * src.w + xx]; } } }
  clone() { const b = new Img(this.w, this.h); b.d.set(this.d); return b; }
}
FS.Img = Img;

FS.outline = function (b, col) {
  col = col === undefined ? F.k1 : col; const add = [];
  for (let y = 0; y < b.h; y++) for (let x = 0; x < b.w; x++) {
    if (b.get(x, y) !== T) continue;
    if (b.get(x - 1, y) !== T || b.get(x + 1, y) !== T || b.get(x, y - 1) !== T || b.get(x, y + 1) !== T) add.push(x, y);
  }
  for (let i = 0; i < add.length; i += 2) b.d[add[i + 1] * b.w + add[i]] = col;
};
FS.stamp = function (rows, legend) {
  let w = 0; rows.forEach(function (r) { w = Math.max(w, r.length); });
  const b = new Img(w, rows.length);
  for (let y = 0; y < rows.length; y++) for (let x = 0; x < rows[y].length; x++) { const ch = rows[y][x]; if (ch === '.' || ch === ' ') continue; const c = legend[ch]; if (c === undefined) throw new Error('Legende fehlt: ' + ch); b.d[y * w + x] = c; }
  return b;
};
FS.toRGBA = function (b, out, lut) { const d = b.d; for (let i = 0; i < d.length; i++) { let c = d[i]; if (c === T) c = 0; if (lut) c = lut[c]; const q = RGB[c]; out[i * 4] = q[0]; out[i * 4 + 1] = q[1]; out[i * 4 + 2] = q[2]; out[i * 4 + 3] = 255; } };
FS.toCanvas = function (b, scale) {
  scale = scale || 1; const c = document.createElement('canvas'); c.width = b.w * scale; c.height = b.h * scale; const x = c.getContext('2d');
  const id = x.createImageData(b.w, b.h); for (let i = 0; i < b.d.length; i++) { const v = b.d[i]; if (v === T) { id.data[i * 4 + 3] = 0; continue; } const q = RGB[v]; id.data[i * 4] = q[0]; id.data[i * 4 + 1] = q[1]; id.data[i * 4 + 2] = q[2]; id.data[i * 4 + 3] = 255; }
  if (scale === 1) { x.putImageData(id, 0, 0); return c; }
  const t = document.createElement('canvas'); t.width = b.w; t.height = b.h; t.getContext('2d').putImageData(id, 0, 0); x.imageSmoothingEnabled = false; x.drawImage(t, 0, 0, c.width, c.height); return c;
};

// ------------------------------------------------------------------ Lichtfelder: f(x,y) -> -n..+n Stufen
FS.lf = {
  circle: function (cx, cy, rx, ry, s) { return function (x, y) { const dx = (x - cx) / rx, dy = (y - cy) / ry, d = Math.sqrt(dx * dx + dy * dy); return d >= 1 ? 0 : s * (1 - d) * (1 - d * 0.3); }; },
  band: function (y0, y1, a, b) { return function (x, y) { const k = Math.max(0, Math.min(1, (y - y0) / (y1 - y0))); return a + (b - a) * k; }; },
  hband: function (x0, x1, a, b) { return function (x) { const k = Math.max(0, Math.min(1, (x - x0) / (x1 - x0))); return a + (b - a) * k; }; },
  vignette: function (w, h, s) { return function (x, y) { const dx = (x - w / 2) / (w / 2), dy = (y - h / 2) / (h / 2); return -s * Math.max(0, Math.sqrt(dx * dx + dy * dy) - 0.55); }; },
  sum: function () { const fs = Array.prototype.slice.call(arguments); return function (x, y) { let s = 0; for (let i = 0; i < fs.length; i++) s += fs[i](x, y); return s; }; }
};
FS.light = function (b, f, mask, x0, y0, x1, y1) {
  x0 = x0 || 0; y0 = y0 || 0; x1 = x1 === undefined ? b.w : x1; y1 = y1 === undefined ? b.h : y1;
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) {
    if (mask && !mask(x, y)) continue; const k = y * b.w + x, c = b.d[k]; if (c === T) continue;
    const v = f(x, y); if (Math.abs(v) < 0.02) continue; const n = Math.floor(Math.abs(v)), fr = Math.abs(v) - n;
    const steps = n + (fr > FS.bayer(x, y) ? 1 : 0); if (steps) b.d[k] = FS.step(c, v > 0 ? steps : -steps);
  }
};
FS.tint = function (b, lut, amount, mask) { for (let y = 0; y < b.h; y++) for (let x = 0; x < b.w; x++) { if (mask && !mask(x, y)) continue; const a = typeof amount === 'function' ? amount(x, y) : amount; if (FS.bayer(x, y) < a) { const k = y * b.w + x; if (b.d[k] !== T) b.d[k] = lut[b.d[k]]; } } };

// ------------------------------------------------------------------ Texturen
const tex = FS.tex = {};
tex.planksV = function (x, y, R, w, seed) { const col = Math.floor(x / w), h = FS.hash(col, seed || 3), xi = x - col * w; let v = 0.35 + h * 0.4 + (FS.noise(x * 0.3, y * 0.04 + col) - 0.5) * 0.35; if (xi === 0) v = 0.05; else if (xi === 1) v += 0.15; return FS.ramp(R, v, x, y); };
tex.planksH = function (x, y, R, h, seed) { const row = Math.floor(y / h), hh = FS.hash(row, seed || 5), yi = y - row * h; let v = 0.35 + hh * 0.4 + (FS.noise(x * 0.05 + row * 7, y * 0.4) - 0.5) * 0.35; if (yi === 0) v = 0.05; else if (yi === 1) v += 0.15; const joint = Math.floor((x + row * 37) / 61); if (((x + row * 37) % 61) === 0) v = 0.08; return FS.ramp(R, v + FS.hash(joint, row) * 0.05, x, y); };
tex.plaster = function (x, y, R, base) { return FS.ramp(R, (base || 0.6) + (FS.fbm(x * 0.08, y * 0.08, 3) - 0.5) * 0.35, x, y); };
tex.stone = function (x, y, R) {  // Ishigaki-Mauer
  const sx = x / 11, sy = y / 7, row = Math.floor(sy), off = (row % 2) * 0.5, col = Math.floor(sx + off), fx = sx + off - col, fy = sy - row;
  const edge = Math.min(fx, 1 - fx) * 11 < 1 || Math.min(fy, 1 - fy) * 7 < 1; const h = FS.hash(col, row);
  return edge ? R[0] : FS.ramp(R, 0.35 + h * 0.35 + (fy < 0.3 ? 0.15 : 0) - (fx > 0.8 ? 0.1 : 0), x, y);
};
tex.tatami = function (x, y, R, wmat, hmat, border) {
  const mx = ((x % wmat) + wmat) % wmat, my = ((y % hmat) + hmat) % hmat;
  if (border && (my < 2 || my >= hmat - 2)) return border[my < 1 || my >= hmat - 1 ? 0 : 1];
  return FS.ramp(R, 0.5 + ((x & 1) ? 0.08 : -0.04) + (mx === 0 ? -0.3 : 0) + (FS.hash(Math.floor(x / wmat), Math.floor(y / hmat)) - 0.5) * 0.12, x, y);
};
tex.roof = function (x, y, R) { const r = Math.floor(y / 4), xi = (x + (r % 2) * 3) % 6; return FS.ramp(R, (xi < 1 ? 0.15 : 0.55 - (y % 4) * 0.1) + FS.hash(x >> 2, r) * 0.08, x, y); };
tex.paper = function (x, y, R) { return FS.ramp(R, 0.75 + (FS.hash(x, y) - 0.5) * 0.12, x, y); };

// ------------------------------------------------------------------ Malhelfer (Hintergründe)
FS.grad = function (b, x, y, w, h, R, o) {
  o = o || {}; for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) { let v = (j - y) / h; if (o.pow) v = Math.pow(v, o.pow); if (o.rev) v = 1 - v; v += (o.noise ? (FS.noise(i * 0.05, j * 0.1) - 0.5) * o.noise : 0); b.px(i, j, FS.ramp(R, v, i, j)); }
};
FS.stars = function (b, x, y, w, h, n, seed) { const r = FS.rng(seed || 7); for (let i = 0; i < n; i++) { const sx = x + Math.floor(r() * w), sy = y + Math.floor(r() * h); b.px(sx, sy, r() < 0.2 ? F.g6 : F.n5); } };
FS.moon = function (b, cx, cy, r, halo) {
  if (halo) for (let y = cy - halo; y <= cy + halo; y++) for (let x = cx - halo; x <= cx + halo; x++) { const d = Math.hypot(x - cx, y - cy); if (d < halo && d > r && FS.bayer(x, y) < (1 - d / halo) * 0.5) b.px(x, y, FS.UP[b.get(x, y)]); }
  b.ellipse(cx, cy, r, r, function (x, y) { const v = 0.75 + (FS.fbm(x * 0.3, y * 0.3, 2) - 0.5) * 0.4 - (x - cx) / r * 0.15; return FS.ramp(FS.R('g3 g4 g5 g6 l0'), v, x, y); });
};
FS.mountains = function (b, x0, x1, base, amp, R, seed, freq) { for (let x = x0; x < x1; x++) { const h = base - amp * FS.fbm(x * (freq || 0.012) + (seed || 0), seed || 0, 4); for (let y = Math.floor(h); y < base + 6; y++) b.px(x, y, FS.ramp(R, 0.3 + (y - h) / (amp * 2), x, y)); } };
FS.pine = function (b, x, y, s, R, trunk) {  // stilisierte Kiefer: Stamm + Wolkenpolster
  const r = FS.rng(Math.round(x * 13 + y));
  b.thick(x, y, x + s * 0.2, y - s * 0.55, Math.max(1, s * 0.05), trunk || F.b2); b.thick(x + s * 0.2, y - s * 0.55, x - s * 0.15, y - s * 0.95, Math.max(1, s * 0.04), trunk || F.b2);
  [[0.2, -0.55, 0.45], [-0.15, -0.95, 0.35], [0.5, -0.75, 0.3], [-0.35, -0.6, 0.3], [0.05, -1.15, 0.25]].forEach(function (p) {
    const cx = x + p[0] * s, cy = y + p[1] * s, rx = p[2] * s, ry = p[2] * s * 0.4;
    b.ellipse(cx, cy, rx, ry, function (xx, yy) { return FS.ramp(R, 0.35 + (cy - yy) / ry * 0.35 + (FS.hash(xx >> 1, yy) - 0.5) * 0.3, xx, yy); });
    if (r() < 2) b.hl(cx - rx + 2, cx + rx - 2, Math.round(cy + ry - 1), R[0]);
  });
};
FS.maple = function (b, x, y, s, seed) {  // Herbstahorn: rote Tupfen
  const r = FS.rng(seed || 3); b.thick(x, y, x - s * 0.1, y - s * 0.6, Math.max(1, s * 0.05), F.b1);
  for (let i = 0; i < s * 6; i++) { const a = r() * Math.PI * 2, d = Math.sqrt(r()) * s * 0.5, px = x + Math.cos(a) * d * 1.2, py = y - s * 0.75 + Math.sin(a) * d * 0.7; b.ellipse(px, py, 1.6, 1.2, FS.ramp(FS.R('r1 r2 r3 r4 r5 o3'), 0.3 + (y - s * 0.75 - py) / s + r() * 0.4, Math.round(px), Math.round(py))); }
};
FS.lantern = function (b, x, y, w, h, lit, R) {  // Papierlaterne (Chōchin)
  R = R || (lit ? FS.R('o2 o3 o4 o5 o6') : FS.R('w0 w1 w2 w3'));
  b.ellipse(x + w / 2, y + h / 2, w / 2, h / 2, function (xx, yy) { const v = 0.9 - Math.abs(xx - x - w / 2) / w * 1.2 - Math.abs(yy - y - h / 2) / h * 0.4; return FS.ramp(R, v, xx, yy); });
  for (let k = 2; k < h - 1; k += 3) b.hl(x + 1 + (k < 3 || k > h - 4 ? 1 : 0), x + w - 2 - (k < 3 || k > h - 4 ? 1 : 0), y + k, FS.DOWN[R[1]]);
  b.rect(x + 1, y - 1, w - 2, 2, F.k2); b.rect(x + 1, y + h - 1, w - 2, 2, F.k2);
};
FS.shoji = function (b, x, y, w, h, o) {  // Schiebetür mit Papier
  o = o || {}; const lit = o.lit, R = lit ? FS.R('w1 w2 w3 w4 o6') : FS.R('w0 w1 w2 w3');
  b.rect(x, y, w, h, F.b2);
  for (let j = y + 1; j < y + h - 1; j++) for (let i = x + 1; i < x + w - 1; i++) b.px(i, j, FS.ramp(R, (o.v || 0.6) + (FS.hash(i, j) - 0.5) * 0.1 + (lit ? (1 - Math.abs(j - y - h * 0.5) / h) * 0.2 : 0), i, j));
  const cw = o.cw || 7, ch = o.ch || 9; for (let i = x + cw; i < x + w - 1; i += cw) b.vl(i, y + 1, y + h - 2, F.b3); for (let j = y + ch; j < y + h - 1; j += ch) b.hl(x + 1, x + w - 2, j, F.b3);
  b.rect(x, y + h - 6, w, 6, F.b2); b.hl(x, x + w - 1, y + h - 6, F.b4);
};
FS.water = function (fb, x0, y0, w, h, t, R, kam) {   // bewegtes Wasser (dynamisch)
  for (let y = y0; y < y0 + h; y++) { const k = (y - y0) / h; for (let x = x0; x < x0 + w; x++) { const wx = x + (kam || 0); const v = 0.25 + k * 0.25 + Math.sin(wx * 0.11 + t * 1.3 + y * 0.9) * 0.08 + Math.sin(wx * 0.037 - t * 0.7 + y * 0.3) * 0.1 + (FS.noise(wx * 0.06 + t * 0.5, y * 0.5) - 0.5) * 0.3; fb.px(x, y, FS.ramp(R, v, wx, y)); } }
  for (let i = 0; i < w / 6; i++) { const wx = Math.floor((FS.hash(i, 3) * 900 + t * 6 * (FS.hash(i, 9) + 0.3)) % (w + 40)) - 20 + x0, wy = y0 + 1 + Math.floor(FS.hash(i, 5) * (h - 2)); if (FS.hash(i, Math.floor(t * 2 + i)) < 0.6) fb.hl(wx, wx + 2 + (i % 3), wy, R[R.length - 1]); }
};
FS.rain = function (fb, t, o) { o = o || {}; const n = o.n || 80, h = o.h || 144; for (let i = 0; i < n; i++) { const x = Math.floor((FS.hash(i, 1) * 360 + t * 40) % 340) - 10, y = Math.floor((FS.hash(i, 2) * h + t * (o.speed || 220)) % h); fb.line(x, y, x - 1, y + 4, i % 3 ? (o.c || F.n4) : (o.c2 || F.n5)); } };
FS.LIGHTS = [];   // Lichtquellen dieses Bildes (Bildschirmkoordinaten), werden in world.js als warme Lichtinseln gerechnet
FS.glow = function (fb, cx, cy, r, t, s, kind) { if (FS.LIGHTS.length < 24) FS.LIGHTS.push({ x: cx, y: cy, r: r, s: s === undefined ? 1 : s, t: t || 0, cool: kind === 'cool' }); };
})(FS);
