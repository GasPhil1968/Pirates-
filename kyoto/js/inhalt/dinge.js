/* dinge.js — Gegenstände auf dem Tragetuch und ihre Kombinationen. */
(function (K) {
'use strict';
K.dinge({
  krugfuss: { name: 'Fuß eines Wasserkrugs', kurz: 'Krugfuß', akk: 'den Krugfuß', icon: 'krugfuss', nah: 'fundstueck', text: 'Grober Ton, flacher Boden ohne Standring. Ein Wasserkrug für ein paar Kupfermünzen. Kein Stück, das man in einen Kasten legt.' },
  oelscherbe: { name: 'Scherbe einer Ölschale', kurz: 'Ölscherbe', akk: 'die Ölscherbe', icon: 'oelscherbe', nah: 'fundstueck', text: 'Dünner, unglasierter Ton, am Rand verrußt. Eine Lampenschale. Sie lag nicht beim Tisch, sondern drüben am Regal.' },
  beschlag: { name: 'verbogener Kistenbeschlag', kurz: 'Beschlag', akk: 'den Beschlag', icon: 'beschlag', nah: 'fundstueck', text: 'Ein Eckbeschlag aus Eisen, verbogen. Auf der Innenseite ist der Rost hell – dort lag Holz an, das nicht ganz verbrannt ist.' },
  vorschuss: { name: 'Vorschuss (eine Schnur Kupfermünzen)', kurz: 'Vorschuss', akk: 'den Vorschuss', icon: 'vorschuss', text: 'Hundert Kupfermünzen auf einer Schnur. Sōan hat sie selbst gezählt, zweimal, und mir dann noch einen Reisball für unterwegs angeboten.' },
  schadensliste: { name: 'Abschrift der Schadensliste', kurz: 'Schadensliste', akk: 'die Schadensliste', icon: 'schadensliste', ansehen: async function () { await K.UI.nahansicht('schadensliste'); } },
  zeichnungen: { name: 'Nuis Fußzeichnungen (Abschrift)', kurz: 'Zeichnungen', akk: 'die Zeichnungen', icon: 'zeichnung', ansehen: async function () { await K.UI.nahansicht('zeichnungen'); } },
  fetzen: { name: 'Papierfetzen aus Ryōsais Korb', kurz: 'Fetzen', akk: 'die Fetzen', icon: 'fetzen', ansehen: async function () { await K.UI.nahansicht('widerruf'); } },
  widerruf: { name: 'zusammengesetzter Widerrufsentwurf', kurz: 'Widerruf', akk: 'den Widerruf', icon: 'widerruf', ansehen: async function () { await K.UI.nahansicht('widerrufFertig'); } },
  gebuehrenbuch: { name: 'Kiheis Gebührenbuch', kurz: 'Gebührenbuch', akk: 'das Gebührenbuch', icon: 'gebuehrenbuch', text: 'Sieben Pfänder, sieben Gebühren. Eine Spalte „Sicherheit“: Nr. 7, beim Vermittler. Zwei Zeilen weiter unten: „Lackkasten, Bronzespiegel – verloren“. Für die achte Schale steht nichts da. Natürlich nicht.' },
  lohnzettel: { name: 'Matsus Lohnzettel', kurz: 'Lohnzettel', akk: 'den Lohnzettel', icon: 'lohnzettel', ansehen: async function () { await K.UI.nahansicht('lohn'); } },
  einladung: { name: 'Einladung zur Teezusammenkunft', kurz: 'Einladung', akk: 'die Einladung', icon: 'einladung', text: 'Ein gefaltetes Blatt, in Masuyas Haus heute Abend, „für den Gast eines Gastes“. Chiyo hat die Falz so scharf gezogen, dass man sich daran schneiden könnte.' },
  fukusa: { name: 'Seidentuch', kurz: 'Seidentuch', akk: 'das Seidentuch', icon: 'fukusa', text: 'Ein gefaltetes Seidentuch für den Teeraum. Chiyo meint, ohne sehe ich aus wie ein Mann, der Kisten zählt. Sie hat recht.' },
  krug: { name: 'O-Fumis gesprungener Krug', kurz: 'Krug', akk: 'den Krug', icon: 'krug', text: 'Ein billiger Krug mit einem Sprung vom Rand bis zur Schulter. Innen klappert etwas.', ansehen: async function (S) { if (!K.hat('pfandmarken')) { await K.sag('jubei', 'Innen klappert etwas. Ich drehe ihn um.'); K.gib('pfandmarken'); K.beweis('pfandmarken'); await K.sag('jubei', 'Zwei Pfandmarken aus Holz. Die Nummern stehen auch in Kiheis Buch – mit dem Vermerk „verloren“.'); } else await K.sag('jubei', 'Ein billiger Krug mit einem Sprung. O-Fumi hat ihn gehütet wie eine Mino-Schale.'); } },
  pfandmarken: { name: 'zwei Pfandmarken', kurz: 'Pfandmarken', akk: 'die Pfandmarken', icon: 'pfandmarken', text: 'Zwei Holzmarken, wie Kihei sie an Pfänder bindet. Lackkasten und Bronzespiegel. In seinem Buch: „verloren“.' },
  plektron: { name: 'Plektrumstreifen aus Horn', kurz: 'Plektrum', akk: 'das Plektrum', icon: 'plektron', text: 'Ein dünner Hornstreifen, abgegriffen. Ein Ersatzstück für ein Biwa-Plektrum.' },
  schale8: { name: 'Kasten mit der achten Schale', kurz: 'Achte Schale', akk: 'den Kasten', icon: 'schale8', text: 'Der Holzkasten mit Schale Nr. 8. Die Ältesten der Nachbarschaft haben ihn versiegelt. Ich trage ihn, weil sonst jeder meint, er hätte ihn tragen sollen.', nah: 'fussAchteAnsicht' },
  ersatzschale: { name: 'schlichte Reisschale', kurz: 'Reisschale', akk: 'die Reisschale', icon: 'tusche', text: 'Eine einfache Reisschale aus O-Fumis Laden. Sie gleicht der zerbrochenen bei Yanagiya fast aufs Haar.' }
});
// Ersatzschale braucht ein eigenes Symbol
K.IKON.tusche = K.IKON.tusche;
K.kombis({
  'krugfuss+zeichnungen': async function () { await K.sag('jubei', 'Kein Standring, nichts. Mit keiner der acht Zeichnungen verwandt.'); },
  'beschlag+zeichnungen': async function () { await K.sag('jubei', 'Ein Kistenbeschlag ist keine Schale. Er gehört zum Arbeitstisch, nicht auf Nuis Blätter.'); },
  'fetzen+widerruf': async function () { await K.sag('jubei', 'Die Fetzen sind schon zusammengesetzt.'); },
  'pfandmarken+gebuehrenbuch': async function () { K.beweis('gonrokuUnterschlug'); await K.sag('jubei', 'Die Nummern stehen im Buch, mit „verloren“. Wer sie hat, hat die Pfänder nicht verloren, sondern genommen.'); },
  'krug+pfandmarken': async function () { await K.sag('jubei', 'Die Marken lagen im Krug. Mehr Geheimnis hat er nicht.'); }
});
})(K);
