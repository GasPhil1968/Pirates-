/* orte_ufer_masuya.js — Kamo-Ufer (offener Gegenpol: Kies, Wasser, Wind, viel Himmel; morgens und nachts)
   und das Haus Masuya (Lieferhof, Teeraum, Vorbereitungsraum). */
(function (K) {
'use strict';
const B = K.BAU; const M = K.MALEN = K.MALEN || {};

// --------------------------------------------------------------- Kamo-Ufer
M.ufer = function (g, S, nacht) {
  const W = 640;
  if (nacht) B.himmel(g, 0, 0, W, 110, ['q0', 'q1', 'q2', 'q3'], 41);
  else B.himmel(g, 0, 0, W, 110, ['k1', 'k2', 'k3', 'k4', 'k5'], 41);
  // Higashiyama jenseits des Flusses
  B.berge(g, 0, 50, W, 50, nacht ? 'q2' : 'k1', nacht ? 'q1' : 'm2', 12);
  B.berge(g, 0, 70, W, 34, nacht ? 'q1' : 'm1', nacht ? 'q0' : 'm2', 15);
  // ferne Brücke (einfacher Holzsteg auf Pfählen)
  for (let i = 0; i < 12; i++) g.vl(380 + i * 14, 92, 104, nacht ? 'q1' : 'w2'); g.rect(372, 90, 180, 3, nacht ? 'q1' : 'w2'); g.hl(372, 551, 90, nacht ? 'q2' : 'w4');
  // Fluss: mehrere flache Läufe zwischen Kiesbänken
  g.rect(0, 100, W, 30, nacht ? 'q1' : 'a2'); g.dith(0, 100, W, 30, null, nacht ? 'q2' : 'a3', 'z');
  for (let i = 0; i < 60; i++) { const r = K.zufall(i + 3); g.hl(Math.round(r() * W), Math.round(r() * W * 0.03 + r() * W), 102 + Math.round(r() * 26), nacht ? 'q3' : 'a4'); }
  B.kies(g, 0, 122, W, 10, nacht ? ['q2', 'q1', 'q3'] : ['g4', 'g3', 'g5'], 9);
  g.rect(0, 132, W, 14, nacht ? 'q1' : 'a1'); g.dith(0, 132, W, 14, null, nacht ? 'q2' : 'a3', 'h');
  // breites Kiesbett (spielbar)
  B.kies(g, 0, 146, W, 70, nacht ? ['q2', 'q3', 'q1', 'g0'] : ['g4', 'g5', 'g3', 'c4'], 71);
  // Holzkohlenhändler Sumiya: Strohhütte, Säcke, Ballen
  const hx = 60;
  g.poly([[hx, 146], [hx + 6, 96], [hx + 110, 96], [hx + 116, 146]], nacht ? 'q2' : 'y2');
  for (let i = hx + 4; i < hx + 112; i += 3) g.line(i, 98, i + (i < hx + 58 ? -2 : 2), 146, nacht ? 'q1' : 'y1');
  g.poly([[hx - 6, 100], [hx + 58, 82], [hx + 122, 100]], nacht ? 'q1' : 'y3'); for (let i = 0; i < 64; i += 3) g.line(hx - 6 + i * 2, 100 - i * 0.28, hx - 4 + i * 2, 100, nacht ? 'q2' : 'y2');
  g.rect(hx + 30, 112, 50, 34, nacht ? 'q0' : 'i2');
  for (let i = 0; i < 5; i++) B.ballen(g, hx + 120 + i * 13, 134, 12, 12, nacht ? 'q3' : 'g1');
  for (let i = 0; i < 4; i++) B.ballen(g, hx + 126 + i * 13, 124, 12, 12, nacht ? 'q2' : 'g0');
  // Holzbündel
  for (let i = 0; i < 6; i++) { g.rect(hx - 40 + i * 5, 128, 4, 18, nacht ? 'q2' : 'w3'); g.hl(hx - 40 + i * 5, hx - 37 + i * 5, 128, nacht ? 'q3' : 'w5'); }
  // Pfosten mit dem Kerbholz der Träger
  B.pfosten(g, 278, 112, 38, 3, nacht ? 'q2' : 'w2'); g.rect(272, 118, 4, 22, nacht ? 'q3' : 'w5'); for (let j = 120; j < 139; j += 2) g.hl(272, 274, j, nacht ? 'q1' : 'w1'); g.line(276, 117, 279, 115, nacht ? 'q2' : 'w1');
  // Rastplatz der Träger: Bank und Teekessel
  g.rect(300, 150, 50, 4, nacht ? 'q3' : 'w4'); g.rect(302, 154, 3, 8, nacht ? 'q1' : 'w2'); g.rect(344, 154, 3, 8, nacht ? 'q1' : 'w2');
  g.rect(360, 152, 14, 10, nacht ? 'q1' : 'c2'); g.rect(362, 146, 10, 6, nacht ? 'q0' : 'i2');
  // Weiden am Ufer
  B.weide(g, 470, 146, 70, 5); B.weide(g, 590, 150, 64, 9);
  // Stangen mit Stoff (Stand)
  B.pfosten(g, 404, 104, 44, 3, nacht ? 'q2' : 'w2'); B.pfosten(g, 448, 108, 40, 3, nacht ? 'q2' : 'w2');
  // Steine
  [[220, 180, 8], [540, 196, 10], [150, 204, 6]].forEach(function (p) { g.ell(p[0], p[1], p[2], 3, nacht ? 'q3' : 'g2'); g.hl(p[0] - p[2] + 2, p[0] + p[2] - 2, p[1] - 2, nacht ? 'q4' : 'g4'); });
  if (nacht) {
    // Sterne
    const r = K.zufall(5); for (let i = 0; i < 70; i++) g.px(Math.round(r() * W), Math.round(r() * 60), r() < 0.3 ? 'k4' : 'k2');
    g.ell(520, 22, 6, 6, 'k4'); g.ell(522, 21, 5, 5, 'q2');
  }
};
M.uferNacht = function (g, S) { M.ufer(g, S, true); };

// --------------------------------------------------------------- Masuya: Lieferhof
M.masuyaHof = function (g, S) {
  const W = 448;
  B.himmel(g, 0, 0, W, 60, ['q1', 'q3', 'n2', 'n3', 'k0'], 51);
  // Lagerhaus mit Ziegeldach (reiches Haus) und weißem Putz
  B.speicher(g, 10, 22, 140, 120, 23); B.speicherTuer(g, 60, 92, 40, 50);
  // Hauptgebäude mit Galerie, Ahorn
  B.brettdach(g, 150, 30, 200, 24, 25); g.rect(150, 54, 200, 88, 'w2'); g.bretter(150, 56, 200, 86, true, 6, ['w3', 'w2', 'w1'], 27);
  B.shoji(g, 170, 64, 34, 64, true); B.shoji(g, 206, 64, 34, 64, true);
  g.rect(250, 68, 80, 74, 'i2'); g.verlauf(250, 68, 80, 74, ['i1', 'w0']); B.noren(g, 250, 68, 80, 16, 'p1', 4, 'g6');
  B.ahorn(g, 380, 140, 90, 41, ['r3', 'r4', 'v2', 'y3', 'r5']);
  // Hintertor (rechts)
  B.pfosten(g, 410, 60, 82, 6, 'w1'); B.ziegeldach(g, 404, 52, 50, 8, 'g1'); g.rect(416, 66, 32, 76, 'c3'); g.verlauf(416, 66, 32, 76, ['r4', 'c3']);
  // Hof
  B.lehm(g, 0, 142, W, 74, 45);
  // gefallenes Laub
  const r = K.zufall(9); for (let i = 0; i < 120; i++) g.px(Math.round(r() * W), Math.round(146 + r() * 68), ['r3', 'r4', 'y3', 'v2'][Math.floor(r() * 4)]);
  // Kisten, Tragestange
  B.kiste(g, 120, 150, 22, 14, 'w4', true); B.kiste(g, 146, 156, 16, 10, 'w3');
  g.line(170, 172, 230, 168, 'w4', 2);
};
// --------------------------------------------------------------- Masuya: Teeraum (vier Matten und eine halbe)
M.chashitsu = function (g, S) {
  g.rect(0, 0, 384, 216, 'c3');
  // niedrige Decke aus Bambus und Schilf
  g.rect(0, 0, 384, 22, 'y1'); for (let i = 0; i < 384; i += 3) g.vl(i, 0, 21, i % 6 ? 'y2' : 'y0'); B.balken(g, 0, 20, 384, 4, 'w1');
  // Lehmwände, rau, mit Strohfasern
  g.rect(0, 24, 384, 110, 'c4'); g.korn(0, 24, 384, 110, ['c3', 'c5', 'y2'], 0.08, 19);
  // Tokonoma mit Rolle (eine einzelne Kiefernzweig-Skizze) und Blume
  g.rect(20, 30, 96, 96, 'c3'); g.rect(22, 32, 92, 92, 'c4'); B.pfosten(g, 18, 28, 100, 4, 'w2'); g.rect(20, 120, 96, 6, 'i2');
  g.rect(56, 38, 22, 62, 'g6'); g.rect(56, 38, 22, 2, 'w1'); g.rect(56, 98, 22, 2, 'w1'); g.line(60, 80, 72, 54, 'i2'); g.line(66, 66, 74, 62, 'i2'); g.line(64, 72, 58, 64, 'i2');
  g.rect(88, 106, 6, 14, 'c2'); g.line(91, 106, 89, 94, 'm2'); g.px(89, 93, 'g6'); g.px(90, 92, 'g6');
  // Fenster mit Bambusgitter (Shitaji-mado)
  g.rect(150, 46, 54, 40, 'g6'); for (let i = 150; i < 204; i += 5) g.vl(i, 46, 85, 'y1'); for (let j = 46; j < 86; j += 7) g.hl(150, 203, j, 'y1'); g.rect(150, 46, 54, 40, null);
  g.rect(240, 56, 36, 30, 'g6'); for (let i = 240; i < 276; i += 5) g.vl(i, 56, 85, 'y1'); for (let j = 56; j < 86; j += 7) g.hl(240, 275, j, 'y1');
  // Kriecheingang (Nijiriguchi) rechts
  g.rect(318, 94, 40, 40, 'w2'); g.bretter(318, 94, 40, 40, true, 5, ['w3', 'w2', 'w1'], 7);
  // Tatami
  g.rect(0, 134, 384, 4, 'w2'); B.tatami(g, 0, 138, 384, 78, 2);
  // Feuerstelle im Boden mit Kessel
  g.rect(176, 168, 30, 16, 'i1'); g.rect(178, 170, 26, 12, 'g1'); g.korn(180, 172, 22, 8, ['g2', 'r2', 'g0'], 0.3, 3); g.ell(191, 166, 10, 6, 'i2'); g.hl(184, 198, 161, 'i3');
  // Wasserbehälter, Teedose
  g.rect(226, 160, 10, 14, 'c2'); g.rect(242, 166, 6, 7, 'i1');
};
// --------------------------------------------------------------- Masuya: Vorbereitungsraum (Mizuya)
M.mizuya = function (g, S) {
  g.rect(0, 0, 384, 216, 'w1');
  B.balken(g, 0, 18, 384, 5, 'w0');
  g.rect(0, 23, 384, 100, 'c5'); g.korn(0, 23, 384, 100, ['c4', 'c6'], 0.03, 3);
  // Regal mit Gerät: Teedosen, Schöpfer, Besen aus Bambus, Tücher
  g.rect(20, 40, 200, 3, 'w4'); g.rect(20, 70, 200, 3, 'w4'); g.rect(20, 100, 200, 3, 'w4');
  for (let i = 0; i < 8; i++) { B.krug(g, 30 + i * 24, 40, 4, ['c2', 'i1', 'c3', 'g1'][i % 4]); g.rect(28 + i * 24, 62, 10, 8, ['w4', 'i1', 'c3'][i % 3]); g.line(30 + i * 24, 98, 36 + i * 24, 84, 'y2'); }
  // Spülbecken aus Bambusrost
  g.rect(240, 100, 120, 24, 'w3'); for (let i = 242; i < 358; i += 3) g.vl(i, 102, 122, 'y2'); g.rect(250, 84, 20, 18, 'c2'); g.ell(260, 84, 10, 3, 'a2');
  // Fenster
  B.shoji(g, 260, 30, 80, 46, true);
  g.rect(0, 123, 384, 4, 'w3'); B.boden(g, 0, 127, 384, 89, 11);
  // niedriger Tisch, auf den die Schale zurückkommt
  g.rect(130, 150, 80, 6, 'w3'); g.hl(130, 209, 150, 'w5'); g.rect(134, 156, 4, 10, 'w1'); g.rect(202, 156, 4, 10, 'w1');
  g.rect(140, 146, 22, 4, 'g6');
};
})(K);
