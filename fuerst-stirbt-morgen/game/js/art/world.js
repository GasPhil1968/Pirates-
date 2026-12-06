/* world.js — Atmosphäre über der gemalten Welt: Farbstimmung je Viertel und Tageszeit (im Farbraum, nicht als Schleier),
   sanfte Randabdunklung, Nebel, Dunst, Vögel, Glühwürmchen, Staub im Licht, fallende Blätter.
   Teure Teile (Nebeltextur, Farbtabellen, Abdunklung) werden einmal berechnet und wiederverwendet. */
(function (FS) {
'use strict';
const F = FS.F, W = 320, H = 144, tex = FS.tex;
const WORLD = FS.WORLD = {};
// ------------------------------------------------------------------ vorberechnete Nebeltextur (kachelbar)
const NW = 256, NH = 64, NOI = new Float32Array(NW * NH);
for (let y = 0; y < NH; y++) for (let x = 0; x < NW; x++) {
  // kachelbar durch Überblenden zweier Hälften
  const a = FS.fbm(x * 0.045, y * 0.12, 3), b = FS.fbm((x - NW) * 0.045, y * 0.12, 3), k = x / NW;
  NOI[y * NW + x] = a * (1 - k) + b * k;
}
function noi(x, y) { x = ((x | 0) % NW + NW) % NW; y = ((y | 0) % NH + NH) % NH; return NOI[y * NW + x]; }
// ------------------------------------------------------------------ Randabdunklung (wie Tusche, die zum Blattrand ausläuft)
const VIG = new Float32Array(W * H);
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const dx = (x - W / 2) / (W / 2), dy = (y - H * 0.46) / (H * 0.62); const d = Math.sqrt(dx * dx * 0.85 + dy * dy); const s = Math.max(0, Math.min(1, (d - 0.62) / 0.6)); const v = s * s * 0.34, B = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5][(y & 3) * 4 + (x & 3)] / 16; VIG[y * W + x] = 1 - Math.min(2, Math.floor(v / 0.11 + B)) * 0.11; }   // 2.6: Stufen statt Verlauf
// ------------------------------------------------------------------ Farbstimmung: Tabellen je Kanal + Sättigung
const gradeCache = {};
function buildGrade(g, t) {
  const lift = [0, 1, 2].map(function (i) { return (g ? g.lift[i] : 0) + (t ? t.lift[i] : 0); });
  const gain = [0, 1, 2].map(function (i) { return (g ? g.gain[i] : 1) * (t ? t.gain[i] : 1); });
  const con = g ? g.con : 1, sat = (g ? g.sat : 1) * (t ? t.sat : 1);
  const L = [new Uint8ClampedArray(256), new Uint8ClampedArray(256), new Uint8ClampedArray(256)];
  for (let c = 0; c < 3; c++) for (let v = 0; v < 256; v++) { let x = v / 255; x = 0.5 + (x - 0.5) * con; x = Math.max(0, x); const o = x * gain[c] * 255 + lift[c] * Math.pow(1 - Math.min(1, x), 2); L[c][v] = o; }
  return { L: L, sat: sat };
}
let cur = null, curKey = '';
WORLD.setRoom = function (id, G) {
  const d = FS.DISTRICT ? FS.DISTRICT(id, G) : null; WORLD.d = d;
  const key = id + ':' + (G ? G.act : 0);
  if (!gradeCache[key]) gradeCache[key] = d && d.grade ? buildGrade(d.grade, d.tgrade) : buildGrade(null, null);
  cur = gradeCache[key]; curKey = key; particles = null;
};
const FILM = buildGrade({ lift: [6, 8, 16], gain: [0.96, 0.98, 1.0], sat: 0.82, con: 1.12 }, null);
// Farbstimmungen der Zwischensequenzen: Erinnerung entsättigt und kühl, Sommer hell und luftig (nicht gelb), Nacht Indigo
const CINE_TONES = {
  film: buildGrade({ lift: [6, 8, 16], gain: [0.96, 0.98, 1.0], sat: 0.84, con: 1.12 }, null),
  memory: buildGrade({ lift: [16, 18, 26], gain: [0.9, 0.93, 0.98], sat: 0.5, con: 1.0 }, null),
  night: buildGrade({ lift: [2, 6, 20], gain: [0.76, 0.84, 1.02], sat: 0.72, con: 1.12 }, null),
  dawn: buildGrade({ lift: [10, 8, 18], gain: [0.95, 0.92, 0.98], sat: 0.86, con: 1.06 }, null),
  summer: buildGrade({ lift: [12, 14, 16], gain: [0.99, 1.01, 0.98], sat: 0.78, con: 0.96 }, null),
  winter: buildGrade({ lift: [14, 16, 22], gain: [0.9, 0.94, 1.0], sat: 0.45, con: 1.04 }, null)
};
let cineG = null;
WORLD.cineTone = function (name) { cineG = CINE_TONES[name] || CINE_TONES.film; };
const TITLE = buildGrade({ lift: [4, 6, 14], gain: [0.96, 0.98, 1.02], sat: 0.9, con: 1.08 }, null);
// ------------------------------------------------------------------ Hintergrund als ruhige Tuschefläche
// Der statische Hintergrund eines Raums wird einmal kantenerhaltend geglättet (Sigma-Filter, drei Durchgänge,
// Einzelpunkte entfernt). Pro Bild werden nur Pixel ersetzt, die noch genau dem Hintergrund entsprechen –
// Figuren, Wasser, Feuer und alles Bewegte bleiben pixelscharf.
function sigma(src, w, h, T, despeckle) {
  const out = new Uint8ClampedArray(src.length);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = (y * w + x) * 4, r = src[i], g = src[i + 1], b = src[i + 2]; let sr = r * 2, sg = g * 2, sb = b * 2, n = 2, ar = 0, ag = 0, ab = 0, an = 0, sim = 0;
    for (let dy = -1; dy <= 1; dy++) { const yy = y + dy; if (yy < 0 || yy >= h) continue;
      for (let dx = -1; dx <= 1; dx++) { const xx = x + dx; if ((dx === 0 && dy === 0) || xx < 0 || xx >= w) continue;
        const j = (yy * w + xx) * 4, qr = src[j], qg = src[j + 1], qb = src[j + 2]; ar += qr; ag += qg; ab += qb; an++;
        const d = Math.max(Math.abs(qr - r), Math.abs(qg - g), Math.abs(qb - b));
        if (d < T) { const wt = (dx === 0 || dy === 0) ? 2 : 1; sr += qr * wt; sg += qg * wt; sb += qb * wt; n += wt; sim++; } } }
    if (despeckle && sim <= 1 && an) { out[i] = ar / an; out[i + 1] = ag / an; out[i + 2] = ab / an; }
    else { out[i] = sr / n; out[i + 1] = sg / n; out[i + 2] = sb / n; }
    out[i + 3] = 255;
  }
  return out;
}
function sig(img) { let s = img.w * 31 + img.h; for (let k = 0; k < 211; k++) { const q = Math.floor(k * 7919 % img.d.length); s = (s * 33 + img.d[q]) | 0; } return s; }
// „fein“ (je Raum wählbar): ein leichter Durchgang ohne Entfernen von Einzelpunkten – dünne Rätseldinge (Stäbchen, Ritzen,
// Schriftzeichen) bleiben erhalten, nur das Pixelrauschen der Flächen wird ruhiger.
function bgSmooth(img, fine) {
  const sg = sig(img) + (fine ? 1 : 0); if (img._sm && img._smSig === sg) return img._sm;
  const raw = new Uint8ClampedArray(img.w * img.h * 4); FS.toRGBA(img, raw);
  let a;
  if (fine) { a = sigma(raw, img.w, img.h, 60, false); a = sigma(a, img.w, img.h, 40, false); }
  else { a = sigma(raw, img.w, img.h, 84, true); a = sigma(a, img.w, img.h, 52, true); a = sigma(a, img.w, img.h, 30, false); }
  img._sm = a; img._smSig = sg; return a;
}
WORLD.prepare = function (img) { if (img) bgSmooth(img); };
// Nebel als echte Transparenz (nach dem Zusammensetzen, vor der Farbstimmung)
const FOG = { nebel: [[205, 200, 192], 70, 136, 0.4, 5], 'nebel-nacht': [[86, 96, 128], 84, 140, 0.36, 3], dunst: [[200, 182, 160], 26, 94, 0.28, 4], mist: [[196, 190, 186], 74, 132, 0.3, 4], titel: [[96, 108, 132], 84, 114, 0.5, 3] };
function fogRGBA(out, f, t, kx, o) {
  const bd = o && o.bg ? o.bg.d : null, bw = o && o.bg ? o.bg.w : 0, fd = o ? o.fb.d : null, okx = o ? (o.kx | 0) : 0;
  const c = f[0], y0 = f[1], y1 = f[2], dens = f[3], drift = f[4];
  for (let y = y0; y < y1; y++) { const fy = Math.sin(Math.PI * (y - y0) / (y1 - y0)); if (fy <= 0) continue;
    for (let x = 0; x < W; x++) { let a = (noi(x + kx * 0.5 + t * drift, y * 0.9 + t * 1.2) - 0.3) * 1.6 * fy * dens; if (a <= 0) continue; if (a > 0.85) a = 0.85; if (bd && fd[y * W + x] !== bd[y * bw + x + okx]) a *= 0.25;
      const i = (y * W + x) * 4; out[i] += (c[0] - out[i]) * a; out[i + 1] += (c[1] - out[i + 1]) * a; out[i + 2] += (c[2] - out[i + 2]) * a; } }
}
WORLD.post = function (out, o) {
  const mode = o.mode, smooth = false;   // 2.6: keine Laufzeit-Glättung mehr – das Bild bleibt Pixel für Pixel so, wie es gezeichnet ist
  if (smooth && o.bg && !o.raw) {   // „aus“: Räume, die 2.4 Pixel für Pixel gezeichnet sind, werden nicht weichgezeichnet
    const SB = bgSmooth(o.bg, o.fine), bw = o.bg.w, bd = o.bg.d, fd = o.fb.d, kx = o.kx | 0;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const k = y * W + x, bx = x + kx; if (bx < 0 || bx >= bw) continue; const bk = y * bw + bx; if (fd[k] === bd[bk]) { const i = k * 4, j = bk * 4; out[i] = SB[j]; out[i + 1] = SB[j + 1]; out[i + 2] = SB[j + 2]; } }
  }
  if (smooth && (mode === 'fight' || mode === 'moment')) out.set(sigma(sigma(out, W, H, 66, true), W, H, 36, false));
  if (mode === 'title') fogRGBA(out, FOG.titel, o.t, 0, o);
  else if (o.bg && WORLD.d && WORLD.d.out) { const w = WORLD.d.weather; const f = FOG[w] || (WORLD.d.mist ? FOG.mist : null); if (f) fogRGBA(out, f, o.t, o.kx, o); }
  if (o.casters && o.bg) shadows(out, o);
  WORLD.grade(out, mode);
  lights(out, o);
  snapPal(out, gradeOf(mode), o.kx | 0);   // Muster hängt an der Welt (kx), nicht am Schirm – kein Krabbeln beim Schwenk. Licht, Schatten, Nebel und Vignette rasten auf die Raumpalette ein
  // Abblende und Weißblitz der Zwischensequenzen
  if (o.dim > 0 || o.white > 0) { const d = 1 - Math.min(1, o.dim || 0), w = Math.min(1, o.white || 0); for (let i = 0; i < out.length; i += 4) { out[i] = out[i] * d + (255 - out[i] * d) * w; out[i + 1] = out[i + 1] * d + (255 - out[i + 1] * d) * w; out[i + 2] = out[i + 2] * d + (250 - out[i + 2] * d) * w; } }
};
// ------------------------------------------------------------------ Kontaktschatten: weich, nach Lichtrichtung versetzt, nur auf dem Untergrund
function shadows(out, o) {
  const bd = o.bg.d, bw = o.bg.w, fd = o.fb.d, kx = o.kx | 0, outdoor = WORLD.d && WORLD.d.out;
  o.casters.forEach(function (c) {
    const rx = Math.max(4, c.w * (outdoor ? 0.95 : 0.78)), ry = Math.max(1.6, rx * (outdoor ? 0.24 : 0.3));
    const away = o.lightX != null ? (c.x < o.lightX ? -1 : 1) : 1;   // Schatten fällt von der Lichtquelle weg
    const cx = c.x + rx * (outdoor ? 0.32 : (o.lightX != null ? 0.3 : 0.16)) * away, cy = c.y - 0.6, k0 = c.cat ? 0.32 : 0.42;
    for (let y = Math.max(0, Math.floor(cy - ry)); y <= Math.min(H - 1, Math.ceil(cy + ry)); y++) for (let x = Math.max(0, Math.floor(cx - rx)); x <= Math.min(W - 1, Math.ceil(cx + rx)); x++) {
      const dx = (x + 0.5 - cx) / rx, dy = (y + 0.5 - cy) / ry, q = dx * dx + dy * dy; if (q >= 1) continue;
      const k = y * W + x, bx = x + kx; if (bx < 0 || bx >= bw || fd[k] !== bd[y * bw + bx]) continue;   // nur Boden, nicht die Figur selbst
      const a = k0 * Math.pow(1 - q, 1.4) * (dx * away < -0.3 ? 0.7 : 1), i = k * 4;
      out[i] *= 1 - a; out[i + 1] *= 1 - a * 0.95; out[i + 2] *= 1 - a * 0.82;   // Schatten zum Indigo hin, nicht schwarz
    }
  });
}
// ------------------------------------------------------------------ Lokale Lichtquellen: Laternen und Feuer erzeugen warme Inseln, der Rest bleibt kühl
const LIT = {}; [FS.F.o4, FS.F.o5, FS.F.o6].forEach(function (c) { LIT[c] = 1; });
function staticLights(img) {   // leuchtende Laternenkörper im Hintergrundbild finden (einmal je Bild)
  if (img._lights && img._lightSig === img._smSig) return img._lights;
  const CS = 6, cw = Math.ceil(img.w / CS), ch = Math.ceil(img.h / CS), cnt = new Uint16Array(cw * ch);
  for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) if (LIT[img.d[y * img.w + x]]) cnt[Math.floor(y / CS) * cw + Math.floor(x / CS)]++;
  const seen = new Uint8Array(cw * ch), L = [];
  for (let c = 0; c < cw * ch; c++) {
    if (seen[c] || cnt[c] < 3) continue; const st = [c]; seen[c] = 1; let x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1, n = 0;
    while (st.length) { const q = st.pop(), qx = q % cw, qy = Math.floor(q / cw); n += cnt[q]; x0 = Math.min(x0, qx); x1 = Math.max(x1, qx); y0 = Math.min(y0, qy); y1 = Math.max(y1, qy);
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) { const nx = qx + d[0], ny = qy + d[1]; if (nx < 0 || ny < 0 || nx >= cw || ny >= ch) return; const m = ny * cw + nx; if (!seen[m] && cnt[m] >= 3) { seen[m] = 1; st.push(m); } }); }
    const w = (x1 - x0 + 1) * CS, h = (y1 - y0 + 1) * CS; if (n < 22 || w > 36 || h > 32) continue;   // kleine Fensterpunkte und breite Himmelsbänder sind keine Lampen
    L.push({ x: (x0 + x1 + 1) * CS / 2, y: (y0 + y1 + 1) * CS / 2, r: 15 + Math.min(14, Math.sqrt(n)), s: 0.9 });
  }
  img._lights = L; img._lightSig = img._smSig; return L;
}
function lights(out, o) {
  const list = [], t = o.t || 0;
  if (o.bg) { const kx = o.kx | 0; staticLights(o.bg).forEach(function (l, i) { const x = l.x - kx; if (x > -60 && x < W + 60) list.push({ x: x, y: l.y, r: l.r, s: l.s * (0.92 + Math.sin(t * 5.3 + i * 1.7) * 0.05 + Math.sin(t * 11.7 + i) * 0.03) }); }); }
  FS.LIGHTS.forEach(function (l, i) { list.push({ x: l.x, y: l.y, r: l.r, cool: l.cool, s: l.s * (l.cool ? 1 : (0.9 + Math.sin(t * 6.1 + i * 2.3) * 0.06)) }); });
  FS.LIGHTS.length = 0;
  list.forEach(function (l) {
    const R = Math.max(18, l.r * 2.3), s = Math.min(1.6, l.s) * 0.5;
    for (let y = Math.max(0, Math.floor(l.y - R)); y < Math.min(H, l.y + R); y++) for (let x = Math.max(0, Math.floor(l.x - R)); x < Math.min(W, l.x + R); x++) {
      const d = Math.hypot(x - l.x, (y - l.y) * 1.1) / R; if (d >= 1) continue; const f = (1 - d) * (1 - d) * s, i = (y * W + x) * 4;
      if (l.cool) { out[i] += f * (out[i] * 0.3 + 12); out[i + 1] += f * (out[i + 1] * 0.42 + 20); out[i + 2] += f * (out[i + 2] * 0.62 + 34); }
      else { out[i] += f * (out[i] * 0.9 + 46); out[i + 1] += f * (out[i + 1] * 0.42 + 22); out[i + 2] += f * (4 - out[i + 2] * 0.14); }
    }
  });
}
function gradeOf(mode) { return mode === 'cine' ? (cineG || CINE_TONES.film) : (mode === 'fight' || mode === 'moment' ? FILM : (mode === 'title' ? TITLE : cur)); }
// ------------------------------------------------------------------ Palettenraster (2.6)
// Nach Licht, Kontaktschatten, Nebel und Vignette liegen Pixel zwischen den Palettenfarben – weiche Verläufe, die nach
// Malprogramm aussehen. Jeder Pixel wird deshalb auf die nächste Farbe der Raumpalette gesetzt (die 106 Grundfarben durch
// die Farbstimmung des Ortes), mit einem leichten 4×4-Raster an den Übergängen: Schatten werden zu Flächen in zwei, drei Stufen.
const SNAP = new Map(), BAY4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
function snapTable(g) {
  const key = g || 0; let S = SNAP.get(key); if (S) return S;
  const pal = FS.RGB.map(function (c) { let r = c[0], gg = c[1], b = c[2]; if (g) { r = g.L[0][r]; gg = g.L[1][gg]; b = g.L[2][b]; if (g.sat !== 1) { const l = r * 0.3 + gg * 0.59 + b * 0.11; r = l + (r - l) * g.sat; gg = l + (gg - l) * g.sat; b = l + (b - l) * g.sat; } } return [Math.max(0, Math.min(255, r)), Math.max(0, Math.min(255, gg)), Math.max(0, Math.min(255, b))]; });
  const t = new Uint8Array(32768);
  for (let i = 0; i < 32768; i++) { const r = ((i >> 10) & 31) * 8 + 4, gg = ((i >> 5) & 31) * 8 + 4, b = (i & 31) * 8 + 4; let bi = 0, bd = 1e9;
    for (let k = 0; k < pal.length; k++) { const q = pal[k], dr = r - q[0], dg = gg - q[1], db = b - q[2], d = dr * dr * 3 + dg * dg * 4 + db * db * 2; if (d < bd) { bd = d; bi = k; } } t[i] = bi; }
  S = { t: t, pal: pal }; SNAP.set(key, S); if (SNAP.size > 24) SNAP.delete(SNAP.keys().next().value); return S;
}
function snapPal(out, g, kx) {
  const S = snapTable(g), t = S.t, pal = S.pal;
  for (let y = 0, p = 0; y < H; y++) for (let x = 0; x < W; x++, p += 4) {
    const o = (BAY4[(y & 3) * 4 + ((x + kx) & 3)] - 7.5) * 1.2;
    const r = Math.max(0, Math.min(255, out[p] + o)) >> 3, gg = Math.max(0, Math.min(255, out[p + 1] + o)) >> 3, b = Math.max(0, Math.min(255, out[p + 2] + o)) >> 3;
    const c = pal[t[(r << 10) | (gg << 5) | b]]; out[p] = c[0]; out[p + 1] = c[1]; out[p + 2] = c[2];
  }
}
WORLD.grade = function (out, mode) {
  const g = gradeOf(mode);
  if (!g) return; const L0 = g.L[0], L1 = g.L[1], L2 = g.L[2], s = g.sat, vig = mode !== 'closeup';
  for (let i = 0, p = 0; i < out.length; i += 4, p++) {
    let r = L0[out[i]], gg = L1[out[i + 1]], b = L2[out[i + 2]];
    if (s !== 1) { const l = r * 0.3 + gg * 0.59 + b * 0.11; r = l + (r - l) * s; gg = l + (gg - l) * s; b = l + (b - l) * s; }
    if (vig) { const v = VIG[p]; r *= v; gg *= v; b *= v; }
    out[i] = r; out[i + 1] = gg; out[i + 2] = b;
  }
};
// ------------------------------------------------------------------ Teilchen: Vögel, Glühwürmchen, Staub, Blätter
let particles = null;
function seedParticles(d) {
  const r = FS.rng(1234), P = { birds: [], flies: [], dust: [], leaves: [] };
  if (d.birds) for (let i = 0; i < 3; i++) P.birds.push({ ph: r() * 40, y: 8 + r() * 20, sp: 14 + r() * 8, off: i * 7 });
  if (d.flies) for (let i = 0; i < 10; i++) P.flies.push({ x: r() * W, y: 60 + r() * 60, ph: r() * 6, sp: 0.3 + r() * 0.5 });
  if (d.dust) for (let i = 0; i < 14; i++) P.dust.push({ x: r() * W, y: 20 + r() * 90, ph: r() * 6, sp: 0.4 + r() * 0.6 });
  if (d.leaves) for (let i = 0; i < 5; i++) P.leaves.push({ x: r() * W, ph: r() * 20, sp: 8 + r() * 6, c: [F.o2, F.r3, F.y2, F.b4][i % 4] });
  return P;
}
function mist(fb, t, kx, y0, y1, dens, drift) {
  const UP = FS.UP, d = fb.d;
  for (let y = y0; y < y1; y++) {
    const fy = Math.sin(Math.PI * (y - y0) / (y1 - y0)); if (fy <= 0) continue;
    const ny = y * 0.9;
    for (let x = 0; x < W; x++) {
      const n = noi(x + kx * 0.5 + t * drift, ny + t * 1.2) * fy * dens;
      if (n > FS.bayer(x, y) + 0.32) { const k = y * W + x; d[k] = UP[d[k]]; }
    }
  }
}
WORLD.front = function (fb, v) {
  const d = WORLD.d; if (!d) return; const t = v.t, kx = v.kx;
  if (!particles) particles = seedParticles(d);
  // Vögel: ein kleiner Zug, der ab und zu über den Himmel streicht
  particles.birds.forEach(function (b) {
    const per = 34, ph = ((t + b.ph) % per); if (ph > 22) return;
    const x = Math.round(-10 + ph * b.sp + b.off), y = Math.round(b.y + Math.sin(ph * 0.8) * 2), fl = Math.floor(t * 6 + b.off) % 2;
    const c = F.k2; fb.px(x, y, c); fb.px(x - 1, y - fl, c); fb.px(x + 1, y - fl, c); fb.px(x - 2, y - 1 + fl, c); fb.px(x + 2, y - 1 + fl, c);
  });
  particles.flies.forEach(function (q) {
    const a = (Math.sin(t * 1.7 * q.sp + q.ph) + 1) / 2; if (a < 0.35) return;
    const x = Math.round((q.x + Math.sin(t * 0.3 + q.ph) * 14 - kx * 0.2 + W * 4) % W), y = Math.round(q.y + Math.sin(t * 0.5 + q.ph * 2) * 6);
    fb.px(x, y, a > 0.8 ? F.y5 : F.y4); if (a > 0.85) { fb.px(x + 1, y, F.y3); fb.px(x - 1, y, F.y3); }
  });
  particles.dust.forEach(function (q) {
    const x = Math.round((q.x + Math.sin(t * 0.2 + q.ph) * 10 + t * 1.5 * q.sp) % W), y = Math.round(q.y + Math.sin(t * 0.33 * q.sp + q.ph) * 8 - (t * 0.8 * q.sp) % 30);
    if ((Math.sin(t * 0.9 + q.ph * 3) + 1) / 2 < 0.4) return; const k = y * W + x; if (y < 0 || y >= H) return; const c = fb.d[k]; if (FS.lum(c) > 60) fb.d[k] = FS.UP[FS.UP[c]];
  });
  particles.leaves.forEach(function (q) {
    const per = 16, ph = (t + q.ph) % per, y = Math.round(-6 + ph * q.sp), x = Math.round((q.x + Math.sin(ph * 1.3) * 10 + ph * 6 - kx * 0.8) % (W + 20) + W + 20) % (W + 20) - 10;
    if (y > 136) return; const fl = Math.floor(ph * 5) % 3; fb.px(x, y, q.c); if (fl) fb.px(x + (fl === 1 ? 1 : -1), y, q.c); if (fl === 2) fb.px(x, y + 1, FS.DOWN[q.c]);
  });
};
// ------------------------------------------------------------------ Titelbild: Mizuhara in der Dämmerung.
// Links dunkle Häuserfront mit Noren (Platz für die Schrift), Mitte die Gasse mit Laternen und Bannern,
// dahinter Dächer im Abenddunst, darüber die Burg auf dem Hügel. Rechts im Vordergrund Ren, von hinten.
let tBase = null;
const LANT = [[108, 34, 1.0], [160, 58, 0.75], [236, 50, 0.85], [304, 30, 1.1]];
function paintTitleBase() {
  const R = FS.R, ramp = FS.ramp, hash = FS.hash, b = new FS.Img(W, H, F.k0), sc = FS.sc;
  // Himmel: Tusche und tiefes Indigo, nur über dem Horizont ein schmaler Rest Abendlicht
  FS.grad(b, 0, 0, W, 92, R('k0 k1 n0 n1 n2 n3 i3 g3 q3'), { pow: 1.15, noise: 0.1 });
  for (let y = 10; y < 70; y++) for (let x = 0; x < W; x++) { const n = FS.fbm(x * 0.018, y * 0.11, 3); if (n > 0.6 + (y - 10) * 0.002) b.px(x, y, FS.DOWN[b.get(x, y)]); else if (n < 0.33 && y > 40 && FS.bayer(x, y) < 0.5) b.px(x, y, FS.UP[b.get(x, y)]); }
  FS.stars(b, 0, 0, W, 22, 14, 5);
  // ferne Berge, kaum sichtbar
  FS.mountains(b, 0, W, 84, 18, R('n2 n3 i3 g2'), 7, 0.01);
  FS.mountains(b, 0, W, 90, 10, R('n1 n2 n3 g1'), 3, 0.02);
  // Burghügel mit Mauern, Burg mit Lichtkante links (Sonne geht links unter)
  b.poly([[150, 92], [176, 72], [196, 66], [252, 66], [272, 74], [300, 92]], function (x, y) { return ramp(R('k1 n0 n1'), 0.35 + (FS.noise(x * 0.1, y * 0.2) - 0.5) * 0.3, x, y); });
  for (let y = 66; y < 76; y++) for (let x = Math.round(196 - (y - 66) * 1.6); x < 252 + (y - 66) * 1.6; x++) b.px(x, y, tex.stone(x, y, R('k1 n0 n1 n2')));
  titleCastle(b, 200, 70);
  // Lichtkante links an Burg und Hügel
  // Dunst über der Stadt
  for (let y = 78; y < 98; y++) for (let x = 0; x < W; x++) { const k = 1 - Math.abs(y - 88) / 10; if (FS.bayer(x, y) < k * 0.55 * FS.fbm(x * 0.03, y * 0.2, 2)) b.px(x, y, FS.UP[b.get(x, y)]); }
  // Dächer der Stadt: drei Reihen, je näher, desto dunkler (Luftperspektive)
  const rows = [[92, 'n1 n2 n3', 0.6, 9], [100, 'k1 n1 n2', 0.5, 12], [108, 'k0 k1 k2', 0.4, 15]];
  rows.forEach(function (rw, ri) {
    const r = FS.rng(31 + ri * 7); let x = -10 - r() * 20;
    while (x < W + 10) {
      const w = rw[3] * (1.4 + r() * 1.6), top = rw[0] - 4 - r() * 6, eave = rw[0] + 2;
      sc.roof(b, Math.round(x), Math.round(x + w), Math.round(top), Math.round(eave), rw[1], 1.5 + r() * 2);
      for (let yy = eave + 1; yy < rw[0] + 10 + ri * 2; yy++) for (let xx = Math.round(x + 2); xx < x + w - 2; xx++) b.px(xx, yy, ramp(R(rw[1]), 0.2, xx, yy));
      if (r() < 0.55) { const wx = Math.round(x + w * (0.3 + r() * 0.4)); b.rect(wx, eave + 3, 3 + ri, 2 + (ri > 0 ? 1 : 0), r() < 0.5 ? F.o3 : F.o2); if (ri === 2) b.rect(wx + 1, eave + 3, 1, 3, F.o1); }
      x += w + 1 + r() * 4;
    }
  });
  // Rauchfahnen zwischen den Dächern
  [[60, 96], [182, 98], [290, 94]].forEach(function (q, i) { for (let y = q[1] - 30; y < q[1]; y++) { const k = (q[1] - y) / 30, xx = q[0] + Math.sin(y * 0.15 + i) * 3 * k + k * 12; for (let dx = -2; dx <= 2; dx++) if (FS.bayer(xx + dx, y) < 0.35 * (1 - k)) b.px(Math.round(xx + dx), y, FS.UP[b.get(Math.round(xx + dx), y)]); } });
  // Gasse: festgetretene Erde mit Pfützen, die das Abendrot spiegeln
  for (let y = 112; y < H; y++) for (let x = 0; x < W; x++) { const k = (y - 112) / 32; b.px(x, y, ramp(R('k0 k1 b0 b1 b2'), 0.3 + k * 0.25 + (FS.noise(x * 0.08, y * 0.3) - 0.5) * 0.25, x, y)); }
  [[150, 126, 26], [206, 134, 34]].forEach(function (q) { for (let k = 0; k < 4; k++) { const yy = q[1] + k * 2, hw = q[2] * (1 - k * 0.2); for (let x = Math.round(q[0] - hw); x < q[0] + hw; x++) if (FS.hash(x >> 1, yy) > 0.35) b.px(x, yy, k ? F.n2 : F.g3); } });
  // Linke Häuserfront (dunkles Holz, Schiebegitter, Noren), lässt Raum für den Titel
  for (let y = 18; y < 132; y++) for (let x = 0; x < 104 - Math.max(0, (y - 112)) * 0.4; x++) b.px(x, y, tex.planksV(x, y, R('k0 k1 b0 b1'), 7, 4));
  sc.roof(b, -4, 116, 10, 24, 'k0 k1 g0', 4);
  for (let x = 4; x < 100; x += 4) b.vl(x, 34, 110, F.k0);   // Gitter (Kōshi)
  b.rect(0, 108, 104, 3, F.b1);
  sc.noren(b, 20, 32, 56, 26, 'i0 i1 i2 i3', true);
  return b;
}
function titleCastle(b, cx, base) {   // Tenshu: Steinsockel, vier Geschosse mit Putzwänden, geschwungene Dächer, Ziergiebel
  const R = FS.R, ramp = FS.ramp;
  for (let y = 0; y < 11; y++) { const hw = 24 + y * 1.4; for (let x = Math.round(cx - hw); x < cx + hw; x++) b.px(x, base + y, tex.stone(x, base + y, R('k0 k1 n0 n1'))); }
  const tiers = [[46, 11], [36, 10], [28, 9], [20, 8]]; let y = base;
  tiers.forEach(function (t, i) {
    const wy0 = y - t[1], hw = t[0] / 2;
    for (let yy = wy0; yy < y; yy++) for (let x = Math.round(cx - hw); x < cx + hw; x++) b.px(x, yy, ramp(R('n1 n2 g2 g3 g4'), 0.75 - (x - cx + hw) / t[0] * 0.5 + (yy - wy0 < 1 ? -0.3 : 0), x, yy));
    for (let x = Math.round(cx - hw + 3); x < cx + hw - 3; x += 6) { const lit = FS.hash(x, i) > 0.55; b.rect(x, wy0 + 3, 2, 2, lit ? (FS.hash(i, x) > 0.5 ? F.o4 : F.o3) : F.k1); }
    const rw = hw + 5, ry0 = wy0 - 4; FS.sc.roof(b, Math.round(cx - rw), Math.round(cx + rw), ry0, wy0 + 1, 'k0 k1 v0 v1', 3);
    b.hl(Math.round(cx - rw), Math.round(cx + rw), wy0 + 1, F.k0);
    if (i === 1 || i === 2) b.poly([[cx - 7, ry0 + 1], [cx, ry0 - 4], [cx + 7, ry0 + 1]], function (x, yy) { return x < cx ? F.n2 : F.k1; });
    y = ry0 + 1;
  });
  b.px(cx - 9, y - 1, F.y4); b.px(cx + 9, y - 1, F.y4); b.px(cx - 9, y - 2, F.y3); b.px(cx + 9, y - 2, F.y3);
}
function lantern(b, x, y, s, fl) {
  const R = FS.R, h = Math.round(10 * s), w = Math.round(6 * s);
  b.vl(x, y - 6, y, F.k0);
  b.ellipse(x, y + h / 2, w / 2 + 0.5, h / 2, function (xx, yy) { return FS.ramp(R('r2 r3 r4 o3 o4 o5'), 0.75 * fl + 0.15 - Math.abs(xx - x) / w * 0.5 + ((yy - y) % 3 === 0 ? -0.15 : 0), xx, yy); });
  b.hl(x - w / 2 + 1, x + w / 2 - 1, y, F.k0); b.hl(x - w / 2 + 1, x + w / 2 - 1, y + h, F.k0);
  if (s > 0.9) { b.px(x, y + Math.round(h * 0.45), F.k1); b.px(x, y + Math.round(h * 0.55), F.k1); }
}
function banner(b, x, y0, y1, t, ph) {   // Nobori: senkrechte Fahne am Mast, weht im Abendwind
  const R = FS.R; b.vl(x, y0 - 4, y1 + 26, F.k0); b.hl(x, x + 9, y0 - 1, F.k0);
  for (let y = y0; y < y1; y++) { const k = (y - y0) / (y1 - y0), sw = Math.round(Math.sin(t * 2.2 + ph + k * 3) * 2 * k); for (let i = 1; i <= 8; i++) b.px(x + i + sw, y, FS.ramp(R('k1 i0 i1 i2'), 0.55 - i * 0.03 + (i === 1 ? -0.2 : 0), x + i, y)); }
  for (let k = 0; k < 3; k++) { const y = y0 + 6 + k * 9; b.rect(x + 3 + Math.round(Math.sin(t * 2.2 + ph + (y - y0) / (y1 - y0) * 3) * 2 * (y - y0) / (y1 - y0)), y, 3, 4, F.w1); }
}
WORLD.titleCastle = function (b, cx, base) { titleCastle(b, cx, base); };
WORLD.titleBase = function () { if (!tBase) tBase = paintTitleBase(); return tBase; };
FS.drawTitle = function (fb, t) {
  if (!tBase) tBase = paintTitleBase();
  fb.copyFrom(tBase, 0, 0);
  // ziehender Dunst zwischen den Dachreihen
  banner(fb, 132, 62, 100, t, 0); banner(fb, 290, 56, 96, t, 1.7);
  LANT.forEach(function (q, i) { const fl = 0.86 + Math.sin(t * 7 + i * 2.1) * 0.05 + Math.sin(t * 13.3 + i) * 0.04; lantern(fb, q[0], q[1], q[2], fl); });
  LANT.forEach(function (q) { FS.glow(fb, q[0], q[1] + 5 * q[2], 16 * q[2], t, 1.1); });
  // Ren von hinten, rechts im Vordergrund, schaut zur Burg; Ärmel und Zopf im Wind
  const cast = FS.CAST && FS.CAST.ren;
  if (cast) {
    const r = FS.drawFigure(cast, FS.POSES.hilt || FS.POSES.stand, 'B', 1.25, t);
    fb.blit(r.img, Math.round(256 - r.ox), Math.round(141 - r.oy), false, FS.LUT.shadow);
    // Lichtsaum vom Abendrot an der linken Kontur
    const x0 = Math.round(256 - r.ox), y0 = Math.round(141 - r.oy);
    for (let j = 0; j < r.img.h; j++) for (let i = 0; i < r.img.w; i++) { if (r.img.d[j * r.img.w + i] === FS.T) continue; const left = i === 0 || r.img.d[j * r.img.w + i - 1] === FS.T; if (left && FS.bayer(i, j) < 0.7) fb.px(x0 + i, y0 + j, j < r.img.h * 0.4 ? F.n4 : F.n2); }
  }
  // Blätter und Glut-Funken
  for (let i = 0; i < 6; i++) { const per = 14, ph = (t + i * 2.7) % per, x = Math.round((40 + i * 53 + ph * 9 + Math.sin(ph * 1.4 + i) * 8) % 330) - 5, y = Math.round(20 + ph * 9); if (y < 140) { fb.px(x, y, i % 2 ? F.o2 : F.r3); if (Math.floor(ph * 4) % 2) fb.px(x + 1, y, FS.DOWN[i % 2 ? F.o2 : F.r3]); } }
  // Krähen über der Burg
  for (let i = 0; i < 3; i++) { const ph = (t * 0.9 + i * 1.3) % 30; if (ph > 18) continue; const x = Math.round(150 + ph * 9 + i * 6), y = Math.round(18 + i * 3 + Math.sin(ph) * 2), fl = Math.floor(t * 5 + i) % 2; fb.px(x, y, F.k1); fb.px(x - 1, y - fl, F.k1); fb.px(x + 1, y - fl, F.k1); fb.px(x - 2, y - 1 + fl, F.k1); fb.px(x + 2, y - 1 + fl, F.k1); }
};
})(FS);
(function (FS) {
'use strict';
// ------------------------------------------------------------------ Ausstattung der Räume (einmal je Hintergrundbild)
// Umgebungsverdeckung in Ecken und unter Decken, Wasserflecken und Ruß auf Putz, Lichtbahnen aus Fenstern,
// und je Viertel eigene Dinge an den leeren Wänden. Nichts davon liegt auf einer Klickfläche.
const F = FS.F, R = FS.R, ramp = FS.ramp, hash = FS.hash, bayer = FS.bayer, tex = FS.tex, WORLD = FS.WORLD;
function darken(b, x0, y0, x1, y1, f) { for (let y = Math.max(0, y0); y < Math.min(b.h, y1); y++) for (let x = Math.max(0, x0); x < Math.min(b.w, x1); x++) { const v = f(x, y); if (v > bayer(x, y)) { const k = y * b.w + x; if (b.d[k] !== FS.T) b.d[k] = FS.DOWN[b.d[k]]; } } }
function lighten(b, x0, y0, x1, y1, f) { for (let y = Math.max(0, y0); y < Math.min(b.h, y1); y++) for (let x = Math.max(0, x0); x < Math.min(b.w, x1); x++) { const v = f(x, y); if (v > bayer(x, y)) { const k = y * b.w + x; if (b.d[k] !== FS.T) b.d[k] = FS.UP[b.d[k]]; } } }
function ao(b, floorY) {   // Decke und Boden-Wand-Kante abdunkeln, Ecken leicht
  darken(b, 0, 0, b.w, 16, function (x, y) { return (1 - y / 16) * 0.55; });
  darken(b, 0, floorY - 6, b.w, floorY + 3, function (x, y) { return (1 - Math.abs(y - floorY + 1) / 6) * 0.45; });
  darken(b, 0, 0, 14, b.h, function (x) { return (1 - x / 14) * 0.4; }); darken(b, b.w - 14, 0, b.w, b.h, function (x) { return (x - b.w + 14) / 14 * 0.4; });
}
function shaft(b, x0, x1, y0, dx, y1, s) {   // schräge Lichtbahn von einem Fenster zum Boden
  for (let y = y0; y < y1; y++) { const k = (y - y0) / (y1 - y0), a = x0 + dx * k, c = x1 + dx * k; for (let x = Math.floor(a); x < c; x++) { const e = Math.min(x - a, c - x) / 4; const v = (s || 0.5) * Math.min(1, e) * (1 - k * 0.5); if (v > bayer(x, y)) { const q = y * b.w + x; if (x >= 0 && x < b.w && b.d[q] !== FS.T) b.d[q] = FS.UP[b.d[q]]; } } }
}
function stains(b, x0, y0, x1, y1, seed, amt) { darken(b, x0, y0, x1, y1, function (x, y) { const n = FS.fbm(x * 0.07 + seed, y * 0.05, 3); return Math.max(0, n - 0.58) * (amt || 2.2); }); }
function scroll(b, x, y, w, h, Rp, glyph) {   // Hängerolle (Kakejiku) mit Pinselzeichen
  b.rect(x - 1, y, w + 2, 2, F.b1); b.rect(x - 1, y + h, w + 2, 2, F.b1); b.px(x + Math.floor(w / 2), y - 2, F.b2); b.line(x + Math.floor(w / 2), y - 2, x, y, F.b2); b.line(x + Math.floor(w / 2), y - 2, x + w - 1, y, F.b2);
  for (let j = y + 2; j < y + h; j++) for (let i = x; i < x + w; i++) b.px(i, j, ramp(R(Rp || 'c3 c4 w2 w3'), (i === x || i === x + w - 1) ? 0.15 : 0.7 + (hash(i, j) - 0.5) * 0.1, i, j));
  const cx = x + Math.floor(w / 2); (glyph || [[0, 4, 0, 10], [-2, 6, 2, 6], [-2, 12, 2, 16], [1, 13, -1, 18]]).forEach(function (s) { b.line(cx + s[0], y + s[1], cx + s[2], y + s[3], F.k1); });
  b.px(cx + 2, y + h - 4, F.r3); b.px(cx + 2, y + h - 3, F.r3);
}
function shelf(b, x, y, w) { b.rect(x, y, w, 2, F.b3); b.hl(x, x + w - 1, y + 2, F.b1); }
const DRESS = {
  kueche: function (b) {
    ao(b, 110); stains(b, 0, 10, b.w, 100, 3);
    darken(b, 60, 8, 126, 80, function (x, y) { return (1 - Math.abs(x - 93) / 34) * (1 - y / 90) * 0.9; });   // Ruß über dem Herd
    // Bambusfenster (Renji-mado) mit Blick in den Garten
    for (let y = 30; y < 62; y++) for (let x = 192; x < 238; x++) b.px(x, y, ramp(R('p1 p2 p3 p4 p5'), 0.45 + (FS.fbm(x * 0.12, y * 0.12, 2) - 0.5) * 0.7 + (y < 40 ? 0.15 : 0), x, y));
    for (let x = 194; x < 238; x += 5) b.vl(x, 30, 61, F.c2); b.rect(190, 28, 50, 2, F.b2); b.rect(190, 62, 50, 2, F.b2); b.vl(190, 28, 63, F.b2); b.vl(239, 28, 63, F.b2);
    // getrocknete Rettiche und Knoblauch am Balken
    [140, 148, 156].forEach(function (x, i) { b.vl(x, 12, 22 + i * 2, F.c1); for (let k = 0; k < 4; k++) b.ellipse(x + (k % 2) * 2 - 1, 24 + i * 2 + k * 4, 1.6, 2.4, k % 2 ? F.w2 : F.c3); });
    // Krüge und Fass am Boden
    b.ellipse(140, 104, 7, 8, function (x, y) { return ramp(R('b0 b1 b2 b3 b4'), 0.6 - (x - 133) / 20 + (y < 98 ? 0.1 : 0), x, y); }); b.rect(134, 96, 12, 2, F.b0);
    b.ellipse(232, 106, 6, 6, function (x, y) { return ramp(R('g0 g1 g2 g3'), 0.65 - (x - 226) / 16, x, y); });
  },
  papier: function (b) {
    ao(b, 110); stains(b, 0, 40, 210, 100, 7, 1.4);
    // Ladenschild (Kanban) an der Rückwand
    b.rect(66, 44, 78, 16, F.b1); b.rect(68, 46, 74, 12, F.b4); for (let i = 0; i < 4; i++) { const gx = 76 + i * 17; b.line(gx, 48, gx, 56, F.k1); b.line(gx - 3, 50, gx + 3, 50, F.k1); b.line(gx - 2, 54, gx + 3, 53, F.k1); }
    // Papierstapel (Rieswaren) am Boden, links
    for (let k = 0; k < 4; k++) { const x = 24 + k * 22, h = 10 + (k % 2) * 6; for (let j = 0; j < h; j++) for (let i = 0; i < 16; i++) b.px(x + i, 110 - j, ramp(R('w1 w2 w3 w4'), (j % 3 === 0 ? 0.35 : 0.75) - i / 60, x + i, 110 - j)); b.rect(x + 6, 110 - h, 4, h, F.r2); }
    // Trockenleinen mit frischen Bögen unter der Decke
    b.line(160, 14, 206, 12, F.c1); [164, 176, 188, 198].forEach(function (x, i) { for (let j = 0; j < 12; j++) for (let k = 0; k < 8; k++) b.px(x + k, 14 + j, ramp(R(['w2 w3 w4', 'y3 y4 y5', 'w2 w3 w4', 'q3 q4 q5'][i]), 0.7 - j * 0.02, x + k, 14 + j)); });
  },
  werkstatt: function (b) {
    ao(b, 110); stains(b, 100, 10, 175, 100, 11, 1.6);
    shaft(b, 42, 100, 60, 30, 110, 0.5);   // Licht vom Fenster an der Wand
    // Werkzeugbrett mit Beiteln und Säge
    b.rect(112, 26, 44, 30, F.b1); b.rect(113, 27, 42, 28, F.b3); for (let i = 0; i < 6; i++) { const x = 117 + i * 6; b.vl(x, 30, 44 + (i % 3) * 3, F.g3); b.rect(x - 1, 28, 3, 4, F.b5); }
    b.poly([[118, 48], [150, 46], [150, 51], [118, 52]], F.g2); b.rect(150, 45, 4, 7, F.b5);
    // Holzblöcke und Späne
    for (let k = 0; k < 3; k++) b.rect(250 + k * 14, 100 - (k === 1 ? 8 : 0), 12, 10 + (k === 1 ? 8 : 0), function (x, y) { return ramp(R('c1 c2 c3 c4'), 0.5 + ((x + y) % 5 === 0 ? -0.2 : 0) - (x - 250 - k * 14) / 30, x, y); });
    const r = FS.rng(9); for (let i = 0; i < 40; i++) { const x = Math.round(130 + r() * 120), y = Math.round(112 + r() * 26); b.px(x, y, r() < 0.5 ? F.c4 : F.c3); }
  },
  garderobe: function (b) {
    ao(b, 112);
    for (let i = 0; i < 5; i++) { const x = 106 + i * 18; b.vl(x, 0, 6, F.k1); b.ellipse(x, 10, 3.5, 4.5, function (xx, yy) { return ramp(R('r2 r3 r4 o3'), 0.7 - Math.abs(xx - x) / 8 + ((yy - 6) % 3 === 0 ? -0.2 : 0), xx, yy); }); b.px(x, 9, F.k1); }
    b.line(100, 5, 190, 5, F.k1);
  },
  galerie: function (b, S, G) {
    // Mondschatten einer Kiefer auf den Papierwänden – das Erkennungszeichen der Nacht im Ostflügel
    const f = function (x, y) { const bx = x - 60, by = y - 22; const trunk = Math.abs(bx - 70 + by * 0.6) < 3 && by > 20; const n = FS.fbm(x * 0.06, y * 0.09, 3); const pad = (Math.hypot((bx - 40) / 46, (by - 18) / 12) < 1 || Math.hypot((bx - 110) / 40, (by - 36) / 10) < 1 || Math.hypot((bx - 78) / 30, (by - 6) / 9) < 1) && n > 0.42; return (trunk || pad) ? 0.9 : 0; };
    darken(b, 40, 20, 260, 108, f);
  },
  steg: function (b) {
    // Namako-Mauer: Rautenfliesen am Sockel der Speicher
    for (let y = 62; y < 82; y++) for (let x = 20; x < 344; x++) { const k = b.get(x, y); if (FS.lum(k) < 150) continue; const u = (x + y) % 8, v = (x - y + 400) % 8; if (u === 0 || v === 0) b.px(x, y, F.g3); }
    darken(b, 0, 100, b.w, 112, function (x, y) { return (1 - Math.abs(y - 106) / 6) * 0.35; });
  },
  duellhof: function (b) {
    // geharkter Kies: konzentrische Linien um einen Stein, Rillen quer durch den Hof
    for (let y = 112; y < 144; y++) for (let x = 6; x < 196; x++) { const d = Math.hypot((x - 150) / 1.8, y - 124); const l = d < 22 ? Math.abs(d % 5 - 2.5) < 0.6 : Math.abs((y + Math.sin(x * 0.04) * 1.5) % 5 - 2.5) < 0.6; if (l) b.px(x, y, FS.DOWN[b.get(x, y)]); }
    b.ellipse(150, 123, 6, 3, function (x, y) { return ramp(R('g0 g1 g2 g3'), 0.7 - (y - 120) / 6 - (x - 144) / 30, x, y); });
  },
  laden: function (b) { ao(b, 108); },
  faehre: function (b) { ao(b, 112); shaft(b, 244, 316, 76, -30, 138, 0.35); },
  tor: function (b) { darken(b, 0, 100, b.w, 114, function (x, y) { return (1 - Math.abs(y - 108) / 7) * 0.3; }); }
};
WORLD.dress = function (bg, id, S, G) {
  const f = DRESS[id]; if (!f) return bg; const b = bg.clone(); try { f(b, S, G); } catch (e) { FS.report && FS.report(e); return bg; } return b;
};
// ------------------------------------------------------------------ Leben im Hintergrund: Passanten, Schilf im Vordergrund
const PASS = {
  tor: { y: 110, sc: 0.78, cast: ['buerger', 'buergerin', 'traeger', 'moench'], n: 3, acts: [2, 3], x0: -20, x1: 300 },
  steg: { y: 108, sc: 0.8, cast: ['traeger', 'fischer', 'traeger'], n: 2, acts: [2, 3], x0: -20, x1: 470 },
  buehne: { y: 108, sc: 0.8, cast: ['hoefling', 'hofdame'], n: 2, acts: [2], x0: 390, x1: 500 }
};
WORLD.back = function (fb, v, id, G) {
  const P = PASS[id]; if (!P || P.acts.indexOf(G.act) < 0 || !FS.CAST) return;
  for (let i = 0; i < P.n; i++) {
    const c = FS.CAST[P.cast[i % P.cast.length]]; if (!c) continue;
    const sp = 9 + i * 3, len = (P.x1 - P.x0), per = len / sp + 6 + i * 4, ph = (v.t + i * 23.7) % per; if (ph > len / sp) continue;
    const dir = i % 2 ? -1 : 1, x = dir > 0 ? P.x0 + ph * sp : P.x1 - ph * sp;
    const pose = FS.animPose(c, 'walk', v.t, { walkPh: v.t * 7 + i });
    const r = FS.drawFigure(c, pose, 'R', P.sc, v.t + i);
    const sx = Math.round(x - v.kx - (dir < 0 ? r.img.w - r.ox : r.ox)), sy = Math.round(P.y - i * 1 - r.oy);
    fb.blit(r.img, sx, sy, dir < 0, FS.stepLut(-1));
  }
};
WORLD.over = function (fb, v, id) {   // Schilf im Vordergrund an Flussorten, wiegt sich leicht
  if (id !== 'hof' && id !== 'steg') return;
  const kx = v.kx * 1.25, r = FS.rng(77);
  for (let i = 0; i < 26; i++) {
    const bx = (i < 13 ? r() * 46 : (id === 'steg' ? 560 : 300) + r() * 60) - kx, h = 18 + r() * 22, ph = r() * 6;
    if (bx < -8 || bx > 328) continue;
    for (let j = 0; j < h; j++) { const k = j / h, x = Math.round(bx + Math.sin(v.t * 1.1 + ph) * k * k * 3 + k * (i % 2 ? 2 : -2)); fb.px(x, 144 - j, j > h - 4 ? F.m2 : (k > 0.6 ? F.p1 : F.p0)); if (j < h * 0.4) fb.px(x + 1, 144 - j, F.k1); }
  }
};
})(FS);
