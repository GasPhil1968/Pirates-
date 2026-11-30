/* orte_shimogyo.js — Unterstadt: Geschäftsstraße mit O-Fumis Laden, Brandhof, Kiheis Kontor, Ryōsais Arbeitszimmer,
   Yanagiyas Küchenhof, Ölhandlung Aburaya. Farben aus Ton, Indigo, Ruß und verwittertem Holz. */
(function (K) {
'use strict';
const B = K.BAU; const M = K.MALEN = K.MALEN || {};

// Ladenfront eines Stadthauses (Machiya): Pfosten, Traufe, Gitter, niedrige Auslage, Noren
function ladenfront(g, x, w, o) {
  o = o || {};
  const top = o.top || 62, boden = 150;
  // Dach
  B.brettdach(g, x - 2, top - 26, w + 4, 24, o.seed || x, o.altDach);
  if (o.udatsu) { g.rect(x - 4, top - 34, 5, 34, 'g5'); g.rect(x - 5, top - 36, 7, 3, 'g1'); g.vl(x - 4, top - 34, top - 1, 'g4'); }
  // Wand / Front
  g.rect(x, top, w, boden - top, o.wand || 'w2');
  B.balken(g, x - 2, top, w + 4, 4, 'w1');
  // obere Wandzone mit Lattengitter oder Putz
  if (o.putz) { g.rect(x + 2, top + 4, w - 4, 16, 'c5'); g.korn(x + 2, top + 4, w - 4, 16, ['c4', 'c6'], 0.05, x); }
  else { g.rect(x + 2, top + 4, w - 4, 16, 'w1'); for (let i = x + 3; i < x + w - 2; i += 3) g.vl(i, top + 5, top + 18, 'w3'); }
  B.balken(g, x, top + 20, w, 3, 'w1');
  // Ladenöffnung (dunkles Inneres)
  const oy = top + 23, oh = boden - oy - 2;
  g.rect(x + 3, oy, w - 6, oh, 'i2');
  g.verlauf(x + 3, oy, w - 6, oh, ['i1', 'i2', 'w0']);
  // Pfosten
  B.pfosten(g, x, top + 4, boden - top - 4, 4, 'w2'); B.pfosten(g, x + w - 4, top + 4, boden - top - 4, 4, 'w2');
  if (w > 70) B.pfosten(g, x + Math.round(w / 2) - 2, top + 23, boden - top - 23, 3, 'w2');
  // Auslage (Mise-dana)
  if (o.auslage !== false) {
    const ay = o.auslageY || 126; g.rect(x + 3, ay, w - 6, 4, 'w4'); g.hl(x + 3, x + w - 4, ay, 'w5'); g.rect(x + 3, ay + 4, w - 6, boden - ay - 4, 'w1');
    g.vl(x + 6, ay + 4, boden - 1, 'w3'); g.vl(x + w - 7, ay + 4, boden - 1, 'w3');
  }
  // Noren / Sudare
  if (o.noren) B.noren(g, x + 6, oy, w - 12, o.norenH || 18, o.noren, o.bahnen || 4, o.zeichen, o.wind);
  if (o.sudare) B.sudare(g, x + 4, oy, w - 8, o.sudareH || 14, 'y2');
  // Traufschatten auf der Gasse
  B.traufschatten(g, x - 2, boden, w + 4, 3);
  return { oy: oy, ay: o.auslageY || 126 };
}
M.ladenfront = ladenfront;

// O-Fumis Auslage: umgedrehte Schalen mit hellen Standringen – von weitem erkennbar
function ofumiWare(g, x, y, w) {
  const r = K.zufall(77);
  for (let i = 0; i < w - 6; i += 8) { const c = ['i1', 'c1', 'w1', 'c2', 'i2', 'n1'][Math.floor(r() * 6)]; B.schale(g, x + 4 + i, y, c, true); }
  for (let i = 4; i < w - 10; i += 9) { const c = ['c2', 'i1', 'c3', 'w1'][Math.floor(r() * 4)]; B.schale(g, x + 8 + i, y - 7, c, true); }
}

M.gasse = function (g, S) {
  const W = 640;
  B.himmel(g, 0, 0, W, 60, ['k1', 'k2', 'k3', 'k4'], 3);
  // ferne Berge im Osten und eine Pagode über den Dächern
  B.berge(g, 0, 18, W, 30, 'k1', 'k0', 9);
  g.rect(470, 6, 6, 32, 'k0'); for (let j = 0; j < 5; j++) { g.rect(463 - j, 8 + j * 6, 20 + j * 2, 2, 'k0'); } g.vl(472, 0, 8, 'k0');
  // Häuserzeile
  // 1: Tor zum Brandhof (verkohlt), dahinter Licht des Hofes
  g.rect(0, 40, 92, 110, 'g1');
  B.brettdach(g, -4, 38, 100, 22, 5, true);
  g.rect(0, 60, 92, 90, 'w1'); g.rect(18, 66, 56, 84, 'c3'); g.verlauf(18, 66, 56, 84, ['k3', 'c4', 'c3']);
  g.rect(24, 98, 40, 30, 'i1'); g.line(22, 112, 70, 96, 'i0', 3); g.line(30, 130, 64, 108, 'i1', 2); g.rect(40, 120, 14, 10, 'g1');
  B.pfosten(g, 12, 60, 90, 6, 'i2'); B.pfosten(g, 74, 60, 90, 6, 'i2'); B.balken(g, 8, 60, 76, 6, 'i1');
  g.dith(12, 60, 6, 40, null, 'i0', 'h'); g.dith(74, 70, 6, 50, null, 'i0', 'h');
  // 2: Izutsuya (Kiheis Kontor) – gutes Haus, Noren in Indigo mit Brunnenring
  ladenfront(g, 96, 112, { noren: 'n2', zeichen: true, bahnen: 5, udatsu: true, putz: true, auslage: false, seed: 51 });
  g.rect(103, 122, 98, 26, 'w1'); B.kiste(g, 112, 132, 18, 12, 'w4', true); B.kiste(g, 134, 136, 14, 9, 'w3', true); B.fass(g, 176, 130, 12, 16);
  // 3: Fächerhändlerin
  const f = ladenfront(g, 212, 84, { sudare: true, sudareH: 12, seed: 61 });
  for (let i = 0; i < 6; i++) { const fx = 222 + i * 11, fy = 120; g.poly([[fx, fy], [fx + 5, fy - 9], [fx + 10, fy - 7], [fx + 6, fy]], ['g6', 'r4', 'n5', 'y4', 'g6', 'm4'][i]); g.line(fx + 1, fy, fx + 5, fy - 8, 'w3'); }
  for (let i = 0; i < 5; i++) g.rect(222 + i * 12, f.ay - 3, 8, 3, ['g6', 'r3', 'n4', 'g5', 'y3'][i]);
  // 4: O-Fumis Laden für gebrauchte Keramik – Schalen umgedreht, helle Standringe
  const o = ladenfront(g, 300, 128, { noren: 'c1', bahnen: 3, norenH: 14, seed: 71, auslageY: 124 });
  // Bretter mit Ware im Inneren
  g.rect(306, 96, 116, 2, 'w3'); g.rect(306, 110, 116, 2, 'w3');
  for (let i = 0; i < 13; i++) { B.krug(g, 312 + i * 9, 95, 3, ['c3', 'c2', 'g2', 'c4', 'w3'][i % 5]); }
  for (let i = 0; i < 14; i++) B.schale(g, 311 + i * 8, 109, ['i1', 'c2', 'w2', 'g1'][i % 4], true);
  ofumiWare(g, 303, o.ay, 122);
  // Kisten, Körbe, große Krüge vor der Auslage
  B.krug(g, 296, 150, 7, 'c2'); B.krug(g, 432, 150, 6, 'c3', 'w2'); B.korb(g, 312, 141, 12, 8); g.rect(326, 143, 16, 6, 'g5'); for (let i = 0; i < 4; i++) g.hl(327, 340, 144 + i, i % 2 ? 'g4' : 'g6');
  // der gesprungene Krug auf dem Ehrenplatz
  if (!S.flags.krugGekauft) { B.krug(g, 400, 124, 5, 'c4'); g.line(398, 113, 401, 120, 'i1'); g.px(399, 116, 'c1'); }
  // 5: Nachbarhaus mit Bambusrollo und Bottichen (Tofu)
  ladenfront(g, 432, 92, { sudare: true, sudareH: 22, auslage: true, seed: 81, altDach: true });
  g.rect(442, 132, 18, 12, 'c3'); g.ell(451, 132, 9, 2, 'a3'); g.rect(470, 132, 18, 12, 'c3'); g.ell(479, 132, 9, 2, 'g6');
  // 6: Nachbarschaftstor (Kido) – Ausgang
  g.rect(528, 40, 112, 110, 'k3');
  B.pfosten(g, 540, 48, 102, 7, 'w1'); B.pfosten(g, 620, 48, 102, 7, 'w1');
  B.ziegeldach(g, 534, 38, 96, 9, 'g1'); B.balken(g, 536, 50, 92, 5, 'w1');
  g.rect(547, 55, 73, 95, 'c4'); g.verlauf(547, 55, 73, 60, ['k3', 'k2', 'c4']);
  B.ferneLeute(g, 548, 132, 7, 12);
  g.bretter(522, 92, 18, 58, true, 4, ['w3', 'w2', 'w1'], 3);
  // Gasse
  B.gasse(g, 0, 150, W, 66, 43);
  // Rinne vor den Häusern
  g.rect(0, 151, W, 3, 'g1'); g.hl(0, W - 1, 151, 'g2'); g.hl(0, W - 1, 154, 'c1');
  for (let i = 0; i < W; i += 7) g.px(i, 152, 'a1');
  // Radspuren und Steine
  g.hl(20, 600, 186, 'c2'); g.hl(10, 620, 198, 'c2');
  [[60, 176], [180, 205], [260, 182], [390, 200], [520, 178], [600, 208]].forEach(function (p) { g.rect(p[0], p[1], 4, 2, 'g3'); g.px(p[0], p[1], 'g4'); });
  // Wassereimer und Hund-Napf? – Holzbank vor O-Fumis Laden
  g.rect(350, 158, 34, 3, 'w4'); g.rect(352, 161, 2, 6, 'w2'); g.rect(380, 161, 2, 6, 'w2');
};
// Vordergrund der Gasse: Pfosten der Kamera-nahen Straßenseite (Rand) und Stoffbahn im Wind
M.gasseVorne = function (g, S) {
  g.rect(0, 196, 8, 20, 'w0'); g.rect(632, 190, 8, 26, 'w0');
};

// --------------------------------------------------------------- Brandhof (Lagerhof des Hauses Izutsuya)
M.brandhof = function (g, S) {
  const W = 512;
  B.himmel(g, 0, 0, W, 70, ['k2', 'k3', 'k4', 'k5'], 7);
  // Hinten: Rückwände der Nachbarhäuser und das Tor zur Straße mit hellen Auslagen gegenüber
  B.brettdach(g, -2, 30, 150, 24, 3, true); g.rect(0, 54, 146, 64, 'w2'); g.bretter(0, 56, 146, 60, true, 5, ['w2', 'w3', 'w1'], 5);
  B.speicher(g, 150, 20, 70, 98, 13);
  g.rect(176, 64, 18, 22, 'g4'); g.rect(178, 66, 14, 18, 'w1'); for (let i = 180; i < 192; i += 3) g.vl(i, 66, 83, 'g3');
  // Tor zur Straße (rechts hinten)
  B.brettdach(g, 222, 34, 290, 22, 9, true); g.rect(222, 56, 290, 62, 'w2'); g.bretter(222, 58, 290, 58, true, 5, ['w2', 'w1', 'w3'], 11);
  // Toröffnung: Blick auf die Straße und die hellen Auslagen gegenüber
  g.rect(400, 56, 96, 62, 'k4'); g.verlauf(400, 56, 96, 40, ['k4', 'k3']);
  g.rect(400, 88, 96, 30, 'c4');
  B.brettdach(g, 398, 58, 100, 10, 14); g.rect(400, 68, 96, 22, 'w2'); g.rect(404, 72, 88, 18, 'i2');
  // gegenüber: O-Fumis Stand, umgedrehte Schalen, hell im Licht
  g.rect(404, 86, 88, 3, 'w5'); for (let i = 0; i < 10; i++) { g.rect(408 + i * 8, 82, 5, 4, ['i1', 'c2', 'w1'][i % 3]); g.rect(409 + i * 8, 81, 3, 1, 'c6'); }
  g.rect(404, 89, 88, 6, 'w1');
  // O-Fumi hinter ihrem Stand, klein in der Ferne, den Blick auf das Tor
  g.rect(474, 74, 6, 12, 'c2'); g.rect(474, 78, 6, 3, 'n3'); g.rect(475, 69, 4, 5, 's3'); g.rect(474, 67, 6, 3, 'n4'); g.px(475, 71, 'i1');
  B.pfosten(g, 394, 52, 70, 6, 'w1'); B.pfosten(g, 496, 52, 70, 6, 'w1'); B.balken(g, 392, 52, 112, 5, 'w0');
  // Hofboden
  g.rect(0, 118, W, 98, 'c2'); B.gasse(g, 0, 118, W, 98, 51);
  // Brandfläche: Steinfundament des abgebrannten Lagers (Mitte), dunkel, Asche
  const bx = 120, by = 128, bw = 250, bh = 58;
  g.poly([[bx, by], [bx + bw, by], [bx + bw + 16, by + bh], [bx - 16, by + bh]], 'i2');
  g.dith(bx - 10, by, bw + 20, bh, null, 'g0', 'q');
  g.korn(bx - 12, by + 2, bw + 24, bh - 4, ['g1', 'i1', 'g0', 'c0', 'g2'], 0.18, 61);
  // Fundamentsteine
  for (let i = 0; i < 12; i++) { const sx = bx - 14 + i * 24; g.rect(sx, by + bh - 2, 14, 6, 'g3'); g.hl(sx, sx + 13, by + bh - 2, 'g4'); g.hl(sx, sx + 13, by + bh + 3, 'g1'); }
  for (let j = 0; j < 4; j++) { g.rect(bx - 6 + j * -3, by + 6 + j * 13, 9, 5, 'g2'); g.rect(bx + bw - 2 + j * 3, by + 6 + j * 13, 9, 5, 'g2'); }
  // Rückwand des Lagers: Steine und Lücke der Ladeluke
  for (let i = 0; i < 11; i++) { const sx = bx + 4 + i * 22; if (i === 6) continue; g.rect(sx, by - 4, 18, 8, 'g2'); g.hl(sx, sx + 17, by - 4, 'g4'); g.hl(sx, sx + 17, by + 3, 'g0'); }
  // Ladeluke: Steinrahmen
  g.rect(bx + 134, by - 8, 22, 12, 'g3'); g.rect(bx + 137, by - 5, 16, 9, 'i0'); g.hl(bx + 134, bx + 155, by - 8, 'g5');
  // stehende verkohlte Pfosten und eingestürzte Balken
  [[bx + 6, 46], [bx + 70, 30], [bx + 182, 52], [bx + 240, 38]].forEach(function (p, i) { g.rect(p[0], by - p[1], 5, p[1] + 6, 'i1'); g.vl(p[0], by - p[1], by + 5, 'g0'); g.dith(p[0], by - p[1], 5, 8, null, 'i0', 'h'); g.px(p[0] + 2, by - p[1] - 1, 'i0'); });
  g.line(bx + 8, by - 40, bx + 74, by - 22, 'i1', 3); g.line(bx + 74, by - 26, bx + 130, by + 20, 'i1', 3); g.line(bx + 184, by - 46, bx + 236, by + 30, 'i0', 3);
  g.line(bx + 30, by + 30, bx + 110, by + 40, 'i0', 2); g.line(bx + 150, by + 44, bx + 220, by + 36, 'i1', 2);
  // Reste des Wandregals (links im Lager)
  g.rect(bx + 14, by + 8, 40, 3, 'i1'); g.rect(bx + 14, by + 18, 36, 2, 'i1'); g.vl(bx + 16, by + 4, by + 30, 'i0'); g.vl(bx + 50, by + 6, by + 26, 'i0');
  // Platz des Arbeitstischs (hinten Mitte, vor der Luke): eingestürzte Platte
  g.poly([[bx + 118, by + 14], [bx + 172, by + 10], [bx + 176, by + 16], [bx + 120, by + 22]], 'i0');
  // helle Brandschatten (wo die Kisten standen) – erst sichtbar, wenn untersucht? immer schwach
  g.rect(bx + 124, by + 24, 9, 5, 'g1'); g.rect(bx + 140, by + 25, 9, 5, 'g1'); g.rect(bx + 156, by + 23, 9, 5, 'g1');
  // Fundort (mit Salz gestreut)
  g.dith(bx + 96, by + 26, 18, 6, null, 'g5', 'q');
  // links: Izutsuyas Seitenwand (intakt), Eingang ins Kontor
  g.rect(0, 118, 40, 98, 'w1');
  // Kehrichthaufen (rechts vorn)
  if (!S.flags.kehrichtGetrennt) {
    g.poly([[300, 200], [312, 186], [330, 182], [348, 190], [356, 202]], 'g1');
    g.korn(300, 182, 56, 20, ['i1', 'g0', 'c1', 'g2', 'c3'], 0.4, 71);
    g.rect(318, 188, 5, 3, 'c3'); g.rect(334, 191, 4, 2, 'c4'); g.px(326, 186, 'g3');
  } else {
    g.poly([[300, 200], [314, 192], [340, 192], [356, 202]], 'g1'); g.korn(300, 192, 56, 10, ['i1', 'g0', 'c1'], 0.4, 72);
  }
  // Schreibpult des Verwalters (rechts vorn)
  g.rect(408, 172, 30, 4, 'w3'); g.rect(410, 176, 3, 12, 'w2'); g.rect(433, 176, 3, 12, 'w2'); g.rect(414, 168, 14, 4, 'g6');
  // Wassereimer, Haken, Löschzeug
  g.rect(52, 176, 10, 12, 'w3'); g.hl(52, 61, 178, 'y1'); g.hl(52, 61, 185, 'y1'); g.line(66, 150, 76, 190, 'w4'); g.rect(74, 188, 5, 3, 'g2');
};
// verkohlte Balken vorn als Rahmen
M.brandhofVorne = function (g, S) {
  g.line(-4, 216, 40, 150, 'i0', 5); g.line(0, 216, 42, 156, 'i1', 2);
  g.line(498, 216, 516, 170, 'i0', 5);
  g.rect(460, 206, 52, 10, 'i1'); g.korn(460, 204, 52, 12, ['i0', 'g0', 'c0'], 0.4, 3);
};

// --------------------------------------------------------------- Kiheis Kontor (Izutsuya, Ladenraum innen)
M.kontor = function (g, S) {
  // Rückwand: Regale mit Pfandstücken in Tüchern, Schiebetüren nach hinten
  g.rect(0, 0, 384, 216, 'w1');
  B.balken(g, 0, 18, 384, 6, 'w0');
  g.rect(0, 24, 384, 96, 'w2'); g.bretter(0, 24, 384, 96, true, 8, ['w2', 'w3', 'w1'], 31);
  // Regal links
  for (let j = 0; j < 4; j++) { g.rect(18, 36 + j * 20, 120, 3, 'w4'); g.hl(18, 137, 36 + j * 20, 'w5'); }
  const r = K.zufall(91);
  for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) { const c = ['n3', 'p1', 'c3', 'm2', 'y2', 'g5'][Math.floor(r() * 6)]; const x = 22 + i * 19, y = 36 + j * 20; g.rect(x, y - 12, 14, 12, c); g.hl(x, x + 13, y - 12, K.stufe(c, 1)); g.rect(x + 5, y - 14, 4, 3, K.stufe(c, -1)); g.rect(x + 2, y - 6, 4, 4, 'g6'); }
  // Schiebetüren hinten
  B.shoji(g, 160, 30, 34, 86, true); B.shoji(g, 196, 30, 34, 86, true);
  // Pult mit Waage und Kassenbuch (rechts)
  g.rect(250, 30, 120, 90, 'w2'); B.fusuma(g, 258, 36, 50, 70, 'gras'); B.fusuma(g, 310, 36, 50, 70, 'gras');
  // erhöhter Boden mit Tatami (vorne links) und Doma (Lehmboden) rechts
  g.rect(0, 120, 384, 4, 'w4'); g.hl(0, 383, 120, 'w5');
  B.tatami(g, 0, 124, 250, 40, 2);
  g.rect(0, 164, 250, 6, 'w3'); g.hl(0, 249, 164, 'w5'); g.rect(0, 170, 250, 4, 'w1');
  B.lehm(g, 250, 124, 134, 92, 9); B.lehm(g, 0, 174, 250, 42, 11);
  g.rect(248, 124, 4, 50, 'w2');
  // Kassenpult
  g.rect(70, 132, 60, 18, 'w3'); g.hl(70, 129, 132, 'w5'); g.rect(74, 150, 4, 10, 'w2'); g.rect(122, 150, 4, 10, 'w2');
  g.rect(80, 126, 16, 6, 'g6'); g.rect(80, 126, 16, 1, 'n2'); g.rect(104, 128, 18, 4, 'y2'); g.rect(110, 120, 2, 8, 'w0'); g.hl(104, 122, 120, 'w0');
  // Truhe für Pfandbriefe (Geheimfach)
  g.rect(180, 136, 40, 22, 'w1'); g.rect(180, 136, 40, 3, 'w3'); g.rect(196, 143, 8, 6, 'g3'); g.rect(182, 156, 36, 2, 'w0');
  // Laterne
  B.andon(g, 230, 140, true);
  // Ausgang zur Straße (rechts, hell)
  g.rect(334, 40, 46, 120, 'k3'); g.verlauf(334, 40, 46, 120, ['k4', 'c4', 'c3']); B.noren(g, 334, 40, 46, 22, 'n2', 3, true);
  B.pfosten(g, 330, 24, 150, 5, 'w1');
};

// --------------------------------------------------------------- Ryōsais Arbeitszimmer (Haus des Schätzers)
M.studier = function (g, S) {
  g.rect(0, 0, 384, 216, 'w1');
  B.balken(g, 0, 14, 384, 5, 'w0');
  // Rückwand mit Tokonoma-Nische (Rolle mit Tuschzeichnung einer Schale), Regal mit Gutachtenkästen
  g.rect(0, 19, 384, 110, 'c5'); g.korn(0, 19, 384, 110, ['c4', 'c6'], 0.03, 5);
  B.pfosten(g, 0, 19, 110, 5, 'w2'); B.pfosten(g, 120, 19, 110, 5, 'w2'); B.pfosten(g, 250, 19, 110, 5, 'w2'); B.pfosten(g, 379, 19, 110, 5, 'w2');
  // Nische
  g.rect(130, 26, 110, 92, 'c4'); g.rect(132, 28, 106, 88, 'c5'); g.rect(130, 112, 110, 6, 'w3'); g.hl(130, 239, 112, 'w5');
  g.rect(170, 32, 30, 72, 'g6'); g.rect(170, 32, 30, 3, 'w2'); g.rect(170, 101, 30, 3, 'w2');
  // Tuschzeichnung: Schale auf der Rolle
  g.rect(178, 58, 14, 14, 'i2'); g.hl(178, 191, 58, 'i3'); g.rect(181, 72, 8, 2, 'g4'); g.line(176, 76, 194, 76, 'g4');
  B.krug(g, 210, 112, 5, 'c2', 'm2');
  // Regal mit Kästen links
  for (let j = 0; j < 4; j++) { g.rect(8, 36 + j * 20, 106, 3, 'w3'); for (let i = 0; i < 6; i++) { g.rect(12 + i * 17, 24 + j * 20, 14, 12, 'w4'); g.hl(12 + i * 17, 25 + i * 17, 24 + j * 20, 'w5'); g.rect(16 + i * 17, 28 + j * 20, 6, 3, 'g6'); } }
  // rechts: Shōji, dahinter Garten (Licht)
  B.shoji(g, 256, 24, 58, 100, true); B.shoji(g, 316, 24, 58, 100, true);
  g.rect(316, 24, 30, 100, 'm3'); g.dith(316, 24, 30, 100, null, 'm4', 'h'); B.bambus(g, 318, 124, 96, 4, 7); B.pfosten(g, 314, 24, 100, 2, 'w4');
  // Boden: Tatami
  g.rect(0, 129, 384, 4, 'w3'); B.tatami(g, 0, 133, 384, 83, 2);
  // Arbeitstisch (niedrig) mit Tuschstein, Pinsel, Zeichnungen
  g.rect(118, 150, 120, 8, 'w2'); g.hl(118, 237, 150, 'w4'); g.rect(122, 158, 4, 12, 'w1'); g.rect(230, 158, 4, 12, 'w1');
  g.rect(130, 146, 26, 5, 'g6'); g.rect(160, 145, 30, 6, 'g5'); g.rect(196, 146, 10, 5, 'i1'); g.rect(198, 147, 6, 2, 'i2'); g.line(212, 148, 222, 144, 'w4');
  // Lampenhaken an der Wand über dem Tisch, Lampe hängt
  g.line(176, 19, 176, 34, 'w0'); g.rect(173, 34, 7, 2, 'w0'); g.rect(172, 36, 9, 10, 'g6'); g.rect(172, 36, 9, 1, 'i1'); g.rect(172, 45, 9, 1, 'i1');
  // Papierkorb
  g.rect(254, 170, 14, 14, 'y2'); for (let j = 170; j < 184; j += 2) g.hl(254, 267, j, 'y1'); g.rect(256, 166, 4, 4, 'g6'); g.rect(261, 167, 5, 3, 'g5');
  // Tuschereibstein-Kasten (Nui)
  g.rect(40, 168, 30, 14, 'i1'); g.rect(40, 168, 30, 2, 'i3'); g.rect(44, 172, 10, 7, 'i0');
};

// --------------------------------------------------------------- Yanagiyas Küchenhof (Sakebrauerei und Geldverleih)
M.yanagiya = function (g, S) {
  const W = 512;
  B.himmel(g, 0, 0, W, 50, ['k2', 'k3', 'k4'], 15);
  // großer Lehmspeicher (Dosō) links – Geldverleiher
  B.speicher(g, 8, 14, 120, 120, 17); B.speicherTuer(g, 50, 84, 34, 50);
  g.rect(28, 40, 8, 8, 'i2'); g.rect(98, 40, 8, 8, 'i2');
  // Brauhaus mit Bretterdach und Fässern
  B.brettdach(g, 132, 26, 220, 26, 19); g.rect(132, 52, 220, 82, 'w2'); g.bretter(132, 54, 220, 80, true, 6, ['w2', 'w3', 'w1'], 21);
  g.rect(150, 70, 70, 64, 'i2'); g.verlauf(150, 70, 70, 64, ['i1', 'w0']);
  for (let i = 0; i < 3; i++) B.fass(g, 156 + i * 21, 102, 18, 30);
  B.noren(g, 150, 70, 70, 16, 'n1', 3, 'g6');
  // Sugidama (Zedernkugel des Brauers) unter der Traufe
  g.ell(250, 64, 7, 7, 'm2'); g.korn(244, 58, 13, 13, ['m1', 'm3'], 0.4, 5); g.vl(250, 52, 57, 'w0');
  // Küchentor zur Hintergasse (rechts) – hier ging Sōan hinaus
  B.pfosten(g, 360, 40, 94, 6, 'w1'); B.pfosten(g, 420, 40, 94, 6, 'w1'); B.ziegeldach(g, 354, 32, 76, 8, 'g1');
  g.rect(366, 46, 54, 88, 'c4'); g.verlauf(366, 46, 54, 88, ['k3', 'c4', 'c3']); g.bretter(366, 46, 14, 88, true, 4, ['w3', 'w2', 'w1'], 8);
  // Küchenbereich unter Vordach rechts: Herd (Kamado), Reiskessel
  B.brettdach(g, 430, 46, 90, 18, 23); g.rect(430, 64, 82, 70, 'w1');
  g.rect(440, 104, 60, 30, 'c4'); g.rect(440, 104, 60, 3, 'c5'); g.ell(456, 104, 8, 3, 'i1'); g.ell(484, 104, 8, 3, 'i1'); g.rect(452, 116, 8, 8, 'i0'); g.rect(480, 116, 8, 8, 'i0');
  // Hof
  B.lehm(g, 0, 134, W, 82, 25);
  // Dienstbotenplatz: Matten, wo Genshichi spielte
  g.rect(260, 160, 60, 16, 'y2'); g.dith(260, 160, 60, 16, null, 'y3', 'z'); g.rect(260, 160, 60, 1, 'y1');
  // Brunnen
  g.rect(110, 168, 30, 14, 'g3'); g.ell(125, 168, 15, 4, 'g4'); g.ell(125, 168, 11, 2, 'a0'); B.pfosten(g, 112, 140, 28, 3, 'w2'); B.pfosten(g, 136, 140, 28, 3, 'w2'); B.balken(g, 110, 138, 30, 3, 'w1');
  // Bottiche, Schalen auf Gestell
  g.rect(470, 150, 34, 3, 'w4'); for (let i = 0; i < 6; i++) B.schale(g, 474 + i * 5, 150, ['c4', 'g5', 'c3'][i % 3]);
};

// --------------------------------------------------------------- Ölhandlung Aburaya (Witwe O-Sen)
M.aburaya = function (g, S) {
  g.rect(0, 0, 384, 216, 'w1');
  B.balken(g, 0, 16, 384, 5, 'w0');
  g.rect(0, 21, 384, 104, 'w2'); g.bretter(0, 21, 384, 104, true, 7, ['w2', 'w1', 'w3'], 41);
  // große Ölkrüge an der Wand
  for (let i = 0; i < 7; i++) B.krug(g, 24 + i * 26, 124, 10, ['c2', 'c3', 'c1'][i % 3], i % 2 ? 'w1' : null);
  // Hausaltar und Gedenktafel des verstorbenen Mannes (schlicht)
  g.rect(214, 34, 60, 50, 'i1'); g.rect(218, 38, 52, 42, 'w0'); g.rect(238, 46, 12, 26, 'i2'); g.rect(236, 72, 16, 3, 'y2'); g.px(230, 68, 'l1'); g.px(258, 68, 'l1'); g.rect(229, 69, 3, 5, 'g6'); g.rect(257, 69, 3, 5, 'g6');
  // Truhe mit der Schale, Schiebetür
  B.shoji(g, 290, 28, 40, 92, false); B.shoji(g, 332, 28, 40, 92, false);
  g.rect(0, 125, 384, 4, 'w4'); B.tatami(g, 0, 129, 384, 54, 2);
  g.rect(0, 183, 384, 4, 'w3'); B.lehm(g, 0, 187, 384, 29, 3);
  // Kohlebecken, Teekessel
  g.rect(150, 150, 22, 14, 'c2'); g.ell(161, 150, 11, 3, 'g0'); g.korn(152, 148, 18, 4, ['r3', 'r2', 'l0'], 0.3, 7); g.rect(155, 140, 12, 8, 'i2');
  // Holzkasten der Schale
  g.rect(258, 152, 24, 18, 'w4'); g.hl(258, 281, 152, 'w5'); g.rect(268, 152, 4, 18, 'n3');
};
})(K);
