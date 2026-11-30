/* kern.js — Palette, Zufall, Malkasten. Alles wird in einer kleinen, festen Palette gezeichnet:
   Ton, Indigo, Ruß und verwittertes Holz für Shimogyō; Putz, Rinde und sparsames Gold für Kamigyō; Kies, Wasser und Himmel am Kamo. */
var K = window.K || {};
window.K = K;
(function (K) {
'use strict';

// ------------------------------------------------------------ Palette (Rampen jeweils dunkel -> hell)
const PAL = {
  // Tusche und Ruß
  i0: '0b0a0d', i1: '17151a', i2: '24212a', i3: '332f38',
  g0: '3b3a3e', g1: '54525a', g2: '6f6c72', g3: '8d8a8e', g4: 'aeaaa8', g5: 'cfcac2', g6: 'ece6da',
  // verwittertes Holz
  w0: '241a15', w1: '382a21', w2: '4d3b2f', w3: '665141', w4: '826a56', w5: 'a28a72', w6: 'c2ab8f',
  // Ton, Lehm, Erde
  c0: '3f2a1e', c1: '5e3f2b', c2: '80583b', c3: 'a0754f', c4: 'bf9668', c5: 'd9b88a', c6: 'ecd5ac',
  // Indigo
  n0: '0f1626', n1: '1a2540', n2: '26365a', n3: '344a75', n4: '4a6290', n5: '6d84aa', n6: '9fb0c8',
  // Kaki, Rost
  r0: '3b1610', r1: '5e2416', r2: '86361d', r3: 'ad4f25', r4: 'cc6f34', r5: 'e3964f',
  // Zinnober (sparsam)
  v0: '5a1a14', v1: '8e2a1c', v2: 'b8412a', v3: 'd8644a',
  // Ocker und Gold
  y0: '4a3a14', y1: '70581c', y2: '9a7a26', y3: 'c49f3a', y4: 'e2c35c', y5: 'f3e29a',
  // Moos, Kiefer
  m0: '1b2418', m1: '2a3822', m2: '3d4f2d', m3: '546739', m4: '6f834a', m5: '93a266',
  // Haut
  s0: '5a3826', s1: '7d5034', s2: 'a06c48', s3: 'c08b62', s4: 'd9a87e', s5: 'ecc6a0',
  // Himmel (staubig)
  k0: '4e5a6a', k1: '6b7889', k2: '8d99a6', k3: 'b2bac0', k4: 'd3d6d4', k5: 'e9e8e0',
  // Nacht
  q0: '07080f', q1: '0e1120', q2: '161b31', q3: '222a47', q4: '323d60',
  // Licht
  l0: 'f0a040', l1: 'ffd27a', l2: 'fff1c2',
  // Färberpurpur, Tee
  p0: '3a2238', p1: '5a3456', p2: '7e4c74', p3: 'a3769a',
  t0: '3a2e18', t1: '55462a', t2: '74643e', t3: '978656',
  // Wasser
  a0: '1b2b33', a1: '2a434c', a2: '3e5f67', a3: '5d8085', a4: '8eaaa9', a5: 'c3d6d0'
};
const RGB = {};
Object.keys(PAL).forEach(function (k) { const h = PAL[k]; RGB[k] = [parseInt(h.substr(0, 2), 16), parseInt(h.substr(2, 2), 16), parseInt(h.substr(4, 2), 16)]; PAL[k] = '#' + h; });
K.PAL = PAL; K.RGB = RGB;
K.farbe = function (n) { if (n && n[0] === '#') return n; const c = PAL[n]; if (!c) throw new Error('Farbe fehlt: ' + n); return c; };
// eine Stufe heller/dunkler auf derselben Rampe
K.stufe = function (n, d) {
  if (!n || n[0] === '#') return n;
  const r = n.replace(/[0-9]+$/, ''), i = parseInt(n.substr(r.length), 10);
  let j = i + d; while (j >= 0 && !PAL[r + j]) j += d > 0 ? -1 : 1;
  if (j < 0) j = 0;
  return PAL[r + j] ? r + j : n;
};

// ------------------------------------------------------------ Zufall mit Samen (für wiederholbare Texturen)
K.zufall = function (seed) {
  let s = (seed >>> 0) || 1;
  return function () { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return (s % 100000) / 100000; };
};

// ------------------------------------------------------------ Leinwand
K.leinwand = function (w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.imageSmoothingEnabled = false; return c; };

// ------------------------------------------------------------ Malkasten
function Maler(ctx, ox, oy) { this.x = ctx; this.ox = ox || 0; this.oy = oy || 0; this.spiegel = false; this.sw = 0; }
K.Maler = Maler;
K.maler = function (canvas) { return new Maler(canvas.getContext('2d')); };
const P = Maler.prototype;
P.f = function (c) { this.x.fillStyle = K.farbe(c); };
P.X = function (x) { return this.spiegel ? (this.sw - 1 - x) : x; };
P.px = function (x, y, c) { if (c == null) return; this.f(c); x = Math.round(x); y = Math.round(y); this.x.fillRect(this.ox + (this.spiegel ? this.sw - 1 - x : x), this.oy + y, 1, 1); };
P.rect = function (x, y, w, h, c) {
  if (c == null || w <= 0 || h <= 0) return; this.f(c); x = Math.round(x); y = Math.round(y); w = Math.round(w); h = Math.round(h);
  if (this.spiegel) x = this.sw - x - w;
  this.x.fillRect(this.ox + x, this.oy + y, w, h);
};
P.hl = function (x1, x2, y, c) { if (x2 < x1) { const t = x1; x1 = x2; x2 = t; } this.rect(x1, y, x2 - x1 + 1, 1, c); };
P.vl = function (x, y1, y2, c) { if (y2 < y1) { const t = y1; y1 = y2; y2 = t; } this.rect(x, y1, 1, y2 - y1 + 1, c); };
P.line = function (x0, y0, x1, y1, c, dicke) {
  x0 = Math.round(x0); y0 = Math.round(y0); x1 = Math.round(x1); y1 = Math.round(y1);
  const dx = Math.abs(x1 - x0), sx = x0 < x1 ? 1 : -1, dy = -Math.abs(y1 - y0), sy = y0 < y1 ? 1 : -1; let e = dx + dy;
  const d = dicke || 1, o = Math.floor((d - 1) / 2);
  for (;;) {
    if (d === 1) this.px(x0, y0, c); else this.rect(x0 - o, y0 - o, d, d, c);
    if (x0 === x1 && y0 === y1) break; const e2 = 2 * e;
    if (e2 >= dy) { e += dy; x0 += sx; } if (e2 <= dx) { e += dx; y0 += sy; }
  }
};
// Polygon mit Scanline (ganzzahlig, ohne Kantenglättung)
P.poly = function (pts, c) {
  if (c == null) return;
  let y0 = 1e9, y1 = -1e9; pts.forEach(function (p) { y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); });
  y0 = Math.floor(y0); y1 = Math.ceil(y1);
  for (let y = y0; y <= y1; y++) {
    const xs = [], yy = y + 0.5;
    for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
      const a = pts[i], b = pts[j];
      if ((a[1] > yy) !== (b[1] > yy)) xs.push(a[0] + (yy - a[1]) * (b[0] - a[0]) / (b[1] - a[1]));
    }
    xs.sort(function (p, q) { return p - q; });
    for (let k = 0; k + 1 < xs.length; k += 2) { const xa = Math.round(xs[k]), xb = Math.round(xs[k + 1]); if (xb > xa) this.rect(xa, y, xb - xa, 1, c); }
  }
};
P.ell = function (cx, cy, rx, ry, c) {
  for (let y = -ry; y <= ry; y++) { const w = Math.round(rx * Math.sqrt(Math.max(0, 1 - (y * y) / ((ry + 0.3) * (ry + 0.3))))); this.rect(cx - w, cy + y, w * 2 + 1, 1, c); }
};
// Raster: Muster 'h' (50 %), 'q' (25 %), 'd' (75 %), 'z' (Zeilen), 'v' (Spalten)
P.dith = function (x, y, w, h, c1, c2, m) {
  m = m || 'h'; x = Math.round(x); y = Math.round(y);
  if (c1 != null) this.rect(x, y, w, h, c1);
  if (c2 == null) return; this.f(c2);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const X = x + i, Y = y + j; let on = false;
    if (m === 'h') on = ((X + Y) & 1) === 0;
    else if (m === 'q') on = (X & 1) === 0 && (Y & 1) === 0;
    else if (m === 'e') on = (X % 4 === 0) && (Y % 2 === 0) && ((X + Y) % 4 === 0);
    else if (m === 'd') on = !((X & 1) === 1 && (Y & 1) === 1);
    else if (m === 'z') on = (Y & 1) === 0;
    else if (m === 'v') on = (X & 1) === 0;
    if (on) this.x.fillRect(this.ox + (this.spiegel ? this.sw - 1 - X : X), this.oy + Y, 1, 1);
  }
};
// senkrechter Verlauf über Farbliste mit Rasterübergängen
P.verlauf = function (x, y, w, h, farben) {
  const n = farben.length; if (n === 1) { this.rect(x, y, w, h, farben[0]); return; }
  const band = h / (n - 1);
  for (let i = 0; i < n - 1; i++) {
    const ya = Math.round(y + i * band), yb = Math.round(y + (i + 1) * band), hh = yb - ya, q = Math.max(1, Math.floor(hh / 4));
    this.rect(x, ya, w, hh, farben[i]);
    this.dith(x, ya + hh - q * 3, w, q, null, farben[i + 1], 'q');
    this.dith(x, ya + hh - q * 2, w, q, null, farben[i + 1], 'h');
    this.dith(x, ya + hh - q, w, q, null, farben[i + 1], 'd');
  }
};
// Sprenkel (Körnung, Staub, Kies)
P.korn = function (x, y, w, h, farben, dichte, seed) {
  const r = K.zufall(seed || 7), n = Math.round(w * h * dichte);
  for (let i = 0; i < n; i++) this.px(x + Math.floor(r() * w), y + Math.floor(r() * h), farben[Math.floor(r() * farben.length)]);
};
// Bretter (waagerecht oder senkrecht) mit Fugen und Maserung
P.bretter = function (x, y, w, h, senk, breite, farben, seed) {
  const r = K.zufall(seed || 3); const b = breite || 6;
  if (senk) {
    for (let i = 0; i < w; i += b) { const ww = Math.min(b, w - i), c = farben[Math.floor(r() * (farben.length - 1))]; this.rect(x + i, y, ww, h, c); this.vl(x + i, y, y + h - 1, farben[farben.length - 1]);
      for (let k = 0; k < h / 6; k++) this.vl(x + i + 1 + Math.floor(r() * (ww - 1)), y + Math.floor(r() * h), y + Math.floor(r() * h), K.stufe(c, -1)); }
  } else {
    for (let j = 0; j < h; j += b) { const hh = Math.min(b, h - j), c = farben[Math.floor(r() * (farben.length - 1))]; this.rect(x, y + j, w, hh, c); this.hl(x, x + w - 1, y + j + hh - 1, farben[farben.length - 1]);
      for (let k = 0; k < w / 10; k++) { const xa = x + Math.floor(r() * w); this.hl(xa, Math.min(x + w - 1, xa + 2 + Math.floor(r() * 8)), y + j + Math.floor(r() * Math.max(1, hh - 1)), K.stufe(c, -1)); } }
  }
};
P.bild = function (cv, x, y) { this.x.drawImage(cv, this.ox + Math.round(x), this.oy + Math.round(y)); };

// ------------------------------------------------------------ Kontur um nicht-transparente Pixel (für Figuren und Dinge)
K.kontur = function (cv, farbe, nurAussen) {
  const x = cv.getContext('2d'), w = cv.width, h = cv.height, d = x.getImageData(0, 0, w, h), a = d.data, src = new Uint8Array(w * h);
  for (let i = 0; i < w * h; i++) src[i] = a[i * 4 + 3] > 0 ? 1 : 0;
  const rgb = RGB[farbe] || [11, 10, 13];
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const k = j * w + i; if (src[k]) continue;
    if ((i > 0 && src[k - 1]) || (i < w - 1 && src[k + 1]) || (j > 0 && src[k - w]) || (j < h - 1 && src[k + w])) { a[k * 4] = rgb[0]; a[k * 4 + 1] = rgb[1]; a[k * 4 + 2] = rgb[2]; a[k * 4 + 3] = 255; }
  }
  x.putImageData(d, 0, 0); return cv;
};

// ------------------------------------------------------------ Figuren-Shader: farbige Kontur statt Schwarz, Kantenlicht, Schatten
K.figurShader = function (cv) {
  const x = cv.getContext('2d'), w = cv.width, h = cv.height, d = x.getImageData(0, 0, w, h), a = d.data, src = new Uint8ClampedArray(a);
  const op = function (i, j) { return i >= 0 && j >= 0 && i < w && j < h && src[(j * w + i) * 4 + 3] > 0; };
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const k = (j * w + i) * 4;
    if (src[k + 3] > 0) {
      let f = 1;
      if (!op(i - 1, j) || !op(i, j - 1)) f = 1.18;           // Licht von links oben
      else if (!op(i + 1, j) || !op(i, j + 1)) f = 0.8;       // Schatten rechts unten
      else if (!op(i + 2, j)) f = 0.9;
      if (f !== 1) { a[k] = Math.min(255, src[k] * f + (f > 1 ? 6 : 0)); a[k + 1] = Math.min(255, src[k + 1] * f + (f > 1 ? 5 : 0)); a[k + 2] = Math.min(255, src[k + 2] * f + (f > 1 ? 3 : 0)); }
      continue;
    }
    // Kontur: dunkle Fassung der Nachbarfarbe (Sel-out), unten etwas kräftiger
    let n = -1;
    if (op(i, j - 1)) n = ((j - 1) * w + i) * 4; else if (op(i - 1, j)) n = (j * w + i - 1) * 4; else if (op(i + 1, j)) n = (j * w + i + 1) * 4; else if (op(i, j + 1)) n = ((j + 1) * w + i) * 4;
    if (n < 0) continue;
    const t = op(i, j - 1) ? 0.22 : 0.32;
    a[k] = src[n] * t + 8; a[k + 1] = src[n + 1] * t + 6; a[k + 2] = src[n + 2] * t + 9; a[k + 3] = 255;
  }
  x.putImageData(d, 0, 0); return cv;
};
// ------------------------------------------------------------ Veredeln eines Hintergrunds: Raster zu Mitteltönen glätten,
// Bodentiefe, Kantenlicht an Hell-Dunkel-Grenzen, feine Körnung. Macht aus „gerechnet“ ein gemaltes Bild.
K.veredeln = function (cv, opt) {
  opt = opt || {};
  const x = cv.getContext('2d'), w = cv.width, h = cv.height, d = x.getImageData(0, 0, w, h), a = d.data, s = new Uint8ClampedArray(a);
  const px = function (i, j) { return (j * w + i) * 4; };
  const gleich = function (p, q) { return Math.abs(s[p] - s[q]) + Math.abs(s[p + 1] - s[q + 1]) + Math.abs(s[p + 2] - s[q + 2]) < 18; };
  for (let j = 1; j < h - 1; j++) for (let i = 1; i < w - 1; i++) {
    const k = px(i, j), l = px(i - 1, j), r = px(i + 1, j), o = px(i, j - 1), u = px(i, j + 1);
    // Schachbrett: alle vier Nachbarn gleich, Mitte anders -> Mischfarbe
    if (gleich(l, r) && gleich(o, u) && gleich(l, o) && !gleich(k, l)) {
      const m = 0.5; a[k] = s[k] * m + s[l] * (1 - m); a[k + 1] = s[k + 1] * m + s[l + 1] * (1 - m); a[k + 2] = s[k + 2] * m + s[l + 2] * (1 - m);
      a[l] = a[l]; // Nachbarn bleiben
    } else if (gleich(o, u) && !gleich(k, o)) {
      // Zeilenraster: Ober- und Unterzeile gleich, diese anders -> mischen
      for (let c = 0; c < 3; c++) a[k + c] = s[k + c] * 0.5 + s[o + c] * 0.5;
    } else if (gleich(l, r) && !gleich(k, l)) {
      for (let c = 0; c < 3; c++) a[k + c] = s[k + c] * 0.6 + s[l + c] * 0.4;
    }
  }
  // zweiter Durchgang: verbliebene Einzelpunkte im Raster mit ihren Nachbarn mischen
  const t = new Uint8ClampedArray(a);
  for (let j = 1; j < h - 1; j++) for (let i = 1; i < w - 1; i++) {
    const k = px(i, j), l = px(i - 1, j), r = px(i + 1, j);
    const dl = Math.abs(t[k] - t[l]) + Math.abs(t[k + 1] - t[l + 1]) + Math.abs(t[k + 2] - t[l + 2]), dr = Math.abs(t[k] - t[r]) + Math.abs(t[k + 1] - t[r + 1]) + Math.abs(t[k + 2] - t[r + 2]);
    if (dl > 40 && dr > 40 && Math.abs(t[l] - t[r]) + Math.abs(t[l + 1] - t[r + 1]) < 20) { for (let c = 0; c < 3; c++) a[k + c] = t[k + c] * 0.55 + (t[l + c] + t[r + c]) * 0.225; }
  }
  // Bodentiefe: hinten etwas dunstiger/kühler, vorn wärmer und heller
  const boden = opt.boden || Math.round(h * 0.68);
  for (let j = 0; j < h; j++) {
    const f = j < boden ? 0 : (j - boden) / (h - boden);
    const dunst = j < boden ? Math.max(0, 1 - j / boden) * 0.06 : 0;
    for (let i = 0; i < w; i++) {
      const k = px(i, j);
      if (j >= boden) { a[k] = Math.min(255, a[k] * (0.9 + f * 0.16) + f * 6); a[k + 1] = Math.min(255, a[k + 1] * (0.9 + f * 0.13) + f * 3); a[k + 2] = a[k + 2] * (0.92 + f * 0.06); }
      else if (dunst) { a[k] = a[k] * (1 - dunst) + 190 * dunst; a[k + 1] = a[k + 1] * (1 - dunst) + 196 * dunst; a[k + 2] = a[k + 2] * (1 - dunst) + 206 * dunst; }
    }
  }
  // Körnung
  let z = 12345;
  for (let k = 0; k < a.length; k += 4) { z = (z * 1103515245 + 12345) & 0x7fffffff; const n = ((z >> 16) % 9) - 4; a[k] += n; a[k + 1] += n; a[k + 2] += n; }
  x.putImageData(d, 0, 0); return cv;
};
// ------------------------------------------------------------ Umfärben einer ganzen Leinwand (Nacht, Regen, Abend)
K.toenen = function (cv, art) {
  const x = cv.getContext('2d'), d = x.getImageData(0, 0, cv.width, cv.height), a = d.data;
  for (let i = 0; i < a.length; i += 4) {
    if (a[i + 3] === 0) continue;
    let r = a[i], g = a[i + 1], b = a[i + 2]; const L = r * 0.3 + g * 0.59 + b * 0.11;
    if (art === 'nacht') { r = L * 0.32 + r * 0.08; g = L * 0.38 + g * 0.08; b = L * 0.62 + b * 0.12 + 6; }
    else if (art === 'nachtFigur') { r = L * 0.42 + r * 0.22; g = L * 0.46 + g * 0.2; b = L * 0.6 + b * 0.24 + 8; }
    else if (art === 'mond') { r = L * 0.5 + r * 0.3; g = L * 0.56 + g * 0.3; b = L * 0.7 + b * 0.36 + 14; }
    else if (art === 'laterne') { r = r * 0.75 + L * 0.2 + 20; g = g * 0.6 + L * 0.15 + 6; b = b * 0.4 + L * 0.1; }
    else if (art === 'regen') { r = r * 0.62 + L * 0.18; g = g * 0.66 + L * 0.2; b = b * 0.7 + L * 0.26 + 6; }
    else if (art === 'abend') { r = r * 0.82 + 22; g = g * 0.66 + 8; b = b * 0.55 + 6; }
    else if (art === 'morgen') { r = r * 0.9 + 10; g = g * 0.92 + 8; b = b * 0.96 + 10; }
    else if (art === 'sepia') { r = L * 0.95 + 18; g = L * 0.82 + 8; b = L * 0.62; }
    a[i] = r; a[i + 1] = g; a[i + 2] = b;
  }
  // auf die Palette zurückrunden, damit das Bild nicht verschwimmt
  K.aufPalette(a);
  x.putImageData(d, 0, 0); return cv;
};
const PAL_LIST = Object.keys(RGB).map(function (k) { return RGB[k]; });
const PCACHE = new Map();
K.aufPalette = function (a) {
  for (let i = 0; i < a.length; i += 4) {
    if (a[i + 3] === 0) continue;
    const key = ((a[i] >> 2) << 12) | ((a[i + 1] >> 2) << 6) | (a[i + 2] >> 2);
    let c = PCACHE.get(key);
    if (!c) { let best = null, bd = 1e9; for (let j = 0; j < PAL_LIST.length; j++) { const p = PAL_LIST[j], dr = p[0] - a[i], dg = p[1] - a[i + 1], db = p[2] - a[i + 2], dd = dr * dr * 3 + dg * dg * 4 + db * db * 2; if (dd < bd) { bd = dd; best = p; } } c = best; PCACHE.set(key, c); }
    a[i] = c[0]; a[i + 1] = c[1]; a[i + 2] = c[2];
  }
};

// ------------------------------------------------------------ kleine Helfer
K.clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
K.warteMs = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
K.esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
})(K);
