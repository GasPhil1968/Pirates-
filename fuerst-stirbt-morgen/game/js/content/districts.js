/* districts.js — Die Viertel von Mizuhara. Jedes hat eigene Farbtemperatur, eigenes Wetter, eigene Geräusche,
   eigenes Leben im Hintergrund. Die Tageszeit folgt dem Akt. Die Welt bleibt dabei dieselbe Stadt. */
(function (FS) {
'use strict';
// Farbstimmung: lift = Schattenfarbe (wird in dunkle Töne gemischt), gain = Lichtfarbe, sat = Sättigung, con = Kontrast
const D = FS.DISTRICTS = {
  gegenwart: { name: 'Gegenwart', grade: { lift: [10, 12, 18], gain: [0.96, 0.98, 1.02], sat: 0.78, con: 1.04 }, scape: ['tropfen', 'uhr'], dust: true },
  burg: { name: 'Burgbezirk', grade: { lift: [12, 12, 20], gain: [1.0, 0.98, 0.96], sat: 0.86, con: 1.08 }, scape: ['kraehe', 'banner', 'schritte'], birds: true },
  samurai: { name: 'Samuraiviertel', grade: { lift: [8, 14, 12], gain: [0.98, 1.0, 0.95], sat: 0.84, con: 1.03 }, scape: ['shishi', 'vogel', 'furin'], dust: true },
  haendler: { name: 'Händlerviertel', grade: { lift: [16, 11, 8], gain: [1.04, 0.99, 0.9], sat: 0.92, con: 1.02 }, scape: ['ruf', 'geta', 'abakus'], dust: true },
  theater: { name: 'Theatergasse', grade: { lift: [18, 8, 12], gain: [1.05, 0.96, 0.9], sat: 0.95, con: 1.06 }, scape: ['shamisen', 'trommel', 'lachen'], dust: true },
  handwerk: { name: 'Handwerkergasse', grade: { lift: [14, 10, 6], gain: [1.03, 0.98, 0.88], sat: 0.88, con: 1.05 }, scape: ['meissel', 'hammer', 'saege'], dust: true },
  fluss: { name: 'Flussufer', grade: { lift: [6, 14, 18], gain: [0.94, 1.0, 1.02], sat: 0.82, con: 1.0 }, scape: ['wasser', 'ruder', 'reiher'], mist: true, birds: true, flies: true },
  tor: { name: 'Altes Burgtor', grade: { lift: [12, 12, 16], gain: [0.98, 0.98, 0.98], sat: 0.8, con: 1.08 }, scape: ['wind', 'tempel', 'kraehe'], leaves: true, birds: true },
  karte: { name: 'Mizuhara', grade: null, scape: [] }
};
const ROOM = { laden: 'gegenwart', buehne: 'burg', duellhof: 'burg', galerie: 'burg', archiv: 'burg', schreibstube: 'burg', kueche: 'samurai', papier: 'haendler', garderobe: 'theater', werkstatt: 'handwerk', steg: 'fluss', faehre: 'fluss', hof: 'fluss', tor: 'tor', karte: 'karte', zeugensicht: 'burg', maskenah: 'gegenwart', spalt1: 'burg', spalt2: 'burg' };
const OUT = { buehne: 1, duellhof: 1, steg: 1, hof: 1, tor: 1 };
// Tageszeit je Akt (einzelne Räume weichen ab)
const TIME = { 1: 'Abend', 2: 'Morgen', 3: 'Mittag', 4: 'Nacht', 5: 'Morgengrauen', 6: 'Morgen' };
const TGRADE = {
  Morgen: { lift: [6, 4, 10], gain: [1.04, 1.0, 0.92], sat: 0.95 },
  Mittag: { lift: [2, 2, 2], gain: [1.02, 1.01, 0.98], sat: 1.0 },
  Abend: { lift: [12, 2, 14], gain: [1.08, 0.94, 0.82], sat: 0.95 },
  Nacht: { lift: [0, 4, 16], gain: [0.86, 0.92, 1.06], sat: 0.7 },
  Morgengrauen: { lift: [14, 4, 18], gain: [1.02, 0.92, 0.96], sat: 0.85 },
  Gegenwart: { lift: [0, 0, 0], gain: [1, 1, 1], sat: 1 }
};
const WEATHER = {
  gegenwart: function () { return 'regen-innen'; },
  fluss: function (t) { return t === 'Nacht' ? 'nebel-nacht' : (t === 'Morgen' || t === 'Morgengrauen' ? 'nebel' : 'dunst'); },
  tor: function (t) { return t === 'Morgengrauen' ? 'nebel' : 'wind'; },
  burg: function (t) { return t === 'Nacht' ? 'still' : 'wind'; }
};
FS.DISTRICT = function (id, G) {
  const k = ROOM[id] || 'burg', d = D[k];
  let time = TIME[(G && G.act) || 1];
  if (id === 'laden') time = (G && G.act === 4) ? 'Nacht' : 'Gegenwart';
  if (id === 'galerie' || id === 'archiv') time = 'Nacht';
  if (id === 'maskenah') time = 'Gegenwart';
  const sub = id === 'laden' ? (G && G.act === 4 ? 'Gegenwart · Nacht, Regen' : 'Gegenwart · Regen') : (k === 'karte' ? 'Burgstadt am Fluss' : d.name + ' · ' + time);
  const wf = WEATHER[k]; const weather = OUT[id] ? (wf ? wf(time) : 'still') : (k === 'gegenwart' ? 'regen-innen' : 'innen');
  return { key: k, name: d.name, time: time, sub: sub, out: !!OUT[id], card: k !== 'karte' && !/^spalt|maskenah|zeugensicht/.test(id), grade: d.grade, tgrade: TGRADE[time], weather: weather, scape: (d.scape || []).concat(time === 'Nacht' ? ['grille'] : []), birds: d.birds && OUT[id] && time !== 'Nacht', mist: d.mist || (time === 'Morgengrauen' && OUT[id]), flies: d.flies && time === 'Nacht', leaves: d.leaves && OUT[id], dust: d.dust && !OUT[id] };
};
})(FS);
// Statisten mit eigener Garderobe: Bürger, Bürgerin, Lastenträger, Mönch, Fischer
(function (FS) {
'use strict';
function variant(id, base, o) { const b = FS.CAST[base]; if (!b) return; const c = Object.assign({}, b, { id: id, name: o.name }); ['top', 'low', 'sash', 'inner', 'hair', 'skin'].forEach(function (k) { if (o[k]) c[k] = FS.R(o[k]); }); if (o.H) c.H = o.H; if (o.extras) c.extras = o.extras; FS.CAST[id] = c; }
variant('buerger', 'matsuzo', { name: 'Bürger', top: 'b1 b2 b3 b4 b5', low: 'g0 g1 g2 g3 g4', sash: 'k1 k2 g0 g1' });
variant('buergerin', 'ochika', { name: 'Bürgerin', top: 'p1 p2 p3 p4 p5', sash: 'c2 c3 c4 c5' });
variant('traeger', 'matsuzo', { name: 'Lastenträger', top: 'c0 c1 c2 c3 c4', low: 'i0 i1 i2 i3 i4', H: 53 });
variant('moench', 'bunzo', { name: 'Mönch', top: 'g1 g2 g3 g4 g5', low: 'g0 g1 g2 g3', sash: 'k0 k1 k2 g0' });
variant('fischer', 'matsuzo', { name: 'Fischer', top: 't1 t2 t3 t4 t5', low: 'b1 b2 b3 b4 b5' });
})(FS);
