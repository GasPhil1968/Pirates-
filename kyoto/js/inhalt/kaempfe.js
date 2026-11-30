/* kaempfe.js — die vier Kampfszenen als Choreografie. Jede hat einen Spannungsbogen: Auftakt, Belauern, Schlagabtausch
   mit Umgebung, Wendepunkt, Entscheidung, Nachklang. „w“ = Wartezeit in ms Spielzeit vor dem Schritt.
   Zeitlupe dehnt die echte Dauer; die Szenen laufen 30 bis 45 Sekunden. */
(function (K) {
'use strict';

// =====================================================================================================  Kampf I
// Brandhof, Mittag. Tōta (von Kihei bezahlt) will Nuis Zeichenbogen. Jūbei kämpft nur mit der Schwertscheide.
K.KAEMPFE.k1 = {
  hg: 'brandhof', breite: 512, kamera: 100,
  staubFarben: ['#54525a', '#8d8a8e', '#24212a', '#a28a72'],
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
  umgebung: function (dt, t, teile) { if (Math.random() < dt / 90) teile.push({ x: 100 + Math.random() * 384, y: 120 + Math.random() * 60, vx: 14 + Math.random() * 10, vy: -4 + Math.random() * 6, l: 2200, c: Math.random() < 0.5 ? '#54525a' : '#8d8a8e', w: 1 }); },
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
    { w: 60, a: 'tota', pose: 'k_getroffen', waffe: null }, { ding: 'messer', sicht: true, dx: 328, dy: 196, flug: { x: 280, y: 202, h: 62, d: 1200, dreh: 16, staub: true }, zeitlupe: [0.3, 1600], text: 'Ein Schlag aufs Handgelenk. Das Messer wirbelt davon.' },
    { w: 1300, kamera: { c: 350, s: 1.05, y: 0, d: 700 }, a: 'tota', x: 372, d: 400, pose: 'k_atmen', text: '' },
    { w: 600, text: 'Er reißt einen verkohlten Balken aus der Asche.', a: 'tota', pose: 'k_laufen', x: 400, y: 190, d: 500 },
    { w: 500, a: 'tota', pose: 'greifen' }, { w: 250, ding: 'balken', sicht: false, ton: 'holz' }, { a: 'tota', waffe: 'stock', pose: 'k_hoch' },
    { w: 600, text: '' },
    // dritter Schlagabtausch: der Balken
    { w: 100, a: 'tota', pose: 'k_schlag', x: 362, d: 380, ton: 'whoosh', bogen: [358, 150, 24, -1.6, 0.4], bogenFarbe: '#c2ab8f' },
    { w: 300, a: 'jubei', pose: 'k_blockHoch', x: 316, d: 360, staub: true, ton: 'holz', wackel: 4, splitter: [334, 140, 10] },
    { w: 500, a: 'tota', pose: 'k_hoch', blend: 200 },
    { w: 300, a: 'tota', pose: 'k_schlagTief', blend: 90, ton: 'whoosh', bogen: [356, 156, 26, -1.8, 1.0], bogenFarbe: '#c2ab8f' }, { a: 'jubei', pose: 'k_ducken', x: 300, d: 320, staub: true, linien: 300 },
    { w: 460, a: 'tota', pose: 'k_rueckhand', ton: 'whoosh' }, { a: 'jubei', pose: 'k_parade', ton: 'holz', splitter: [312, 148, 14], wackel: 3, stopp: 80 },
    { w: 500, kamera: { c: 356, s: 1.35, y: 6, d: 600 }, text: 'Matsu streckt den Besen vor.', a: 'matsu', pose: 'greifen', x: 378, y: 206, d: 400 },
    { w: 300, a: 'tota', pose: 'k_laufen', x: 368, d: 330, dir: 'r' },
    { w: 330, a: 'tota', pose: 'k_taumel', blend: 80, ton: 'fall', staub: [370, 198, 16], wackel: 3, text: '' },
    { w: 250, a: 'jubei', pose: 'k_laufen', x: 352, d: 350, nachbild: true, linien: 400, ton: 'whoosh' },
    { w: 350, a: 'jubei', pose: 'k_ausfall', blend: 70 }, { a: 'tota', dir: 'l' },
    { w: 120, a: 'jubei', pose: 'k_schlag', blend: 60, ton: 'schlag', blitz: 1, stopp: 220, wackel: 6, funken: [366, 150, 24], bogen: [356, 156, 20, -1.3, 0.6], zeitlupe: [0.35, 1300] },
    { w: 80, a: 'tota', pose: 'k_getroffen', x: 384, d: 400 },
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
// Kamo-Ufer, Nacht. Zwei Männer lauern dem blinden Genshichi auf. Die Laterne fällt ins Wasser; Kanbei greift ein.
K.KAEMPFE.k2 = {
  hg: 'uferNacht', breite: 640, kamera: 160, figurTon: 'mond', dunkel: 0.12, boden: 190, lichter: ['lat'],
  staubFarben: ['#222a47', '#323d60', '#161b31'],
  akteure: {
    jubei: { x: 200, y: 186, dir: 'r', pose: 'gehen' },
    genshichi: { x: 226, y: 190, dir: 'r', pose: 'gehen' },
    tota: { x: 470, y: 178, dir: 'l', pose: 'k_atmen', sicht: false, waffe: 'tanto' },
    helfer: { x: 150, y: 196, dir: 'r', pose: 'k_atmen', sicht: false, waffe: 'stock' },
    kanbei: { x: 640, y: 192, dir: 'l', pose: 'k_laufen', sicht: false, waffe: 'saya' }
  },
  dinge: [
    { id: 'lat', art: 'laterne', x: 210, y: 186, folgt: 'jubei', fx: 9, fy: 26, leuchtet: true },
    { id: 'lat2', art: 'laterne', x: 640, y: 192, folgt: 'kanbei', fx: -9, fy: 26, leuchtet: true, sicht: false },
    { id: 'stab', art: 'stock', x: 0, y: 0, sicht: false }
  ],
  umgebung: function (dt, t, teile) { if (Math.random() < dt / 140) teile.push({ x: 160 + Math.random() * 384, y: 104 + Math.random() * 24, vx: 6, vy: 0, l: 500, c: '#323d60', w: 2 }); },
  schritte: [
    { titel: 'Kamo-Ufer · Nacht' },
    { w: 1400, titel: '', text: 'Der Heimweg am Fluss. Grillen, Wasser, eine einzelne Laterne.' },
    { w: 100, a: 'jubei', x: 300, d: 2600, linear: true }, { a: 'genshichi', x: 326, d: 2600, linear: true }, { kamera: { c: 320, s: 1.15, d: 2600 } },
    { w: 2600, a: 'jubei', pose: 'stehen' }, { a: 'genshichi', pose: 'stehen', text: '' },
    { w: 400, einblendung: ['genshichi', '', 1300, 'r'], ton: 'herz' },
    { w: 1300, text: 'Genshichi: „Drei Paar Füße. Zwei vor uns. Eins hinter.“' },
    { w: 1300, a: 'tota', sicht: true, x: 420, d: 900 }, { w: 300, a: 'helfer', sicht: true, x: 236, y: 198, d: 900 }, { ton: 'herz' },
    { w: 900, kamera: { c: 322, s: 1.45, y: 6, d: 900 }, a: 'jubei', pose: 'k_bereit', dir: 'l' }, { a: 'genshichi', pose: 'stehen', dir: 'l', text: '' },
    { w: 900, einblendung: ['tota', '', 1100, 'r'] },
    { w: 1300, a: 'helfer', pose: 'k_hoch' },
    // Die Laterne
    { w: 500, a: 'helfer', pose: 'k_schlag', x: 268, d: 260, ton: 'whoosh', bogen: [270, 150, 22, -1.6, 0.2], bogenFarbe: '#9fb0c8' },
    { w: 260, ding: 'lat', folgt: null }, { ding: 'lat', flug: { x: 290, y: 140, h: 40, d: 900, dreh: 9, spritzer: true }, a: 'jubei', pose: 'k_ducken', staub: true, zeitlupe: [0.35, 1400], text: 'Der Knüppel trifft die Laterne. Sie fliegt in den Fluss.' },
    { w: 900, ton: 'platsch', ding: 'lat', sicht: false }, { dunkel: 0.42, licht: [] },
    { w: 900, text: 'Dunkel. Nur Genshichi sieht jetzt so viel wie vorher.' },
    { w: 1200, text: 'Genshichi: „Links. Holz.“' }, { a: 'helfer', pose: 'k_hoch', x: 280, d: 300 },
    { w: 500, a: 'helfer', pose: 'k_schlagTief', ton: 'whoosh' }, { w: 120, a: 'jubei', pose: 'k_blockHoch', dir: 'l', ton: 'holz', funken: [286, 140, 16], wackel: 3, stopp: 100 },
    { w: 400, text: 'Genshichi: „Jetzt rechts. Das Messer.“' }, { a: 'tota', pose: 'k_laufen', x: 324, y: 186, d: 500 },
    { w: 500, a: 'tota', pose: 'k_ausfall', blend: 80, ton: 'zisch' }, { w: 100, a: 'jubei', dir: 'r', pose: 'k_parade', blend: 60, ton: 'schwert', funken: [318, 146, 22], blitz: 0.6, stopp: 120 },
    { w: 500, a: 'jubei', pose: 'k_schlag', ton: 'schlag', bogen: [316, 154, 18, -1.1, 0.6] }, { a: 'tota', pose: 'k_taumel', x: 348, d: 280, staub: true },
    // der Blinde wehrt sich
    { w: 700, a: 'tota', pose: 'k_laufen', x: 344, y: 192, d: 200, text: 'Tōta will an Jūbei vorbei – zu dem Blinden.' },
    { w: 300, a: 'tota', pose: 'k_ausfall', blend: 70, dir: 'l', ton: 'zisch' },
    { w: 150, a: 'genshichi', pose: 'k_blockHoch', waffe: 'stock', blend: 60, ton: 'holz', splitter: [334, 146, 12], stopp: 120, wackel: 3, text: 'Genshichi hebt den Stab – genau dorthin, wo das Messer kommt.' },
    { w: 500, a: 'genshichi', pose: 'k_taumel', x: 316, d: 300 }, { a: 'tota', pose: 'k_atmen' },
    { w: 600, a: 'helfer', pose: 'k_schlag', x: 300, d: 300, ton: 'whoosh' }, { w: 120, a: 'jubei', dir: 'l', pose: 'k_parade', ton: 'holz', splitter: [292, 148, 10], wackel: 2 },
    { w: 400, a: 'jubei', pose: 'k_atmen', text: '' },
    // Kanbei
    { w: 300, a: 'kanbei', sicht: true, x: 470, d: 900, staub: true, linien: 600 }, { ding: 'lat2', sicht: true }, { licht: ['lat2'], dunkel: 0.22, text: 'Ein Licht kommt über den Kies: Kanbei, Samurai der Residenz.' },
    { w: 900, kamera: { c: 340, s: 1.35, y: 4, d: 600 }, a: 'kanbei', pose: 'k_laufen', x: 376, d: 400 },
    { w: 400, a: 'kanbei', pose: 'k_schlag', blend: 70, ton: 'schlag', bogen: [366, 156, 20, -1.2, 0.5], wackel: 3 }, { a: 'tota', pose: 'k_getroffen', dir: 'r', x: 356, d: 200 },
    { w: 600, a: 'tota', pose: 'k_atmen', dir: 'l', x: 330, y: 200, d: 400 },
    { w: 500, a: 'jubei', x: 318, y: 190, d: 400, dir: 'l', pose: 'k_bereit' }, { a: 'kanbei', x: 342, y: 192, d: 400, dir: 'r', pose: 'k_bereit' },
    { w: 500, kamera: { c: 330, s: 1.75, y: 10, d: 900 }, text: 'Rücken an Rücken.', ton: 'herz' },
    { w: 600, a: 'helfer', x: 290, y: 192, d: 400, pose: 'k_hoch' }, { a: 'tota', x: 368, y: 194, d: 400, pose: 'k_atmen', dir: 'l' },
    { w: 1100, ton: 'herz', text: '' },
    { w: 600, a: 'helfer', pose: 'k_schlag', ton: 'whoosh' }, { a: 'tota', pose: 'k_ausfall', ton: 'zisch' },
    { w: 100, a: 'jubei', pose: 'k_iai', blend: 60, nachbild: true }, { a: 'kanbei', pose: 'k_iai', blend: 60, nachbild: true }, { zeitlupe: [0.25, 1800], linien: 500, ton: 'schlag', blitz: 1, stopp: 200, wackel: 6, bogen: [304, 156, 22, 2.6, 4.2] },
    { w: 40, bogen: [356, 156, 22, -0.6, 0.9], funken: [300, 148, 18] },
    { w: 200, a: 'helfer', pose: 'k_getroffen', x: 262, y: 160, d: 600, waffe: null }, { a: 'tota', pose: 'k_getroffen', x: 404, y: 156, d: 600, waffe: null },
    { w: 600, a: 'helfer', pose: 'k_knie', spritzer: [262, 154, 24], ton: 'platsch' }, { a: 'tota', pose: 'k_knie', spritzer: [404, 152, 24] }, { a: 'jubei', pose: 'k_fertig', nachbild: false }, { a: 'kanbei', pose: 'k_fertig', nachbild: false },
    { w: 1000, kamera: { c: 330, s: 1.1, y: 0, d: 900 }, text: 'Beide im Fluss. Kanbei hat mit der Scheide geschlagen, nicht mit der Klinge.' },
    { w: 1400, a: 'tota', pose: 'k_laufen', dir: 'r', x: 560, y: 150, d: 1200 }, { a: 'helfer', pose: 'k_laufen', dir: 'l', x: 120, y: 156, d: 1400 },
    { w: 1400, a: 'tota', sicht: false }, { a: 'helfer', sicht: false }, { a: 'jubei', pose: 'stehen' }, { a: 'kanbei', pose: 'stehen', dir: 'l' }, { a: 'genshichi', pose: 'stehen', text: '' },
    { w: 1000 }
  ],
  dauer: 0
};

// =====================================================================================================  Kampf III
// Masuyas Lieferhof, Abenddämmerung. Die Schalenkiste soll zum Speicher am Fluss. Chiyo springt vom Dach.
K.KAEMPFE.k3 = {
  hg: 'masuyaHof', breite: 448, kamera: 32, figurTon: 'abend', boden: 190,
  staubFarben: ['#80583b', '#a0754f', '#5e3f2b'],
  akteure: {
    traeger2: { x: 150, y: 180, dir: 'r', pose: 'k_laufen', sp: 'traeger2' },
    traeger3: { x: 124, y: 182, dir: 'r', pose: 'k_laufen', sp: 'traeger3' },
    wache: { x: 330, y: 186, dir: 'l', pose: 'k_atmen', waffe: 'saya' },
    helfer: { x: 100, y: 196, dir: 'r', pose: 'k_laufen', waffe: 'stock' },
    jubei: { x: 40, y: 190, dir: 'r', pose: 'k_laufen' },
    chiyo: { x: 372, y: 180, dir: 'l', pose: 'k_atmen', sicht: false, waffe: 'tanto' }
  },
  dinge: [{ id: 'kasten', art: 'kasten', x: 136, y: 181, folgt: 'traeger2', fx: -13, fy: 28 }],
  umgebung: function (dt, t, teile) { if (Math.random() < dt / 120) teile.push({ x: 300 + Math.random() * 140, y: 50 + Math.random() * 40, vx: -16 - Math.random() * 12, vy: 18 + Math.random() * 12, reib: 1, l: 5000, c: ['#ad4f25', '#cc6f34', '#b8412a', '#c49f3a'][Math.floor(Math.random() * 4)], w: 2 }); },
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
    { w: 300, a: 'helfer', pose: 'k_schlag', ton: 'whoosh', bogen: [246, 150, 22, -1.6, 0.3], bogenFarbe: '#c2ab8f' },
    { w: 120, a: 'chiyo', pose: 'k_parade', x: 252, y: 196, d: 120, blend: 60, ton: 'schwert', funken: [246, 148, 18], blitz: 0.6, stopp: 140 }, { text: 'Chiyo fängt den Knüppel mit dem Kurzschwert ab.' },
    { w: 400, a: 'chiyo', pose: 'k_tritt', ton: 'schlag' }, { a: 'helfer', pose: 'k_getroffen', x: 214, d: 300, staub: true },
    { w: 500, a: 'wache', pose: 'k_laufen', dir: 'l', x: 300, y: 192, d: 400 }, { w: 400, a: 'wache', pose: 'k_ausfall', ton: 'zisch' },
    { w: 120, a: 'jubei', pose: 'k_tritt', blend: 60, ton: 'schlag', wackel: 4, stopp: 120 }, { a: 'wache', pose: 'k_taumel', x: 322, d: 260 }, { ding: 'kasten', fx: 4, fy: 22 },
    { w: 400, a: 'jubei', pose: 'k_fangen' }, { ding: 'kasten', fx: 12, fy: 18 },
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
  staubFarben: ['#8d8a8e', '#6f6c72', '#aeaaa8'],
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
    { w: 40, bogen: [144, 156, 24, -0.4, 0.5], stopp: 400, wackel: 7 },
    { w: 140, zeitlupe: [0.25, 3200], kamera: { x: -60, s: 1.4, y: 14, d: 1200 } },
    { w: 600, text: 'Beide stehen. Dann nur noch Regen.', a: 'gonza', nachbild: false }, { a: 'jubei', nachbild: false },
    { w: 1500, a: 'gonza', waffe: null, pose: 'k_getroffen', blend: 400 }, { ding: 'schwert', sicht: true, dx: 214, dy: 172, rot: -0.6, flug: { x: 248, y: 186, h: 70, d: 1700, dreh: 13, staub: true }, ton: 'klirr' },
    { w: 1700, ding: 'schwert', rot: -1.25, staub: [248, 186, 8] },
    { w: 300, a: 'gonza', pose: 'k_knie', ton: 'fall', staub: [196, 196, 12] },
    { w: 700, a: 'jubei', pose: 'k_fertig', blend: 500, text: 'Gonzas Klinge steckt im Kies. Er sinkt auf die Knie.' },
    { w: 900, a: 'kanbei', pose: 'k_laufen', x: 214, y: 196, d: 700, staub: true },
    { w: 700, a: 'kanbei', pose: 'k_fangen', dir: 'l', text: 'Kanbei drückt Gonza in den Kies. „Nicht in diesem Hof.“' },
    { w: 1200, kamera: { x: 0, s: 1, y: 0, d: 1400 }, a: 'jubei', pose: 'stehen', waffe: null }, { a: 'nui', pose: 'stehen' },
    { w: 1500, text: 'Dann ist es still. Niemand rührt sich.' },
    { w: 1800, text: '' }
  ],
  dauer: 0
};
// Dauer aus der Choreografie berechnen
Object.keys(K.KAEMPFE).forEach(function (k) { const d = K.KAEMPFE[k]; if (d.dauer) return; let t = 0; d.schritte.forEach(function (s) { if (s.t !== undefined) t = s.t; else t += (s.w || 0); }); d.dauer = t + 300; });
})(K);
