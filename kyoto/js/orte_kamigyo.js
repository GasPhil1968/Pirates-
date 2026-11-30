/* orte_kamigyo.js — Oberstadt: Straße zwischen Erdmauern, Residenz Fuyuno (Vordach mit versetzten Durchblicken,
   Küchenhof, innerer Hof). Gold nur dort, wo es etwas über den Besitzer erzählt. */
(function (K) {
'use strict';
const B = K.BAU; const M = K.MALEN = K.MALEN || {};

// --------------------------------------------------------------- Kamigyō-Straße
M.kamigasse = function (g, S) {
  const W = 576;
  B.himmel(g, 0, 0, W, 90, ['k1', 'k2', 'k3', 'k4', 'k5'], 21);
  // im Westen: Gerüste der Palastbaustelle in der Ferne
  B.berge(g, 0, 40, W, 40, 'k2', 'k1', 4);
  for (let i = 0; i < 6; i++) { const x = 330 + i * 14; g.vl(x, 34, 74, 'k1'); } for (let j = 40; j < 74; j += 8) g.hl(326, 408, j, 'k1'); g.line(330, 74, 400, 36, 'k1');
  // Kiefern und Dächer hinter den Mauern
  B.rindendach(g, 30, 54, 170, 26, 3); B.kiefer(g, 230, 96, 60, 7); B.rindendach(g, 300, 60, 120, 20, 5); B.kiefer(g, 470, 98, 54, 9); B.ahorn(g, 120, 100, 50, 13);
  // lange Erdmauern beiderseits eines Tores (Residenz Fuyuno, links) und einer schlichteren Pforte (rechts: Genshichis Unterkunft)
  B.erdmauer(g, 0, 96, 140, 50, 'c5', 3);
  // Tor der Residenz (Rindendach, Torflügel)
  B.rindendach(g, 136, 62, 92, 20, 9); B.pfosten(g, 146, 82, 64, 7, 'w2'); B.pfosten(g, 210, 82, 64, 7, 'w2'); B.balken(g, 142, 84, 76, 5, 'w1');
  g.rect(153, 89, 57, 57, 'w2'); g.bretter(153, 89, 28, 57, true, 5, ['w3', 'w2', 'w1'], 13); g.bretter(182, 89, 28, 57, true, 5, ['w3', 'w2', 'w1'], 14);
  for (let j = 96; j < 146; j += 12) { g.rect(156, j, 2, 2, 'g2'); g.rect(205, j, 2, 2, 'g2'); }
  B.erdmauer(g, 217, 96, 170, 50, 'c5', 4);
  // Laternenpfahl aus Stein vor dem Tor
  g.rect(232, 116, 8, 30, 'g3'); g.rect(229, 110, 14, 6, 'g2'); g.rect(232, 104, 8, 6, 'g4'); g.rect(234, 106, 4, 3, 'i1'); g.rect(228, 101, 16, 3, 'g2');
  // Pforte zu Genshichis Unterkunft – kleines Holztor mit Bambuszaun
  g.rect(387, 104, 100, 42, 'c3'); B.brettdach(g, 384, 80, 106, 22, 33, true); g.rect(387, 102, 100, 44, 'w2'); g.bretter(387, 104, 100, 42, true, 5, ['w3', 'w2', 'w1'], 23);
  g.rect(420, 110, 30, 36, 'i2'); g.verlauf(420, 110, 30, 36, ['i1', 'w0']); B.sudare(g, 420, 110, 30, 14, 'y2');
  for (let i = 487; i < W; i += 3) { g.vl(i, 108, 146, i % 6 ? 'y2' : 'y1'); } g.hl(487, W - 1, 114, 'w1'); g.hl(487, W - 1, 132, 'w1');
  // Straße
  B.gasse(g, 0, 146, W, 70, 63);
  g.rect(0, 146, W, 3, 'g2'); g.hl(0, W - 1, 146, 'g3');
  // Steinkarren-Spuren zur Baustelle
  g.hl(0, W - 1, 190, 'c2'); g.hl(0, W - 1, 191, 'c1'); g.hl(0, W - 1, 202, 'c2');
  [[90, 180], [300, 206], [440, 186]].forEach(function (p) { g.rect(p[0], p[1], 5, 2, 'g4'); });
  // Ausgang nach Süden (Muromachi-Straße) rechts
  g.dith(540, 146, 36, 70, null, 'c4', 'q');
};

// --------------------------------------------------------------- Residenz: Vordach (Eingang, versetzte Öffnungen)
M.vordach = function (g, S) {
  // Man wartet unter einem Vordach; durch zwei versetzte Öffnungen sieht man nur Ausschnitte des Gartens
  g.rect(0, 0, 384, 216, 'w1');
  // Dachunterseite (Sparren)
  g.rect(0, 0, 384, 28, 'w0'); for (let i = 0; i < 384; i += 8) { g.rect(i, 0, 4, 26, 'w1'); g.vl(i, 0, 25, 'w2'); }
  B.balken(g, 0, 26, 384, 7, 'w2');
  // Wand mit zwei versetzten Öffnungen
  g.rect(0, 33, 384, 112, 'c5'); g.korn(0, 33, 384, 112, ['c4', 'c6'], 0.03, 8);
  // Öffnung 1 (links, hoch): Ausschnitt mit Kiefer und Kies
  g.rect(40, 44, 70, 92, 'k4'); g.rect(40, 100, 70, 36, 'g5'); B.kies(g, 40, 104, 70, 32, ['g5', 'g6', 'g4'], 9);
  for (let j = 108; j < 136; j += 4) for (let i = 40; i < 110; i += 1) if (((i + j) % 9) < 2) g.px(i, j, 'g4');
  B.kiefer(g, 78, 104, 60, 21); g.rect(40, 44, 70, 2, 'w1');
  B.pfosten(g, 36, 40, 100, 5, 'w2'); B.pfosten(g, 110, 40, 100, 5, 'w2'); B.balken(g, 36, 40, 79, 4, 'w2');
  // Öffnung 2 (rechts, gegen die erste versetzt, niedriger): Teich und Steinlaterne, Rand einer Galerie
  g.rect(196, 70, 84, 66, 'k3'); g.rect(196, 104, 84, 32, 'a2'); g.dith(196, 104, 84, 32, null, 'a3', 'z');
  g.rect(232, 92, 8, 14, 'g4'); g.rect(228, 88, 16, 4, 'g3'); g.rect(232, 84, 8, 4, 'g4');
  g.rect(196, 70, 84, 14, 'w2'); for (let i = 196; i < 280; i += 6) g.vl(i, 70, 83, 'w1');
  B.ahorn(g, 266, 104, 44, 31); g.rect(196, 70, 84, 1, 'w0');
  B.pfosten(g, 192, 66, 74, 5, 'w2'); B.pfosten(g, 280, 66, 74, 5, 'w2'); B.balken(g, 192, 66, 93, 4, 'w2');
  // bemalte Wandfläche zwischen den Öffnungen: Wolkenband auf Putz (kein Gold hier – Wartebereich)
  B.fusuma(g, 128, 50, 54, 84, 'wolke', false);
  // rechts: Durchgang ins Haus mit Schiebetür
  B.shoji(g, 304, 46, 34, 98, false); B.shoji(g, 340, 46, 34, 98, false);
  // Bank zum Warten
  g.rect(118, 152, 70, 5, 'w3'); g.hl(118, 187, 152, 'w5'); g.rect(122, 157, 4, 10, 'w1'); g.rect(180, 157, 4, 10, 'w1');
  // Boden: Steinplatten und Kies
  g.rect(0, 145, 384, 71, 'g3'); B.kies(g, 0, 145, 384, 71, ['g4', 'g5', 'g3', 'g6'], 21);
  for (let i = 0; i < 7; i++) { const x = 20 + i * 52; g.rect(x, 168 + (i % 2) * 8, 34, 12, 'g2'); g.hl(x, x + 33, 168 + (i % 2) * 8, 'g4'); }
  g.rect(0, 145, 384, 2, 'w1');
};
M.vordachVorne = function (g) { B.pfosten(g, 0, 26, 190, 8, 'w1'); B.pfosten(g, 376, 26, 190, 8, 'w1'); };

// --------------------------------------------------------------- Residenz: Küchenhof
M.kueche = function (g, S) {
  const W = 448;
  B.himmel(g, 0, 0, W, 40, ['k2', 'k3', 'k4'], 25);
  // Küchengebäude (Brettdach, schlicht) – gegen die Pracht vorn
  B.brettdach(g, -4, 18, 300, 28, 41); g.rect(0, 46, 296, 100, 'w2'); g.bretter(0, 48, 296, 98, true, 6, ['w2', 'w1', 'w3'], 43);
  // offene Küche: Herd mit Reiskessel, Dampf
  g.rect(20, 70, 150, 76, 'i2'); g.verlauf(20, 70, 150, 76, ['i1', 'w0', 'w1']);
  g.rect(30, 110, 110, 36, 'c4'); g.rect(30, 110, 110, 3, 'c5'); for (let i = 0; i < 3; i++) { g.ell(48 + i * 36, 110, 11, 3, 'i1'); g.rect(42 + i * 36, 124, 12, 10, 'i0'); g.korn(43 + i * 36, 126, 10, 6, ['r3', 'l0', 'r2'], 0.3, i); }
  g.rect(70, 100, 20, 10, 'i2'); g.rect(68, 98, 24, 3, 'w3');
  // Regal mit Lackgeschirr (Tabletts) – der Herr isst spät
  g.rect(180, 76, 100, 3, 'w4'); g.rect(180, 96, 100, 3, 'w4');
  for (let i = 0; i < 8; i++) { g.rect(184 + i * 12, 70, 10, 6, 'v1'); g.hl(184 + i * 12, 193 + i * 12, 70, 'v2'); g.rect(184 + i * 12, 90, 10, 6, 'i1'); g.hl(184 + i * 12, 193 + i * 12, 90, 'i3'); }
  // Galerie zum Haupthaus (rechts), Rindendach
  B.rindendach(g, 296, 24, 156, 24, 11); g.rect(296, 48, 152, 84, 'w3');
  B.shoji(g, 306, 56, 30, 70, true); B.shoji(g, 338, 56, 30, 70, true); B.shoji(g, 370, 56, 30, 70, true); B.shoji(g, 402, 56, 30, 70, true);
  g.rect(296, 126, 152, 8, 'w4'); g.hl(296, 447, 126, 'w5'); for (let i = 300; i < 448; i += 24) B.pfosten(g, i, 132, 14, 3, 'w2');
  // Laternen der Galerie (Lampen, die angezündet werden)
  for (let i = 0; i < 4; i++) B.laterne(g, 320 + i * 32, 50, false);
  // Küchentor (links): hier ging Sōan hinaus
  g.rect(0, 80, 18, 66, 'c4'); g.verlauf(0, 80, 18, 66, ['k3', 'c4']); B.pfosten(g, 16, 70, 76, 5, 'w1');
  // Hof
  B.lehm(g, 0, 146, W, 70, 33); g.rect(296, 134, 152, 12, 'g3'); B.kies(g, 296, 134, 152, 12, ['g4', 'g3', 'g5'], 5);
  // Wasserfass, Holzstapel, Gemüsekörbe
  g.rect(210, 150, 18, 20, 'w3'); g.hl(210, 227, 152, 'y1'); g.hl(210, 227, 167, 'y1'); g.ell(219, 150, 9, 2, 'a1');
  for (let i = 0; i < 4; i++) g.rect(236, 160 - i * 4, 40, 4, i % 2 ? 'w4' : 'w3');
  B.korb(g, 150, 164, 18, 10); g.korn(152, 160, 14, 4, ['m3', 'r3', 'y3'], 0.5, 9);
};

// --------------------------------------------------------------- Residenz: Innerer Hof (Anhörung, Regen)
M.innenhof = function (g, S) {
  const W = 384;
  // Hauptgebäude mit Galerie (Engawa), bemalte Schiebetüren mit Gold – erzählt vom Anspruch des Hauses
  g.rect(0, 0, W, 216, 'g2');
  B.rindendach(g, -10, 0, W + 20, 30, 55);
  g.rect(0, 30, W, 86, 'w2');
  // innen: Fusuma mit Kiefer auf Gold, aber abgeblättert (das Haus ist verschuldet)
  for (let i = 0; i < 6; i++) { B.fusuma(g, 26 + i * 56, 38, 54, 70, i % 2 ? 'wolke' : 'kiefer', true); }
  g.dith(140, 40, 20, 14, null, 'g5', 'q'); g.dith(260, 70, 16, 10, null, 'c4', 'q');
  for (let i = 0; i < 8; i++) B.pfosten(g, i * 54 + 18, 30, 92, 5, 'w1');
  // Galerie
  g.rect(0, 108, W, 12, 'w4'); g.hl(0, W - 1, 108, 'w5'); g.rect(0, 120, W, 6, 'w1');
  for (let i = 0; i < 10; i++) g.rect(10 + i * 40, 126, 4, 14, 'w1');
  // Hof: weißer Kies (Gerichtsplatz), Trittsteine, Matte für die Zeugen
  // nasser Kies: dunkler, mit Glanzstreifen und Pfützen, die die Galerie spiegeln
  B.kies(g, 0, 140, W, 76, ['g3', 'g4', 'g2', 'g4'], 61);
  for (let j = 146; j < 216; j += 5) for (let i = 0; i < W; i++) if (((i * 3 + j) % 17) === 0) g.px(i, j, 'g5');
  [[20, 166, 60], [230, 172, 70], [300, 206, 60], [60, 204, 40]].forEach(function (p) { g.rect(p[0], p[1], p[2], 5, 'g1'); g.hl(p[0] + 3, p[0] + p[2] - 4, p[1] + 1, 'y2'); g.hl(p[0] + 6, p[0] + p[2] - 10, p[1] + 3, 'g3'); });
  // Tabletts mit den Schalen auf niedrigen Tischen
  for (let i = 0; i < 4; i++) { const x = 96 + i * 52; g.rect(x, 150, 40, 4, 'i2'); g.hl(x, x + 39, 150, 'i3'); g.rect(x + 2, 154, 3, 8, 'i1'); g.rect(x + 35, 154, 3, 8, 'i1'); B.schale(g, x + 12, 150, 'i1'); B.schale(g, x + 28, 150, 'i1'); }
  // Strohmatte
  g.rect(140, 186, 104, 18, 'y2'); g.dith(140, 186, 104, 18, null, 'y3', 'z');
  // Regenrinne, Pfützen
  g.rect(0, 140, W, 2, 'g3');

};
M.innenhofVorne = function (g) {
  // Regenkette und Traufe vorn
  g.rect(0, 0, 384, 6, 'c1'); for (let i = 0; i < 384; i += 4) g.vl(i, 0, 5, 'c0');
};
})(K);
