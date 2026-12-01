/* portraits.js — gemalte Brustbilder (48×56) für Gespräche. Jedes Gesicht hat eigene Form, Augen, Brauen,
   Mund und ein Kennzeichen (Kaedes Leberfleck, Kiris Sommersprossen und Span im Haar, Suzus rote Augenwinkel,
   Ayames schmale Augen, Daigos Narbe, Rens Bartschatten, Tadas Brille). */
(function (FS) {
'use strict';
const F = FS.F, R = FS.R, Img = FS.Img, ramp = FS.ramp, hash = FS.hash;
const PW = 48, PH = 56;
const P = {
  ren: { bg: 'i0 i1 i2', skin: 's1 s2 s3 s4 s5', hair: 'k0 k1 k2 g0', cloth: 'i1 i2 i3 i4', collar: 'w2 w3', fw: 11.5, jaw: 0.9, eye: 'narrow', brow: 2, mouth: 'flat', stubble: true, hs: 'ronin' },
  kaede: { bg: 'g0 g1 g2', skin: 'h2 h3 h4 h5', hair: 'k0 k1 k2 n1', cloth: 'g1 g2 g3', collar: 'w3 w4', fw: 10.5, jaw: 0.8, eye: 'almond', brow: 1, mouth: 'thin', lips: 'r2 r3', mole: true, hs: 'pony', female: true },
  ayame: { bg: 'v0 v1 n1', skin: 'h2 h3 h4 h5', hair: 'k0 k1 n1 n2', cloth: 'v1 v2 v3', collar: 'w2 w3', fw: 10, jaw: 0.78, eye: 'sharp', brow: 1, mouth: 'smirk', lips: 'q1 q2', hs: 'bob', female: true },
  kiri: { bg: 'b1 b2 c0', skin: 's2 s3 s4 s5', hair: 'b0 b1 b2 b3', cloth: 'c1 c2 c3', collar: 'w1 w2', fw: 11, jaw: 0.85, eye: 'round', brow: 1, mouth: 'grin', lips: 'r3 r4', freckles: true, hs: 'wrap', wrap: 'i1 i2 i3', female: true },
  suzu: { bg: 'q0 v1 q1', skin: 'h3 h4 h5 l0', hair: 'k0 k1 k2 v0', cloth: 'q1 q2 q3', collar: 'y3 y4', fw: 10.2, jaw: 0.76, eye: 'almond', brow: 1, mouth: 'smile', lips: 'r3 r4', paint: true, hs: 'long', female: true },
  daigo: { bg: 'r0 r1 k2', skin: 's1 s2 s3 s4', hair: 'k0 k1 k2', cloth: 'k2 g0 g1', collar: 'r2 r3', fw: 12.5, jaw: 1.0, eye: 'narrow', brow: 3, mouth: 'flat', scar: true, hs: 'headband' },
  tadamasa: { bg: 'y0 y1 v1', skin: 'h2 h3 h4 h5', hair: 'k0 k1 k2', cloth: 'y1 y2 y3', collar: 'r3 r4', fw: 12.5, jaw: 0.95, eye: 'round', brow: 1, mouth: 'pout', hs: 'eboshi', round: true },
  sugino: { bg: 'p0 p1 k2', skin: 'h1 h2 h3 h4', hair: 'k1 k2 g0', cloth: 'p1 p2 p3', collar: 'w3 w4', fw: 10.5, jaw: 0.85, eye: 'droop', brow: 1, mouth: 'thin', mustache: true, hs: 'topknot' },
  kotaro: { bg: 't1 t2 t3', skin: 'h2 h3 h4 h5', hair: 'k0 k1 k2', cloth: 't2 t3 t4', collar: 'w3', fw: 10.5, jaw: 0.75, eye: 'round', brow: 1, mouth: 'open', hs: 'kid' },
  gonsuke: { bg: 'o0 o1 b1', skin: 's2 s3 s4 s5', hair: 'k1 k2 g0', cloth: 'o1 o2 o3', collar: 'w2', fw: 13.5, jaw: 1.05, eye: 'round', brow: 2, mouth: 'open', round: true, hs: 'topknot' },
  bunzo: { bg: 'w0 b1 b2', skin: 'h1 h2 h3 h4', hair: 'k1 k2 g0', cloth: 'w0 w1 w2', collar: 'k2', fw: 9.8, jaw: 0.8, eye: 'worried', brow: 1, mouth: 'thin', hs: 'bald' },
  tome: { bg: 'b0 b1 i0', skin: 's1 s2 s3 s4', hair: 'g2 g3 g4 g5', cloth: 'b1 b2 b3', collar: 'w1', fw: 10.5, jaw: 0.85, eye: 'closed', brow: 1, mouth: 'thin', wrinkles: true, hs: 'old', female: true },
  shinkichi: { bg: 'i0 i1 i2', skin: 'h2 h3 h4 h5', hair: 'k0 k1 k2', cloth: 'i2 i3 i4', collar: 'w2', fw: 10.5, jaw: 0.82, eye: 'round', brow: 2, mouth: 'flat', hs: 'headband' },
  matsuzo: { bg: 'm0 m1 m2', skin: 's1 s2 s3 s4', hair: 'g1 g2 g3', cloth: 'm1 m2 m3', collar: 'w1', fw: 11.5, jaw: 0.95, eye: 'round', brow: 2, mouth: 'open', wrinkles: true, hs: 'headband' },
  tada: { bg: 'b1 b2 b3', skin: 'h1 h2 h3 h4', hair: 'g2 g3 g4 g5', cloth: 'b2 b3 b4', collar: 'w3 w4', fw: 11, jaw: 0.9, eye: 'narrow', brow: 1, mouth: 'smile', glasses: true, wrinkles: true, hs: 'modern', scarNeck: true },
  ochika: { bg: 'm0 m1 i0', skin: 's2 s3 s4 s5', hair: 'k0 k1 k2', cloth: 'm1 m2 m3', collar: 'w1', fw: 10.5, jaw: 0.8, eye: 'almond', brow: 1, mouth: 'thin', hs: 'pony', female: true }
};
P.ayameN = Object.assign({}, P.ayame, { hs: 'wrap', wrap: 'k1 k2 n1', cloth: 'n0 n1 n2' });
const cache = {};
function draw(id, expr) {
  const d = P[id]; if (!d) return null;
  const b = new Img(PW, PH, F.k0), cx = 24, cy = 25, fw = d.fw, fh = fw * 1.22;
  const BG = R(d.bg), SK = R(d.skin), HR = R(d.hair), CL = R(d.cloth);
  for (let y = 0; y < PH; y++) for (let x = 0; x < PW; x++) b.px(x, y, ramp(BG, 0.75 - Math.hypot(x - 30, y - 14) / 50, x, y));
  // Haare hinten
  if (d.hs === 'long') b.poly([[cx - fw - 2, cy - 4], [cx + fw + 2, cy - 4], [cx + fw + 5, PH], [cx - fw - 5, PH]], ramp.bind(null, HR, 0.35));
  if (d.hs === 'pony') b.thick(cx + fw - 1, cy + 2, cx + fw + 3, PH - 2, 3, HR[1]);
  // Schultern, Gewand
  b.poly([[2, PH], [8, 44], [cx - 6, 40], [cx + 6, 40], [PW - 8, 44], [PW - 2, PH]], function (x, y) { return ramp(CL, 0.6 - (x - cx) / 60 + (hash(x, y) - 0.5) * 0.1, x, y); });
  if (d.female) { [-1, 1].forEach(function (s) { b.ellipse(cx + s * 8, PH - 3, 8, 5, function (x, y) { return ramp(CL, 0.75 - (y - PH + 6) / 14, x, y); }); }); }
  b.poly([[cx - 7, 41], [cx - 1, 41], [cx + 4, PH], [cx - 2, PH]], R(d.collar)[R(d.collar).length - 1]);
  b.poly([[cx + 7, 41], [cx + 1, 41], [cx - 2, PH], [cx + 4, PH]], R(d.collar)[0]);
  // Hals
  b.rect(cx - 4, cy + 12, 8, 6, SK[1]); b.hl(cx - 4, cx + 3, cy + 12, SK[0]);
  if (d.scarNeck) b.line(cx + 2, cy + 15, cx + 6, cy + 17, SK[0]);
  // Gesicht
  const face = function (x, y) { const dx = (x + 0.5 - cx) / fw, dy = (y + 0.5 - cy) / fh; const w = dy > 0 ? 1 - dy * dy * (1 - d.jaw) * 1.6 : 1; return Math.abs(dx) <= Math.sqrt(Math.max(0, 1 - dy * dy)) * w; };
  for (let y = Math.floor(cy - fh); y <= cy + fh; y++) for (let x = Math.floor(cx - fw); x <= cx + fw; x++) if (face(x, y)) b.px(x, y, ramp(SK, 0.72 - (x - cx) / (fw * 3) - Math.max(0, y - cy - 6) / 30 + (d.round ? 0.05 : 0), x, y));
  // Ohren
  b.ellipse(cx - fw, cy + 1, 2, 3, SK[1]); b.ellipse(cx + fw, cy + 1, 2, 3, SK[1]);
  // Augen
  const eyeY = cy + 1, ex = fw * 0.45, closed = d.eye === 'closed' || expr === 'b';
  [-1, 1].forEach(function (s) {
    const x0 = Math.round(cx + s * ex);
    if (closed) { b.hl(x0 - 2, x0 + 2, eyeY, SK[0]); return; }
    const w = d.eye === 'round' ? 2.4 : 2.8; let h = d.eye === 'narrow' || d.eye === 'sharp' ? 1.0 : (d.eye === 'round' ? 1.8 : 1.4); if (expr === 'o') h += 0.7; if (expr === 's' || expr === 'a') h = Math.max(0.8, h - 0.5);
    b.ellipse(x0, eyeY, w, h, F.w4);
    b.ellipse(x0 + (d.eye === 'sharp' ? s * 0.5 : 0) + (expr === 't' || expr === 's' ? 1 : 0), eyeY, expr === 'o' ? 1.0 : 1.3, Math.max(1, h), F.k1); b.px(x0 - 1, eyeY - 1, F.l1);
    b.hl(x0 - Math.round(w), x0 + Math.round(w), Math.round(eyeY - h - 0.5), d.female ? F.k0 : SK[0]);
    if (d.female) { b.px(x0 + s * 3, Math.round(eyeY - h), F.k0); }
    if (d.eye === 'droop') b.px(x0 + s * 2, eyeY + 1, SK[0]);
    if (d.eye === 'worried') b.px(x0 - s * 2, eyeY - 3, HR[1]);
    if (d.paint) { b.px(x0 + s * 3, eyeY, F.r4); b.px(x0 + s * 3, eyeY - 1, F.r4); b.px(x0 + s * 4, eyeY - 1, F.r3); }
    // Brauen
    const by = eyeY - 4 - (d.eye === 'round' ? 1 : 0); const tilt = d.eye === 'sharp' ? 1 : (d.eye === 'worried' ? -1 : 0);
    // Mimik über die Brauen: zornig = innen tief, erschrocken = hoch, nachdenklich = eine hoch, misstrauisch = flach und tief
    let oy = 0, iy = 0; if (expr === 'a') { oy = -1; iy = 2; } else if (expr === 'o') { oy = -2; iy = -2; } else if (expr === 't' && s > 0) { oy = -2; iy = -1; } else if (expr === 's') { oy = 1; iy = 1; }
    const xo = x0 - 3 * s, xi = x0 + 3 * s;   // außen / innen
    for (let t = 0; t < Math.max(1, d.brow); t++) b.line(xo, by + t + oy + (tilt ? -tilt : 0), xi, by + t + iy + (tilt ? tilt : 0), HR[1]);
  });
  // Nase, Mund
  b.vl(cx + 1, eyeY + 2, eyeY + 6, SK[Math.max(0, SK.length - 4)]); b.px(cx, eyeY + 7, SK[0]); b.px(cx + 2, eyeY + 7, SK[0]);
  const my = cy + 11, L = d.lips ? R(d.lips) : [SK[0], SK[1]];
  switch (expr === 'o' ? 'open' : (expr === 'l' ? 'smile' : (expr === 'a' ? 'thin' : (expr === 't' || expr === 's' ? 'smirk' : d.mouth)))) {
    case 'smile': b.hl(cx - 3, cx + 3, my, L[0]); b.px(cx - 4, my - 1, L[0]); b.px(cx + 4, my - 1, L[0]); if (d.lips) b.hl(cx - 2, cx + 2, my + 1, L[1]); break;
    case 'grin': b.hl(cx - 4, cx + 4, my, L[0]); b.hl(cx - 3, cx + 3, my + 1, F.w4); b.px(cx + 5, my - 1, L[0]); break;
    case 'smirk': b.hl(cx - 2, cx + 3, my, L[0]); b.px(cx + 4, my - 1, L[0]); if (d.lips) b.hl(cx - 1, cx + 2, my + 1, L[1]); break;
    case 'open': b.ellipse(cx, my + 0.5, 2.5, 1.6, F.r1); b.hl(cx - 2, cx + 2, my - 1, L[0]); break;
    case 'pout': b.ellipse(cx, my, 2, 1.3, L[0]); break;
    case 'thin': b.hl(cx - 3, cx + 3, my, L[0]); if (d.lips) b.hl(cx - 2, cx + 2, my + 1, L[1]); break;
    default: b.hl(cx - 3, cx + 3, my, SK[0]);
  }
  if (d.mustache) { b.hl(cx - 4, cx - 1, my - 2, HR[1]); b.hl(cx + 1, cx + 4, my - 2, HR[1]); b.px(cx - 5, my - 1, HR[1]); b.px(cx + 5, my - 1, HR[1]); }
  if (d.stubble) for (let y = my - 3; y < cy + fh; y++) for (let x = cx - fw + 2; x < cx + fw - 1; x++) if (face(x, y) && hash(x, y) < 0.22 && y > my - 3 + Math.abs(x - cx) * 0.15 - 3) b.px(x, y, SK[0]);
  if (d.mole) b.px(cx + 5, my - 1, F.b1);
  if (d.freckles) [[-6, 4], [-4, 5], [-7, 6], [5, 4], [7, 5], [4, 6]].forEach(function (q) { b.px(cx + q[0], eyeY + q[1], SK[0]); });
  if (d.scar) b.line(cx - 8, eyeY - 6, cx - 4, eyeY + 4, F.h1);
  if (d.wrinkles) { b.px(cx - ex - 4, eyeY + 1, SK[0]); b.px(cx + ex + 4, eyeY + 1, SK[0]); b.line(cx - 6, my - 2, cx - 4, my + 1, SK[0]); b.line(cx + 6, my - 2, cx + 4, my + 1, SK[0]); }
  if (d.female) { b.px(cx - ex - 1, eyeY + 4, F.q3); b.px(cx + ex + 1, eyeY + 4, F.q3); }
  if (d.glasses) { [-1, 1].forEach(function (s) { b.ring(cx + s * ex + 0.5, eyeY + 0.5, 3.5, 3, F.g4); }); b.hl(cx - 1, cx + 1, eyeY - 1, F.g4); }
  // Haare vorn
  const H0 = function (v) { return function (x, y) { return ramp(HR, v + (hash(x >> 1, y) - 0.5) * 0.3 - (y - cy) / 60, x, y); }; };
  const capTop = function (low) { for (let y = Math.floor(cy - fh - 3); y < cy + (low || -5); y++) for (let x = Math.floor(cx - fw - 2); x <= cx + fw + 2; x++) { const dx = (x + 0.5 - cx) / (fw + 2), dy = (y + 0.5 - cy) / (fh + 2.5); if (dx * dx + dy * dy <= 1) b.px(x, y, H0(0.5)(x, y)); } };
  switch (d.hs) {
    case 'ronin': capTop(-5); b.poly([[cx - fw - 1, cy - 6], [cx - fw + 3, cy - 6], [cx - fw + 1, cy + 4], [cx - fw - 1, cy + 3]], H0(0.4)); b.thick(cx + 3, cy - fh - 2, cx + 9, cy - fh - 8, 2.4, HR[1]); b.line(cx + 2, cy - 6, cx - 2, cy - 1, HR[1]); b.line(cx + 5, cy - 6, cx + 6, cy - 1, HR[1]); break;
    case 'pony': capTop(-6); b.poly([[cx - fw - 1, cy - 6], [cx - 2, cy - fh], [cx - fw + 4, cy - 2]], H0(0.45)); break;
    case 'bob': capTop(-6); b.rect(cx - fw - 2, cy - 6, 4, 13, HR[1]); b.rect(cx + fw - 2, cy - 6, 4, 13, HR[1]); b.poly([[cx - fw, cy - 8], [cx + fw, cy - 8], [cx + fw - 2, cy - 4], [cx - fw + 2, cy - 4]], H0(0.5)); break;
    case 'wrap': capTop(-7); b.ellipse(cx, cy - fh + 2, fw + 3, 6, function (x, y) { return ramp(R(d.wrap), 0.5 + (hash(x >> 1, y >> 1) - 0.5) * 0.3, x, y); }); b.thick(cx + fw, cy - fh + 3, cx + fw + 6, cy - fh + 9, 2, R(d.wrap)[1]); b.line(cx - fw + 2, cy - 7, cx - fw + 1, cy + 2, HR[2]); b.rect(cx - fw + 4, cy - fh, 6, 1, F.c4); break;
    case 'long': capTop(-6); b.poly([[cx - fw - 2, cy - 7], [cx, cy - fh - 1], [cx - 3, cy - 5], [cx - fw + 1, cy + 6]], H0(0.45)); b.ellipse(cx + fw - 2, cy - fh, 2.5, 2.5, F.r4); b.px(cx + fw - 2, cy - fh, F.y5); b.line(cx + fw - 4, cy - fh - 1, cx + fw + 6, cy - fh - 6, F.y3); b.px(cx + fw + 6, cy - fh - 7, F.y4); break;
    case 'headband': capTop(-6); b.hl(cx - fw - 1, cx + fw + 1, cy - 8, F.w3); b.hl(cx - fw - 1, cx + fw + 1, cy - 7, F.w2); b.thick(cx + 1, cy - fh - 2, cx + 4, cy - fh - 7, 2.4, HR[1]); break;
    case 'eboshi': capTop(-7); b.poly([[cx - fw + 1, cy - fh + 3], [cx + fw - 1, cy - fh + 3], [cx + fw - 5, 0], [cx - fw + 2, 0]], function (x, y) { return ramp(R('k0 k1 k2 g0'), 0.4 + (hash(x, y) - 0.5) * 0.2, x, y); }); b.line(cx - fw + 2, cy - fh + 4, cx + 2, cy + 8, F.w3); break;
    case 'topknot': capTop(-5); for (let x = cx - 5; x <= cx + 5; x++) for (let y = Math.floor(cy - fh - 1); y < cy - fh + 5; y++) if (Math.abs(x - cx) < 6 - (y - cy + fh) * 0.4) b.px(x, y, SK[2]); b.thick(cx - 1, cy - fh - 1, cx + 6, cy - fh - 4, 1.6, HR[1]); break;
    case 'kid': capTop(-6); b.rect(cx - 4, cy - fh - 1, 8, 6, SK[2]); b.ellipse(cx, cy - fh + 4, 5, 2.5, H0(0.45)); break;
    case 'bald': for (let x = cx - fw; x <= cx + fw; x++) if (hash(x, 1) < 0.5) b.px(x, cy - 4, HR[0]); b.rect(cx - fw - 1, cy - 5, 2, 7, HR[1]); b.rect(cx + fw, cy - 5, 2, 7, HR[1]); b.px(cx + 4, cy - 10, F.l1); break;
    case 'old': capTop(-8); b.ellipse(cx, cy - fh - 2, 6, 4, H0(0.6)); break;
    case 'modern': capTop(-7); b.poly([[cx - fw, cy - 8], [cx + fw, cy - 8], [cx + fw - 1, cy - 5], [cx - 2, cy - 8], [cx - fw + 1, cy - 4]], H0(0.6)); break;
  }
  FS.outline(b, F.k0);
  return b;
}
FS.PORTRAITS = P;
FS.portrait = function (id, ex) { if (!P[id]) return null; const k = id + ':' + (ex || ''); if (!cache[k]) cache[k] = draw(id, ex); const c = FS.toCanvas(cache[k], 1); return c; };
FS.portraitImg = function (id, ex) { const k = id + ':' + (ex || ''); if (!P[id]) return null; if (!cache[k]) cache[k] = draw(id, ex); return cache[k]; };
})(FS);
