/* icons.js — Gegenstandssymbole (24×24), mit Pinselprimitiven gemalt. */
(function (FS) {
'use strict';
const F = FS.F, R = FS.R, Img = FS.Img, ramp = FS.ramp, hash = FS.hash;
function mask(b, repaired, aged) {
  b.ellipse(12, 12, 8, 10, function (x, y) { return ramp(R(aged ? 'c1 c2 c3 c4' : 'w1 w2 w3 w4 l0'), 0.8 - Math.hypot(x - 9, y - 8) / 18, x, y); });
  b.ellipse(8.5, 10, 2, 1.2, F.k1); b.ellipse(15.5, 10, 2, 1.2, F.k1); b.line(7, 7, 10, 8, F.k2); b.line(14, 8, 17, 7, F.k2);
  b.hl(10, 14, 17, F.r3); b.px(12, 13, F.w0); b.px(6, 14, F.q3); b.px(18, 14, F.q3);
  if (!repaired) b.line(13, 2, 11, 10, F.b1), b.line(11, 10, 12, 15, F.b1);
  else { b.line(13, 2, 11, 10, F.y3); b.line(11, 10, 12, 15, F.y3); }
}
const DRAW = {
  maske_alt: function (b) { mask(b, true, true); },
  maske: function (b, G) { mask(b, G && G.flags.maskeRepariert, false); },
  // Totenstäbchen: ein Paar heller Stäbchen, leicht gespreizt, an den Spitzen Reiskörner – wie sie im Altar-Reis steckten
  staebchen: function (b) {
    [[7, 0], [12, 1]].forEach(function (q) { const x0 = q[0], k = q[1]; for (let y = 2; y <= 21; y++) { const x = x0 + Math.round((y - 2) * (k ? 0.18 : 0.08)); b.px(x, y, F.c5); b.px(x + 1, y, y < 8 ? F.b5 : F.c4); if (y > 15) b.px(x + 1, y, F.b4); } });
    b.hl(7, 9, 2, F.b4); b.hl(12, 14, 2, F.b4);
    [[8, 20], [10, 21], [14, 19], [16, 21], [13, 22]].forEach(function (p) { b.px(p[0], p[1], F.l0); });
  },
  futter: function (b) { b.poly([[3, 6], [20, 4], [21, 18], [5, 20]], function (x, y) { return ramp(R('n1 n2 n3 n4'), 0.4 + hash(x, y) * 0.3, x, y); }); b.ellipse(12, 12, 4, 4, F.y3); b.ellipse(12, 11, 2, 1, F.y5); b.hl(9, 15, 14, F.y2); b.hl(10, 14, 15, F.y2); b.line(19, 4, 22, 2, F.n2); },
  kissen: function (b) { b.poly([[3, 12], [12, 7], [21, 12], [12, 18]], function (x, y) { return ramp(R('r1 r2 r3 r4'), 0.6 - (y - 7) / 20, x, y); }); b.px(12, 12, F.y4); b.hl(4, 20, 13, F.r1); },
  zettel: function (b) { b.rect(5, 3, 14, 18, F.w3); b.rect(6, 4, 12, 16, F.w4); for (let y = 6; y < 18; y += 3) b.vl(15 - (y % 6), 5, 17, F.k2); b.rect(7, 15, 3, 3, F.r3); },
  schriftprobe: function (b) { b.rect(4, 5, 16, 14, F.w3); for (let i = 0; i < 4; i++) { b.vl(17 - i * 3, 7, 16, F.k1); b.px(16 - i * 3, 9, F.k1); b.px(18 - i * 3, 12, F.k1); } b.line(3, 21, 9, 15, F.b3); b.px(9, 15, F.k0); },
  bestellung: function (b) { b.rect(4, 4, 16, 16, F.c4); b.rect(5, 5, 14, 14, F.w3); for (let y = 7; y < 18; y += 2) b.hl(7, 13 + (y % 4), y, F.b2); b.ellipse(15, 15, 3, 3, F.w4); b.px(15, 15, F.g3); b.px(14, 14, F.g3); },
  knotenschnur: function (b) { b.line(3, 4, 20, 20, F.c3); for (let i = 0; i < 6; i++) { const x = 4 + i * 3, y = 5 + i * 3; b.ellipse(x, y, i === 4 ? 2.5 : 1.3, i === 4 ? 2.5 : 1.3, i === 4 ? F.b2 : F.c2); } b.line(8, 6, 10, 10, F.r4); },
  sackfaden: function (b) { b.line(4, 18, 20, 6, F.c3); b.ellipse(12, 12, 3.5, 3, F.c2); b.ellipse(12, 12, 2, 1.5, F.c4); b.line(12, 12, 17, 18, F.c3); b.line(12, 12, 8, 4, F.c3); },
  reisball: function (b) { b.poly([[12, 4], [20, 18], [4, 18]], function (x, y) { return ramp(R('w2 w3 w4 l0'), 0.8 - (y - 4) / 30 + (hash(x, y) - 0.5) * 0.2, x, y); }); b.rect(8, 14, 8, 5, F.p1); b.hl(8, 15, 14, F.p2); },
  trommelhaut: function (b) { b.ellipse(12, 12, 9, 9, function (x, y) { return ramp(R('c2 c3 c4 c5'), 0.7 - Math.hypot(x - 10, y - 10) / 20, x, y); }); b.line(7, 6, 14, 15, F.b2); b.line(14, 15, 12, 19, F.b2); for (let a = 0; a < 8; a++) b.px(Math.round(12 + Math.cos(a) * 8), Math.round(12 + Math.sin(a) * 8), F.b1); },
  leim: function (b) { b.ellipse(12, 15, 7, 5, F.b2); b.ellipse(12, 13, 6, 2.5, F.o2); b.ellipse(11, 12.5, 2, 1, F.o4); b.rect(10, 4, 4, 7, F.b3); b.line(12, 4, 12, 10, F.b5); },
  gedicht: function (b) { b.rect(3, 6, 18, 12, F.w4); b.rect(3, 6, 2, 12, F.r3); b.rect(19, 6, 2, 12, F.r3); for (let i = 0; i < 4; i++) b.vl(16 - i * 3, 8, 15, F.k1); b.px(9, 16, F.r4); },
  spielverbot: function (b) { b.rect(5, 3, 14, 18, F.w3); for (let i = 0; i < 3; i++) b.vl(15 - i * 3, 5, 14, F.k1); b.ellipse(12, 17, 3, 3, F.r3); b.px(12, 17, F.r5); b.line(4, 4, 20, 20, F.r4); },
  spiegel: function (b) { b.ellipse(12, 10, 8, 8, F.y2); b.ellipse(12, 10, 6.5, 6.5, function (x, y) { return ramp(R('g3 g4 g5 g6 l1'), 0.9 - Math.hypot(x - 10, y - 8) / 10, x, y); }); b.rect(10, 18, 4, 5, F.r2); b.px(9, 7, F.l1); },
  wolle: function (b) { b.ellipse(12, 13, 7, 7, function (x, y) { return ramp(R('q1 q2 q3 q4'), 0.5 + Math.sin((x + y) * 1.3) * 0.3, x, y); }); b.line(17, 17, 22, 21, F.q3); b.line(9, 4, 11, 22, F.g4); b.line(15, 4, 13, 22, F.g4); },
  urkunde: function (b) { b.rect(3, 4, 18, 16, F.w3); b.rect(4, 5, 16, 14, F.w4); for (let i = 0; i < 4; i++) b.vl(17 - i * 3, 6, 14, F.k1); b.ellipse(8, 15, 3, 3, F.r3); b.px(8, 15, F.y4); },
  halburkunde: function (b) { b.poly([[3, 4], [21, 4], [21, 12], [16, 15], [12, 13], [7, 18], [3, 16]], F.w3); for (let i = 0; i < 4; i++) b.vl(17 - i * 3, 6, 11, F.k1); b.line(7, 18, 12, 13, F.b1); b.line(12, 13, 16, 15, F.b1); b.line(16, 15, 21, 12, F.k2); },
  teeschale: function (b) { b.poly([[4, 10], [20, 10], [17, 19], [7, 19]], function (x, y) { return ramp(R('b2 b3 b4 c3'), 0.6 - (y - 10) / 20, x, y); }); b.ellipse(12, 10, 8, 2, F.p3); b.ellipse(12, 10, 6, 1.2, F.p4); }
};
FS.itemIcon = function (id) {
  const b = new Img(24, 24); const fn = DRAW[id]; if (fn) fn(b, FS.GS); else { b.ellipse(12, 12, 6, 6, F.g4); }
  FS.outline(b, F.k0); return FS.toCanvas(b, 2).toDataURL();
};
FS.ICONDRAW = DRAW;
})(FS);
