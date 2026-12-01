/* kaempfe.js — die vier Kampfszenen als Choreografie. Jede hat einen Spannungsbogen: Auftakt, Belauern, Schlagabtausch
   mit Umgebung, Wendepunkt, Entscheidung, Nachklang. „w“ = Wartezeit in ms Spielzeit vor dem Schritt.
   Zeitlupe dehnt die echte Dauer; die Szenen laufen 30 bis 45 Sekunden. */
(function (K) {
'use strict';

// =====================================================================================================  Kampf I
// Brandhof, Mittag. Tōta (von Kihei bezahlt) will Nuis Zeichenbogen. Jūbei kämpft nur mit der Schwertscheide.
K.KAEMPFE.k1 = {
  hg: 'brandhof', breite: 512, kamera: 100,
  staubFarben: ['#4b4e54', '#84878d', '#202227', '#7c6f62'],
  akteure: {
    soan: { x: 456, y: 182, dir: 'l', pose: 'stehen' },
    nui: { x: 322, y: 196, dir: 'l', pose: 'stehen' },
    jubei: { x: 290, y: 192, dir: 'r', pose: 'stehen' },
    matsu: { x: 392, y: 206, dir: 'l', pose: 'stehen' },
    tota: { x: 478, y: 132, dir: 'l', pose: 'stehen', sicht: false },
    ofumi: { x: 462, y: 128, dir: 'l', pose: 'stehen', sicht: false },
    faechermacherin: { x: 486, y: 130, dir: 'l', pose: 'stehen', sicht: false }
  },
  dinge: [
    { id: 'blatt', art: 'blatt', x: 318, y: 197, sicht: false },
    { id: 'eimer', art: 'eimer', x: 404, y: 194 },
    { id: 'balken', art: 'stange', x: 404, y: 186, rot: 0.2 },
    { id: 'messer', art: 'messer', x: 360, y: 180, sicht: false }
  ],
  umgebung: function (dt, t, teile) { if (Math.random() < dt / 90) teile.push({ x: 100 + Math.random() * 384, y: 120 + Math.random() * 60, vx: 14 + Math.random() * 10, vy: -4 + Math.random() * 6, l: 2200, c: Math.random() < 0.5 ? '#4b4e54' : '#84878d', w: 1 }); },
  schritte: [
    { titel: 'Brandhof · Mittag' },
    { w: 1500, titel: '' },
    { w: 200, a: 'tota', sicht: true, pose: 'k_laufen', x: 380, y: 190, d: 1300, staub: true, text: 'Ein Mann mit einer Narbe stürmt durchs Tor – geradewegs auf Nui zu.', ton: 'whoosh' },
    { w: 1300, a: 'tota', pose: 'greifen', dir: 'l' }, { a: 'nui', pose: 'staunen' },
    { w: 250, ding: 'blatt', sicht: true, flug: { x: 352, y: 200, h: 26, d: 900, dreh: 7 }, ton: 'papier', text: 'Er reißt ihr den Zeichenbogen aus den Händen. Das Blatt segelt in die Asche.' },
    { w: 300, a: 'nui', x: 300, y: 202, d: 450, dir: 'r' },
    { w: 150, a: 'jubei', pose: 'k_ziehen', x: 338, y: 194, d: 380, staub: true },
    { w: 500, a: 'tota', pose: 'k_atmen', waffe: 'tanto', text: '' },
    { w: 200, kamera: { c: 356, s: 1.7, y: 8, d: 900 }, ton: 'herz' },
    { w: 900, einblendung: ['jubei', '', 1200, 'l'], ton: 'herz' },
    { w: 1400, einblendung: ['tota', '', 1200, 'r'], ton: 'herz' },
    { w: 1300, text: 'Ein Messer blitzt. Jūbei zieht nicht blank – er nimmt die Scheide.', a: 'jubei', pose: 'k_bereit' },
    { w: 1100, kamera: { c: 340, s: 1.3, y: 4, d: 500 } },
    // erster Schlagabtausch
    { w: 300, a: 'tota', pose: 'k_ausfall', x: 356, d: 200, ton: 'whoosh', bogen: [352, 152, 18, -0.6, 0.5] },
    { a: 'jubei', pose: 'k_ducken', x: 342, d: 160, staub: true, blend: 90 },
    { w: 300, a: 'tota', pose: 'k_rueckhand', blend: 100, ton: 'whoosh', bogen: [352, 150, 20, 0.4, -1.4] },
    { a: 'jubei', pose: 'k_blockHoch', x: 322, d: 260, staub: true },
    { w: 380, a: 'tota', pose: 'k_ausfall', x: 342, d: 200, linear: true, ton: 'zisch' },
    { w: 120, a: 'jubei', pose: 'k_parade', blend: 70, ton: 'schlag', funken: [334, 146, 18], wackel: 3, stopp: 90 },
    { w: 300, a: 'jubei', pose: 'k_schlag', ton: 'schlag', bogen: [328, 156, 16, -1.2, 0.3] }, { a: 'tota', pose: 'k_taumel', x: 364, d: 260, staub: true },
    { w: 600, a: 'tota', pose: 'k_atmen' }, { a: 'jubei', pose: 'k_atmen' },
    { w: 500, text: 'Tōta tritt den Löscheimer nach ihm.' },
    { w: 300, a: 'tota', x: 396, y: 196, d: 380, pose: 'k_laufen' },
    { w: 380, a: 'tota', pose: 'k_tritt', blend: 90, ton: 'whoosh' }, { ding: 'eimer', flug: { x: 318, y: 194, h: 24, d: 560, dreh: 9, staub: true } },
    { w: 160, a: 'jubei', pose: 'k_sprung', sprung: [20, 620], x: 306, d: 620, nachbild: true, zeitlupe: [0.3, 1300], linien: 500 },
    { w: 420, spritzer: [318, 192, 26], ton: 'platsch', text: '' },
    { w: 220, a: 'jubei', pose: 'k_atmen', nachbild: false },
    // zweiter Schlagabtausch: das Messer fliegt
    { w: 500, kamera: { c: 334, s: 1.5, y: 6, d: 400 } },
    { w: 300, a: 'tota', pose: 'k_laufen', x: 340, y: 194, d: 520, staub: true, ton: 'zisch' },
    { w: 520, a: 'tota', pose: 'k_ausfall', blend: 80, x: 326, d: 150 }, { a: 'jubei', pose: 'k_ducken', blend: 80 },
    { w: 200, a: 'jubei', pose: 'k_schlag', blend: 60, ton: 'schlag', blitz: 0.9, stopp: 160, wackel: 5, funken: [322, 150, 20], bogen: [314, 158, 18, 0.9, -0.8] },
    { w: 60, a: 'tota', pose: 'k_getroffen', waffe: null, blut: [334, 156, 8, 1, 198] }, { ding: 'messer', sicht: true, dx: 328, dy: 196, flug: { x: 280, y: 202, h: 62, d: 1200, dreh: 16, staub: true }, zeitlupe: [0.3, 1600], text: 'Ein Schlag aufs Handgelenk. Das Messer wirbelt davon.' },
    { w: 1300, kamera: { c: 350, s: 1.05, y: 0, d: 700 }, a: 'tota', x: 372, d: 400, pose: 'k_atmen', text: '' },
    { w: 600, text: 'Er reißt einen verkohlten Balken aus der Asche.', a: 'tota', pose: 'k_laufen', x: 400, y: 190, d: 500 },
    { w: 500, a: 'tota', pose: 'greifen' }, { w: 250, ding: 'balken', sicht: false, ton: 'holz' }, { a: 'tota', waffe: 'stock', pose: 'k_hoch' },
    { w: 600, text: '' },
    // dritter Schlagabtausch: der Balken
    { w: 100, a: 'tota', pose: 'k_schlag', x: 362, d: 380, ton: 'whoosh', bogen: [358, 150, 24, -1.6, 0.4], bogenFarbe: '#988d80' },
    { w: 300, a: 'jubei', pose: 'k_blockHoch', x: 316, d: 360, staub: true, ton: 'holz', wackel: 4, splitter: [334, 140, 10] },
    { w: 500, a: 'tota', pose: 'k_hoch', blend: 200 },
    { w: 300, a: 'tota', pose: 'k_schlagTief', blend: 90, ton: 'whoosh', bogen: [356, 156, 26, -1.8, 1.0], bogenFarbe: '#988d80' }, { a: 'jubei', pose: 'k_ducken', x: 300, d: 320, staub: true, linien: 300 },
    { w: 460, a: 'tota', pose: 'k_rueckhand', ton: 'whoosh' }, { a: 'jubei', pose: 'k_parade', ton: 'holz', splitter: [312, 148, 14], wackel: 3, stopp: 80 },
    { w: 500, kamera: { c: 356, s: 1.35, y: 6, d: 600 }, text: 'Matsu streckt den Besen vor.', a: 'matsu', pose: 'greifen', x: 378, y: 206, d: 400 },
    { w: 300, a: 'tota', pose: 'k_laufen', x: 368, d: 330, dir: 'r' },
    { w: 330, a: 'tota', pose: 'k_taumel', blend: 80, ton: 'fall', staub: [370, 198, 16], wackel: 3, text: '' },
    { w: 250, a: 'jubei', pose: 'k_laufen', x: 352, d: 350, nachbild: true, linien: 400, ton: 'whoosh' },
    { w: 350, a: 'jubei', pose: 'k_ausfall', blend: 70 }, { a: 'tota', dir: 'l' },
    { w: 120, a: 'jubei', pose: 'k_schlag', blend: 60, ton: 'schlag', blitz: 1, stopp: 220, wackel: 6, funken: [366, 150, 24], bogen: [356, 156, 20, -1.3, 0.6], zeitlupe: [0.35, 1300] },
    { w: 80, a: 'tota', pose: 'k_getroffen', x: 384, d: 400, blut: [372, 150, 12, 1, 200] },
    { w: 700, a: 'tota', pose: 'k_knie', ton: 'fall', staub: [384, 200, 14] }, { a: 'jubei', pose: 'k_fertig', nachbild: false },
    { w: 600, kamera: { c: 370, s: 1.5, y: 4, d: 900 }, a: 'matsu', pose: 'staunen' },
    // Nachklang: die Nachbarn
    { w: 1200, kamera: { c: 320, s: 1, y: 0, d: 1000 }, text: 'Ringsum gehen die Läden auf.' },
    { w: 500, a: 'ofumi', sicht: true }, { w: 400, a: 'faechermacherin', sicht: true },
    { w: 800, a: 'tota', pose: 'k_atmen', dir: 'r', text: 'Zu viele Augen. Wer ihn erkennt, kennt bald seinen Auftraggeber.' },
    { w: 1600, a: 'tota', dir: 'l', pose: 'k_laufen', x: 260, y: 168, d: 900, staub: true, text: '' },
    { w: 900, a: 'tota', pose: 'k_sprung', sprung: [16, 600], x: 200, y: 150, d: 600 },
    { w: 600, a: 'tota', pose: 'k_laufen', x: 110, y: 136, d: 800 },
    { w: 800, a: 'tota', sicht: false }, { a: 'jubei', pose: 'stehen', dir: 'l' }, { a: 'nui', pose: 'stehen', x: 318, y: 200, d: 600 },
    { w: 1200 }
  ],
  dauer: 0
};

// =====================================================================================================  Kampf II
// Kamo-Ufer, Nacht. Tōta und zwei gemietete Shinobi aus Kōka lauern dem blinden Genshichi auf. Die Laterne fällt ins
// Wasser; im Dunkeln führt der Blinde. Kanbei greift ein und zieht blank.
K.KAEMPFE.k2 = {
  hg: 'uferNacht', breite: 640, kamera: 160, figurTon: 'mond', dunkel: 0.12, boden: 190, lichter: ['lat'],
  staubFarben: ['#222a47', '#313c5e', '#161b31'],
  akteure: {
    jubei: { x: 200, y: 186, dir: 'r', pose: 'gehen' },
    genshichi: { x: 226, y: 190, dir: 'r', pose: 'gehen' },
    tota: { x: 470, y: 178, dir: 'l', pose: 'k_atmen', sicht: false, waffe: 'tanto' },
    shinobi1: { x: 420, y: 196, dir: 'l', pose: 'k_bereit', sicht: false, waffe: 'katana' },
    shinobi2: { x: 150, y: 194, dir: 'r', pose: 'k_atmen', sicht: false, waffe: 'tanto' },
    kanbei: { x: 640, y: 192, dir: 'l', pose: 'k_laufen', sicht: false, waffe: 'katana' }
  },
  dinge: [
    { id: 'lat', art: 'laterne', x: 210, y: 186, folgt: 'jubei', fx: 9, fy: 26, leuchtet: true },
    { id: 'lat2', art: 'laterne', x: 640, y: 192, folgt: 'kanbei', fx: -9, fy: 26, leuchtet: true, sicht: false },
    { id: 'stern1', art: 'shuriken', x: 0, y: 0, sicht: false },
    { id: 'stern2', art: 'shuriken', x: 0, y: 0, sicht: false }
  ],
  umgebung: function (dt, t, teile) { if (Math.random() < dt / 140) teile.push({ x: 160 + Math.random() * 384, y: 104 + Math.random() * 24, vx: 6, vy: 0, l: 500, c: '#313c5e', w: 2 }); },
  schritte: [
    { titel: 'Kamo-Ufer · Nacht' },
    { w: 1400, titel: '', text: 'Der Heimweg am Fluss. Grillen, Wasser, eine einzelne Laterne.' },
    { w: 100, a: 'jubei', x: 300, d: 2600, linear: true }, { a: 'genshichi', x: 326, d: 2600, linear: true }, { kamera: { c: 320, s: 1.15, d: 2600 } },
    { w: 2600, a: 'jubei', pose: 'stehen' }, { a: 'genshichi', pose: 'stehen', text: '' },
    { w: 400, einblendung: ['genshichi', '', 1300, 'r'], ton: 'herz' },
    { w: 1300, text: 'Genshichi: „Vier Paar Füße. Drei davon gehen auf Zehen, wie Katzen.“' },
    // die Shinobi tauchen auf
    { w: 1200, a: 'shinobi1', sicht: true, alpha: 0.4, x: 404, d: 700 }, { w: 200, a: 'shinobi1', alpha: 1 }, { ton: 'herz' },
    { w: 300, a: 'shinobi2', sicht: true, x: 238, y: 198, d: 600, nachbild: true }, { w: 600, a: 'shinobi2', nachbild: false },
    { w: 200, a: 'tota', sicht: true, x: 440, d: 800, text: 'Zwischen den Holzbündeln: Tōta – und zwei Gestalten in nachtfarbenem Tuch. Shinobi.' },
    { w: 900, kamera: { c: 322, s: 1.45, y: 6, d: 900 }, a: 'jubei', pose: 'k_bereit', dir: 'l' }, { a: 'genshichi', dir: 'l' },
    { w: 900, einblendung: ['shinobi1', '', 1200, 'r'], text: '' },
    { w: 1300, a: 'shinobi1', pose: 'k_werfen', ton: 'whoosh' }, { ding: 'stern1', sicht: true, dx: 396, dy: 166, flug: { x: 302, y: 168, h: 4, d: 360, dreh: 30 } },
    { w: 360, a: 'jubei', pose: 'k_parade', blend: 50, dir: 'r', ton: 'klirr', funken: [304, 150, 16], stopp: 90 }, { ding: 'stern1', flug: { x: 330, y: 200, h: 20, d: 500, dreh: 20, staub: true }, text: 'Ein Wurfeisen. Jūbei schlägt es mit der Scheide beiseite.' },
    { w: 600, a: 'shinobi2', pose: 'k_hoch', x: 268, d: 200, text: '' },
    // die Laterne
    { w: 300, a: 'shinobi2', pose: 'k_schlag', ton: 'whoosh', bogen: [272, 150, 20, -1.6, 0.2], bogenFarbe: '#94a3be' },
    { w: 200, ding: 'lat', folgt: null }, { ding: 'lat', flug: { x: 290, y: 140, h: 40, d: 900, dreh: 9, spritzer: true }, a: 'jubei', pose: 'k_ducken', staub: true, zeitlupe: [0.35, 1400], text: 'Der Schnitt trifft die Laterne. Sie fliegt in den Fluss.' },
    { w: 900, ton: 'platsch', ding: 'lat', sicht: false }, { dunkel: 0.42, licht: [] },
    { w: 900, text: 'Dunkel. Jetzt sieht Genshichi so viel wie alle anderen.' },
    { w: 1100, text: 'Genshichi: „Links. Tief.“' }, { a: 'shinobi2', pose: 'k_ausfall', x: 284, d: 200, ton: 'zisch' },
    { w: 220, a: 'jubei', pose: 'k_blockHoch', dir: 'l', blend: 60, ton: 'schwert', funken: [288, 146, 18], wackel: 3, stopp: 100 },
    { w: 400, text: 'Genshichi: „Hinter Euch. Hoch.“' }, { a: 'shinobi1', pose: 'k_sprung', sprung: [26, 600], x: 330, y: 188, d: 600, nachbild: true },
    { w: 600, a: 'shinobi1', pose: 'k_schlagTief', nachbild: false, ton: 'whoosh', bogen: [326, 150, 24, -1.8, 1.0], bogenFarbe: '#94a3be' }, { w: 100, a: 'jubei', dir: 'r', pose: 'k_parade', ton: 'schwert', funken: [318, 146, 22], blitz: 0.6, stopp: 140 },
    { w: 500, a: 'jubei', pose: 'k_schlag', ton: 'schlag', bogen: [316, 154, 18, -1.1, 0.6] }, { a: 'shinobi1', pose: 'k_taumel', x: 350, d: 280, staub: true, text: '' },
    // der Blinde wehrt sich
    { w: 700, a: 'tota', pose: 'k_laufen', x: 346, y: 194, d: 400, text: 'Tōta will an Jūbei vorbei – zu dem Blinden.' },
    { w: 400, a: 'tota', pose: 'k_ausfall', blend: 70, dir: 'l', ton: 'zisch' },
    { w: 150, a: 'genshichi', pose: 'k_blockHoch', waffe: 'stock', blend: 60, ton: 'holz', splitter: [334, 146, 12], stopp: 120, wackel: 3, text: 'Genshichi hebt den Stab – genau dorthin, wo das Messer kommt.' },
    { w: 400, a: 'genshichi', pose: 'k_schlag', ton: 'schlag', blut: [342, 156, 6, 1, 194] }, { a: 'tota', pose: 'k_getroffen', x: 360, d: 300, text: 'Und schlägt zurück. Tōta hält sich die Nase.' },
    { w: 700, a: 'shinobi2', pose: 'k_ausfall', x: 300, d: 300, ton: 'zisch' }, { w: 120, a: 'jubei', dir: 'l', pose: 'k_parade', ton: 'schwert', funken: [292, 148, 14], wackel: 2 },
    { w: 400, a: 'jubei', pose: 'k_atmen', text: '' },
    // Kanbei
    { w: 300, a: 'kanbei', sicht: true, x: 470, d: 900, staub: true, linien: 600 }, { ding: 'lat2', sicht: true }, { licht: ['lat2'], dunkel: 0.22, text: 'Ein Licht kommt über den Kies: Kanbei, Samurai der Residenz.' },
    { w: 900, kamera: { c: 340, s: 1.35, y: 4, d: 600 }, a: 'kanbei', pose: 'k_laufen', x: 386, d: 400 },
    { w: 400, a: 'shinobi1', pose: 'k_ausfall', dir: 'r', x: 368, d: 200, ton: 'zisch' },
    { w: 160, a: 'kanbei', pose: 'k_iai', blend: 50, ton: 'schwert', blitz: 0.9, stopp: 200, wackel: 5, bogen: [378, 156, 22, -0.5, 0.6], blut: [372, 156, 26, -1, 198], zeitlupe: [0.3, 1400] },
    { w: 100, a: 'shinobi1', pose: 'k_getroffen', x: 352, d: 400, waffe: null, blutig: 'kanbei', text: 'Kanbei zieht blank. Ein Schnitt, und der Shinobi geht zu Boden.' },
    { w: 700, a: 'shinobi1', pose: 'k_tot', blut: [350, 186, 10, 0, 198], ton: 'fall', staub: [350, 196, 10] },
    { w: 700, a: 'jubei', x: 318, y: 190, d: 400, dir: 'l', pose: 'k_bereit' }, { a: 'kanbei', x: 344, y: 192, d: 400, dir: 'r', pose: 'k_bereit', text: '' },
    { w: 500, kamera: { c: 330, s: 1.75, y: 10, d: 900 }, text: 'Rücken an Rücken.', ton: 'herz' },
    { w: 600, a: 'shinobi2', x: 290, y: 192, d: 400, pose: 'k_hoch' }, { a: 'tota', x: 372, y: 194, d: 400, pose: 'k_atmen', dir: 'l' },
    { w: 1100, ton: 'herz', text: '' },
    { w: 600, a: 'shinobi2', pose: 'k_schlag', ton: 'whoosh' }, { a: 'tota', pose: 'k_ausfall', ton: 'zisch' },
    { w: 100, a: 'jubei', pose: 'k_iai', blend: 60, nachbild: true }, { a: 'kanbei', pose: 'k_schlag', blend: 60, nachbild: true }, { zeitlupe: [0.25, 1800], linien: 500, ton: 'schlag', blitz: 1, stopp: 200, wackel: 6, bogen: [304, 156, 22, 2.6, 4.2] },
    { w: 40, bogen: [356, 156, 22, -0.6, 0.9], funken: [300, 148, 18], blut: [296, 160, 14, -1, 196] },
    { w: 200, a: 'shinobi2', pose: 'k_getroffen', x: 262, y: 160, d: 600, waffe: null }, { a: 'tota', pose: 'k_getroffen', x: 404, y: 156, d: 600, waffe: null },
    { w: 600, a: 'shinobi2', pose: 'k_knie', spritzer: [262, 154, 24], ton: 'platsch' }, { a: 'tota', pose: 'k_knie', spritzer: [404, 152, 24] }, { a: 'jubei', pose: 'k_fertig', nachbild: false }, { a: 'kanbei', pose: 'k_chiburi', nachbild: false, blut: [372, 170, 8, 1, 198] },
    { w: 800, text: 'Kanbei schüttelt das Blut von der Klinge.' },
    { w: 900, a: 'shinobi2', pose: 'k_werfen' }, { rauch: [262, 160, 40], ton: 'zisch', text: 'Der zweite Shinobi wirft Blendpulver – und ist fort.' },
    { w: 300, a: 'shinobi2', sicht: false },
    { w: 900, kamera: { c: 330, s: 1.1, y: 0, d: 900 }, a: 'tota', pose: 'k_laufen', dir: 'r', x: 560, y: 150, d: 1200, text: 'Tōta flieht durch das flache Wasser.' },
    { w: 1400, a: 'tota', sicht: false }, { a: 'jubei', pose: 'stehen' }, { a: 'kanbei', pose: 'stehen', dir: 'l' }, { a: 'genshichi', pose: 'stehen', text: '' },
    { w: 1000 }
  ],
  dauer: 0
};

// =====================================================================================================  Kampf III
// Masuyas Lieferhof, Abenddämmerung. Die Schalenkiste soll zum Speicher am Fluss. Chiyo springt vom Dach.
K.KAEMPFE.k3 = {
  hg: 'masuyaHof', breite: 448, kamera: 32, figurTon: 'abend', boden: 190,
  staubFarben: ['#5a524b', '#746b63', '#423b35'],
  akteure: {
    shinobi3: { x: 230, y: 150, dir: 'l', pose: 'k_atmen', sicht: false, waffe: 'katana' },
    traeger2: { x: 150, y: 180, dir: 'r', pose: 'k_laufen', sp: 'traeger2' },
    traeger3: { x: 124, y: 182, dir: 'r', pose: 'k_laufen', sp: 'traeger3' },
    wache: { x: 330, y: 186, dir: 'l', pose: 'k_atmen', waffe: 'saya' },
    helfer: { x: 100, y: 196, dir: 'r', pose: 'k_laufen', waffe: 'stock' },
    jubei: { x: 40, y: 190, dir: 'r', pose: 'k_laufen' },
    chiyo: { x: 372, y: 180, dir: 'l', pose: 'k_atmen', sicht: false, waffe: 'tanto' }
  },
  dinge: [{ id: 'kasten', art: 'kasten', x: 136, y: 181, folgt: 'traeger2', fx: -13, fy: 28 }, { id: 'stern1', art: 'shuriken', x: 0, y: 0, sicht: false }, { id: 'stern2', art: 'shuriken', x: 0, y: 0, sicht: false }],
  umgebung: function (dt, t, teile) { if (Math.random() < dt / 120) teile.push({ x: 300 + Math.random() * 140, y: 50 + Math.random() * 40, vx: -16 - Math.random() * 12, vy: 18 + Math.random() * 12, reib: 1, l: 5000, c: ['#88432f', '#a25a41', '#a8402c', '#928857'][Math.floor(Math.random() * 4)], w: 2 }); },
  schritte: [
    { titel: 'Haus Masuya · Abenddämmerung' },
    { w: 200, a: 'traeger2', x: 250, d: 2400, linear: true, staub: true }, { a: 'traeger3', x: 224, d: 2400, linear: true }, { a: 'helfer', x: 196, d: 2400, linear: true },
    { w: 1200, titel: '', text: 'Masuyas Träger rennen mit der Schalenkiste zum Hintertor.' },
    { w: 300, a: 'jubei', x: 150, d: 1500, linear: true, staub: true, linien: 900 },
    { w: 1100, a: 'traeger2', pose: 'k_atmen' }, { a: 'traeger3', pose: 'k_atmen' }, { a: 'helfer', pose: 'k_atmen', dir: 'l' },
    { w: 400, a: 'wache', pose: 'k_laufen', x: 196, y: 190, d: 500, text: 'Masuyas Wache stellt sich in den Weg.' }, { a: 'jubei', pose: 'k_bereit', x: 166, d: 300 },
    { w: 600, kamera: { c: 182, s: 1.5, y: 8, d: 600 }, a: 'wache', pose: 'k_bereit' },
    { w: 500, einblendung: ['jubei', '', 900, 'l'], ton: 'herz' },
    { w: 900, a: 'wache', pose: 'k_iai', blend: 80, x: 186, d: 150, ton: 'zisch', bogen: [188, 152, 20, -0.5, 0.4] }, { a: 'jubei', pose: 'k_ducken', blend: 80, staub: true },
    { w: 260, a: 'jubei', pose: 'k_schlag', ton: 'schlag', funken: [180, 150, 14], bogen: [176, 156, 16, -1, 0.6] }, { a: 'wache', pose: 'k_taumel', x: 206, d: 250, staub: true },
    { w: 500, a: 'wache', pose: 'k_atmen' }, { a: 'jubei', pose: 'k_atmen' }, { w: 900, ton: 'herz' },
    { w: 500, a: 'wache', pose: 'k_hoch' }, { w: 300, a: 'wache', pose: 'k_schlagTief', ton: 'whoosh', bogen: [196, 154, 24, -1.8, 1.0] }, { a: 'jubei', pose: 'k_blockHoch', ton: 'schlag', funken: [184, 142, 18], wackel: 3, stopp: 90 },
    { w: 500, a: 'wache', pose: 'k_ausfall', x: 178, d: 200, ton: 'zisch', bogen: [176, 152, 20, -0.5, 0.5] }, { a: 'jubei', pose: 'k_ducken', x: 150, d: 220, staub: true, blaetter: [150, 194, 10] },
    { w: 330, a: 'wache', pose: 'k_rueckhand', ton: 'whoosh', bogen: [170, 150, 22, 0.4, -1.5] }, { a: 'jubei', pose: 'k_blockHoch', x: 140, d: 200 },
    { w: 300, a: 'wache', pose: 'k_schlagTief', ton: 'whoosh' }, { w: 100, a: 'jubei', pose: 'k_parade', ton: 'schlag', funken: [150, 146, 16], stopp: 90, wackel: 3 },
    { w: 400, a: 'jubei', pose: 'k_rueckhand', blend: 80, ton: 'schlag', bogen: [146, 152, 20, 0.6, -1.6] }, { a: 'wache', pose: 'k_taumel', x: 128, y: 166, d: 380, staub: true, text: 'Die Wache taumelt rückwärts in die Kisten.' },
    { w: 380, splitter: [126, 156, 18], ton: 'holz', wackel: 4, blaetter: [126, 150, 12] }, { a: 'wache', pose: 'k_knie' },
    { w: 700, kamera: { c: 200, s: 1.25, d: 600 }, text: '' },
    { w: 500, text: 'Hinten laufen die Träger weiter.', a: 'traeger2', pose: 'k_laufen', x: 340, d: 1500, linear: true }, { a: 'traeger3', pose: 'k_laufen', x: 314, d: 1500, linear: true },
    { w: 300, kamera: { c: 280, s: 1.2, y: 4, d: 800 } },
    // Chiyo
    { w: 300, a: 'wache', pose: 'k_atmen', x: 200, y: 190, d: 700 },
    { w: 500, a: 'chiyo', sicht: true, pose: 'k_sprung', sprung: [46, 700], x: 352, y: 184, d: 700, nachbild: true, text: 'Vom Dach springt Chiyo.', zeitlupe: [0.4, 1000], ton: 'whoosh' },
    { w: 700, a: 'chiyo', pose: 'k_fegen', blend: 70, nachbild: false, staub: [350, 186, 12] }, { a: 'traeger2', pose: 'k_taumel', x: 352, d: 200 }, { a: 'traeger3', pose: 'k_taumel', x: 322, d: 200 },
    { w: 200, ding: 'kasten', folgt: null }, { ding: 'kasten', flug: { x: 268, y: 192, h: 58, d: 1100, dreh: 6.3 }, zeitlupe: [0.3, 1900], text: 'Die Stange kippt. Die Kiste mit der achten Schale fliegt.' }, { a: 'traeger2', pose: 'k_knie', ton: 'fall' }, { a: 'traeger3', pose: 'k_knie' },
    { w: 150, a: 'jubei', pose: 'k_laufen', x: 236, y: 196, d: 450, staub: true, nachbild: true, linien: 700 }, { a: 'wache', pose: 'k_getroffen', dir: 'r' },
    { w: 450, a: 'jubei', pose: 'k_ducken', x: 262, y: 194, d: 380, staub: true, blaetter: [250, 196, 24] },
    { w: 400, a: 'jubei', pose: 'k_fangen', blend: 70, nachbild: false }, { ding: 'kasten', folgt: 'jubei', fx: 12, fy: 18 }, { stopp: 220, wackel: 4, ton: 'schlag', text: 'Jūbei fängt sie – zwei Fingerbreit über dem Stein.' },
    { w: 900, kamera: { c: 250, s: 1.4, y: 6, d: 500 }, text: '' },
    // Die Wache und der Knüppel
    { w: 200, a: 'helfer', pose: 'k_laufen', x: 236, y: 196, d: 500 }, { w: 500, a: 'helfer', pose: 'k_hoch' },
    { w: 300, a: 'helfer', pose: 'k_schlag', ton: 'whoosh', bogen: [246, 150, 22, -1.6, 0.3], bogenFarbe: '#988d80' },
    { w: 120, a: 'chiyo', pose: 'k_parade', x: 252, y: 196, d: 120, blend: 60, ton: 'schwert', funken: [246, 148, 18], blitz: 0.6, stopp: 140 }, { text: 'Chiyo fängt den Knüppel mit dem Kurzschwert ab.' },
    { w: 400, a: 'chiyo', pose: 'k_tritt', ton: 'schlag' }, { a: 'helfer', pose: 'k_getroffen', x: 214, d: 300, staub: true },
    { w: 500, a: 'wache', pose: 'k_laufen', dir: 'l', x: 300, y: 192, d: 400 }, { w: 400, a: 'wache', pose: 'k_ausfall', ton: 'zisch' },
    { w: 120, a: 'jubei', pose: 'k_tritt', blend: 60, ton: 'schlag', wackel: 4, stopp: 120 }, { a: 'wache', pose: 'k_taumel', x: 322, d: 260 }, { ding: 'kasten', fx: 4, fy: 22 },
    { w: 400, a: 'jubei', pose: 'k_fangen' }, { ding: 'kasten', fx: 12, fy: 18 },
    { w: 600, kamera: { c: 240, s: 1.2, y: 0, d: 700 }, text: '' },
    // Masuyas zweiter Schatten
    { w: 500, a: 'shinobi3', sicht: true, x: 292, y: 152, alpha: 0.4 }, { w: 300, a: 'shinobi3', alpha: 1, text: 'Im dunklen Eingang: Masuyas zweiter Schatten.' },
    { w: 600, a: 'shinobi3', pose: 'k_werfen', ton: 'whoosh' }, { ding: 'stern1', sicht: true, dx: 288, dy: 132, flug: { x: 262, y: 176, h: 0, d: 320, dreh: 26 } },
    { w: 280, a: 'chiyo', pose: 'k_parade', x: 266, y: 194, d: 200, blend: 50, ton: 'klirr', funken: [262, 168, 16], stopp: 100 }, { ding: 'stern1', flug: { x: 296, y: 198, h: 14, d: 500, dreh: 18, staub: true }, text: 'Chiyo schlägt das Wurfeisen weg, bevor es Jūbei trifft.' },
    { w: 500, a: 'shinobi3', pose: 'k_werfen', ton: 'whoosh' }, { ding: 'stern2', sicht: true, dx: 288, dy: 132, flug: { x: 236, y: 196, h: 0, d: 320, dreh: 26 } }, { a: 'jubei', pose: 'k_ducken', blend: 60 },
    { w: 320, ding: 'stern2', dx: 236, dy: 196, rot: 0.7, staub: [236, 196, 6], text: '' },
    { w: 400, a: 'chiyo', pose: 'k_sprung', sprung: [30, 700], x: 278, y: 156, d: 700, nachbild: true, zeitlupe: [0.4, 1000], text: 'Chiyo setzt ihm nach.' },
    { w: 700, a: 'chiyo', pose: 'k_iai', nachbild: false, kamera: { c: 286, s: 1.7, d: 500 } }, { a: 'shinobi3', pose: 'k_parade', ton: 'schwert', funken: [286, 132, 18], stopp: 100 },
    { w: 400, a: 'shinobi3', pose: 'k_schlagTief', ton: 'whoosh', bogen: [284, 136, 20, 4.7, 2.4] }, { a: 'chiyo', pose: 'k_ducken', blend: 60 },
    { w: 300, a: 'chiyo', pose: 'k_ausfall', blend: 60, ton: 'zisch', blitz: 0.7, stopp: 180, wackel: 4, blut: [290, 136, 18, 1, 156] }, { a: 'shinobi3', pose: 'k_getroffen', x: 304, d: 300, blutig: 'chiyo', text: 'Ein Stich in die Schulter.' },
    { w: 600, rauch: [304, 146, 40], ton: 'zisch', text: 'Blendpulver. Als der Rauch sich hebt, ist der Eingang leer.' }, { w: 300, a: 'shinobi3', sicht: false },
    { w: 900, a: 'chiyo', pose: 'k_laufen', x: 266, y: 194, d: 700, text: '' }, { w: 700, a: 'chiyo', pose: 'k_atmen' },
    { w: 500, kamera: { c: 224, s: 1, y: 0, d: 900 }, text: 'Gegen eine Botin und einen Rōnin kämpft man nicht für eine Kiste, die einem nicht gehört.' },
    { w: 800, a: 'wache', pose: 'k_laufen', dir: 'r', x: 430, y: 160, d: 1100 }, { a: 'helfer', pose: 'k_laufen', dir: 'r', x: 440, y: 166, d: 1300 }, { a: 'traeger2', pose: 'k_laufen', dir: 'r', x: 450, y: 170, d: 1200 }, { a: 'traeger3', pose: 'k_laufen', dir: 'r', x: 450, y: 176, d: 1400 },
    { w: 1400, a: 'wache', sicht: false }, { a: 'helfer', sicht: false }, { a: 'traeger2', sicht: false }, { a: 'traeger3', sicht: false },
    { a: 'chiyo', pose: 'stehen', dir: 'l' }, { a: 'jubei', pose: 'k_fangen' }, { blaetter: [260, 120, 30], text: '' },
    { w: 1600 }
  ],
  dauer: 0
};

// =====================================================================================================  Kampf IV
// Innerer Hof, Regen. Gonza will die Anhörung beenden, bevor Gonroku spricht. Langes Belauern, ein einziger Schlag.
K.KAEMPFE.k4 = {
  hg: 'innenhof', breite: 384, licht: 'regen', regen: true, boden: 200,
  staubFarben: ['#84878d', '#666970', '#a5a8ac'],
  akteure: {
    fuyuno: { x: 170, y: 120, dir: 'r', pose: 'stehen' }, beamter: { x: 226, y: 121, dir: 'l', pose: 'stehen' },
    soan: { x: 84, y: 176, dir: 'r', pose: 'stehen' },
    gonza: { x: 46, y: 182, dir: 'r', pose: 'stehen', waffe: 'katana' },
    jubei: { x: 160, y: 196, dir: 'r', pose: 'stehen', waffe: 'katana' },
    gonroku: { x: 214, y: 206, dir: 'l', pose: 'knien' },
    nui: { x: 270, y: 204, dir: 'l', pose: 'stehen' },
    chiyo: { x: 300, y: 196, dir: 'l', pose: 'stehen' },
    kanbei: { x: 330, y: 180, dir: 'l', pose: 'stehen', waffe: 'saya' }
  },
  dinge: [{ id: 'schwert', art: 'schwert', x: 0, y: 0, sicht: false }],
  schritte: [
    { titel: 'Residenz Fuyuno · Regen' },
    { w: 1500, titel: '', a: 'gonza', pose: 'k_bereit', text: 'Sōans Gefolgsmann Gonza tritt vor, die Hand am Griff.' },
    { w: 300, a: 'gonza', pose: 'k_bereit', x: 110, y: 196, d: 1600, linear: true },
    { w: 900, a: 'jubei', pose: 'k_bereit', x: 176, y: 198, d: 700, dir: 'l' }, { a: 'nui', pose: 'staunen' },
    { w: 1000, text: 'Jūbei stellt sich zwischen ihn und den Zeugen.' },
    { w: 400, kamera: { x: -50, s: 1.9, y: 24, d: 4200 }, ton: 'herz' },
    { w: 1300, ton: 'herz', text: '' },
    { w: 900, einblendung: ['gonza', '', 1600, 'l'] },
    { w: 1900, einblendung: ['jubei', '', 1600, 'r'], ton: 'herz' },
    { w: 1900, zeitlupe: [0.3, 2600], text: 'Niemand atmet. Der Regen fällt langsamer.' },
    { w: 900, text: '' },
    { w: 300, einblendung: ['soan', '', 900, 'l'] },
    { w: 1100, ton: 'herz' },
    // der Schlag
    { w: 500, a: 'gonza', pose: 'k_laufen', x: 196, d: 260, linear: true, nachbild: true, ton: 'whoosh' }, { a: 'jubei', pose: 'k_laufen', x: 92, d: 260, linear: true, nachbild: true }, { linien: 400 },
    { w: 130, a: 'gonza', pose: 'k_iai', blend: 50 }, { a: 'jubei', pose: 'k_iai', blend: 50 }, { blitz: 1.2, ton: 'schwert', funken: [144, 150, 30], bogen: [144, 156, 26, 2.8, 3.9] },
    { w: 40, bogen: [144, 156, 24, -0.4, 0.5], stopp: 400, wackel: 7, blutig: 'jubei' },
    { w: 140, zeitlupe: [0.25, 3200], kamera: { x: -60, s: 1.4, y: 14, d: 1200 } },
    { w: 600, text: 'Beide stehen. Dann nur noch Regen.', a: 'gonza', nachbild: false }, { a: 'jubei', nachbild: false },
    { w: 1500, a: 'gonza', waffe: null, pose: 'k_getroffen', blend: 400, blut: [190, 160, 30, 1, 202] }, { w: 200, blut: [188, 164, 16, 0.5, 202] }, { ding: 'schwert', sicht: true, dx: 214, dy: 172, rot: -0.6, flug: { x: 248, y: 186, h: 70, d: 1700, dreh: 13, staub: true }, ton: 'klirr' },
    { w: 1700, ding: 'schwert', rot: -1.25, staub: [248, 186, 8] },
    { w: 300, a: 'gonza', pose: 'k_knie', ton: 'fall', staub: [196, 196, 12] },
    { w: 700, a: 'jubei', pose: 'k_chiburi', blend: 300, blut: [106, 176, 10, 1, 202], text: 'Gonzas Klinge steckt im Kies. Er sinkt auf die Knie, die Hand auf der Brust.' },
    { w: 1200, a: 'jubei', pose: 'k_fertig', blend: 600, text: 'Jūbei schüttelt das Blut von der Klinge. Zum ersten Mal hat er heute blank gezogen.' },
    { w: 900, a: 'kanbei', pose: 'k_laufen', x: 214, y: 196, d: 700, staub: true },
    { w: 700, a: 'kanbei', pose: 'k_fangen', dir: 'l', text: 'Kanbei drückt Gonza in den Kies. „Nicht in diesem Hof.“' },
    { w: 1200, kamera: { x: 0, s: 1, y: 0, d: 1400 }, a: 'jubei', pose: 'stehen', waffe: null }, { a: 'nui', pose: 'stehen' },
    { w: 1500, text: 'Dann ist es still. Niemand rührt sich.' },
    { w: 1800, text: '' }
  ],
  dauer: 0
};
// =====================================================================================================  Szene: Sōans Ende
// Morgen nach der Anhörung. Der Herr gewährt Sōan den Tod durch eigene Hand. Kanbei ist sein Sekundant (Kaishakunin).
// Ist „Blut und Härte“ aus, blendet die Szene vor dem Schnitt ab.
K.KAEMPFE.k5 = {
  hg: 'innenhof', breite: 384, licht: 'regen', figurTon: 'regen', boden: 200, skipText: 'Szene überspringen ▸▸',
  staubFarben: ['#84878d', '#666970', '#a5a8ac'],
  akteure: {
    fuyuno: { x: 170, y: 120, dir: 'f', pose: 'stehen' }, beamter: { x: 226, y: 121, dir: 'l', pose: 'stehen' },
    jubei: { x: 300, y: 200, dir: 'l', pose: 'stehen' }, nui: { x: 326, y: 204, dir: 'l', pose: 'stehen' }, chiyo: { x: 350, y: 198, dir: 'l', pose: 'stehen' },
    soan: { sp: 'soanWeiss', x: 184, y: 196, dir: 'r', pose: 'sitzen', waffe: 'tanto' },
    kanbei: { x: 150, y: 194, dir: 'r', pose: 'stehen', waffe: 'katana' }
  },
  dinge: [{ id: 'tablett', art: 'tablett', x: 202, y: 197 }, { id: 'kopf', art: 'kopf', x: 0, y: 0, sicht: false }],
  schritte: [
    { titel: 'Morgen · Residenz Fuyuno' },
    { w: 1800, titel: '', text: 'Der Herr gewährt Sōan, was einem Diener seines Hauses zusteht: den Tod durch eigene Hand.' },
    { w: 2600, text: 'Weißes Gewand, eine Matte im Kies, auf einem Tablett das Kurzschwert.' },
    { w: 2400, kamera: { c: 184, s: 1.6, d: 3000 }, text: '' },
    { w: 600, a: 'kanbei', pose: 'k_ziehen', text: 'Kanbei tritt hinter ihn. Er hat darum gebeten, der Sekundant zu sein.' },
    { w: 1600, a: 'kanbei', pose: 'k_hoch', blend: 900 },
    { w: 1400, einblendung: ['soan', '', 1800, 'l'], ton: 'herz', text: '' },
    { w: 2000, a: 'soan', pose: 'verbeugen', blend: 800, text: 'Sōan verneigt sich zur Galerie, zu seinem Herrn.' },
    { w: 2200, a: 'soan', pose: 'sitzen', blend: 600, text: 'Sein Abschiedsgedicht: „Alle Namen des Hauses / trug ich bei mir. Einer / war mir zu schwer.“' },
    { w: 4200, text: '' },
    { w: 300, a: 'soan', pose: 'greifen', blend: 500 }, { w: 500, ding: 'tablett', art: 'tablett' }, { a: 'soan', pose: 'k_seppuku', blend: 700, text: 'Er nimmt das Kurzschwert.' },
    { w: 1400, ton: 'herz' }, { w: 900, ton: 'herz', zeitlupe: [0.4, 2200] },
    // ohne Blut: Abblende vor dem Schnitt
    { w: 600, ohneBlut: true, dunkel: 1, text: '' },
    { w: 1400, ohneBlut: true, ton: 'schwert', text: 'Ein einziger Klang. Dann Regen.' },
    { w: 2400, ohneBlut: true, a: 'soan', pose: 'k_tot', blend: 1 }, { ohneBlut: true, a: 'kanbei', pose: 'k_fertig', blend: 1 },
    { w: 300, ohneBlut: true, dunkel: 0 },
    // mit Blut: der Schnitt, der Schlag des Sekundanten
    { w: 600, nurBlut: true, a: 'soan', pose: 'k_getroffen', blend: 300, blut: [190, 176, 18, 1, 200], text: '' },
    { w: 500, nurBlut: true, a: 'kanbei', pose: 'k_schlagTief', blend: 70, ton: 'schwert', blitz: 1, stopp: 260, wackel: 4, bogen: [178, 160, 22, -1.9, 0.6] },
    { w: 60, nurBlut: true, kopflos: 'soan', blutig: 'kanbei' }, { nurBlut: true, ding: 'kopf', sicht: true, dx: 186, dy: 196, flug: { x: 214, y: 200, h: 36, d: 900, dreh: 3.6 }, blut: [186, 160, 34, 1, 200], zeitlupe: [0.3, 2000] },
    { w: 300, nurBlut: true, blut: [186, 162, 26, 0.3, 200] }, { w: 300, nurBlut: true, blut: [186, 166, 18, 0.6, 200] },
    { w: 900, nurBlut: true, a: 'soan', pose: 'k_tot', blend: 700 }, { nurBlut: true, ding: 'kopf', rot: 1.5 },
    { w: 1400, nurBlut: true, a: 'kanbei', pose: 'k_chiburi', blend: 300, blut: [176, 178, 10, 1, 198], text: 'Kanbei schüttelt das Blut von der Klinge.' },
    // Nachklang
    { w: 2200, kamera: { c: 220, s: 1, d: 2600 }, a: 'kanbei', pose: 'k_fertig', blend: 900, text: 'Dann wischt er sie ab und steckt sie ein.' },
    { w: 2600, a: 'kanbei', pose: 'verbeugen', blend: 800, waffe: null, text: 'Herr Fuyuno sieht nicht weg. Nui auch nicht. Jūbei auch nicht.' },
    { w: 2800, text: '' },
    { w: 1500 }
  ],
  dauer: 0
};

// Dauer aus der Choreografie berechnen
Object.keys(K.KAEMPFE).forEach(function (k) { const d = K.KAEMPFE[k]; if (d.dauer) return; let t = 0; d.schritte.forEach(function (s) { if (s.t !== undefined) t = s.t; else t += (s.w || 0); }); d.dauer = t + 300; });
})(K);
