/* cineart.js — Bildbibliothek der Zwischensequenzen und Kampf-Einschnitte.
   Bildsprache: Ukiyo-e und Tusche. Himmel mit Bokashi-Verlauf und dunklem Indigo-Band oben, Regen als gerade
   Holzschnitt-Linien, flache Farbflächen mit dunklen Konturen; Großaufnahmen als gemalte Nahbilder.
   Alles wird im Browser gemalt. Statische Teile (paint) werden einmal je Einstellung gerechnet und geglättet,
   Bewegtes (draw) bleibt pixelscharf. */
(function (FS) {
'use strict';
const F = FS.F, R = FS.R, ramp = FS.ramp, hash = FS.hash, bayer = FS.bayer, T = FS.T, W = 320, H = 144;
const C = FS.CA = {};
C.img = function (w, h, fill) { return new FS.Img(w || W, h || H, fill === undefined ? F.k0 : fill); };

// ------------------------------------------------------------------ Himmel, Hügel, Dächer
const SKY = { storm: 'k0 k1 n0 n1 n2 g1 g2', night: 'k0 n0 n1 n2 n3 n4', dawn: 'n0 n1 n2 n3 v2 q2 q3 q4', summer: 't3 t4 t5 t6 t7 l0', winter: 'g2 g3 g4 g5 g6', dusk: 'k1 n1 n2 n3 i3 g3 q3', grey: 'g1 g2 g3 g4 g5' };
C.sky = function (b, x0, y0, w, h, kind, o) {
  o = o || {}; const Rr = R(SKY[kind] || kind);
  for (let y = y0; y < y0 + h; y++) { const k = (y - y0) / h; for (let x = x0; x < x0 + w; x++) b.px(x, y, ramp(Rr, Math.pow(k, o.pow || 1) + (FS.noise(x * 0.015, y * 0.35) - 0.5) * 0.07, x, y)); }
  // Bokashi: ein dunkles Indigo-Band am oberen Rand, wie beim Holzschnitt
  const bh = Math.round(h * (o.band === undefined ? 0.16 : o.band));
  for (let y = y0; y < y0 + bh; y++) for (let x = x0; x < x0 + w; x++) if (bayer(x, y) < 1 - (y - y0) / bh * 0.8) b.px(x, y, FS.DOWN[b.get(x, y)]);
  if (o.clouds) for (let y = y0 + bh; y < y0 + h * 0.8; y++) for (let x = x0; x < x0 + w; x++) { const n = FS.fbm(x * 0.012 + o.clouds, y * 0.09, 3); if (n > 0.62) b.px(x, y, FS.DOWN[b.get(x, y)]); else if (n < 0.26) b.px(x, y, FS.UP[b.get(x, y)]); }
};
C.kasumi = function (b, bands, R0) {   // Suyari-gasumi: flache, lange Wolkenbänder der Bildrollen (Emaki), mit dunklerer Kontur
  const Rr = R(R0 || 'n2 n3 n4');
  bands.forEach(function (q) { const x0 = q[0], x1 = q[1], y = q[2], h = q[3] || 7; for (let x = x0; x < x1; x++) { const e = Math.min(1, (x - x0) / h, (x1 - x) / h); const hh = h * Math.sqrt(Math.max(0, e)) * (0.85 + FS.noise(x * 0.05, y) * 0.3); for (let yy = Math.round(y - hh / 2); yy <= y + hh / 2; yy++) b.px(x, yy, (yy <= y - hh / 2 + 1 || yy >= y + hh / 2 - 1) ? Rr[0] : ramp(Rr, 0.65 - (yy - y + hh / 2) / (hh * 2), x, yy)); } });
};
C.hills = function (b, x0, w, base, amp, R0, seed, freq) { FS.mountains(b, x0, x0 + w, base, amp, R(R0), seed || 3, freq || 0.012); };
C.roofs = function (b, x0, x1, y, R0, size, seed, lit) {   // eine Reihe Dächer (Luftperspektive über R0)
  const r = FS.rng(seed || 7); let x = x0 - r() * 20;
  while (x < x1 + 10) {
    const w = size * (1.4 + r() * 1.6), top = y - 4 - r() * 6;
    FS.sc.roof(b, Math.round(x), Math.round(x + w), Math.round(top), Math.round(y + 2), R0, 1.5 + r() * 2);
    for (let yy = y + 3; yy < y + 10 + size * 0.3; yy++) for (let xx = Math.round(x + 2); xx < x + w - 2; xx++) b.px(xx, yy, ramp(R(R0), 0.2, xx, yy));
    if (lit && r() < 0.5) b.rect(Math.round(x + w * (0.3 + r() * 0.4)), y + 5, 3, 2, r() < 0.5 ? F.o3 : F.o2);
    x += w + 1 + r() * 4;
  }
};
C.ground = function (b, x0, y0, w, h, R0, o) { o = o || {}; const Rr = R(R0); for (let y = y0; y < y0 + h; y++) { const k = (y - y0) / h; for (let x = x0; x < x0 + w; x++) b.px(x, y, ramp(Rr, (o.v || 0.3) + k * (o.k || 0.3) + (FS.noise(x * (o.f || 0.08), y * 0.3) - 0.5) * (o.n || 0.25), x, y)); } };
C.gravel = function (b, x0, y0, w, h, o) {   // weißer Kies, geharkt
  o = o || {}; for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) { const line = Math.abs((y + Math.sin(x * 0.05) * 1.5) % 4 - 2) < 0.5; b.px(x, y, ramp(R(o.R || 'g3 g4 g5 g6'), 0.62 - (line ? 0.18 : 0) + (hash(x, y) - 0.5) * 0.16 - (y - y0) / h * 0.05, x, y)); }
};

// ------------------------------------------------------------------ Das alte Burgtor (Vorderansicht)
C.gate = function (b, cx, base, s, o) {
  o = o || {}; const wood = o.wood || 'k0 b0 b1 b2 b3';
  // Steinsockel links und rechts (Ishigaki)
  [[-1], [1]].forEach(function (q) { const sd = q[0]; for (let y = base - 46 * s; y < base; y++) { const k = (base - y) / (46 * s); for (let x = 0; x < 80 * s - k * 10 * s; x++) { const xx = Math.round(cx + sd * (40 * s + x)); b.px(xx, Math.round(y), FS.tex.stone(xx, Math.round(y), R(o.stone || 'k1 g0 g1 g2'))); } } });
  // Pfosten, Querbalken, Dach
  [-1, 1].forEach(function (sd) { const x = Math.round(cx + sd * 34 * s - 4 * s); for (let y = Math.round(base - 82 * s); y < base; y++) for (let i = 0; i < 8 * s; i++) b.px(x + i, y, ramp(R(wood), 0.25 + (i < 2 ? 0.15 : 0) + (hash(x + i, y >> 2) - 0.5) * 0.1, x + i, y)); });
  b.rect(Math.round(cx - 46 * s), Math.round(base - 86 * s), Math.round(92 * s), Math.round(8 * s), function (x, y) { return ramp(R(wood), 0.4 - (y - (base - 86 * s)) / (8 * s) * 0.3, x, y); });
  FS.sc.roof(b, Math.round(cx - 58 * s), Math.round(cx + 58 * s), Math.round(base - 104 * s), Math.round(base - 84 * s), o.roof || 'k0 k1 g0 g1', 5);
  // Torflügel (geschlossen) oder dunkle Öffnung
  const dx0 = Math.round(cx - 30 * s), dx1 = Math.round(cx + 30 * s), dy0 = Math.round(base - 78 * s);
  if (o.open) { for (let y = dy0; y < base; y++) for (let x = dx0; x < dx1; x++) b.px(x, y, ramp(R(o.beyond || 'k0 n0 n1'), 0.3 + (y - dy0) / (base - dy0) * 0.2, x, y)); }
  else { for (let y = dy0; y < base; y++) for (let x = dx0; x < dx1; x++) b.px(x, y, FS.tex.planksV(x, y, R(wood), Math.max(4, Math.round(6 * s)), 9)); for (let y = dy0 + 8; y < base; y += Math.round(14 * s)) for (let x = dx0 + 3; x < dx1; x += Math.round(7 * s)) b.px(x, y, F.g2); b.vl(Math.round(cx), dy0, base - 1, F.k0); }
};
C.torch = function (fb, x, y, t, s, o) {   // Fackel an Stange: Flamme und lokale Lichtinsel
  s = s || 1; o = o || {}; if (!o.noPole) fb.thick(x, y + 2, x - 2 * s, y + 26 * s, Math.max(0.8, s * 0.9), F.b1);
  const fl = Math.sin(t * 13 + x) * 0.8 + Math.sin(t * 7.3 + y) * 0.6;
  fb.ellipse(x, y - 2 * s, 3.2 * s, (5 + fl) * s, F.o2); fb.ellipse(x, y - 2.4 * s, 2.2 * s, (3.8 + fl * 0.6) * s, F.o4); fb.ellipse(x, y - 1.8 * s, 1.2 * s, 2.2 * s, F.o6);
  FS.glow(fb, x, y, 22 * s, t, o.s || 1.2);
};
C.water = function (fb, x, y, w, h, t, kind, kx) { FS.water(fb, x, y, w, h, t, R(kind === 'day' ? 't2 t3 t4 t5 t6' : (kind === 'summer' ? 't3 t4 t5 t6 t7' : 'k0 n0 n1 n2 n3 t3')), kx || 0); };
C.rain = function (fb, t, o) {   // Holzschnitt-Regen: gerade, parallele Linien
  o = o || {}; const n = o.n || 70, ang = o.ang === undefined ? 0.2 : o.ang, len = o.len || 24, c1 = o.c || F.g4, c2 = o.c2 || F.g3;
  for (let i = 0; i < n; i++) { const sp = (o.speed || 300) + hash(i, 3) * 120, x0 = (hash(i, 1) * 420 + t * sp * ang) % 420 - 50, y0 = (hash(i, 2) * 210 + t * sp) % 210 - 50; fb.line(x0, y0, x0 + len * ang, y0 + len, i % 3 ? c1 : c2); }
};
C.snow = function (fb, t, o) { o = o || {}; for (let i = 0; i < (o.n || 60); i++) { const x = (hash(i, 7) * 340 + Math.sin(t * 0.8 + i) * 6 + t * 6) % 330 - 5, y = (hash(i, 8) * 160 + t * (10 + hash(i, 9) * 8)) % 154 - 5; fb.px(Math.round(x), Math.round(y), F.g6); if (i % 4 === 0) fb.px(Math.round(x) + 1, Math.round(y), F.g5); } };

// ------------------------------------------------------------------ Figuren und Gesichter groß
C.fig = function (fb, cast, pose, view, sc, x, y, o) {
  o = o || {}; const c = typeof cast === 'string' ? FS.CAST[cast] : cast; if (!c) return null;
  const p = typeof pose === 'string' ? FS.POSES[pose] : pose;
  const r = FS.drawFigure(c, p || FS.POSES.stand, view || 'R', sc, o.t || 0); const flip = o.dir === 'L';
  fb.blit(r.img, Math.round(x - (flip ? r.img.w - r.ox : r.ox)), Math.round(y - r.oy), flip, o.lut || null, o.mask || null);
  return r;
};
C.figRim = function (fb, cast, pose, view, sc, x, y, o) {   // Silhouette mit Lichtsaum an der dem Licht zugewandten Kontur
  o = o || {}; const c = FS.CAST[cast]; const p = typeof pose === 'string' ? FS.POSES[pose] : pose; const r = FS.drawFigure(c, p || FS.POSES.stand, view || 'R', sc, o.t || 0); const flip = o.dir === 'L';
  const x0 = Math.round(x - (flip ? r.img.w - r.ox : r.ox)), y0 = Math.round(y - r.oy); fb.blit(r.img, x0, y0, flip, C.shadowLut, o.mask || null);
  const side = o.light === 'L' ? -1 : 1, rim = o.rim || F.n4, rim2 = o.rim2 || F.n3;
  for (let j = 0; j < r.img.h; j++) for (let i = 0; i < r.img.w; i++) { const si = flip ? r.img.w - 1 - i : i; if (r.img.d[j * r.img.w + si] === T) continue; const ni = flip ? si - side : si + side; const nb = ni < 0 || ni >= r.img.w ? T : r.img.d[j * r.img.w + ni]; if (nb === T) { fb.px(x0 + i, y0 + j, rim); const ni2 = flip ? si + side : si - side; if (ni2 >= 0 && ni2 < r.img.w && bayer(i, j) < 0.5) fb.px(x0 + i - side, y0 + j, rim2); } }
  return r;
};
C.walk = function (cast, t, sp) { return FS.animPose(FS.CAST[cast], 'walk', t, { walkPh: t * (sp || 6) }); };
C.runPose = function (cast, t, sp) { return FS.animPose(FS.CAST[cast], 'run', t, { walkPh: t * (sp || 9) }); };
const bgCache = {};
function portraitCut(id, expr) {   // Porträt ohne seinen farbigen Hintergrund (nur die Figur)
  const key = id + ':' + (expr || ''); if (bgCache[key]) return bgCache[key];
  const img = FS.portraitImg(id, expr); if (!img) return null; const P = FS.PORTRAITS && FS.PORTRAITS[id]; const out = img.clone();
  if (P && P.bg) { const bg = {}; R(P.bg).forEach(function (c) { bg[c] = 1; }); const seen = new Uint8Array(img.w * img.h), st = [];
    for (let x = 0; x < img.w; x++) { st.push(x); st.push((img.h - 1) * img.w + x); } for (let y = 0; y < img.h; y++) { st.push(y * img.w); st.push(y * img.w + img.w - 1); }
    while (st.length) { const q = st.pop(); if (seen[q]) continue; seen[q] = 1; const c = img.d[q]; if (!bg[c] && c !== F.k0) continue; out.d[q] = T; const x = q % img.w, y = Math.floor(q / img.w); if (x > 0) st.push(q - 1); if (x < img.w - 1) st.push(q + 1); if (y > 0) st.push(q - img.w); if (y < img.h - 1) st.push(q + img.w); } }
  bgCache[key] = out; return out;
}
C.portrait = function (fb, id, expr, x, y, s, crop, o) {   // Porträt (48×56) ganzzahlig vergrößert, ohne eigenen Hintergrund
  o = o || {}; const img = o.keepBg ? FS.portraitImg(id, expr) : portraitCut(id, expr); if (!img) return; const c = crop || [0, 0, img.w, img.h];
  for (let yy = 0; yy < c[3] * s; yy++) for (let xx = 0; xx < c[2] * s; xx++) { let sx = c[0] + Math.floor(xx / s); if (o.mirror) sx = c[0] + c[2] - 1 - Math.floor(xx / s); const v = img.get(sx, c[1] + Math.floor(yy / s)); if (v !== T) fb.px(x + xx, y + yy, o.lut ? o.lut[v] : v); }
};
const EYE = { ren: { skin: 's1 s2 s3 s4 s5', brow: 3.2, tilt: -0.08, iris: 'k0 k1 b1' }, daigo: { skin: 's1 s2 s3 s4', brow: 4.2, tilt: 0.12, iris: 'k0 k1 b0', scar: true }, kaede: { skin: 'h2 h3 h4 h5', brow: 2, tilt: -0.04, iris: 'k0 k1 b1', lash: true }, sugino: { skin: 'h1 h2 h3 h4', brow: 2.4, tilt: 0.2, iris: 'k0 k1 g0', droop: true }, ayame: { skin: 'h2 h3 h4 h5', brow: 1.8, tilt: -0.14, iris: 'k0 k1 v1', lash: true } };
C.paintEyes = function (b, who, expr, y0, h) {   // Augenpartie gemalt: Hautverlauf, Lidfalte, Iris mit Glanz, Brauen je Figur
  const e = EYE[who] || EYE.ren, sk = R(e.skin), cy = y0 + h * 0.56, open = expr === 'o' ? 1.35 : (expr === 's' ? 0.55 : 1);
  for (let y = y0; y < y0 + h; y++) for (let x = 0; x < W; x++) b.px(x, y, ramp(sk, 0.62 - Math.abs(y - cy) / (h * 1.6) - Math.abs(x - 160) / 900 + (FS.noise(x * 0.06, y * 0.08) - 0.5) * 0.08, x, y));
  for (let y = y0; y < y0 + h; y++) for (let x = 146; x < 174; x++) if (bayer(x, y) < 0.35 - Math.abs(x - 160) / 60) b.px(x, y, FS.DOWN[b.get(x, y)]);   // Nasenrücken-Schatten
  [-1, 1].forEach(function (sd) {
    const ex = 160 + sd * 66, ew = 44, eh = 9 * open, tilt = e.tilt * sd;
    const eyeAt = function (x) { const u = (x - ex) / ew; return { top: cy - eh * Math.sqrt(Math.max(0, 1 - u * u)) * (u * sd > 0 ? 0.85 : 1) + u * tilt * 30 * sd * 0, bot: cy + eh * 0.55 * Math.sqrt(Math.max(0, 1 - u * u)) }; };
    for (let x = ex - ew; x <= ex + ew; x++) { const q = eyeAt(x); for (let y = Math.round(q.top); y <= Math.round(q.bot); y++) b.px(x, y + Math.round((x - ex) * tilt), ramp(R('g4 g5 g6 w3'), 0.7 - (y - q.top) / (q.bot - q.top + 1) * 0.3, x, y)); }
    const ir = 11 * Math.min(1.1, open + 0.1), ix = ex - sd * 4;
    b.ellipse(ix, cy + 1, ir, Math.min(ir, eh + 2), function (x, y) { const q = eyeAt(x); const yy = y - Math.round((x - ex) * tilt); return (yy < q.top || yy > q.bot + 1) ? T : ramp(R(e.iris), 0.5 - Math.hypot(x - ix, y - cy) / (ir * 3), x, y); });
    b.ellipse(ix, cy + 1, ir * 0.45, Math.min(ir * 0.45, eh), F.k0); b.ellipse(ix + 4, cy - 2, 2.2, 2.2, F.l1); b.px(Math.round(ix - 3), Math.round(cy + 3), F.g5);
    for (let x = ex - ew - 3; x <= ex + ew + 2; x++) { const q = eyeAt(Math.max(ex - ew, Math.min(ex + ew, x))); const yy = Math.round(q.top + (x - ex) * tilt); b.thick(x, yy - 1, x, yy + (e.lash ? 2.4 : 1.6), 1, F.k0); }   // Oberlid
    for (let x = ex - ew + 6; x <= ex + ew - 4; x++) { const q = eyeAt(x); b.px(x, Math.round(q.top - 7 + (x - ex) * tilt), FS.DOWN[sk[1]]); }   // Lidfalte
    for (let x = ex - ew + 10; x <= ex + ew - 6; x += 1) { const q = eyeAt(x); if (hash(x, 3) > 0.4) b.px(x, Math.round(q.bot + 2 + (x - ex) * tilt), sk[0]); }   // Unterlid
    const by = cy - eh - 15 - (expr === 'o' ? 6 : 0) + (expr === 'a' ? 4 : 0);   // Braue
    b.thick(ex - ew * sd * -1 - sd * 4, by + (expr === 'a' ? 6 : 0) + (e.droop ? 4 : 0), ex + sd * ew * 0.95, by - 3 + (expr === 'a' ? -2 : 0), e.brow, F.k1);
    if (e.scar && sd < 0) b.thick(ex - 20, cy - 34, ex + 6, cy + 18, 1.4, F.h1);
  });
};
C.eyesOld = function (fb, id, expr, y0, h, o) {   // (alte Fassung: Porträt-Pixel vergrößert)
  o = o || {}; const img = FS.portraitImg(id, expr); if (!img) return;
  for (let y = 0; y < h; y++) { const sy = 21 + Math.floor(y / h * 8); for (let x = 0; x < W; x++) { let sx = 2 + Math.floor(x / W * 44); if (o.mirror) sx = 47 - sx; const v = img.get(sx, sy); fb.px(x, y0 + y, v === T ? F.k0 : v); } }
  fb.hl(0, W - 1, y0 - 1, F.k0); fb.hl(0, W - 1, y0 + h, F.k0);
};
C.shadowLut = FS.toneLut('k0 k1 k2', 0.35, 0);

// ------------------------------------------------------------------ Requisiten
C.mask = function (b, cx, cy, s, o) {   // die Flussgott-Maske, groß
  o = o || {}; const Rw = R(o.R || 'w0 w1 w2 w3 w4');
  b.ellipse(cx, cy, 13 * s, 17 * s, function (x, y) { return ramp(Rw, 0.82 - Math.hypot(x - cx + 4 * s, y - cy + 6 * s) / (26 * s) + (hash(x >> 1, y >> 1) - 0.5) * 0.06, x, y); });
  [-1, 1].forEach(function (sd) {   // halb geschlossene Augen, geschnitzte Brauen
    const ex = cx + sd * 5.2 * s, ey = cy - 3 * s;
    b.thick(ex - 2.8 * s, ey + 0.4 * s, ex + 2.8 * s, ey - 0.2 * s * sd * 0, Math.max(0.7, 0.75 * s), F.k1);
    b.thick(ex - 3.4 * s, ey - 3.2 * s, ex + 2.8 * s, ey - 4.1 * s, Math.max(0.5, 0.5 * s), F.w0);
  });
  b.thick(cx - 0.6 * s, cy - 1 * s, cx + 0.4 * s, cy + 4 * s, Math.max(0.5, 0.5 * s), F.w1);
  b.thick(cx - 2.4 * s, cy + 8.6 * s, cx + 2.4 * s, cy + 8.6 * s, Math.max(0.6, 0.65 * s), F.r3);
  if (!o.repaired) b.line(cx + 3 * s, cy - 15 * s, cx - 1 * s, cy - 2 * s, F.k2);   // der Riss
  [-1, 1].forEach(function (sd) { b.ellipse(cx + sd * 7 * s, cy + 4 * s, 1.6 * s, 1.1 * s, F.q4); });
};
C.pyre = function (b, x, base, s) { for (let i = 0; i < 9; i++) { const y = base - i * 4 * s, w = (36 - i * 2.5) * s; for (let j = 0; j < 6; j++) b.thick(x - w / 2 + j * w / 5, y, x - w / 2 + j * w / 5 + 3, y - 3 * s, 1.6 * s, i % 2 ? F.b2 : F.b3); b.hl(Math.round(x - w / 2), Math.round(x + w / 2), Math.round(y - 3 * s), F.b1); } };
C.kura = function (b, x, y, w, h) {   // Speicher: weißer Putz, Namako-Sockel, schwarzes Ziegeldach
  for (let yy = y; yy < y + h; yy++) for (let xx = x; xx < x + w; xx++) b.px(xx, yy, yy > y + h * 0.7 ? ((xx + yy) % 8 === 0 || (xx - yy + 400) % 8 === 0 ? F.g3 : F.g1) : FS.tex.plaster(xx, yy, R('w1 w2 w3 w4'), 0.6));
  FS.sc.roof(b, x - 6, x + w + 6, y - 12, y + 2, 'k0 k1 g0 g1', 2); b.rect(x + w / 2 - 6, y + h * 0.3, 12, h * 0.4, F.k1);
};
C.crowd = function (fb, x0, x1, y, t, seed, o) {   // Köpfe und Schultern der Menge
  o = o || {}; const r = FS.rng(seed || 3); for (let x = x0; x < x1; x += 7 + r() * 5) { const h = 9 + r() * 6, sw = Math.sin(t * 1.3 + x * 0.3) * 0.6, c = o.lut ? F.k1 : [F.i1, F.g1, F.b1, F.m1][Math.floor(r() * 4)]; fb.ellipse(x + sw, y - h, 2.6, 3, o.lut ? F.k1 : F.k2); fb.poly([[x - 5, y], [x - 4 + sw, y - h + 3], [x + 4 + sw, y - h + 3], [x + 5, y]], c); }
};
C.ox = function (fb, x, y, s, t, o) {   // ein Ochse, schwer und gutmütig
  o = o || {}; const Rb = R(o.R || 'k0 b0 b1 b2 b3'), m = o.dir === 'L' ? -1 : 1, bob = Math.sin(t * 3) * s * 0.6;
  b4(fb, x, y, s, m, bob, Rb);
};
function b4(fb, x, y, s, m, bob, Rb) {
  [[-14, 0], [-8, 0.6], [8, 0.3], [13, 0.9]].forEach(function (q) { fb.thick(x + q[0] * s * m, y - 12 * s, x + q[0] * s * m + Math.sin(q[1] * 6) * s, y, 2 * s, Rb[1]); });
  fb.ellipse(x, y - 18 * s + bob, 19 * s, 9 * s, function (xx, yy) { return ramp(Rb, 0.55 - (yy - y + 18 * s) / (20 * s) + (xx - x) * m / (60 * s), xx, yy); });
  fb.ellipse(x + 19 * s * m, y - 21 * s + bob, 6 * s, 5 * s, Rb[2]); fb.ellipse(x + 23 * s * m, y - 19 * s + bob, 3.2 * s, 2.6 * s, Rb[1]);
  fb.thick(x + 17 * s * m, y - 25 * s + bob, x + 13 * s * m, y - 30 * s + bob, 0.9 * s, F.w2); fb.thick(x + 21 * s * m, y - 25 * s + bob, x + 25 * s * m, y - 30 * s + bob, 0.9 * s, F.w2);
  fb.px(Math.round(x + 21 * s * m), Math.round(y - 22 * s + bob), F.k0);
  fb.thick(x - 18 * s * m, y - 22 * s + bob, x - 22 * s * m, y - 12 * s + bob, 0.7 * s, Rb[1]);
}
C.splash = function (fb, x, y, t, n, o) { o = o || {}; for (let i = 0; i < (n || 20); i++) { const a = -Math.PI * (0.1 + hash(i, 4) * 0.8), v = 20 + hash(i, 5) * 40, px = x + Math.cos(a) * v * t, py = y + Math.sin(a) * v * t + 60 * t * t; if (py < y + 2) fb.px(Math.round(px), Math.round(py), i % 3 ? (o.c || F.t6) : (o.c2 || F.t7)); } };
C.ink = function (fb, x, y, r, seed, col, k) {   // Tuschespritzer (schwarz oder Zinnober)
  k = k === undefined ? 1 : k; const rr = FS.rng(seed || 5), c = col || F.k0;
  fb.ellipse(x, y, r * k, r * 0.8 * k, c);
  for (let i = 0; i < 14; i++) { const a = rr() * Math.PI * 2, d = r * (1 + rr() * 1.8) * k, s = (0.6 + rr() * 1.8) * k; fb.ellipse(x + Math.cos(a) * d, y + Math.sin(a) * d * 0.8, s, s, c); if (rr() < 0.4) fb.thick(x + Math.cos(a) * r * 0.7, y + Math.sin(a) * r * 0.6, x + Math.cos(a) * d, y + Math.sin(a) * d * 0.8, 0.6 * k, c); }
};

// ------------------------------------------------------------------ Gemalte Großaufnahmen (für Zwischensequenzen und als Kampf-Einschnitte)
// Jede Großaufnahme: bg() → statisches Bild (einmal gemalt), draw(fb, t, o) → Bewegtes. Dauer in Sekunden.
const INS = FS.INSERTS = {};
const cache = {};
function ins(id, def) { INS[id] = def; def.id = id; def.img = function () { if (!cache[id]) cache[id] = def.bg(); return cache[id]; }; }
const steel = R('g2 g3 g4 g5 g6 l1'), lacq = R('k0 k1 k2 g0 g1'), skin = R('s1 s2 s3 s4 s5');
function darkBg(Rr, f) { const b = C.img(); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) b.px(x, y, ramp(R(Rr || 'k0 k1 n0 n1'), 0.35 + (FS.fbm(x * 0.02, y * 0.04, 3) - 0.5) * 0.5 - Math.hypot((x - 160) / 200, (y - 72) / 110) * 0.3, x, y)); if (f) f(b); return b; }
function hand(fb, x, y, s, open, dirA) {   // Hand von oben: Handrücken, Knöchel, gekrümmte Finger (open 0 = Faust/Griff, 1 = offen)
  const k = Math.max(-0.2, Math.min(1, open || 0)), a = dirA || 0, ca = Math.cos(a), sa = Math.sin(a);
  const P = function (u, v) { return [x + u * ca * s - v * sa * s, y + u * sa * s + v * ca * s]; };
  const sl = P(-26, -4), sl2 = P(-10, -2); fb.thick(sl[0], sl[1], sl2[0], sl2[1], 9 * s, ramp(R('i0 i1 i2 i3'), 0.5, x, y));   // Ärmel
  const c = P(0, 0); fb.ellipse(c[0], c[1], 11 * s, 8.5 * s, function (xx, yy) { return ramp(skin, 0.6 - (yy - c[1]) / (30 * s) + (xx - c[0]) / (60 * s) + (hash(xx >> 1, yy >> 1) - 0.5) * 0.05, xx, yy); });
  for (let i = 0; i < 4; i++) {   // Finger: Grundglied nach vorn, dann je nach „open“ nach unten gekrümmt
    const v = -6 + i * 4, b0 = P(8, v), len1 = 7, len2 = 6 + (i === 1 || i === 2 ? 1 : 0);
    const b1 = P(8 + len1, v + 0.4), bend = (1 - k) * 1.25;
    const b2 = [b1[0] + (ca * Math.cos(bend) - sa * Math.sin(bend) * 0) * len2 * s, b1[1] + (sa * Math.cos(bend) + Math.sin(bend)) * len2 * s * 0.9];
    fb.thick(b0[0], b0[1], b1[0], b1[1], 2.5 * s, skin[3]); fb.thick(b1[0], b1[1], b2[0], b2[1], 2.2 * s, skin[2]);
    fb.ellipse(b0[0], b0[1], 1.6 * s, 1.2 * s, skin[4]);   // Knöchel
  }
  const t0 = P(2, 7), t1 = P(12 - k * 2, 11 + k * 3); fb.thick(t0[0], t0[1], t1[0], t1[1], 2.6 * s, skin[3]);   // Daumen
}
function hilt(fb, x0, y, x1, s) {   // Griff mit Seidenwicklung (Tsuka-ito) und Rochenhaut, waagrecht
  for (let x = x0; x < x1; x++) for (let j = -4 * s; j <= 4 * s; j++) { const yy = Math.round(y + j); const u = (x - x0 + Math.abs(j) * 1.2) % (9 * s); const diamond = u < 4.5 * s; fb.px(x, yy, diamond ? ramp(R('w2 w3 w4'), 0.5 + (hash(x, yy) - 0.5) * 0.3, x, yy) : ramp(R('i0 i1 i2 n2'), 0.55 - Math.abs(j) / (8 * s), x, yy)); }
  fb.rect(Math.round(x1), Math.round(y - 3 * s), Math.round(3 * s), Math.round(6 * s), F.y3);   // Kashira/Fuchi
}
function tsuba(fb, x, y, s) { fb.ellipse(x, y, 4 * s, 12 * s, function (xx, yy) { return ramp(R('k0 k1 k2 g0 g1'), 0.4 + (yy - y) / (40 * s) * -1 + (hash(xx >> 1, yy >> 1) - 0.5) * 0.15, xx, yy); }); fb.ellipse(x, y - 5 * s, 1.2 * s, 2 * s, F.k0); fb.ellipse(x, y + 5 * s, 1.2 * s, 2 * s, F.k0); fb.vl(Math.round(x - 4 * s), Math.round(y - 9 * s), Math.round(y + 9 * s), F.y2); }

// Hand im Profil an einem waagrechten Stab (Griff oder Scheide): Knöchel oben, vier Fingerglieder vorn, Handrücken und
// Ärmel nach oben (d = 1: Ärmel nach rechts, d = -1: nach links). kq = 0 Faust … 1 offen (Finger strecken sich vom Ärmel weg).
// Begrenzte Animation wie im Anime: wenige Zwischenstufen, jede einmal gemalt und mit dunkler Kontur gecacht.
const HS = {};
function handSide(r, d, kq) {
  kq = Math.round((kq || 0) * 3) / 3; const key = r + ':' + d + ':' + kq; if (HS[key]) return HS[key];
  const X0 = 40, Y = 80, b = new FS.Img(150, 112), ind = R('i0 i1 i2 i3'), fw = [6.6, 7.2, 6.6, 5.6], top = Y - r - 3, bot = Y + r - 1, mid = X0 + 10, ex = -d;
  const P = function (u, v) { return [mid + u * d, Y + v]; };
  b.poly([P(-4, -r - 13), P(22, -r - 7), P(70, -84), P(30, -84)], function (xx, yy) { return ramp(ind, 0.28 + (Y - yy) / 220 + (d > 0 ? (xx - mid) : (mid - xx)) / 300 + (hash(xx >> 1, yy >> 1) - 0.5) * 0.08, xx, yy); });   // Ärmel
  b.poly([P(-19, -r + 1), P(19, -r + 1), P(25, -r - 9), P(16, -r - 18), P(-12, -r - 15)], function (xx, yy) { return ramp(skin, 0.6 + (Y - r - yy) / 36 - Math.abs(xx - mid) / 130 + (hash(xx >> 1, yy >> 1) - 0.5) * 0.06, xx, yy); });   // Handrücken
  const kn = []; let x = X0 - 3; for (let i = 0; i < 4; i++) { kn.push(x + fw[i] / 2); x += fw[i]; }
  for (let i = 3; i >= 0; i--) {   // vom kleinen Finger zum Zeigefinger; der dunkle Rand trennt die Finger
    const cw = fw[i], len = (bot - top) * (i === 3 ? 0.86 : 1) + kq * 3, th = Math.PI / 2 * (1 - kq) + (0.1 + (i - 1.5) * 0.1) * kq;
    const kx = kn[i], ky = top + (i === 3 ? 2 : 0) * (1 - kq) + i * 1.3 * kq, ex2 = kx + ex * Math.cos(th) * len, ey2 = ky + Math.sin(th) * len;
    b.thick(kx, ky, ex2, ey2, cw / 2 + 0.8, skin[0]);
    b.thick(kx, ky, ex2, ey2, cw / 2, function (xx, yy) { const along = ((xx + 0.5 - kx) * (ex2 - kx) + (yy + 0.5 - ky) * (ey2 - ky)) / (len * len); return ramp(skin, 0.8 - along * 0.55 - (yy - ky) / 60, xx, yy); });
    b.ellipse(kx, ky + 1.2, cw / 2 - 1.2, 1.5, skin[4]);   // Knöchel
  }
  FS.outline(b, F.k0);
  return (HS[key] = { img: b, x0: X0 - 3, x1: x, oy: Y, kn: kn, top: top });
}
ins('griff', { dur: 1.4, bg: function () { return darkBg('k0 k1 n0 n1 g0'); }, draw: function (fb, t, o) {
  // Koiguchi wo kiru: Die linke Hand hält die Scheide, ihr Daumen schiebt das Stichblatt vor; die rechte Hand liegt am Griff
  const k = Math.min(1, Math.max(0, (t - 0.2) / 0.8)), y = 74, s = 2.2, push = k * k * (3 - 2 * k) * 7;
  for (let x = 0; x < 150; x++) for (let j = -6; j <= 6; j++) fb.px(x, y + j + Math.round((150 - x) * 0.06), ramp(lacq, 0.4 + (j === -4 ? 0.4 : 0) - Math.abs(j) / 14, x, y + j));   // Scheide (Saya)
  if (push > 1) for (let x = 150; x < 150 + push; x++) for (let j = -3; j <= 3; j++) fb.px(Math.round(x), y + j, ramp(steel, 0.85 - Math.abs(j) / 6, x, y + j));
  const L = handSide(6, -1, 0); fb.blit(L.img, 134 - L.x1, y + 1 - L.oy);   // linke Hand um die Scheide
  tsuba(fb, 152 + push, y, s); hilt(fb, 162 + push, y, 300 + push, s);
  const Rh = handSide(9, 1, 0); fb.blit(Rh.img, Math.round(184 + push - Rh.x0), y - Rh.oy);   // rechte Hand am Griff
  const tx = 143.5 + push;   // linker Daumen bis ans Stichblatt
  fb.thick(129, 64, tx, 66, 3.4, F.k0); fb.thick(129, 64, tx - 0.6, 66, 2.6, function (xx, yy) { return ramp(skin, 0.75 - (yy - 63) / 9, xx, yy); });
  fb.ellipse(tx - 2.2, 64.6, 1.6, 1, skin[4]);   // Nagel
  if (push > 5) { const g = (t - 0.9) * 260; if (g > 0 && g < 30) { fb.line(150 + g - 4, y - 1, 150 + g + 4, y - 1, F.l1); } }
} });
ins('klinge', { dur: 1.2, bg: function () { return darkBg('k0 k1 n0 n1'); }, draw: function (fb, t, o) {
  const k = Math.min(1, t / 0.8), y = 70, x1 = -20 + k * 330;
  for (let x = Math.max(0, x1 - 300); x < x1; x++) { const tip = x1 - x < 18 ? (x1 - x) / 18 : 1; for (let j = -5; j <= 5; j++) { if (Math.abs(j) > 5 * tip + 0.5) continue; const hm = j > 1 + Math.sin(x * 0.18) * 1.2 && j < 4; fb.px(x, y + j, hm ? F.w4 : ramp(steel, 0.75 - (j < 0 ? 0.25 : 0) - (j === 0 ? -0.15 : 0), x, y + j)); } }
  const g = x1 - 40 - ((t * 400) % 260); if (g > 0) fb.thick(g, y - 1, g + 14, y - 1, 1.2, F.l1);   // Lichtreflex wandert über die Klinge
  for (let i = 0; i < 18; i++) { const wx = (hash(i, 61) * 320 - t * 300 * (0.5 + hash(i, 62))) % 320 + 320, wy = 20 + hash(i, 63) * 110; fb.hl(Math.round(wx % 320), Math.round(wx % 320 + 10), Math.round(wy), F.g1); }
} });
ins('blatt', { dur: 1.7, bg: function () { return darkBg('k0 k1 g0 g1 g2', function (b) { for (let y = 100; y < 134; y++) for (let x = 0; x < W; x++) if (FS.fbm(x * 0.05, y * 0.2, 2) > 0.55) b.px(x, y, FS.UP[b.get(x, y)]); }); }, draw: function (fb, t, o) {
  // ein Ahornblatt fällt zwischen den Kämpfern – ein Schnitt, zwei Hälften
  const cut = 0.85, y = Math.min(90, 20 + t * 70), x = 160 + Math.sin(t * 3) * 10;
  const leaf = function (cx, cy, rot, half) { for (let i = 0; i < 5; i++) { if (half === 1 && i > 2) continue; if (half === 2 && i < 2) continue; const a = rot - 1.2 + i * 0.6, l = i === 2 ? 11 : 8; fb.thick(cx, cy, cx + Math.cos(a) * l, cy + Math.sin(a) * l * -1, 2.4, i % 2 ? F.r3 : F.r4); } fb.line(cx, cy, cx + Math.cos(rot + 3.14) * 6, cy + 6, F.r1); };
  if (t < cut) leaf(x, y, t * 2, 0);
  else { const d = (t - cut) * 22; leaf(x - d, y + d * 0.6, t * 2 - 0.3, 1); leaf(x + d, y + d * 0.9, t * 2 + 0.4, 2); if (t < cut + 0.12) { fb.line(40, y + 18, 280, y - 18, F.l1); fb.line(40, y + 19, 280, y - 17, F.g5); } }
} });
function handOnGround(fb, t, o, open) {
  // Ein Schwert im Kies, eine Hand am Griff. Loslassen: die Faust öffnet sich in drei Stufen, das Schwert gleitet heraus,
  // die offene Hand sinkt auf den Kies. Festhalten: die Faust zittert, die Knöchel werden weiß.
  const y = 96, gy = y + 8;
  for (let x = 0; x < W; x++) for (let yy = 104; yy < 134; yy++) { const line = Math.abs((yy + Math.sin(x * 0.05) * 1.5) % 5 - 2.5) < 0.6; fb.px(x, yy, ramp(R('g2 g3 g4 g5'), 0.55 - (line ? 0.2 : 0) + (hash(x, yy) - 0.5) * 0.14, x, yy)); }
  const k = open ? Math.min(1, Math.max(0, (t - 0.35) / 0.6)) : 0, slide = open ? Math.max(0, t - 0.8) * 130 : 0, tremble = open ? 0 : Math.round(Math.sin(t * 40) * 0.7 * Math.min(1, t * 2));
  hilt(fb, 120 + slide, gy, 220 + slide, 1.8); tsuba(fb, 228 + slide, gy, 1.8);
  for (let x = 236 + slide; x < 330; x++) for (let j = -3; j <= 3; j++) fb.px(Math.round(x), gy + j, ramp(steel, 0.8 - Math.abs(j) / 6 - (j < 0 ? 0.2 : 0), x, gy + j));
  const Hd = handSide(7, -1, k), bx = Math.round(146 - Hd.x0 + tremble), by = gy - Hd.oy + Math.round(open ? Math.min(6, slide / 6) - k * 2 : 0);
  fb.blit(Hd.img, bx, by);
  if (!open && t > 0.45) Hd.kn.forEach(function (cx) { fb.px(Math.round(bx + cx), by + Hd.top + 1, F.w3); fb.px(Math.round(bx + cx) + 1, by + Hd.top + 1, F.w2); });   // weiße Knöchel
}
ins('loslassen', { dur: 1.9, bg: function () { return darkBg('k0 k1 g0 g1'); }, draw: function (fb, t, o) { handOnGround(fb, t, o, true); } });
ins('festhalten', { dur: 1.7, bg: function () { return darkBg('k0 k1 g0 g1'); }, draw: function (fb, t, o) { handOnGround(fb, t, o, false); } });
ins('tropfen', { dur: 1.1, bg: function () { const b = C.img(); C.gravel(b, 0, 0, W, H, { R: 'g2 g3 g4 g5' }); return b; }, draw: function (fb, t, o) {
  const y = Math.min(96, 10 + t * t * 260);
  if (y < 96) { fb.ellipse(160, y, 2.4, 3.4, F.r2); fb.px(160, Math.round(y - 3), F.r3); }
  else { const d = (t - Math.sqrt(86 / 260)) * 30; C.ink(fb, 160, 98, 4 + Math.min(4, d), 9, F.r2, 1); fb.ellipse(160, 98, 3, 1.6, F.r1); }
} });
ins('futter', { dur: 1.6, bg: function () { return darkBg('k0 k1 n0 n1 n2'); }, draw: function (fb, t, o) {
  // ein Fetzen Ärmelfutter mit dem Zeichen der alten Wache segelt herab
  const x = 150 + Math.sin(t * 2.4) * 30, y = 20 + t * 46, rot = Math.sin(t * 3) * 0.5;
  const pts = [[-26, -14], [24, -18], [28, 12], [-4, 18], [-30, 10]].map(function (p) { return [x + p[0] * Math.cos(rot) - p[1] * Math.sin(rot), y + p[0] * Math.sin(rot) + p[1] * Math.cos(rot)]; });
  fb.poly(pts, function (xx, yy) { return ramp(R('i1 i2 i3 i4'), 0.5 + (hash(xx >> 1, yy) - 0.5) * 0.2, xx, yy); });
  fb.ring(x + 0.5, y - 2.5, 5, 5, F.w3); fb.ellipse(x + 2, y - 4, 4, 4, F.i2);   // Mond
  for (let i = 0; i < 3; i++) for (let xx = -8; xx <= 8; xx++) fb.px(Math.round(x + xx), Math.round(y + 5 + i * 3 + Math.sin(xx * 0.8) * 1.2), F.w2);   // drei Wellen
  for (let i = 0; i < 6; i++) fb.line(pts[1][0] + i * 2, pts[1][1] + i * 5, pts[1][0] + 5 + i * 2, pts[1][1] + i * 5 + 3, F.i0);   // ausgefranste Kante
} });
ins('oel', { dur: 1.6, bg: function () { return darkBg('k0 k1 b0 b1', function (b) { for (let i = 0; i < 6; i++) { const x = 40 + i * 44; b.rect(x, 98, 34, 10, F.w2); b.ellipse(x, 103, 4, 5, F.w1); b.ellipse(x + 34, 103, 4, 5, F.w3); } }); }, draw: function (fb, t, o) {
  fb.poly([[60, 20], [92, 26], [86, 44], [62, 40]], F.b2); fb.ellipse(76, 32, 16, 12, F.b1);   // Ölkrug
  for (let y = 44; y < 100; y++) fb.px(Math.round(88 + Math.sin(y * 0.3 + t * 9)), y, F.y2);
  const k = Math.max(0, t - 0.6); for (let i = 0; i < 24; i++) { const x = 60 + hash(i, 1) * 220 * Math.min(1, k * 1.5), h = 6 + hash(i, 2) * 24 * Math.min(1, k * 2), fl = Math.sin(t * 14 + i) * 2; if (k > 0) { fb.ellipse(x, 98 - h / 2 + fl, 3, h / 2, F.o2); fb.ellipse(x, 98 - h / 3, 1.6, h / 3, F.o4); } }
  if (k > 0) FS.glow(fb, 160, 90, 60, t, Math.min(1.4, k * 2));
} });
ins('shuriken', { dur: 0.9, bg: function () { return darkBg('k0 k1 n0 n1 g0'); }, draw: function (fb, t, o) {
  const x = -20 + t * 400, y = 72 + Math.sin(t * 4) * 4, a = t * 40;
  for (let i = 1; i < 10; i++) fb.hl(Math.round(x - i * 9), Math.round(x - i * 9 + 5), Math.round(y + (i % 3) - 1), i % 2 ? F.g2 : F.g1);
  for (let i = 0; i < 4; i++) { const aa = a + i * Math.PI / 2; fb.poly([[x, y], [x + Math.cos(aa) * 13, y + Math.sin(aa) * 13], [x + Math.cos(aa + 0.5) * 5, y + Math.sin(aa + 0.5) * 5]], i % 2 ? F.g4 : F.g5); }
  fb.ellipse(x, y, 2, 2, F.k0);
} });
ins('soroban', { dur: 3.4, bg: function () { return darkBg('k0 b0 b1 b2', function (b) { b.rect(30, 34, 260, 78, F.b1); b.rect(34, 38, 252, 70, F.b2); b.rect(34, 58, 252, 3, F.b0); for (let i = 0; i < 13; i++) b.vl(48 + i * 19, 38, 107, F.b0); }); }, draw: function (fb, t, o) {
  for (let i = 0; i < 13; i++) { const x = 48 + i * 19, mv = hash(i, Math.floor(t * 2.2)) > 0.6; const up = mv ? 1 : 0; fb.ellipse(x, 48 + up * 6, 7, 4, F.b4); fb.hl(x - 6, x + 6, 47 + up * 6, F.b5); for (let j = 0; j < 4; j++) { const lift = j < Math.floor(hash(i, 3 + Math.floor(t * 1.4)) * 4) ? -6 : 0; fb.ellipse(x, 70 + j * 9 + lift, 7, 4, F.b4); fb.hl(x - 6, x + 6, 69 + j * 9 + lift, F.b5); } }
  hand(fb, 130 + Math.sin(t * 2) * 60, 100, 1.2, 0.3);
} });
ins('schnitz', { dur: 3.8, bg: function () { return darkBg('k0 b0 b1 b2 b3'); }, draw: function (fb, t, o) {
  C.mask(fb, 150, 76, 3.0, { repaired: true, R: 'c2 c3 c4 c5 w3' });
  for (let i = 0; i < 12; i++) { const k = (t * 1.6 + hash(i, 5)) % 1, x = 196 + k * 50 + hash(i, 6) * 10, y = 70 - Math.sin(k * 3.1) * 30 + k * 40; fb.ellipse(x, y, 2.2, 1, F.c5); }
  const cx = 186 + Math.sin(t * 6) * 3; fb.thick(cx, 70, cx + 40, 40, 1.6, F.g4); fb.thick(cx + 40, 40, cx + 70, 22, 3, F.b4);   // Beitel
  hand(fb, cx + 70, 26, 1.4, 0.1);
} });
ins('sageo', { dur: 3, bg: function () { return darkBg('k0 k1 n0 n1 n2'); }, draw: function (fb, t, o) {
  for (let x = 0; x < W; x++) for (let j = -7; j <= 7; j++) fb.px(x, Math.round(80 + j + (x - 160) * 0.12), ramp(lacq, 0.4 + (j === -5 ? 0.4 : 0) - Math.abs(j) / 16, x, 80 + j));
  const k = Math.min(1, t / 2.2); for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2 * (1 + k), r = 10 + i * 0.4; fb.thick(160 + Math.cos(a) * r * 0.7, 80 + Math.sin(a) * r * 0.4, 160 + Math.cos(a + 0.2) * r * 0.7, 80 + Math.sin(a + 0.2) * r * 0.4, 1.4, i % 4 ? F.i3 : F.i1); }
  hand(fb, 110 - k * 10, 62, 1.5, 0.4); hand(fb, 214 + k * 10, 64, 1.5, 0.5);
} });
ins('blutpfosten', { dur: 3.4, bg: function () { return darkBg('k0 k1 n0 n1', function (b) { for (let y = 0; y < H; y++) for (let x = 110; x < 210; x++) b.px(x, y, FS.tex.planksV(x, y, R('k0 b0 b1 b2 b3'), 24, 4)); for (let y = 30; y < 120; y++) { const w = 18 - Math.abs(y - 60) * 0.18 + FS.noise(y * 0.2, 1) * 6; for (let x = 150 - w; x < 150 + w * 0.6; x++) if (FS.hash(Math.round(x), y) > 0.18) b.px(Math.round(x), y, y > 80 ? F.r1 : F.r2); } for (let i = 0; i < 6; i++) { const x = 140 + i * 5; for (let y = 90; y < 90 + 10 + hash(i, 3) * 30; y++) b.px(x, y, F.r1); } }); }, draw: function (fb, t, o) { C.rain(fb, t, { n: 60, c: F.g3, c2: F.g2 }); } });
ins('maske', { dur: 3.6, bg: function () { return C.img(320, 144, F.k0); }, draw: function (fb, t, o) {
  C.water(fb, 0, 0, W, H, t * 0.6, 'night');
  const y = 74 + Math.sin(t * 1.6) * 2; for (let i = 1; i < 4; i++) fb.ring(160.5, y + 18.5, 20 + i * 12 + (t * 10) % 12, 5 + i * 3, F.n3);
  C.mask(fb, 160, y, 2.6, {});
  const tl = Math.max(0, t - 1.6); if (tl > 0) FS.glow(fb, 300, 60, 40 + tl * 20, t, Math.min(1.2, tl));   // Fackeln nähern sich von rechts
  C.rain(fb, t, { n: 40, c: F.n4, c2: F.n3 });
} });
C.insert = function (id) { return INS[id]; };
})(FS);
