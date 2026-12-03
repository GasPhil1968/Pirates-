/* akt2.js — Akt II „Sieben Besitzer“: Ryōsais Arbeitszimmer, Yanagiya, Ölhandlung Aburaya, Kamo-Ufer, Kontor. */
(function (K) {
'use strict';
const sag = function (w, t, o) { return K.sag(w, t, o); };
const setF = K.setF, H = K.H;
K.AKTE[2] = { titel: 'Sieben Besitzer', zeile: 'Schalen dieser Art verschwinden nicht. Man trägt sie zu Leuten, die Geld verleihen.' };

K.Akt.nachspann[2] = async function () {
  setF('karte'); K.UI.aufgabenAktualisieren();
  await sag('jubei', '*Zwei Spuren. O-Fumi weiß, wer in Shimogyō Pfänder nimmt. Und Nui hat das Gutachtenbuch ihres Vaters.*');
  K.UI.toast('Der Stadtplan ist offen: am Ende der Straße oder über den Knopf „Stadtplan“.');
};
function alleSchalen() { return K.hatB('schalenYanagiya') && K.hatB('schaleOSen') && K.hatB('schalenSumiya') && K.hatB('schaleKihei'); }
function pruefeTafel() { if (alleSchalen() && !K.F('tafel')) { setF('tafel'); K.UI.toast('Im Notizbuch: Lesezeichen „Acht Schalen“ – trage ein, wer welche Schale hat.'); } }
K.pruefeTafel = pruefeTafel;

// ---------------------------------------------------------------- Ryōsais Arbeitszimmer
K.raum({
  id: 'studier', name: 'Ryōsais Arbeitszimmer', ortsteil: 'Haus des Schätzers, Shimogyō', ton: 'innen',
  malen: function (g, S) { K.MALEN.studier(g, S); },
  laufen: [[[0, 172], [384, 172], [384, 214], [0, 214]]],
  figuren: function (S) { return S.akt >= 2 && S.akt <= 3 ? [{ id: 'nui', x: 96, y: 188, ansicht: 'r' }] : []; },
  hotspots: [
    { id: 'nui', figur: 'nui', name: 'Nui', rede: function () { return redeNui2(); }, schau: 'Nui reibt Tusche, ohne zu schreiben. Das Geräusch beruhigt sie, sagt sie. Mich auch.' },
    { id: 'kaesten', name: 'Kästen mit Gutachten', r: [8, 20, 108, 84], hin: [62, 186], blick: 'l', schau: async function (S) { await sag('jubei', 'Jahrzehnte von Gutachten. Jedes Kästchen trägt einen Namen. Einer davon ist meiner – das Stück, um das wir uns damals gestritten haben.'); if (!S.flags.kaestenGesehen && !S.flags.kaestchenOffen) { S.flags.kaestenGesehen = true; await sag('jubei', '*Daneben ein kleineres Kästchen aus Holz mit eingelegten Mustern. Kein Schloss. Auf dem Deckel mein Name, in seiner Hand.*'); } } },
    { id: 'nische', name: 'Bildnische', r: [130, 26, 110, 92], hin: [186, 186], schau: 'In der Nische eine Rolle: eine einzige Schale in Tusche, ohne Namen. Nuis Strich. Jetzt erkenne ich ihn.' },
    { id: 'haken', name: 'Lampenhaken', r: [168, 18, 18, 30], hin: [176, 186], schau: async function () { await sag('jubei', 'Ein Haken über dem Tisch, daran die Lampe. So hoch, dass kein Funke aufs Papier fällt.'); if (!K.hatB('lampeHaken')) await sag('jubei', '*Ich sollte Nui fragen, ob er das immer so hielt.*'); } },
    { id: 'tisch', name: 'Arbeitstisch', r: [118, 142, 120, 18], hin: [176, 186], schau: 'Tuschestein, Pinsel, ein Stapel leerer Blätter. Der Platz ist aufgeräumt, wie man nach einem Tod aufräumt: zu ordentlich.' },
    { id: 'korb', name: 'Papierkorb', r: [252, 164, 18, 22], hin: [262, 190], schau: function () { return K.hat('fetzen') || K.hat('widerruf') ? 'Leer.' : 'Leer. Jemand hat ihn ausgeleert, aber nichts weggeworfen – Nuis Art.'; } },
    { id: 'garten', name: 'Schiebetür zum Garten', r: [256, 24, 118, 100], hin: [330, 186], schau: 'Draußen Bambus. Ryōsai sagte immer, Bambus sei der ehrlichste Baum: innen hohl, und jeder weiß es.' }
  ],
  ausgaenge: [{ id: 'raus', name: 'Hinaus (Stadtplan)', r: [350, 130, 34, 84], hin: [370, 196], nach: 'karte', geh: async function () { await K.UI.karte(); } }],
  betreten: async function (S) { if (!S.flags.studierBesucht) { S.flags.studierBesucht = true; await sag('nui', 'Kommt herein. Lasst die Schuhe an, Vater hat es auch nie anders gehalten, wenn es eilte.'); } }
});
async function redeNui2() {
  return H.gespraech('nui', [
    { id: 'kaestchen', t: 'Bei den Gutachten steht ein Kästchen mit meinem Namen.', wichtig: true, wenn: function (S) { return S.flags.kaestenGesehen && !K.hat('kaestchen') && !S.flags.kaestchenOffen; }, f: async function () {
      await sag('nui', 'Das hat er gebaut, als ich klein war. Ein Geheimkästchen, ohne Schloss. Ich habe es nie aufbekommen.', { stimmung: 'ernst' });
      await sag('nui', 'Vor ein paar Tagen hat er Euren Namen daraufgeschrieben. Er sagte: „Wer den Fuß zuerst ansieht, bekommt es auf.“ Ich dachte, er meint mich.');
      K.gib('kaestchen');
      await sag('jubei', '*Den Fuß zuerst. Das hat er mir gesagt, nicht ihr.*');
    } },
    { id: 'brief', t: 'Euer Vater hat mir geschrieben. Lest selbst.', wichtig: true, wenn: function (S) { return S.flags.briefWahl === 'makoto' && !S.flags.briefGezeigt; }, f: async function (S) {
      S.flags.briefGezeigt = true; K.vertrauen('brief');
      await sag(null, 'Nui liest. Zweimal. Dann faltet sie das Blatt so, wie es gefaltet war.');
      await sag('nui', 'Dreizehn Jahre. Er hat beim Essen nie über Euch gesprochen. Jetzt weiß ich, warum.', { stimmung: 'ernst' });
      await sag('nui', '„Sieh weiter hin.“ Das hat er zu mir auch immer gesagt, wenn ich eine Linie schöner machen wollte, als sie war.');
      await sag('jubei', 'Behaltet ihn, wenn Ihr wollt.');
      await sag('nui', 'Nein. Er ist an Euch. Aber danke, dass Ihr ihn mir gezeigt habt.', { stimmung: 'laecheln' });
    } },
    { id: 'buch', t: 'Darf ich das Gutachtenbuch sehen?', wichtig: true, wenn: function () { return !K.hatB('gutachtenbuch'); }, f: async function () {
      await sag('nui', 'Hier. Die acht Schalen stehen im dritten Monat. „Begutachtet im Hause Fuyuno.“ Ich war dabei und habe gezeichnet.');
      await sag('jubei', 'Und hier, im achten Monat: „Bestandsliste des Verwalters bestätigt.“ Ohne Ort.');
      await sag('nui', 'Er war in jenem Monat nicht in Kamigyō. Er hat die Liste hier am Tisch gesiegelt. Sōan brachte sie vorbei.', { stimmung: 'ernst' });
      K.beweis('gutachtenbuch');
      await sag('jubei', '*Er hat bestätigt, was er nicht gesehen hatte. Mein alter Vorwurf, nur später.*');
    } },
    { id: 'lampe', t: 'Wie hielt Euer Vater es mit Licht beim Zeichnen?', wenn: function () { return !K.hatB('lampeHaken'); }, f: async function () { await sag('nui', 'Er hängte die Lampe immer an den Haken. Über Papier stellt man kein Licht. Das war das Erste, was er mir beibrachte.'); K.beweis('lampeHaken'); await sag('nui', 'Warum fragt Ihr?'); await sag('jubei', 'Weil jemand am Brandmorgen genau wusste, wo im Lager die Lampe stand.'); } },
    { id: 'nachmittag', t: 'Was tat er am letzten Nachmittag?', f: async function () { await sag('nui', 'Er schrieb. Zerriss es. Schrieb noch einmal, sehr langsam. Dann sagte er: „Ich muss etwas geraderücken, bevor es zu spät ist.“'); await sag('nui', 'Ich dachte, er meint Euch. Den alten Streit.'); } },
    { id: 'korb', t: 'Was er zerrissen hat – habt Ihr es noch?', wichtig: true, wenn: function () { return !K.hat('fetzen') && !K.hat('widerruf'); }, f: async function (S) {
      await sag('nui', '… Ja. Ich habe es nicht gelesen. Ich wollte nicht wissen, was er geraderücken musste.');
      const w = await K.frage([{ t: '„Es könnte ihn entlasten.“', id: 'a' }, { t: '„Ich werde nichts verschweigen. Aber ich werde auch nichts größer machen, als es ist.“', id: 'b' }, { t: '„Dann gebt es mir, und ich sage Euch nur, was Ihr wissen wollt.“', id: 'c' }]);
      if (w === 'a') { await sag('nui', 'Ihr wisst nicht, was darauf steht. Schon wieder versprecht Ihr mir etwas.'); return; }
      if (w === 'c') { await sag('nui', 'Nein. Wenn ich es weitergebe, will ich es auch wissen.'); return; }
      await sag('nui', 'Gut.', { stimmung: 'ernst' });
      K.gib('fetzen');
      await sag('nui', 'Setzt Ihr es zusammen. Meine Hände zittern.');
    } },
    { id: 'widerruf', t: 'Er wollte sein Siegel zurückziehen.', wenn: function () { return K.hatB('widerrufEntwurf') && !K.F('nuiWiderruf'); }, f: async function () { setF('nuiWiderruf'); await sag('nui', 'Dann hat er seinen Fehler gesehen. Und wollte ihn sagen. Vor allen.', { stimmung: 'ernst' }); await sag('nui', 'Das ist … das ist mehr, als die meisten tun.'); await sag('jubei', 'Und es ist der Grund, warum jemand nicht wollte, dass er es sagt.'); } },
    { id: 'tafel', t: 'Sieben Schalen habe ich gefunden.', wenn: function () { return K.hatB('siebenBeiGlaeubigern'); }, f: async function () { await sag('nui', 'Bei Gläubigern. Alle seit dem Frühsommer. Und Vater hat im Sommer „bestätigt“.'); await sag('nui', 'Die achte. Wo ist die achte?'); } }
  ], 'Ich gehe wieder.');
}

// ---------------------------------------------------------------- Yanagiya
K.raum({
  id: 'yanagiya', name: 'Yanagiyas Küchenhof', ortsteil: 'Sakebrauerei und Geldverleih, Shimogyō', breite: 512, ton: 'shimogyo',
  malen: function (g, S) { K.MALEN.yanagiya(g, S); },
  laufen: [[[0, 140], [512, 140], [512, 214], [0, 214]]],
  sperren: function () { return [[106, 162, 38, 22], [256, 158, 66, 20]]; },
  figuren: function (S) {
    const l = [];
    if (S.akt === 2) l.push({ id: 'yanagiya', x: 120, y: 196, ansicht: 'r' });
    if (S.akt === 2 || S.akt === 3) l.push({ id: 'magd', x: 456, y: 160, ansicht: 'l' });
    if (S.akt === 3) l.push({ id: 'torknecht', x: 392, y: 150, ansicht: 'l' });
    return l;
  },
  hotspots: [
    { id: 'yanagiya', figur: 'yanagiya', name: 'Yanagiya Jinbei', rede: function () { return redeYanagiya(); }, schau: 'Yanagiya, Brauer und Geldverleiher. Rund wie ein Fass und ungefähr so leicht zu bewegen.' },
    { id: 'magd', figur: 'magd', name: 'Küchenmagd', rede: function () { return K.redeMagd(); }, gib: { ersatzschale: function () { return K.magdErsatz(); } }, schau: 'Eine Küchenmagd, die Ärmel hochgebunden. Sie spült Schalen, als hätte jede etwas gegen sie.' },
    { id: 'torknecht', figur: 'torknecht', name: 'Torknecht', wenn: function (S) { return S.akt === 3; }, rede: function () { return K.redeTorknecht(); }, schau: 'Der Torknecht am Küchentor zur Hintergasse.' },
    { id: 'speicher', name: 'Lehmspeicher', r: [8, 14, 120, 120], hin: [70, 150], schau: 'Ein Dosō – Lehmspeicher mit dicken Wänden. Wer in Kyōto Geld verleiht, braucht so einen. Brauer haben ihn ohnehin.' },
    { id: 'fass', name: 'Sakefässer', r: [150, 98, 70, 36], hin: [186, 150], schau: 'Neuer Sake. Es riecht nach Reis und Zedernholz.' },
    { id: 'kugel', name: 'Zedernkugel', r: [242, 56, 16, 16], hin: [250, 150], schau: 'Die grüne Zedernkugel unter der Traufe: Hier gibt es frischen Sake. Wenn sie braun wird, ist er gereift.' },
    { id: 'tor', name: 'Küchentor zur Hintergasse', r: [366, 46, 54, 88], hin: [392, 146], schau: 'Das Küchentor. Dahinter eine schmale Gasse. Drei Straßen weiter liegt der Brandhof.' },
    { id: 'matte', name: 'Matte der Dienerschaft', r: [258, 158, 64, 18], hin: [290, 186], schau: async function (S) { if (S.akt === 3 && S.flags.nfPlektronGesehen && !K.hat('plektron') && !S.flags.nf_plektron) { await sag('jubei', 'Zwischen Matte und Boden klemmt ein dünner Hornstreifen.'); K.gib('plektron'); return; } await sag('jubei', 'Hier sitzen die Diener, wenn Feierabend ist. Hier hat Genshichi gespielt.'); } },
    { id: 'herd', name: 'Herd', r: [440, 100, 60, 34], hin: [470, 150], schau: 'Zwei Kessel. In einem wird Brei für die Dienerschaft gekocht, im anderen Reis für die Herrschaft. Man sieht den Unterschied am Geruch.' }
  ],
  ausgaenge: [{ id: 'raus', name: 'Zur Straße (Stadtplan)', r: [0, 130, 24, 84], hin: [20, 186], nach: 'karte', geh: async function () { await K.UI.karte(); } }],
  betreten: async function (S) { if (S.akt === 2 && !S.flags.nfMagdGesehen) { S.flags.nfMagdGesehen = true; K.UI.bark('magd', 'Wieder eine zerbrochen … das zieht er mir ab.'); } }
});
async function redeYanagiya() {
  return H.gespraech('yanagiya', [
    { id: 'sōan', t: 'Ich komme im Auftrag des Verwalters Sōan.', wichtig: true, f: async function () { await sag('yanagiya', 'Sōan! Ein feiner Mann. Saß am Abend des Feuers in meinem Gastzimmer, als die Glocke ging. Ich selbst war im Bad, ich kam erst später dazu.'); await sag('yanagiya', 'Er hat sogar meinen Leuten ein Lied bestellt. So einer ist er. Denkt an die Leute.'); K.beweis('soanGastYanagiya'); } },
    { id: 'pfand', t: 'Ihr haltet schwarze Mino-Schalen als Pfand.', wichtig: true, wenn: function () { return K.hatB('ofumiGlaeubiger') && !K.hatB('schalenYanagiya'); }, f: async function () {
      await sag('yanagiya', 'Pfänder zeigt man nicht. Das wäre, als würde ich Euch meine Schulden zeigen. Ich habe keine.');
      const w = await K.frage([{ t: '„Zeigt sie mir, oder ich hole die Stadtwache.“', id: 'a' }, { t: '„Es heißt, die Schalen seien verbrannt. Ein verbranntes Pfand ist wenig wert. Ich zähle, ob Ihr betrogen wurdet.“', id: 'b' }, { t: '„Ich biete Euch einen guten Preis.“', id: 'c' }]);
      if (w === 'a') { await sag('yanagiya', 'Holt sie. Die Wache trinkt meinen Sake. Sie wird mich fragen, warum Ihr mich stört.'); return; }
      if (w === 'c') { await sag('yanagiya', 'Ihr? Mit dem Vorschuss eines anderen? Ich habe Eure Sandalen gesehen.'); return; }
      await sag('yanagiya', '… Verbrannt? Meine sind nicht verbrannt. Wartet.');
      await K.anim('yanagiya', 'verbeugen', 600);
      await sag(null, 'Yanagiya kommt mit zwei Holzkästen aus dem Speicher.');
      const ok = await K.UI.nahansicht('vergleich', { schalen: [1, 4], titel: 'Yanagiyas zwei Pfänder' });
      if (!ok) { await sag('yanagiya', 'Na? Habt Ihr Euch sattgesehen?'); return; }
      K.beweis('schalenYanagiya'); pruefeTafel();
      await sag('jubei', 'Nummer eins und Nummer vier aus Nuis Blättern. Seit wann habt Ihr sie?');
      await sag('yanagiya', 'Fünfter Monat. Vermittelt durch Kihei, den Lagerhalter. Er hat gesagt, ein großes Haus brauche Geld für Löhne, und es solle unter uns bleiben. Jetzt bleibt es unter uns dreien.');
    } },
    { id: 'gast', t: 'Was tat Sōan an jenem Abend?', wenn: function () { return K.hatB('soanGastYanagiya'); }, f: async function () { await sag('yanagiya', 'Er wartete auf mich, im Gastzimmer. Ich hatte ihn warten lassen, das Bad war zu warm. Als ich kam, ging gerade die Glocke. Wir sind alle zum Brand gelaufen, Sōan vorneweg.'); await sag('jubei', '*Yanagiya hat ihn erst bei der Glocke gesehen. Davor saß er allein – sagt Sōan.*'); } }
  ], 'Gute Gärung.');
}
K.magdErsatz = async function () { K.weg_('ersatzschale'); await sag('jubei', 'Hier, eine Reisschale. Sie gleicht der zerbrochenen.'); await sag('magd', 'Die … die ist ja fast gleich! Wenn er den Fuß nicht umdreht, merkt er nichts. Und er dreht nie einen Fuß um.'); await sag('jubei', 'Das tun die wenigsten.'); H.nebenfall('magd'); };
K.redeMagd = async function () {
  const S = K.GS;
  return H.gespraech('magd', [
    { id: 'schale', t: 'Was ist Euch zerbrochen?', wenn: function (S) { return !S.flags.nf_magd; }, f: async function (S) { S.flags.nfMagdGesehen = true; await sag('magd', 'Eine Reisschale für die Herrschaft. Schlichte Ware, aber der Herr zählt alles. Er zieht sie mir vom Lohn ab, und mein Lohn ist schon klein.'); } },
    { id: 'ersatz', t: 'Hier, eine Reisschale. Sie gleicht der zerbrochenen.', wenn: function (S) { return K.hat('ersatzschale') && !S.flags.nf_magd; }, f: function () { return K.magdErsatz(); } },
    { id: 'abend', t: 'Wie war der Abend des Brandes bei Euch?', wichtig: true, wenn: function (S) { return S.akt >= 3 && !K.hatB('magdAbend'); }, f: async function (S) {
      await sag('magd', 'Der Gast im Gastzimmer ließ uns ausrichten, Genshichi solle die Strophe vom Abschied des Atsumori spielen. Für uns, die Dienerschaft. Das war nett.');
      await sag('magd', 'Genshichi spielte. Dann brach er ab, mitten drin. Dann aßen wir unseren Brei.');
      await sag('magd', 'Und erst als wir die Schalen spülten, ging die Feuerglocke. Ich weiß es genau: Ich hatte die Hände im Wasser.');
      K.beweis('magdAbend');
      if (S.flags.nf_magd) await sag('magd', 'Und – weil Ihr mir geholfen habt: Der Gast hatte später Ruß am Saum. Das war, bevor wir zum Brand liefen. Ich hab mich gewundert.');
      K.pruefeUhr && K.pruefeUhr();
    } }
  ], 'Danke.');
};

// ---------------------------------------------------------------- Ölhandlung Aburaya
K.raum({
  id: 'aburaya', name: 'Ölhandlung Aburaya', ortsteil: 'Haus der Witwe O-Sen, Shimogyō', ton: 'innen',
  malen: function (g, S) { K.MALEN.aburaya(g, S); },
  laufen: [[[0, 190], [384, 190], [384, 214], [0, 214]]],
  figuren: function (S) { return [{ id: 'osen', x: 220, y: 196, ansicht: 'r' }]; },
  hotspots: [
    { id: 'osen', figur: 'osen', name: 'Witwe O-Sen', rede: function () { return redeOSen(); }, schau: 'O-Sen, Witwe des Ölhändlers. Das Haar schulterlang geschnitten, wie es Witwen tun. Sie steht, als hätte sie schon viele Männer aus diesem Laden geworfen.' },
    { id: 'kruege', name: 'Ölkrüge', r: [10, 100, 180, 26], hin: [100, 200], schau: 'Große Krüge für Lampenöl und Sesamöl. Ganz Shimogyō brennt nachts mit Öl aus diesem Haus. Fast ganz Shimogyō.' },
    { id: 'altar', name: 'Hausaltar', r: [214, 34, 60, 50], hin: [244, 200], schau: 'Eine schlichte Gedenktafel. Zwei frische Kerzen. O-Sen spart an vielem, daran nicht.' },
    { id: 'kasten', name: 'Holzkasten', r: [256, 150, 28, 22], hin: [270, 200], schau: 'Ein Schalenkasten, wie die Kästen im Lager. Nur dass dieser nicht leer sein dürfte.' }
  ],
  ausgaenge: [{ id: 'raus', name: 'Hinaus (Stadtplan)', r: [350, 140, 34, 74], hin: [370, 200], nach: 'karte', geh: async function () { await K.UI.karte(); } }]
});
async function redeOSen() {
  return H.gespraech('osen', [
    { id: 'schale', t: 'Ihr verwahrt eine schwarze Mino-Schale.', wichtig: true, wenn: function () { return !K.hatB('schaleOSen'); }, f: async function () {
      await sag('osen', 'Diese Schale war nie im Besitz Eures Lehrers! Er hat sie nie in Händen gehabt, nie in diesem Haus. Ich lasse mir nicht nachsagen, ich hätte etwas aus seinem Nachlass.', { stimmung: 'zorn' });
      await sag('jubei', '*Sie sagt das, als hätte ich es behauptet. Vielleicht hat es schon jemand behauptet.*');
      const id = await H.vorlegen({ wer: 'osen', titel: 'Was legst du O-Sen vor?', aufforderung: 'O-Sen sagt, Ryōsai habe die Schale nie besessen oder in Händen gehabt. Wie zeigst du ihr, dass das stimmt – und wo er sie trotzdem gesehen hat?',
        richtig: ['gutachtenbuch'],
        antworten: {
          diktat: 'Eine Liste aus dem Feuer? Meine Schale war nie im Feuer, Herr. Ihr kommt mit Asche in mein Haus.',
          nuiZeichnungen: 'Zeichnungen. Zeichnen kann jeder. Wo hat er sie gesehen, wenn nicht bei mir?',
          ofumiGlaeubiger: 'O-Fumi! Die redet, wenn der Tag lang ist. Und er ist immer lang.',
          wareFort: 'Dass etwas nicht verbrannt ist, macht mich noch nicht zur Hehlerin.',
          schalenYanagiya: 'Was Yanagiya hat, geht mich nichts an. Er verleiht Geld an Leute, die ich nicht grüße.'
        },
        sonst: 'Das hat mit meiner Schale nichts zu tun.', abbruch: 'Kommt wieder, wenn Ihr wisst, was Ihr wollt.', abbruchWer: 'osen' });
      if (!id) return;
      await sag('jubei', 'Ihr habt recht. Er hatte sie nie. Er sah sie im dritten Monat im Haus der Eigentümer, in Kamigyō – lange bevor sie zu Euch kam.');
      await sag('jubei', 'Besessen hat sie das Haus Fuyuno. Verwahrt habt Ihr sie. Begutachtet hat er sie dort, nicht hier.');
      await sag('osen', '… Dann sagt das auch so, wenn Ihr es weitererzählt.', { stimmung: 'ernst' });
      await sag(null, 'O-Sen öffnet den Kasten.');
      const ok = await K.UI.nahansicht('vergleich', { schalen: [2], titel: 'O-Sens Pfand' });
      if (!ok) return;
      K.beweis('schaleOSen'); pruefeTafel();
      await sag('osen', 'Sechster Monat. Kihei kam mit einem Brief und einem Siegel, das ich nicht kannte. Das Geld war mein Witwengeld. Wenn es weg ist, zünde ich dieses Haus selber an.');
      await sag('jubei', 'Lieber nicht. Das Öl ist zu teuer.');
    } },
    { id: 'oel', t: 'Wer kauft Lampenöl bei Euch?', f: async function () { await sag('osen', 'Alle. Auch Kihei für sein Lager. Er nimmt immer das billigste und beschwert sich, dass es raucht.'); } }
  ], 'Ich gehe.');
}

// ---------------------------------------------------------------- Kamo-Ufer (Tag/Morgen)
K.raum({
  id: 'ufer', name: 'Am Kamo', ortsteil: 'Kiesbett bei Shijō', breite: 640, ton: 'ufer', licht: 'morgen',
  malen: function (g, S) { K.MALEN.ufer(g, S); },
  laufen: [[[0, 150], [640, 150], [640, 214], [0, 214]]],
  sperren: function () { return [[296, 148, 56, 14]]; },
  figuren: function (S) {
    const l = [{ id: 'sumiya', x: 120, y: 162, ansicht: 'r' }];
    if (S.akt === 2) { l.push({ id: 'traeger2', x: 214, y: 178, ansicht: 'r', name: 'Träger Hachi' }); l.push({ id: 'traeger3', x: 238, y: 186, ansicht: 'r', name: 'Träger Kiyo' }); }
    if (S.akt === 5 && !S.flags.gonrokuMit) l.push({ id: 'gonroku', x: 40, y: 158, ansicht: 'r' });
    if (S.akt === 5 && S.flags.gonrokuMit) l.push({ id: 'gonroku', x: 520, y: 186, ansicht: 'l' });
    return l;
  },
  vordergrund: function (ctx, t) { // Stoffbahn im Wind am Stand
    const w = Math.sin(t / 380) * 3; ctx.fillStyle = '#c4ad8f'; for (let i = 0; i < 44; i++) { const y = 108 + Math.round(Math.sin(i / 6 + t / 300) * 2 + w * i / 44); ctx.fillRect(405 + i, y, 1, 10 - Math.round(i / 10)); }
  },
  hotspots: [
    { id: 'sumiya', figur: 'sumiya', name: 'Sumiya, Holzkohlenhändler', rede: function () { return K.redeSumiya(); }, schau: 'Sumiya, Holzkohlenhändler. Ruß im Gesicht, Ruß in den Falten, vermutlich auch Ruß in den Träumen.' },
    { id: 'traeger2', figur: 'traeger2', name: 'Träger Hachi', wenn: function (S) { return S.akt === 2; }, rede: async function () { await sag('traeger2', 'Vierzehn Ballen hab ich heut getragen. Vierzehn! Steht auf dem Kerbholz.'); } },
    { id: 'traeger3', figur: 'traeger3', name: 'Träger Kiyo', wenn: function (S) { return S.akt === 2; }, rede: async function () { await sag('traeger3', 'Zwölf. Er hat zwölf getragen. Ich hab danebengestanden.'); await sag('traeger3', 'Gonroku hätt’s gewusst, der hat ein Gedächtnis wie ein Speicher. Aber Gonroku hat am Zwölften Kisten für Kihei getragen und ist seit dem Feuer weg.'); K.beweis('gonrokuVerschwunden'); } },
    { id: 'gonroku', figur: 'gonroku', name: 'Gonroku', wenn: function (S) { return S.akt === 5; }, rede: function () { return K.redeGonroku(); }, schau: 'Ein Träger mit Stirnband, der so tut, als wäre er ein Holzbündel.' },
    { id: 'huette', name: 'Sumiyas Hütte', r: [64, 82, 120, 64], hin: [124, 166], schau: 'Eine Strohhütte, darin Säcke mit Holzkohle und eine Truhe, die nicht nach Holzkohle aussieht.' },
    { id: 'kerbholz', name: 'Kerbholz', r: [268, 112, 16, 30], hin: [268, 160], blick: 'r', wenn: function (S) { return S.akt === 2; }, nah: async function (S) { if (K.F('kerbGeloest')) { await sag('jubei', 'Zwölf alte Kerben, zwei frische.'); return; } const ok = await K.UI.nahansicht('kerbholz'); if (ok) await kerbLoesung(); }, schau: 'Das Kerbholz der Träger. Jede Kerbe ein Ballen.' },
    { id: 'ballen', name: 'Kohleballen', r: [180, 118, 70, 30], hin: [214, 162], schau: 'Neun Ballen liegen hier. Drei sind heute schon an den Brauer gegangen, sagt Sumiya.' },
    { id: 'fluss', name: 'Der Kamo', r: [0, 100, 640, 44], hin: null, nichtHin: true, schau: 'Der Kamo, breit und flach, in mehreren Läufen zwischen Kiesbänken. Im Sommer sitzen hier die Leute im Wasser. Im Herbst nur die, die müssen.' },
    { id: 'bruecke', name: 'Brücke in der Ferne', r: [372, 86, 180, 20], nichtHin: true, schau: 'Ein einfacher Steg auf Pfählen. Wenn das Wasser steigt, nimmt der Fluss ihn mit, und man baut ihn wieder.' }
  ],
  ausgaenge: [{ id: 'raus', name: 'In die Stadt (Stadtplan)', r: [600, 140, 40, 74], hin: [620, 186], nach: 'karte', geh: async function () { await K.UI.karte(); } }],
  betreten: async function (S) { if (S.akt === 2 && !S.flags.uferBesucht) { S.flags.uferBesucht = true; K.UI.bark('traeger2', 'Vierzehn!'); setTimeout(function () { K.UI.bark('traeger3', 'Zwölf!'); }, 1300); } }
});
async function kerbLoesung() {
  setF('kerbGeloest');
  await sag('jubei', 'Zwölf alte Kerben. Zwei frische, mit einem anderen Messer geschnitten – schräg, wie von links.');
  await sag('traeger2', '… Ich bin Linkshänder. Das ist kein Verbrechen.');
  await sag('sumiya', 'Nein. Aber zwei Ballen Lohn für nichts sind eins. Hachi, du trägst morgen umsonst.');
  await sag('sumiya', 'Ihr habt ein Auge, Rōnin. Was wollt Ihr dafür?');
}
K.redeSumiya = async function () {
  const S = K.GS;
  return H.gespraech('sumiya', [
    { id: 'streit', t: 'Worüber streiten Eure Träger?', wenn: function () { return K.GS.akt === 2 && !K.F('kerbGeloest'); }, f: async function () { await sag('sumiya', 'Vierzehn oder zwölf Ballen. Das Kerbholz sagt vierzehn, Kiyo sagt zwölf, und ich hab keine Zeit für so was. Ich muss Kohle verkaufen, bevor es kalt wird.'); await sag('jubei', '*Zwei Leute, zwei Zahlen. Das Kerbholz liegt gleich da.*'); } },
    { id: 'schalen', t: 'Ihr verwahrt drei schwarze Mino-Schalen.', wichtig: true, wenn: function () { return K.hatB('ofumiGlaeubiger') && !K.hatB('schalenSumiya'); }, f: async function () {
      if (!K.F('kerbGeloest')) { await sag('sumiya', 'Erst Ruhe unter meinen Trägern. Dann reden wir über Schalen. Oder nicht.'); return; }
      await sag('sumiya', 'Drei Stück, in meiner Truhe. Seit dem fünften Monat. Kihei brachte sie, ich gab Geld. Mehr wollte ich nie wissen.');
      const ok = await K.UI.nahansicht('vergleich', { schalen: [3, 5, 6], titel: 'Sumiyas drei Pfänder' });
      if (!ok) return;
      K.beweis('schalenSumiya'); pruefeTafel();
      await sag('jubei', 'Drei, fünf und sechs. Keine hat je ein Feuer gesehen.');
      await sag('sumiya', 'Feuer seh ich jeden Tag. Die nicht. Gut so.');
    } },
    { id: 'gonroku', t: 'Kennt Ihr einen Träger namens Gonroku?', wenn: function () { return K.hatB('gonrokuVerschwunden') && K.GS.akt < 5; }, f: async function () { await sag('sumiya', 'Ein guter Träger, ein schlechter Rechner. Er schuldet allen ein bisschen. Wenn er sich versteckt, dann hier am Fluss. Wer sich am Kamo versteckt, ist schnell weg.'); } },
    { id: 'gonroku5', t: 'Ist Gonroku hier?', wichtig: true, wenn: function () { return K.GS.akt === 5 && !K.F('gonrokuMit'); }, f: async function () { await sag('sumiya', 'Seht mal hinter meine Holzbündel. Dort steht seit gestern ein Holzbündel mit Stirnband.'); } }
  ], 'Viel Glück mit der Kohle.');
};

// ---------------------------------------------------------------- Kontor (Akt II)
K.redeMatsuAkt2 = async function () {
  const S = K.GS;
  return H.gespraech('matsu', [
    { id: 'lohn', t: 'Was zählst du da?', wenn: function (S) { return !S.flags.lohnGeloest; }, f: async function (S) { await sag('matsu', 'Meinen Lohn. Herr Kihei sagt, ich hab alles bekommen. Ich glaub, er hat mich verrechnet. Aber er rechnet schneller als ich.'); if (!K.hat('lohnzettel')) { await sag('matsu', 'Hier, Ihr könnt rechnen. Ihr seid Rōnin, da muss man rechnen.'); K.gib('lohnzettel'); } } },
    { id: 'gerechnet', t: 'Dir fehlen dreißig Mon.', wenn: function (S) { return S.flags.lohnGerechnet && !S.flags.lohnGeloest; }, f: async function (S) { await sag('matsu', 'Dreißig! Das sind zehn Tage Essen.'); await sag('jubei', 'Ich rede mit Kihei.'); } },
    { id: 'buch', t: 'Führt Kihei noch andere Bücher?', wichtig: true, wenn: function (S) { return S.flags.lohnGeloest && !K.hatB('matsuBuch'); }, f: async function () { await sag('matsu', 'Ein kleines blaues. Er legt es in die Truhe, unter den Boden. Den Riegel schiebt er mit dem Daumen unter dem Beschlag. Ich hab’s gesehen, weil er dachte, ich schlafe.'); K.beweis('matsuBuch'); } },
    { id: 'nacht', t: 'Was hast du in der Brandnacht wirklich gehört?', wichtig: true, wenn: function (S) { return S.flags.lohnGeloest && !K.hatB('matsuHoerte'); }, f: async function () { await sag('matsu', 'Ich lag oben im Laden, über dem Hof. Aus dem Lager rief der alte Herr: „Ich ziehe mein Siegel zurück!“ Ganz laut. Dann war es still.'); await sag('matsu', 'Später roch ich Rauch. Herr Kihei hat gesagt, wenn ich das erzähle, fliege ich auf die Straße.'); K.beweis('matsuHoerte'); await sag('jubei', 'Du fliegst nirgendwohin. Wer war der andere im Lager?'); await sag('matsu', 'Ich hab nur den alten Herrn gehört. Der andere hat leise geredet. Wie einer, der es gewohnt ist, dass man ihm zuhört.'); } }
  ], 'Rechne weiter, Matsu.');
};
K.redeKihei2Akt2 = async function () {
  const S = K.GS;
  if (S.flags.kiheiGestanden) return H.gespraech('kihei', [
    { id: 'achte', t: 'Wo ist die achte Schale?', f: async function () { await sag('kihei', 'Weiß ich nicht! Sieben hab ich vermittelt, sieben steht im Buch. Die achte hat der Verwalter selbst …'); await sag('kihei', 'Ich weiß es nicht.'); await sag('jubei', '*Er hat sich auf die Zunge gebissen. Mitten im Satz.*'); } },
    { id: 'brand', t: 'Und der Brand?', f: async function () { await sag('kihei', 'Damit habe ich nichts zu tun! Ich war beim Löschen, fragt die halbe Nachbarschaft! Ich vermittle Pfänder, ich zünde keine Lager an. Erst recht nicht meine eigenen.'); } }
  ], 'Rechnet weiter.');
  return H.gespraech('kihei', [
    { id: 'lohn', t: 'Matsu fehlen dreißig Mon Lohn.', wichtig: true, wenn: function (S) { return S.flags.lohnGerechnet && !S.flags.lohnGeloest; }, f: async function (S) {
      await sag('kihei', 'Was? Der Junge hat alles bekommen. Bezahlt ist bezahlt.');
      await sag('jubei', 'Zwanzig Tage zu drei Mon. Bezahlt habt Ihr dreißig. Das steht auf Eurem eigenen Zettel, in Eurer eigenen Schrift.');
      await sag('kihei', '… Dreißig. Hier. Und jetzt raus aus meinem Kontor.');
      S.flags.lohnGeloest = true;
      await sag('matsu', 'Danke, Herr! Danke!');
    } },
    { id: 'buch', t: 'Öffnet die Truhe, Kihei.', wichtig: true, wenn: function () { return K.hatB('matsuBuch') && !K.hatB('gebuehrenbuch'); }, f: async function () {
      await sag('kihei', 'Welche Truhe? Da sind Tücher drin.');
      const a = await H.vorlegen({ wer: 'kihei', titel: 'Womit setzt du Kihei unter Druck?', aufforderung: 'Kihei leugnet. Zeig ihm, dass du weißt, was er tut – und was er versteckt.', richtig: ['angreiferKihei', 'matsuBuch', 'schalenYanagiya', 'schaleOSen', 'schalenSumiya'],
        antworten: { diktat: 'Die Liste hab ich geschrieben, ja. Ich schreibe, was man mir diktiert. Dafür bezahlt man mich.', kistenUnterTisch: 'Der Tisch hat gewackelt! Ich hab Unterlagen druntergestellt! Ist das jetzt verboten?', kiheiRegal: 'Was ich gesagt habe, habe ich gesagt.' },
        sonst: 'Damit kommt Ihr mir nicht.', abbruch: 'Ich brauche etwas, das ihn wirklich trifft.' });
      if (!a) return;
      await sag('jubei', 'Ihr vermittelt die Pfänder des Hauses Fuyuno. Yanagiya, O-Sen, Sumiya – alle nennen Euren Namen. Und Ihr schickt einen Schläger nach den Zeichnungen, auf denen man jede Schale erkennt.');
      await sag('jubei', 'Unter dem Boden Eurer Truhe liegt ein blaues Buch. Öffnet sie, oder ich bitte die Ältesten der Nachbarschaft, es zu tun.');
      await sag('kihei', '…', { stimmung: 'erschrocken' });
      await sag(null, 'Kihei schiebt mit dem Daumen einen Riegel unter dem Beschlag zur Seite. Ein Brett hebt sich.');
      K.gib('gebuehrenbuch'); K.beweis('gebuehrenbuch');
      await sag('kihei', 'Der Verwalter hat sie verpfändet. Für Löhne, für alte Schulden. Ich habe vermittelt. Das ist kein Verbrechen, das ist Shimogyō.');
      await sag('jubei', 'Und die siebte?');
      await sag('kihei', '… Als Sicherheit. Für meine Gebühren. Wer garantiert mir sonst was?');
      const ok = await K.UI.nahansicht('vergleich', { schalen: [7], titel: 'Die Schale in Kiheis Truhe' });
      if (ok) { K.beweis('schaleKihei'); pruefeTafel(); }
      setF('kiheiGestanden'); K.AKT.kihei.anim = 'sitzen';
      await sag('jubei', '*Pfänder, Gebühren, Sicherheiten. Und zwei Zeilen „verloren, Träger G.“ – Gonroku?*');
    } }
  ], 'Ich komme wieder.');
};
K.kombis({
  'lohnzettel+gebuehrenbuch': async function () { await sag('jubei', 'Kihei führt für alles ein Buch. Nur für Matsus Lohn rechnet er im Kopf.'); }
});
// Lohnzettel ansehen: Rätsel lösen
K.DINGE.lohnzettel.ansehen = async function () { const ok = await K.UI.nahansicht('lohn'); if (ok) { K.setF('lohnGerechnet'); await sag('jubei', 'Zwanzig Tage zu drei Mon sind sechzig. Bezahlt: dreißig. Es fehlen dreißig.'); } };

// ---------------------------------------------------------------- Chiyo in der Geschäftsstraße (Ende Akt II)
K.Akt.betreten = async function (raum) {
  const S = K.GS;
  if (S.akt === 2 && raum === 'gasse' && K.hatB('siebenBeiGlaeubigern') && K.hatB('widerrufEntwurf') && !S.flags.chiyoGasse) {
    S.flags.chiyoGasse = true; K.figurenNeu();
    await sag(null, 'Eine Botin bleibt am Nachbarschaftstor stehen. Sie sieht nicht zu O-Fumis Laden. Sie sieht zu Jūbei.');
  }
};
K.redeChiyo2 = async function () {
  await sag('chiyo', 'Sieben habt Ihr. Die achte nicht.');
  await sag('jubei', 'Ihr seid die Botin vom Haus Masuya. Die nie den kurzen Weg läuft.');
  await sag('chiyo', 'Ihr hört der Fächerhändlerin zu. Das tun wenige.', { stimmung: 'laecheln' });
  await sag('chiyo', 'Wer seine Schalen verpfändet und sie dann verbrennen lässt, braucht für diesen Abend eine gute Geschichte. Fragt ihn danach. In Kamigyō.');
  await sag('jubei', 'Und die achte Schale?');
  await sag('chiyo', 'Fragt nach dem Abend. Dann reden wir über Schalen.');
  await sag(null, 'Sie ist weg, bevor Jūbei antworten kann. Nicht durchs Tor – über die Dächer.');
  await sag('jubei', '*Und gleich darauf ein Bote aus Kamigyō: Sōan bittet mich in die Residenz.*');
  await K.Akt.start(3);
};

// ---------------------------------------------------------------- Aufgaben Akt II
K.aufgaben([
  { id: 'a2_ofumi', akt: 2, t: 'Bei O-Fumi herausfinden, wer schwarze Mino-Schalen als Pfand nimmt.', fertig: function () { return K.hatB('ofumiGlaeubiger'); }, hilfe: ['O-Fumi kennt jeden Händler in Shimogyō – aber sie redet nicht mit jedem.', 'Frag sie nach den Pfändern. Sie will erst sehen, ob du Keramik wirklich erkennst.', 'O-Fumi → „Wer nimmt schwarze Mino-Schalen als Pfand?“ → Schale C umdrehen: Glasur im Fußring → „Diese ist keine Seto-Ware“.'] },
  { id: 'a2_nui', akt: 2, t: 'In Ryōsais Arbeitszimmer das Gutachtenbuch ansehen.', fertig: function () { return K.hatB('gutachtenbuch'); }, hilfe: ['Nui ist zu Hause, im Haus ihres Vaters.', 'Stadtplan → Ryōsais Haus → Nui.', 'Nui → „Darf ich das Gutachtenbuch sehen?“'] },
  { id: 'a2_widerruf', akt: 2, t: 'Herausfinden, was Ryōsai am letzten Nachmittag zerrissen hat.', sichtbar: function () { return K.hatB('gutachtenbuch'); }, fertig: function () { return K.hatB('widerrufEntwurf'); }, hilfe: ['Nui hat etwas aufgehoben, das sie nicht lesen wollte.', 'Frag Nui nach dem Zerrissenen und versprich ihr nur, was du halten kannst. Dann setze die Fetzen zusammen.', 'Nui → „Was er zerrissen hat …“ → „Ich werde nichts verschweigen …“; dann die Fetzen im Tragetuch ansehen und tauschen, bis die Sätze passen: „Ich, Tsuji Ryōsai, ziehe | mein Siegel unter der | Bestandsliste … zurück. / Ich habe die Stücke im achten | Monat nicht gesehen … | was ich nicht geprüft habe …“'] },
  { id: 'a2_yanagiya', akt: 2, t: 'Bei Yanagiya die verpfändeten Schalen bestimmen.', sichtbar: function () { return K.hatB('ofumiGlaeubiger'); }, fertig: function () { return K.hatB('schalenYanagiya'); }, hilfe: ['Yanagiya zeigt Pfänder nicht gern. Was würde ihn neugierig machen?', 'Drohungen und Geld ziehen nicht. Aber ein Pfand, das angeblich verbrannt ist?', 'Yanagiya → „Ihr haltet schwarze Mino-Schalen als Pfand“ → „Es heißt, die Schalen seien verbrannt …“; dann Fuß mit Zeichnung vergleichen: Nr. 1 (Spirale), Nr. 4 (doppelter Ring).'] },
  { id: 'a2_osen', akt: 2, t: 'Mit der Witwe O-Sen über ihre Schale sprechen.', sichtbar: function () { return K.hatB('ofumiGlaeubiger'); }, fertig: function () { return K.hatB('schaleOSen'); }, hilfe: ['O-Sen sagt die Wahrheit: Ryōsai hatte ihre Schale nie. Wo hat er sie dann gesehen?', 'Besitz, Aufbewahrung und Ort der Begutachtung sind drei verschiedene Dinge. Das Gutachtenbuch nennt den Ort.', 'O-Sen → „Ihr verwahrt eine schwarze Mino-Schale“ → Ryōsais Gutachtenbuch vorlegen; dann Nr. 2 (drei Kerben) wählen.'] },
  { id: 'a2_sumiya', akt: 2, t: 'Bei Sumiya am Kamo die Schalen sehen.', sichtbar: function () { return K.hatB('ofumiGlaeubiger'); }, fertig: function () { return K.hatB('schalenSumiya'); }, hilfe: ['Sumiya hat keine Zeit, solange seine Träger streiten.', 'Zwei Träger, zwei Zahlen. Das Kerbholz liegt daneben – sieh dir jede Kerbe genau an.', 'Kerbholz genau untersuchen, die beiden hellen, frischen Kerben (7. und 12.) markieren, bestätigen. Dann Sumiya nach den Schalen fragen: Nr. 3 (kantig), Nr. 5 (breit, rötlich), Nr. 6 (Ritzlinie).'] },
  { id: 'a2_kihei', akt: 2, t: 'Herausfinden, was Kihei in seinem Kontor versteckt.', sichtbar: function () { return K.hatB('ofumiGlaeubiger'); }, fertig: function () { return K.hatB('gebuehrenbuch'); }, hilfe: ['Kihei redet nicht. Aber jemand in seinem Kontor wurde von ihm schlecht behandelt.', 'Hilf Matsu mit seinem Lohn. Danach erzählt er mehr – über ein zweites Buch.', 'Matsu → Lohnzettel ansehen → „Es fehlen 30 Mon“; Kihei → „Matsu fehlen dreißig Mon“; Matsu → „Führt Kihei noch andere Bücher?“; Kihei → „Öffnet die Truhe“ → z. B. „Matsu: Kihei hat ein zweites Buch“ vorlegen; Nr. 7 (Brennkorn) bestimmen.'] },
  { id: 'a2_tafel', akt: 2, t: 'Im Notizbuch eintragen, wer welche Schale hat.', sichtbar: function () { return K.F('tafel'); }, fertig: function () { return K.hatB('siebenBeiGlaeubigern'); }, hilfe: ['Im Notizbuch gibt es jetzt den Lesezeichen „Acht Schalen“.', 'Trage jede Nummer bei dem ein, bei dem du sie gesehen hast.', 'Nr. 1 und 4 → Yanagiya; Nr. 2 → O-Sen; Nr. 3, 5, 6 → Sumiya; Nr. 7 → Kihei; dann „Tafel prüfen“.'] },
  { id: 'a2_ende', akt: 2, t: 'In der Geschäftsstraße nach Neuigkeiten sehen.', sichtbar: function () { return K.hatB('siebenBeiGlaeubigern') && K.hatB('widerrufEntwurf'); }, fertig: function (S) { return S.akt > 2; }, hilfe: ['Jemand beobachtet dich schon eine Weile.', 'Geh in die Geschäftsstraße.', 'Geschäftsstraße → die Botin am Tor ansprechen.'] }
]);
})(K);
