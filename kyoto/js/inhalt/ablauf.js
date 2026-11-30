/* ablauf.js — Aktwechsel, Neues Spiel, Stadtplan. */
(function (K) {
'use strict';
const Akt = K.Akt = K.Akt || {};
const START = {
  1: ['brandhof', 470, 130, 'l'],
  2: ['gasse', 330, 182, 'r'],
  3: ['kamigasse', 520, 186, 'l'],
  4: ['masuyaHof', 400, 182, 'l'],
  5: ['gasse', 300, 186, 'r']
};
const WEG = { 2: ['krugfuss', 'oelscherbe'], 3: ['lohnzettel'], 4: [], 5: ['einladung', 'fukusa'] };
Akt.start = async function (n) {
  K.GS.akt = n;
  (WEG[n] || []).forEach(function (d) { const i = K.GS.inv.indexOf(d); if (i >= 0) K.GS.inv.splice(i, 1); });
  K.UI.tuchAktualisieren();
  K.UI.aufgabenAktualisieren();
  if (n > 1) {
    await K.blende(true, 500);
    await K.UI.aktKarte(n);
    if (Akt.vorspann[n]) await Akt.vorspann[n]();
    const s = START[n];
    await K.betreten(s[0], s[1], s[2], s[3], true);
    await K.blende(false, 500);
    if (Akt.nachspann[n]) await Akt.nachspann[n]();
  }
  K.autoSichern();
};
Akt.vorspann = Akt.vorspann || {}; Akt.nachspann = Akt.nachspann || {};
if (!Akt.betreten) Akt.betreten = async function () { };
K.neuesSpielStarten = async function () {
  K.GS = K.neuesSpiel();
  Object.keys(K.AKT).forEach(function (k) { delete K.AKT[k]; });
  K.Buch.zuruecksetzen();
  K.UI.tuchAktualisieren(); K.UI.aufgabenAktualisieren();
  K.blendeSofort(1);
  await K.betreten('brandhof', 470, 130, 'l', true);
};

// ---------------------------------------------------------------- Stadtplan
const ORTE = [
  { id: 'gasse', name: 'Geschäftsstraße (O-Fumi, Brandhof, Kontor)', x: 150, y: 168, ziel: ['gasse', 584, 182, 'l'], ab: 1 },
  { id: 'nui', name: 'Ryōsais Haus', x: 222, y: 146, ziel: ['studier', 330, 196, 'l'], ab: 2 },
  { id: 'yanagiya', name: 'Yanagiya (Brauerei)', x: 118, y: 140, ziel: ['yanagiya', 60, 186, 'r'], ab: 2 },
  { id: 'aburaya', name: 'Ölhandlung Aburaya', x: 250, y: 186, ziel: ['aburaya', 350, 200, 'l'], ab: 2 },
  { id: 'ufer', name: 'Kamo-Ufer (Sumiya)', x: 310, y: 160, ziel: ['ufer', 560, 186, 'l'], ab: 2 },
  { id: 'kamigasse', name: 'Kamigyō (Residenz Fuyuno, Genshichi)', x: 172, y: 46, ziel: ['kamigasse', 540, 186, 'l'], ab: 3 },
  { id: 'masuya', name: 'Haus Masuya', x: 190, y: 190, ziel: ['masuyaHof', 400, 182, 'l'], ab: 4 }
];
function ortOffen(o) {
  const S = K.GS;
  if (S.akt < o.ab) return false;
  if (o.id === 'yanagiya' || o.id === 'aburaya' || o.id === 'ufer') return S.akt > 2 || K.hatB('ofumiGlaeubiger');
  if (o.id === 'nui') return S.akt >= 2;
  if (o.id === 'masuya') return S.akt >= 4;
  if (o.id === 'kamigasse') return S.akt >= 3;
  return true;
}
K.UI.karte = function () {
  return new Promise(function (res) {
    const box = K.UI.el('div', 'karteFlaeche');
    const cv = K.karteBild(); box.appendChild(cv);
    const raum = K.raumAktuell(); const hier = raum ? raum.id : '';
    let gewaehlt = null;
    const fe = K.UI.fenster('karteF', 'Stadtplan von Kyōto, Herbst 1586', box, { zu: function () { res(gewaehlt); } });
    const leg = K.UI.el('div', 'klein', 'Kamigyō im Norden und Shimogyō im Süden sind zwei getrennte Stadtkerne, verbunden über die Muromachi-Straße. Im Osten der Kamo, im Westen die Baustelle des neuen Palastes.');
    fe.b.appendChild(leg);
    ORTE.forEach(function (o) {
      if (!ortOffen(o)) return;
      const b = K.UI.el('button', 'kOrt' + (o.ziel[0] === hier ? ' hier' : ''), K.esc(o.name));
      b.style.left = (o.x / 384 * 100) + '%'; b.style.top = (o.y / 216 * 100) + '%';
      b.onclick = async function () { gewaehlt = o.id; K.UI.fensterZu(fe.m); if (o.ziel[0] === hier) return; await K.betreten(o.ziel[0], o.ziel[1], o.ziel[2], o.ziel[3]); };
      box.appendChild(b);
    });
  });
};
})(K);
