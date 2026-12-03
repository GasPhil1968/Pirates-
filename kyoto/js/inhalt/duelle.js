/* duelle.js — die vier Kämpfe zum Selbstkämpfen. Gleiche Bühnen und Figuren wie die Filmfassung in kaempfe.js;
   hier stehen nur Auftritt, Gegner (Haltung, Tempo, Angriffsmuster) und das Finale. Das Ergebnis ändert die
   Geschichte nicht, aber Entscheidungen der Geschichte ändern die Kämpfe: Wer Tōta in Akt I laufen lässt,
   muss am Kamo nicht noch einmal gegen ihn kämpfen. */
(function (K) {
'use strict';
const KF = K.KAEMPFE;
function gibt(id) { return KF[id] && KF[id].akteure; }

// ---------------------------------------------------------------- I · Brandhof, Tag – Tōtas Messer gegen die Schwertscheide
if (gibt('k1')) KF.k1.duell = {
  jx: 300, gx: 338, haltung: 6, jKlang: 'holz',
  intro: [
    { w: 0, a: 'jubei', waffe: 'saya', pose: 'k_bereit', x: 300, y: 194, dir: 'r', kamera: { c: 318, s: 1.3, y: 0, d: 900 }, text: 'Ein Mann kommt über den Hof. Er hat ein Messer.' },
    { w: 0, a: 'nui', x: 258, y: 198, d: 600, pose: 'gehen', dir: 'l' },
    { w: 0, a: 'tota', sicht: true, x: 430, y: 194, dir: 'l', pose: 'k_laufen', waffe: 'tanto' },
    { w: 80, a: 'tota', x: 338, d: 760, staub: true },
    { w: 620, a: 'nui', pose: 'stehen', dir: 'r' },
    { w: 200, a: 'tota', pose: 'k_bereit' },
    { w: 300, text: 'Jūbei lässt das Schwert in der Scheide. Er liest die Schultern, nicht die Klinge.' },
    { w: 1900, text: '' }
  ],
  gegner: [{
    a: 'tota', name: 'Tōta', haltung: 6, tell: 1080, klinge: true, lehre: true,
    folge: ['hoch', 'tief', 'stoss', 'finte'], muster: { hoch: 3, tief: 2, stoss: 3, finte: 1 },
    ab: [{ w: 0, a: 'tota', pose: 'k_knie', ton: 'fall' }]
  }],
  finale: [
    { w: 0, zeitlupe: [0.35, 700], a: 'jubei', pose: 'k_rueckhand', text: 'Ein Schlag aufs Handgelenk. Das Messer wirbelt davon.' },
    { w: 260, ton: 'holz', staub: [338, 194, 8] },
    { w: 1500, text: 'Ringsum gehen die Läden auf. Tōta kniet im Staub.' },
    { w: 2000, text: '' }
  ]
};

// ---------------------------------------------------------------- II · Kamo-Ufer, Nacht – Schatten um Genshichi
if (gibt('k2')) KF.k2.duell = {
  jx: 300, gx: 336, haltung: 6, jKlang: 'holz',
  intro: function (S) {
    const l = [
      { w: 0, a: 'jubei', waffe: 'saya', pose: 'k_bereit', x: 300, y: 190, dir: 'r', kamera: { c: 318, s: 1.25, y: 0, d: 900 }, text: 'Am Kamo, nachts. Schritte im Kies, wo keine sein sollten.' },
      { w: 0, a: 'genshichi', x: 262, y: 192, pose: 'stehen', dir: 'r' },
      { w: 700, a: 'shinobi2', sicht: true, x: 430, y: 192, dir: 'l', pose: 'k_laufen' },
      { w: 60, a: 'shinobi2', x: 336, d: 620, staub: true },
      { w: 660, a: 'shinobi2', pose: 'k_bereit', text: 'Ein Schatten mit einer kurzen Klinge. Er wirft, bevor er schneidet.' },
      { w: 1700, text: '' }
    ];
    if (S.flags.wegTota === 'jin') l.push({ w: 200, text: 'Weiter hinten steht Tōta zwischen den Booten. Er rührt sich nicht. Dann ist er fort.' }, { w: 2100, text: '' });
    return l;
  },
  gegner: [
    { a: 'shinobi2', name: 'Shinobi', haltung: 4, tell: 920, klinge: true, folge: ['wurf'], muster: { stoss: 3, wurf: 2, tief: 2, finte: 1 },
      ab: [{ w: 0, a: 'shinobi2', pose: 'k_getroffen' }, { w: 200, rauch: [336, 186, 26], ton: 'zisch' }, { w: 120, a: 'shinobi2', sicht: false }] },
    { a: 'tota', name: 'Tōta', haltung: 4, tell: 1000, klinge: true, wenn: function (S) { return S.flags.wegTota !== 'jin'; }, muster: { hoch: 3, stoss: 2, tief: 2, finte: 2 },
      auftritt: [{ w: 0, a: 'tota', sicht: true, x: 440, y: 192, dir: 'l', pose: 'k_laufen' }, { w: 60, a: 'tota', x: 336, d: 700, staub: true }, { w: 720, a: 'tota', pose: 'k_bereit', text: 'Tōta. Diesmal hält er das Messer fester.' }, { w: 1300, text: '' }],
      ab: [{ w: 0, a: 'tota', pose: 'k_knie', ton: 'fall' }, { w: 600, a: 'tota', pose: 'k_laufen', dir: 'r', x: 600, d: 1200 }] },
    { a: 'shinobi1', name: 'Shinobi mit Langschwert', haltung: 5, tell: 840, klinge: true, wucht: 1, folge: ['finte', 'hoch'], muster: { hoch: 3, stoss: 2, finte: 3, tief: 1 },
      auftritt: [{ w: 0, a: 'shinobi1', sicht: true, x: 450, y: 192, dir: 'l', pose: 'k_laufen' }, { w: 60, a: 'shinobi1', x: 336, d: 640, staub: true }, { w: 680, a: 'shinobi1', pose: 'k_bereit', ton: 'schwert', text: 'Der zweite trägt ein Langschwert. Er täuscht gern an.' }, { w: 1400, text: '' }],
      ab: [{ w: 0, a: 'shinobi1', pose: 'k_knie', ton: 'fall' }] }
  ],
  finale: [
    { w: 0, a: 'kanbei', sicht: true, x: 610, y: 192, pose: 'k_laufen', dir: 'l', text: 'Laufschritte über den Kies. Ein Samurai mit gezogenem Schwert: Hayashi Kanbei.' },
    { w: 60, a: 'kanbei', x: 392, d: 1000, staub: true },
    { w: 1050, a: 'kanbei', pose: 'k_bereit' },
    { w: 250, rauch: [336, 186, 30], ton: 'zisch' }, { w: 120, a: 'shinobi1', sicht: false },
    { w: 900, text: 'Wo der Schatten kniete, ist nur noch Rauch.' },
    { w: 2000, text: '' }
  ]
};

// ---------------------------------------------------------------- III · Masuyas Lieferhof, Abenddämmerung – die Kiste
if (gibt('k3')) KF.k3.duell = {
  jx: 220, gx: 186, haltung: 6, jKlang: 'holz',
  intro: [
    { w: 0, a: 'jubei', waffe: 'saya', x: 220, y: 190, dir: 'l', pose: 'k_bereit', kamera: { c: 204, s: 1.25, y: 0, d: 900 }, text: 'Masuyas Leute wollen die Schalenkiste hinausschaffen. Jūbei steht im Weg.' },
    { w: 0, a: 'helfer', x: 120, y: 190, dir: 'r', pose: 'k_laufen' },
    { w: 60, a: 'helfer', x: 186, d: 640, staub: true },
    { w: 680, a: 'helfer', pose: 'k_bereit', text: 'Ein Knecht mit einem Stock. Er fegt nach den Beinen.' },
    { w: 1600, text: '' }
  ],
  gegner: [
    { a: 'helfer', name: 'Knecht', haltung: 4, tell: 1000, klinge: false, klang: 'holz', folge: ['tief'], muster: { tief: 3, hoch: 2, stoss: 1 },
      ab: [{ w: 0, a: 'helfer', pose: 'k_knie', ton: 'fall' }, { w: 500, a: 'helfer', pose: 'k_laufen', dir: 'l', x: 30, d: 1100 }] },
    { a: 'wache', name: 'Masuyas Wächter', haltung: 4, tell: 920, klinge: false, klang: 'holz', muster: { hoch: 3, stoss: 2, finte: 2 },
      auftritt: [{ w: 0, a: 'wache', x: 120, y: 190, dir: 'r', pose: 'k_laufen' }, { w: 60, a: 'wache', x: 186, d: 560, staub: true }, { w: 600, a: 'wache', pose: 'k_bereit', text: 'Der Wächter zieht nicht. Er schlägt mit der Scheide, wie Jūbei.' }, { w: 1400, text: '' }],
      ab: [{ w: 0, a: 'wache', pose: 'k_knie', ton: 'fall' }] },
    { a: 'shinobi3', name: 'Shinobi vom Dach', haltung: 5, tell: 840, klinge: true, folge: ['wurf', 'finte'], muster: { stoss: 2, wurf: 2, hoch: 2, finte: 2 },
      auftritt: [{ w: 0, a: 'shinobi3', sicht: true, x: 186, y: 190, dir: 'r', pose: 'k_sprung', sprung: [34, 560], ton: 'whoosh', text: 'Vom Dach springt ein Schatten.' }, { w: 600, a: 'shinobi3', pose: 'k_bereit' }, { w: 1100, text: '' }],
      ab: [{ w: 0, a: 'shinobi3', pose: 'k_knie', ton: 'fall' }] }
  ],
  finale: [
    { w: 0, a: 'chiyo', sicht: true, x: 330, y: 188, dir: 'l', pose: 'k_laufen', text: 'Chiyo. Sie hat die ganze Zeit vom Tor aus zugesehen.' },
    { w: 60, a: 'chiyo', x: 236, d: 720, staub: true },
    { w: 760, a: 'chiyo', pose: 'k_bereit' },
    { w: 200, rauch: [186, 184, 28], ton: 'zisch' }, { w: 120, a: 'shinobi3', sicht: false },
    { w: 900, text: 'Gegen eine Botin und einen Rōnin kämpft man nicht für eine Kiste, die einem nicht gehört.' },
    { w: 2400, text: '' }
  ]
};

// ---------------------------------------------------------------- IV · Innerer Hof, Regen – Gonza
if (gibt('k4')) KF.k4.duell = {
  jx: 174, gx: 138, haltung: 6, jSchlag: 'k_iai', jKlang: 'klirr',
  intro: [
    { w: 0, a: 'jubei', x: 174, y: 198, dir: 'l', pose: 'k_bereit', kamera: { c: 168, s: 1.35, y: 0, d: 1000 }, text: 'Gonza zieht. Sein Ziel ist der Träger hinter Jūbei.' },
    { w: 0, a: 'gonza', pose: 'k_laufen', dir: 'r' },
    { w: 60, a: 'gonza', x: 138, y: 198, d: 720, staub: true },
    { w: 760, a: 'gonza', pose: 'k_bereit' },
    { w: 300, ton: 'schwert', text: 'Zum ersten Mal seit dem Tag, an dem er sein Amt verlor, zieht Jūbei die Klinge.' },
    { w: 2300, text: '' }
  ],
  gegner: [{
    a: 'gonza', name: 'Gonza', haltung: 6, tell: 760, klinge: true, wucht: 1, folge: ['finte', 'hoch'], muster: { hoch: 3, stoss: 2, finte: 3, tief: 1 },
    ab: [{ w: 0, a: 'gonza', pose: 'k_getroffen' }]
  }],
  finale: [
    { w: 0, zeitlupe: [0.3, 900], a: 'jubei', pose: 'k_iai', text: 'Eine einzige Parade. Dann Stille.' },
    { w: 500, a: 'gonza', pose: 'k_knie', ton: 'fall' },
    { w: 1600, text: 'Jūbeis Klinge steht eine Handbreit vor Gonzas Kehle. Er senkt sie. Der Regen hört nicht auf.' },
    { w: 2700, text: '' }
  ]
};
})(K);
