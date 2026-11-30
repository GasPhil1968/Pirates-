/* besetzung.js — Erscheinung aller Figuren. Status und Arbeit erkennt man an Schnitt, Material, Abnutzung und Haltung. */
(function (K) {
'use strict';
const B = {
  // Spielfigur: verwaschenes Indigo, abgetragene aschbraune Hakama, zwei Schwerter, herausgewachsene Stirn mit gebundenem Schopf, Bartstoppeln
  jubei: { name: 'Jūbei', haut: 's3', haar: 'i2', frisur: 'chasen', bart: true, kleid: 'hakama', farbe: 'n3', hakama: 'w2', obi: 'w1', schwerter: 2, kragen: 'g5', schuh: 'waraji', gross: 1.03, breite: 1.05 },
  // Verwalter Sōan: Eboshi, Dōbuku in gedecktem Teebraun über grauer Hakama, ruhige Haltung
  soan: { name: 'Sōan', haut: 's4', haar: 'g4', frisur: 'eboshi', kappe: 'i1', kleid: 'hakama', farbe: 'g2', hakama: 'g1', ueber: 'dobuku', ueberFarbe: 't1', obi: 'i2', schwerter: 1, schuh: 'tabi', gross: 1.0, breite: 1.0, alt: true },
  // Nui: grauviolettes Kosode mit kleinen Punkten, Tuscheflecken, langes, tief gebundenes Haar, trägt die Zeichenrolle
  nui: { name: 'Nui', frau: true, haut: 's4', haar: 'i1', frisur: 'frau', kleid: 'lang', farbe: 'p1', muster: 'punkte', musterFarbe: 'p2', obi: 'g1', kragen: 'g6', schuh: 'waraji', gross: 0.93, breite: 0.92, bueste: 0.5, haelt: 'rolle' },
  // O-Fumi: kräftig, gestreiftes Arbeits-Kosode, Kopftuch, Schürze
  ofumi: { name: 'O-Fumi', frau: true, haut: 's3', haar: 'i2', frisur: 'tuch', kappe: 'n4', kleid: 'lang', farbe: 'c2', muster: 'streifen', musterFarbe: 'c1', obi: 'n2', schuerze: 'n3', schuh: 'waraji', gross: 0.95, breite: 1.28, bueste: 1.6 },
  // Chiyo: Botin. Kurzes, hochgebundenes Kosode in Teebraun, Beinwickel, Stirnband, Bündel auf dem Rücken
  chiyo: { name: 'Chiyo', frau: true, haut: 's3', haar: 'i1', frisur: 'chiyo', kappe: 'n2', kleid: 'kurz', farbe: 't1', obi: 'n2', bein: 'n2', schuh: 'waraji', gross: 0.94, breite: 0.9, bueste: 0.6, traegt: 'buendel', buendelFarbe: 'n4' },
  // Genshichi: blinder Lautenspieler, geschorener Kopf, dunkles Mönchsgewand, Biwa auf dem Rücken, Stab
  genshichi: { name: 'Genshichi', haut: 's2', haar: 'i2', frisur: 'kahl', kleid: 'koromo', farbe: 'g0', obi: 'i2', kragen: 'g4', schuh: 'waraji', blind: true, traegt: 'biwa', haelt: 'stab', gross: 0.97, alt: true },
  // Kihei: Lagerhalter, untersetzt, braunes Kosode, Schürze, Kassenbuch
  kihei: { name: 'Kihei', haut: 's3', haar: 'i2', frisur: 'sakayaki', kleid: 'lang', farbe: 'w3', obi: 'i2', schuerze: 'w1', schuh: 'waraji', breite: 1.25, gross: 0.97, haelt: 'buch' },
  // Matsu: Lehrling, kurzes Kosode, Besen
  matsu: { name: 'Matsu', haut: 's3', haar: 'i1', frisur: 'junge', kleid: 'kurz', farbe: 'n4', obi: 'w2', schuh: 'barfuss', gross: 0.78, breite: 0.85, haelt: 'besen' },
  // Kanbei: Samurai der Residenz, Kataginu in Kieferngrün über Hakama, rasierte Stirn
  kanbei: { name: 'Kanbei', haut: 's3', haar: 'i1', frisur: 'sakayaki', kleid: 'hakama', farbe: 'g5', hakama: 'n2', ueber: 'kataginu', ueberFarbe: 'm2', mon: 'g6', obi: 'i2', schwerter: 2, schuh: 'waraji', gross: 1.02, breite: 1.05 },
  // Gonroku: Träger, kurzes hochgeschürztes Kosode, nackte Beine, Stirnband
  gonroku: { name: 'Gonroku', haut: 's2', haar: 'i1', frisur: 'traeger', kappe: 'g6', kleid: 'kurz', farbe: 'n2', obi: 'w1', schuh: 'waraji', gross: 0.98, breite: 1.08 },
  // Masuya: reicher Händler und Teeliebhaber, geschorener Kopf, Dōbuku in Tee-Olive
  masuya: { name: 'Masuya', haut: 's4', haar: 'g3', frisur: 'kahl', kleid: 'lang', farbe: 'n2', ueber: 'dobuku', ueberFarbe: 't2', obi: 'i2', schuh: 'tabi', breite: 1.1, alt: true },
  // O-Kiku: Küchenfrau der Residenz, Ärmel hochgebunden, Kopftuch
  okiku: { name: 'O-Kiku', frau: true, haut: 's3', haar: 'i2', frisur: 'tuch', kappe: 'g5', kleid: 'lang', farbe: 'n4', muster: 'karo', musterFarbe: 'n3', obi: 'c1', schuerze: 'g5', schuh: 'waraji', gross: 0.92, breite: 1.08, bueste: 1 },
  // Yanagiya: Sakebrauer und Geldverleiher, rund, gutes Tuch
  yanagiya: { name: 'Yanagiya', haut: 's4', haar: 'i2', frisur: 'sakayaki', kleid: 'lang', farbe: 'y1', obi: 'i2', schuh: 'tabi', breite: 1.32, gross: 0.98 },
  // Witwe O-Sen: schulterlang geschnittenes graues Haar, dunkles Kosode
  osen: { name: 'O-Sen', frau: true, haut: 's4', haar: 'g4', frisur: 'witwe', kleid: 'lang', farbe: 'i3', obi: 'g1', schuh: 'tabi', gross: 0.88, breite: 0.95, alt: true },
  // Sumiya: Holzkohlenhändler, rußig
  sumiya: { name: 'Sumiya', haut: 's2', haar: 'i1', frisur: 'traeger', kappe: 'g2', kleid: 'kurz', farbe: 'g0', obi: 'w1', schuerze: 'i2', schuh: 'waraji', breite: 1.15 },
  // O-Rin: Dienerin bei Masuya
  orin: { name: 'O-Rin', frau: true, haut: 's4', haar: 'i1', frisur: 'frau', kleid: 'lang', farbe: 'm2', muster: 'punkte', musterFarbe: 'm3', obi: 'c2', schuh: 'tabi', gross: 0.9, breite: 0.95, bueste: 0.8 },
  // Tōta: angeheuerter Schläger
  tota: { name: 'Tōta', haut: 's2', haar: 'i1', frisur: 'zottel', kleid: 'kurz', farbe: 'w1', obi: 'r1', bein: 'w2', schuh: 'waraji', messer: true, gross: 1.02, breite: 1.1, waffe: 'tanto' },
  // Gonza: Gefolgsmann Sōans
  gonza: { name: 'Gonza', haut: 's3', haar: 'i1', frisur: 'sakayaki', kleid: 'hakama', farbe: 'g1', hakama: 'i3', ueber: 'kataginu', ueberFarbe: 'i2', mon: 'g5', obi: 'i2', schwerter: 2, schuh: 'waraji', gross: 1.05, breite: 1.12, waffe: 'katana' },
  // Nebenfiguren
  faechermacherin: { name: 'Fächerhändlerin', frau: true, haut: 's4', haar: 'i1', frisur: 'tuch', kappe: 'r4', kleid: 'lang', farbe: 'n5', muster: 'punkte', musterFarbe: 'g6', obi: 'r2', schuh: 'waraji', gross: 0.9, bueste: 0.8 },
  kunde: { name: 'Kunde', haut: 's3', haar: 'i2', frisur: 'chasen', kleid: 'kurz', farbe: 'c3', obi: 'w1', bein: 'g2', schuh: 'waraji' },
  torknecht: { name: 'Torknecht', haut: 's2', haar: 'i1', frisur: 'traeger', kappe: 'n4', kleid: 'kurz', farbe: 'w2', obi: 'w0', schuh: 'waraji', gross: 0.98 },
  magd: { name: 'Küchenmagd', frau: true, haut: 's3', haar: 'i1', frisur: 'tuch', kappe: 'g6', kleid: 'lang', farbe: 'c3', obi: 'n2', schuerze: 'g5', schuh: 'waraji', gross: 0.88, breite: 1.0 },
  traeger2: { name: 'Träger', haut: 's2', haar: 'i1', frisur: 'traeger', kappe: 'n5', kleid: 'kurz', farbe: 'c1', obi: 'w1', schuh: 'waraji', breite: 1.05, haelt: 'stange' },
  traeger3: { name: 'Träger', haut: 's1', haar: 'i2', frisur: 'traeger', kappe: 'g5', kleid: 'kurz', farbe: 'n3', obi: 'w0', schuh: 'waraji' },
  passantin: { name: 'Passantin', frau: true, haut: 's4', haar: 'i1', frisur: 'frau', kleid: 'lang', farbe: 'r2', muster: 'streifen', musterFarbe: 'r1', obi: 'g5', schuh: 'waraji', gross: 0.9, hut: 'kasa', kasaFarbe: 'c4' },
  moench: { name: 'Mönch', haut: 's3', haar: 'i1', frisur: 'kahl', kleid: 'koromo', farbe: 'i3', obi: 'i1', schuh: 'waraji', hut: 'kasa', kasaFarbe: 'c3' },
  wache: { name: 'Wache', haut: 's3', haar: 'i1', frisur: 'sakayaki', kleid: 'hakama', farbe: 'n4', hakama: 'g1', obi: 'i2', schwerter: 2, schuh: 'waraji' },
  helfer: { name: 'Gehilfe', haut: 's3', haar: 'i1', frisur: 'zottel', kleid: 'kurz', farbe: 'g1', obi: 'w2', bein: 'g2', schuh: 'waraji', waffe: 'stock' },
  gast: { name: 'Gast', haut: 's4', haar: 'g4', frisur: 'kahl', kleid: 'lang', farbe: 'g1', ueber: 'dobuku', ueberFarbe: 'p0', obi: 'i2', schuh: 'tabi', alt: true },
  shinobi1: { name: 'Shinobi', haut: 's2', haar: 'i1', frisur: 'vermummt', kappe: 'n1', kleid: 'kurz', farbe: 'n1', obi: 'i2', bein: 'n1', schuh: 'tabi', gross: 0.98, breite: 0.95, waffe: 'katana', schwerter: 1 },
  shinobi2: { name: 'Shinobi', haut: 's2', haar: 'i1', frisur: 'vermummt', kappe: 'g0', kleid: 'kurz', farbe: 'g0', obi: 'i1', bein: 'g0', schuh: 'tabi', gross: 0.95, breite: 0.92, waffe: 'tanto' },
  shinobi3: { name: 'Shinobi', haut: 's3', haar: 'i1', frisur: 'vermummt', kappe: 't0', kleid: 'kurz', farbe: 't0', obi: 'i2', bein: 't0', schuh: 'tabi', gross: 1.0, breite: 1.0, waffe: 'katana', schwerter: 1 },
  soanWeiss: { name: 'Sōan', haut: 's4', haar: 'g4', frisur: 'chasen', kleid: 'lang', farbe: 'g6', obi: 'g5', kragen: 'g6', schuh: 'tabi', alt: true },
  beamter: { name: 'Beamter', haut: 's4', haar: 'i2', frisur: 'eboshi', kappe: 'i1', kleid: 'hakama', farbe: 'g5', hakama: 'p1', ueber: 'kataginu', ueberFarbe: 'p0', obi: 'i2', schwerter: 2, schuh: 'tabi' },
  fuyuno: { name: 'Herr Fuyuno', haut: 's5', haar: 'i1', frisur: 'eboshi', kappe: 'i0', kleid: 'hakama', farbe: 'g6', hakama: 'v1', ueber: 'dobuku', ueberFarbe: 'n1', obi: 'g6', schuh: 'tabi', gross: 0.98 }
};
Object.keys(B).forEach(function (k) { B[k].id = k; });
K.BES = B;
})(K);
