/* notebook.js — Inhalt von Rens Notizbuch. Alles hängt am Spielstand (Flags, Akt, Beutel) und wächst mit dem Fall:
   Personen werden genauer beschrieben, Vermutungen werden durchgestrichen, Widersprüche werden mit Fäden verbunden.
   Das Buch löst nichts – es ordnet nur, was Ren schon weiß. */
(function (FS) {
'use strict';
const f = function (k) { return function (G) { return !!G.flags[k]; }; };
const any = function () { const ks = Array.prototype.slice.call(arguments); return function (G) { return ks.some(function (k) { return typeof k === 'function' ? k(G) : !!G.flags[k]; }); }; };
const all = function () { const ks = Array.prototype.slice.call(arguments); return function (G) { return ks.every(function (k) { return typeof k === 'function' ? k(G) : !!G.flags[k]; }); }; };
const act = function (n) { return function (G) { return G.act >= n; }; };
const has = function (id) { return function (G) { return G.inv.indexOf(id) >= 0; }; };
const NB = FS.NOTEBOOK = {};

// ------------------------------------------------------------------ Personen
NB.people = [
  { id: 'tada', name: 'Tada-san', role: 'Antiquitätenhändler, Gegenwart', when: function () { return true; }, lines: [
    { t: 'Verkauft mir eine Maske, die er nicht hätte verkaufen sollen. Redet in Sprichwörtern.' },
    { t: '„Aufsetzen nur, wenn keiner hinsieht.“ – Er wusste mehr, als er sagt.', when: f('p0.sagtman') },
    { t: 'Sein Hinterzimmer steht dort, wo einst das Archivgewölbe war. Die Katze sieht alles.', when: f('p4.katzeWeg') }] },
  { id: 'tadamasa', name: 'Tadamasa-sama', role: 'Fürst von Mizuhara', when: f('p0.gereist'), lines: [
    { t: 'Probt sein eigenes Begräbnis und beschwert sich über das Weinen.' },
    { t: 'Ist zwischen zwei Proben von der Bahre verschwunden.', when: f('a1.probe2') },
    { t: 'Ging nicht freiwillig – wer „ging“, trug nur seinen Mantel.', when: f('a2.mantel') },
    { t: 'Lebt. Liegt hinter der eisernen Tür im Archivgewölbe.', when: f('a4.planGelesen') },
    { t: 'Ließ sich von Sugino zum Scheintod überreden – ein Köder, sagte man ihm.', when: f('a4.brueder') }] },
  { id: 'sugino', name: 'Sugino-sama', role: 'Kanzler', when: f('p0.gereist'), lines: [
    { t: 'Weint auf der Probe zu laut. Nimmt dem Fürsten beim Umbau den Prunkmantel ab.', when: any('a1.probe1', 'a2.mantel') },
    { t: 'Kauft Mondhase-Papier für seine Schreibstube – auf dem Papier steht der Lieferzettel.', when: f('a2.bestellung') },
    { t: 'Übernahm Kaedes heimliche Reisausgabe – im großen Stil, für die eigene Tasche.', when: f('a2.beweis') },
    { t: 'Hat in der Flutnacht den alten Fürsten und Yasuda-taichō niedergestochen.', when: f('a4.brueder'), mark: true }], cross: null },
  { id: 'daigo', name: 'Daigo', role: 'Hauptmann der Wache – mein alter Freund', when: any('a2.daigoTor', act(3)), lines: [
    { t: 'Reibt sich das Kinn, wenn er lügt. Hat mich am Tor gewarnt.', when: f('a2.daigoTor') },
    { t: 'Fordert mich zum Duell – und bezahlt vorher ein Siegesgedicht auf MICH.', when: f('a3.kassenbuch') },
    { t: 'Ließ im Duell sein Schwert fallen. Mit Absicht.', when: f('a3.absicht') },
    { t: 'Der Maskierte auf der Bühne war Daigo. Sein Ärmelfutter passt.', when: f('a3.futterDaigo'), mark: true },
    { t: 'Sah den Mord in der Flutnacht und schwieg, um mich zu schützen.', when: f('a4.brueder') },
    { t: 'Hat am Tor sein Leben in meine Hand gegeben.', when: f('a5.daigoLos') }] },
  { id: 'kaede', name: 'Kaede', role: 'Rechnungsführerin der Speicher, Witwe', when: act(2), lines: [
    { t: 'Rechnet schneller, als andere lügen. Ihr Abakus klappert, wenn sie nachdenkt.' },
    { t: 'Kauft doppelt so viel Rechenpapier wie nötig – führt sie zwei Bücher?', when: f('a2.bestellung') },
    { t: 'Gab seit zwei Jahren heimlich Reis an Hungernde aus und verbuchte ihn auf Tote.', when: f('a2.beweis') },
    { t: 'Ihr Mann, Yasuda Hyōe, starb in der Flutnacht am Tor – an einer Klinge, nicht an Treibholz.', when: f('a2.beweis') }] },
  { id: 'ayame', name: 'Ayame', role: 'Papierhändlerin, Kōzo-ya', when: any('wasserzeichen', 'a2.bestellung', act(3)), lines: [
    { t: 'Erkennt ihr eigenes Papier am Wasserzeichen. Will Beweise sehen, bevor sie redet.' },
    { t: 'Zeigte mir ihr Bestellbuch: Mondhase-Papier ging an die Schreibstube.', when: f('a2.bestellung') },
    { t: 'Bewegt sich nachts wie ein Schatten. Wir verständigen uns mit Zeichen.', when: f('a4.sig') },
    { t: 'Fand den Plan: Bahre und Reiswagen durchs Tor, bei Sonnenaufgang.', when: f('a4.planGelesen') }] },
  { id: 'kiri', name: 'Kiri', role: 'Maskenschnitzerin', when: any('a2.kiriMaske', 'a2.werkstatt', act(3)), lines: [
    { t: 'Erkennt die Maske als ihre eigene Arbeit – in einer Zeit, in der sie noch neu sein müsste.' },
    { t: 'Braucht gekochten Hautleim und die Reihenfolge der Pflöcke.', when: f('a2.kiriMaske') },
    { t: 'Hat die Maske repariert. Ihr Lehrer: „Eine Maske lügt nur, wenn keiner hinsieht.“', when: f('maskeRepariert') }] },
  { id: 'suzu', name: 'Suzu', role: 'Schauspielerin der Truppe', when: f('p0.gereist'), lines: [
    { t: 'Spielt die Klagefrau. Weiß, wem die Maske gehörte: dem alten Fürsten.' },
    { t: 'Kann Suginos Stimme täuschend echt nachmachen.', when: f('a2.suzuStimme') },
    { t: 'Hat ihr Spielverbot verbrannt und steht auf meiner Seite.', when: f('a3.suzuHilft') }] },
  { id: 'kotaro', name: 'Kotarō', role: 'Laufbursche der Truppe', when: f('a1.probe1'), lines: [
    { t: 'Hat beim Umbau Männer unter der Bühne gesehen.', when: f('a1.probe2') },
    { t: 'Weiß, wer von welchem Platz was sieht.', when: act(2) }] },
  { id: 'bunzo', name: 'Schreiber Bunzō', role: 'Schreibstube des Kanzlers', when: any('a2.bestellung', act(3)), lines: [
    { t: 'Schreibt, was man ihm diktiert. Seine Hand zittert, wenn er lügt.' },
    { t: 'Schrieb die Zettel auf Diktat. Ein möglicher Zeuge.', when: f('a3.bunzoWackelt') },
    { t: 'Ist frei und will aussagen.', when: f('a5.bunzoFrei') }] },
  { id: 'gonsuke', name: 'Herold Gonsuke', role: 'Liest laut, was in seinem Ärmel steckt', when: act(3), lines: [
    { t: 'Liest ungelesen vor. Daigo hat ihm gesagt: egal was.', when: f('a3.duell') }] },
  { id: 'tome', name: 'Tome', role: 'Fährfrau', when: any('pegelGezaehlt', 'a2.schale', act(3)), lines: [
    { t: 'Redet wenig. Stellt mir eine zweite Schale hin.', when: f('a2.schale') },
    { t: 'Zählt den Pegel mit Knoten in einer Schnur. Im Hochwasser fährt keine Fähre – nie.', when: f('pegelGezaehlt') }] },
  { id: 'ochika', name: 'Ochika', role: 'Witwe am Fluss (Hof Haruno)', when: any('a2.vierzig', 'a2.kindReis'), lines: [
    { t: 'Steht als „Witwe des Tōbei“ auf der Liste – bekam einen Sack, nicht vierzig Ballen.', when: f('a2.vierzig') }] },
  { id: 'shinkichi', name: 'Shinkichi', role: 'Torwächter', when: any('a2.daigoTor', act(3)), lines: [
    { t: '„Wer ein Tor einmal verlässt …“ – lässt niemanden durch.' },
    { t: 'Hat mich am Ende durchgelassen.', when: f('a5.durch') }] },
  { id: 'matsuzo', name: 'Matsuzō', role: 'Augenzeuge, Zuschauerplatz eins', when: act(2), lines: [
    { t: 'Schwört, der Fürst sei selbst gegangen.' },
    { t: 'Sah nur den Ärmel mit den Kranichen.', when: f('a2.mantel'), mark: true }] }
];

// ------------------------------------------------------------------ Orte (aus den Räumen, die Ren betreten hat)
NB.places = {
  laden: { n: 'Antiquitäten Tada', d: 'Gegenwart. Regen auf dem Vordach, Staub auf Lack. Hier lag die Maske.', sk: 'shop' },
  buehne: { n: 'Bühne im Burghof', d: 'Wandschirme, eine Bahre, ein Spalt zwischen den Brettern. Von hier verschwand der Fürst.', sk: 'stage' },
  garderobe: { n: 'Suzus Garderobe', d: 'Schminke, Perücken, ein Spiegel, der mehr sieht als die Schauspieler.', sk: 'room' },
  werkstatt: { n: 'Kiris Maskenwerkstatt', d: 'Späne, Leimtopf, Gesichter an der Wand – Handwerkergasse.', sk: 'room' },
  papier: { n: 'Papierhandlung Kōzo-ya', d: 'Bögen in Stapeln, jeder mit eigenem Wasserzeichen. Händlerviertel.', sk: 'shop' },
  steg: { n: 'Speichersteg', d: 'Reisballen, Seile, Knoten. Der Fluss riecht nach Schlamm und Zahlen.', sk: 'river' },
  faehre: { n: 'Tomes Fährhütte', d: 'Eine Schnur voller Knoten zählt die Tage des Hochwassers.', sk: 'river' },
  hof: { n: 'Hof der Familie Haruno', d: 'Halb im Wasser. Säcke mit dem gleichen Knoten wie am Steg.', sk: 'river' },
  kueche: { n: 'Küche des Hauses Yasuda', d: 'Samuraiviertel. Herdrauch, ein Garten mit Bambusrohr, Kaedes Abakus.', sk: 'room' },
  tor: { n: 'Das alte Burgtor', d: 'Hier starb Yasuda-taichō. Hier soll morgen der Fürst brennen.', sk: 'gate' },
  schreibstube: { n: 'Schreibstube des Kanzlers', d: 'Pinsel, Siegel, eine Jadekröte. Was hier geschrieben wird, wird wahr.', sk: 'room' },
  duellhof: { n: 'Duellhof', d: 'Kies, Zuschauer, ein Herold. Wer gewinnt, entscheidet das Gedicht.', sk: 'court' },
  galerie: { n: 'Galerie im Ostflügel', d: 'Nachts. Lange Schatten, Wachen mit Laternen.', sk: 'hall' },
  archiv: { n: 'Archivgewölbe', d: 'Hinter der eisernen Tür. Papier, Staub und ein gefangener Fürst.', sk: 'hall' }
};

// ------------------------------------------------------------------ Spuren (Beweise mit Herkunft)
NB.clues = [
  { id: 'zeichen', t: 'Das Zeichen in der Maske', d: 'Mond über drei Wellen – das Zeichen meines Herrn.', when: f('p0.geloest'), k: '月' },
  { id: 'klappe', t: 'Bodenklappe am Kopfende', d: 'Schloss sich von unten. Die Bahre war nicht leer, sie wurde geleert.', when: f('a1.probe2'), k: '門' },
  { id: 'futter', t: 'Ärmelfutter mit Wachzeichen', d: 'Dem Maskierten im Kampf abgerissen.', when: f('a1.futter'), k: '布' },
  { id: 'mantel', t: 'Der Prunkmantel', d: 'Von Platz eins sieht man nur den Ärmel. Wer ihn trug, „war“ der Fürst.', when: f('a2.mantel'), k: '衣' },
  { id: 'zettel', t: 'Der Lieferzettel', d: 'Vierzig Ballen Reis für eine Witwe. Wasserzeichen „Mondhase“.', when: any(has('zettel'), 'wasserzeichen'), k: '紙' },
  { id: 'knoten', t: 'Der Ziehknoten', d: 'An Ballen am Steg und an Säcken bei den Harunos – derselbe Knoten.', when: any('a2.sackGesehen', 'a2.korb'), k: '縄' },
  { id: 'pegel', t: 'Tomes Knotenschnur', d: 'Am Tag der Lieferung war Hochwasser. Keine Fähre fuhr.', when: f('pegelGezaehlt'), k: '水' },
  { id: 'kassenbuch', t: 'Kassenbuch der Schreibstube', d: 'Daigo bezahlte ein Siegesgedicht – auf meinen Sieg.', when: f('a3.kassenbuch'), k: '帳' },
  { id: 'schwert', t: 'Daigos Schwert', d: 'Lag viel zu weit weg. Losgelassen, nicht verloren.', when: f('a3.schwertGesehen'), k: '刀' },
  { id: 'plan', t: 'Suginos Plan', d: 'Bahre und Reiswagen durchs Tor bei Sonnenaufgang. Den Schlüssel hat Sugino.', when: f('a4.planGelesen'), k: '図' },
  { id: 'erlass', t: 'Der Erlass der Flutnacht', d: 'Der Befehl an mich, Suginos Verrat, das Siegel des alten Fürsten.', when: f('a4.erlassGesehen'), k: '印' }
];

// ------------------------------------------------------------------ Offene Fragen (mit Antwort, sobald Ren sie kennt)
NB.questions = [
  { q: 'Was tut die Maske?', when: f('p0.geloest'), a: 'Sie nimmt den mit, der sie ungesehen trägt – in die andere Zeit.', done: f('p0.gereist') },
  { q: 'Wohin verschwand der Fürst zwischen den Proben?', when: f('a1.probe2'), a: 'Durch die Bodenklappe nach unten – lebend.', done: f('a4.planGelesen') },
  { q: 'Wer war der Maskierte auf der Bühne?', when: f('a1.kampf'), a: 'Daigo. Das Futter passt.', done: f('a3.futterDaigo') },
  { q: 'Hat der Augenzeuge den Fürsten wirklich gehen sehen?', when: act(2), a: 'Nein – nur den Ärmel des Mantels.', done: f('a2.mantel') },
  { q: 'Wer schrieb den Lieferzettel?', when: any(has('zettel'), 'wasserzeichen'), a: 'Bunzō, auf Diktat aus der Schreibstube.', done: any('a2.bestellung', 'a3.bunzoWackelt') },
  { q: 'Wohin geht der Reis der Toten?', when: any(has('zettel'), 'a2.kaedeFutter'), a: 'Ein Sack an die Hungernden (Kaede). Der Rest in Suginos Speicher.', done: f('a2.beweis') },
  { q: 'Warum will Daigo das Duell?', when: act(3), a: 'Er wollte verlieren – öffentlich, damit ich lebe.', done: f('a3.absicht') },
  { q: 'Was geschah in der Flutnacht am Tor?', when: any('a2.beweis', act(3)), a: 'Sugino tötete den alten Fürsten und Yasuda-taichō.', done: f('a4.brueder') },
  { q: 'Wie komme ich ins Archiv hinter der eisernen Tür?', when: f('a4.planGelesen'), a: 'Durch die Gegenwart – Tadas Hinterzimmer steht an derselben Stelle.', done: f('a4.archiv') }
];

// ------------------------------------------------------------------ Vermutungen (werden widerlegt und durchgestrichen)
NB.theories = [
  { t: 'Der Fürst ist einfach gegangen – eine Laune.', when: f('a1.probe2'), cross: f('a2.mantel'), why: 'Matsuzō sah nur den Ärmel.' },
  { t: 'Kaede betrügt die Speicher für sich selbst.', when: f('a2.bestellung'), cross: f('a2.beweis'), why: 'Sie gibt den Reis an Hungernde.' },
  { t: 'Die Fähre hat den Reis an die Witwe gebracht.', when: has('zettel'), cross: f('pegelGezaehlt'), why: 'Hochwasser. Keine Fähre fuhr.' },
  { t: 'Daigo will mich töten.', when: act(3), cross: f('a3.absicht'), why: 'Er stieß sein eigenes Schwert fort.' },
  { t: 'Der Maskierte arbeitet für Sugino.', when: f('a1.kampf'), cross: f('a3.futterDaigo'), why: 'Es war Daigo – er wollte Kotarō schützen.' },
  { t: 'Sugino nimmt den Reis der Toten – und versteckt den Fürsten.', when: all('a2.beweis', 'a2.mantel') },
  { t: 'Wer den Fürsten verschwinden lässt, will ihn nicht tot – noch nicht.', when: all('a2.mantel', act(3)), cross: f('a4.brueder'), why: 'Bestätigt: Er soll am Tor brennen – morgen.', confirm: true },
  { t: 'Sugino war es auch in der Flutnacht.', when: all('a2.beweis', act(4)), cross: f('a4.brueder'), why: 'Daigo hat es gesehen.', confirm: true }
];

// ------------------------------------------------------------------ Widersprüche (Fäden zwischen zwei Aussagen)
NB.threads = [
  { a: 'Matsuzō: „Der Fürst ging selbst.“', b: 'Von Platz eins sieht man nur den Ärmel.', when: f('a2.mantel') },
  { a: 'Lieferzettel: vierzig Ballen per Fähre', b: 'Tome: Im Hochwasser fährt keine Fähre.', when: f('widerspruchFluss') },
  { a: 'Zettel aus der Schreibstube', b: 'Mondhase-Papier gibt es erst seit diesem Frühling.', when: f('widerspruchPapier') },
  { a: 'Ochika: ein Sack', b: 'Liste: vierzig Ballen', when: f('a2.vierzig') },
  { a: 'Daigo fordert mich', b: 'Daigo zahlt mein Siegesgedicht', when: f('a3.kassenbuch') },
  { a: 'Sugino: „Treibholz“', b: 'Kaede: eine Klingenwunde', when: f('a2.beweis') }
];
})(FS);
