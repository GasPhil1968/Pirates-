/* akt5.js — Akt V „Das Gewicht eines Wortes“: O-Fumis Krug, die Sichtprüfung an der Luke, Gonroku am Kamo,
   die Anhörung im Regen (Anklage, Kampf IV, die letzte Frage) und der Epilog. */
(function (K) {
'use strict';
const sag = function (w, t, o) { return K.sag(w, t, o); };
const setF = K.setF, H = K.H;
K.AKTE[5] = { titel: 'Das Gewicht eines Wortes', zeile: 'Was einer gesehen hat, wiegt so viel wie der Mann, der es sagt – und wie die, die für ihn aussagen.' };
K.Akt.nachspann[5] = async function () { await sag('jubei', '*O-Fumi wartet. Sie hat zum ersten Mal kein Preisschild im Gesicht.*'); };

// ---------------------------------------------------------------- O-Fumi und der Krug
K.redeOFumiKrug = async function () {
  if (K.hatB('gonrokuFrueh')) { await sag('ofumi', 'Ich habe Euch alles gesagt. Jetzt geht und holt den Jungen, bevor ihn ein anderer holt.'); return; }
  await sag('ofumi', 'Ihr wollt den Krug. Gut. Jetzt sage ich Euch, warum ich ihn nicht verkaufe.');
  await sag('ofumi', 'Am Morgen nach dem Brand, zur Stunde des Tigers, noch im Dunkeln. Ich schlug meinen Stand auf. Da kam Gonroku, der Träger, zitternd wie ein nasser Hund.');
  await sag('ofumi', 'Er sagte: „Die Kisten unter dem Tisch waren leer. Sie standen verkehrt herum, Deckel nach unten. Und die Lampe stand auf dem Tisch. Der Herr aus Kamigyō hat den Alten geschlagen.“');
  await sag('ofumi', 'Dann gab er mir den Krug und sagte: „Heb ihn auf, bis ich wiederkomme.“ Und lief. Das Lager haben sie erst zur Stunde des Drachen geöffnet. Da war ich schon lange hier und habe nichts gesagt.', { stimmung: 'ernst' });
  K.beweis('gonrokuFrueh');
  await sag('jubei', 'Warum nicht?');
  await sag('ofumi', 'Weil ein Träger gegen einen Verwalter aus Kamigyō so viel wiegt wie eine Scherbe gegen einen Krug. Und weil ich versprochen hatte, den Krug aufzuheben. Ich halte, was ich verspreche. Das ist mein ganzes Kapital.');
  await sag('ofumi', 'Jetzt nehmt ihn. Für einen Mon. Ihr seid der Erste, dem ich zutraue, dass er für einen Träger aussagt.');
  K.GS.flags.krugGekauft = true; K.neuMalen();
  K.gib('krug');
  await sag('jubei', '*Im Krug klappert etwas.*');
};

// ---------------------------------------------------------------- Nui im Brandhof (Sichtprüfung)
K.redeNui5 = async function () {
  return H.gespraech('nui', [
    { id: 'luke', t: 'Gonroku hat durch die Ladeluke gesehen.', wichtig: true, wenn: function () { return !K.hatB('sichtLuke'); }, f: async function () { await sag('nui', 'Dann knie dich hin, wo er gekniet hat. Ich sage dir, wo Vater lag. Ich habe es mir nicht ausgesucht, das zu wissen.', { stimmung: 'ernst' }); await sag('jubei', '*An der Ladeluke: genau untersuchen.*'); } },
    { id: 'gonroku', t: 'Warum hat Gonroku sich versteckt?', f: async function () { await sag('nui', 'Weil er etwas genommen hat, nehme ich an. Wer nichts genommen hat, rennt nicht.'); await sag('nui', 'Wenn er Vater hat sterben sehen, will ich, dass er es sagt. Auch wenn er ein Dieb ist. Gerade dann.'); } }
  ], 'Gleich.');
};

// ---------------------------------------------------------------- Gonroku
K.redeGonroku = async function () {
  const S = K.GS;
  if (S.flags.gonrokuMit) { await sag('gonroku', 'Ich komme mit. Ich hab’s gesagt. Fragt mich nicht noch mal, sonst überleg ich’s mir.'); return; }
  await sag('gonroku', 'Ich bin ein Holzbündel. Holzbündel reden nicht.');
  if (!K.hatB('gonrokuFrueh')) { await sag('jubei', '*Ich weiß zu wenig über ihn, um ihn zu überzeugen. Wer hat zuletzt mit ihm gesprochen?*'); return; }
  await sag('jubei', 'Du warst bei O-Fumi, vor der Öffnung des Lagers. Du hast ihr von den Kisten erzählt. Und von der Lampe.');
  await sag('gonroku', '… Die Alte hält ihr Wort, aber nicht ihren Mund.');
  await sag('gonroku', 'Wenn ich aussage, fragen sie, was ich an der Luke wollte. Und dann bin ich der Dieb, nicht er.');
  for (;;) {
    const w = await K.frage([
      { t: '„Du kommst mit, oder ich hole die Wache.“', id: 'a' },
      { t: '„Hier sind hundert Mon. Sag aus.“', id: 'b', wenn: function () { return K.hat('vorschuss'); } },
      { t: '„Ich sage für dich aus: Du wolltest den Lackkasten zurückbringen. Und die Marken geben wir den Eigentümern gemeinsam zurück.“', id: 'c', wenn: function () { return K.hat('pfandmarken'); } },
      { t: '(Noch nicht.)', id: 'x' }
    ]);
    if (w === 'x') { await sag('gonroku', 'Holzbündel haben Zeit.'); return; }
    if (w === 'a') { await sag('gonroku', 'Die Wache! Die hat Sōan zum Essen eingeladen, letztes Neujahr. Ich bin doch nicht blöd.'); continue; }
    if (w === 'b') { await sag('gonroku', 'Geld macht mich nicht ehrlicher, Herr. Nur reicher, und das hält bei mir nicht lange.'); continue; }
    break;
  }
  await sag('gonroku', 'Ihr … sagt für mich aus? Ein Rōnin für einen Träger?');
  await sag('jubei', 'Du bist in der Nacht zurückgekommen, um einen Kasten zurückzuschieben. Ein Dieb, der zurückbringt, ist nur halb ein Dieb. Die andere Hälfte erledigen wir zusammen.');
  await sag('gonroku', '…', { stimmung: 'ernst' });
  await sag('gonroku', 'Ich wollte den Lackkasten durch die Luke schieben. Drinnen stand die Lampe auf dem Tisch, sie leuchtete ihnen von unten ins Gesicht. Der Alte rief: „Ich ziehe mein Siegel zurück!“');
  await sag('gonroku', 'Der Herr aus Kamigyō, der mit der hohen Kappe – Sōan –, nahm den eisenbeschlagenen Kistendeckel und schlug zu. Einmal. Dann goss er das Öl ans Regal und hielt die Lampe dran.');
  await sag('gonroku', 'Ich bin gerannt. Bis zu O-Fumi. Dann zum Fluss. Seitdem bin ich ein Holzbündel.');
  K.beweis('gonrokuAussage'); setF('gonrokuMit'); K.figurenNeu();
  await sag('jubei', 'Komm. Die Residenz Fuyuno. Heute wird geredet.');
};

// ---------------------------------------------------------------- Kanbei am Tor (Akt V) und Bereitschaftsprüfung
function fehlend() {
  const l = [];
  if (!K.hatB('wareFort') && !(K.hatB('siebenBeiGlaeubigern') && K.hatB('achteBeiMasuya'))) l.push('dass die Ware vor dem Brand fort war');
  if (!K.hatB('widerrufEntwurf')) l.push('Ryōsais zerrissenen Widerruf');
  if (!K.hatB('matsuHoerte') && !K.hatB('gonrokuAussage')) l.push('ein unabhängig gehörtes Wort aus dem Streit');
  if (!K.hatB('gonrokuAussage')) l.push('Gonrokus Aussage');
  if (!K.hatB('gonrokuGlaubwuerdig')) l.push('den Beweis, dass Gonroku von der Luke aus sehen konnte, was er sagt (Notizbuch: Gegenüberstellen)');
  if (!K.hatB('chiyoSahSoan')) l.push('Chiyos Beobachtung');
  if (!K.hatB('alibiFalsch')) l.push('die Fehler in Sōans Alibi');
  if (!K.hatB('lampeHaken')) l.push('was Nui über die Lampe ihres Vaters weiß');
  return l;
}
K.redeKanbei5 = async function () {
  const f = fehlend();
  if (f.length) { await sag('kanbei', 'Der Herr empfängt Euch, Herr Mizuno. Aber sobald Ihr durch dieses Tor geht, gibt es kein Zurück. Seid Ihr bereit?'); await sag('jubei', '*Noch nicht. Mir fehlt: ' + f.join('; ') + '.*'); return; }
  await sag('kanbei', 'Der Herr ist bereit. Der Beamte des Stadtverwalters auch. Und Sōan … Sōan ist immer bereit.');
};
K.anhoerungTor = async function () {
  const f = fehlend();
  if (f.length) { await sag('jubei', '*Wenn ich jetzt hineingehe, redet Sōan mich in Grund und Boden. Mir fehlt noch: ' + f.join('; ') + '.*'); return; }
  await K.betreten('innenhof', 160, 196, 'r');
};

// ---------------------------------------------------------------- Innerer Hof: die Anhörung
K.raum({
  id: 'innenhof', name: 'Innerer Hof der Residenz', ortsteil: 'Residenz Fuyuno, Kamigyō – im Regen', ton: 'kamigyo', licht: 'regen', wetter: 'regen',
  malen: function (g, S) { K.MALEN.innenhof(g, S); }, vorne: function (g) { K.MALEN.innenhofVorne(g); },
  laufen: [[[20, 168], [364, 168], [364, 214], [20, 214]]],
  figuren: function (S) {
    if (S.ende) return [];
    const l = [
      { id: 'fuyuno', x: 170, y: 120, ansicht: 'f' }, { id: 'beamter', x: 226, y: 121, ansicht: 'f' },
      { id: 'soan', x: 84, y: 176, ansicht: 'r' }, { id: 'kanbei', x: 330, y: 180, ansicht: 'l' },
      { id: 'nui', x: 270, y: 204, ansicht: 'l' }, { id: 'gonroku', x: 214, y: 206, ansicht: 'l', anim: 'knien' }
    ];
    if (!S.flags.kampf4) l.push({ id: 'gonza', x: 46, y: 182, ansicht: 'r' }); else l.push({ id: 'gonza', x: 312, y: 200, ansicht: 'l', anim: 'knien' });
    if (K.hatB('chiyoSahSoan')) l.push({ id: 'chiyo', x: 300, y: 196, ansicht: 'l' });
    return l;
  },
  hotspots: [
    { id: 'soan', figur: 'soan', name: 'Sōan', schau: 'Sōan steht im Regen, als hätte er ihn bestellt.' },
    { id: 'fuyuno', figur: 'fuyuno', name: 'Herr Fuyuno', schau: 'Der Herr des Hauses. Jung für seinen Rang, müde für sein Alter.' },
    { id: 'beamter', figur: 'beamter', name: 'Beamter des Stadtverwalters', schau: 'Ein Beamter des Stadtverwalters. Er schreibt nicht mit. Er merkt sich alles.' }
  ],
  ausgaenge: [],
  betreten: async function (S) { if (!S.flags.anhoerungLaeuft && !S.ende) { S.flags.anhoerungLaeuft = true; K.UI.kino(true); try { await anhoerung(); } finally { K.UI.kino(false); } } }
});
const ANKLAGE = [
  { id: 'ware', t: 'Die acht Schalen waren nicht im Lager, als es brannte.', richtig: ['wareFort', 'siebenBeiGlaeubigern', 'achteBeiMasuya', 'keineSchaleVerbrannt', 'kistenUnterTisch', 'gebuehrenbuch'],
    gegen: { diktat: 'Meine eigene Liste? Ich habe diktiert, was ich glaubte. Glauben ist kein Verbrechen.', feuerGelegt: 'Das sagt, wo es brannte. Nicht, was dort stand.', widerrufEntwurf: 'Ein Entwurf über eine Liste ist kein Beweis über Schalen.', gutachtenbuch: 'Dass Ryōsai ohne Prüfung siegelte, sagt nichts darüber, wo die Schalen waren.', chiyoSahSoan: 'Eine Botin auf einem Dach sieht Menschen, keine Schalen.' } },
  { id: 'widerruf', t: 'Ryōsai wollte seinen eigenen Fehler berichtigen – das war der Streit.', richtig: ['widerrufEntwurf', 'matsuHoerte', 'gonrokuAussage'],
    gegen: { gutachtenbuch: 'Dass er ohne Prüfung siegelte, zeigt seinen Fehler – nicht, dass er ihn berichtigen wollte.', lampeHaken: 'Ein Haken in einem Arbeitszimmer. Ihr hängt Euer Gewicht an einen Haken, Herr Mizuno.', wareFort: 'Dass die Schalen fort waren, sagt nichts darüber, was ein alter Mann wollte.', diktat: 'Meine Liste kennt keine Absichten anderer.' } },
  { id: 'lager', t: 'Sōan war zur Zeit des Streits im Lager.', richtig: ['gonrokuAussage', 'gonrokuGlaubwuerdig', 'chiyoSahSoan', 'soanAmLager', 'alibiFalsch', 'soanKamZurueck'],
    gegen: { matsuHoerte: 'Der Junge hörte Ryōsai. Mich hat er nicht gehört. Wer weiß, mit wem der Alte stritt.', soanGastYanagiya: 'Yanagiya bestätigt, dass ich in seinem Haus war. Danke.', torknechtHerr: 'Der Knecht hat ein Paar Füße gesehen. Kyōto ist voller Füße.', kikuAbend: 'Ich ging früher, als ich sagte. Ein Verwalter verwechselt die Essenszeiten. Hängt mich dafür.', diktat: 'Meine Liste. Wieder.' } }
];
async function anhoerung() {
  const S = K.GS;
  await sag(null, 'Regen auf Holz. Auf niedrigen Tabletts liegen die Schalen, die man finden konnte, daneben Gutachten und Pfandscheine. Herr Fuyuno sitzt auf der Galerie, neben ihm ein Beamter des Stadtverwalters.');
  await sag('fuyuno', 'Mizuno Jūbei. Mein Verwalter sagt, Ihr habet Euch bezahlen lassen, um einen Verlust zu bestätigen. Jetzt sagt Ihr, es habe keinen Verlust gegeben, sondern einen Toten zu viel.');
  await sag('beamter', 'Ihr sagt, Tsuji Ryōsai starb nicht im Feuer. Wen beschuldigt Ihr?');
  // Falsche Beschuldigungen sind möglich und werden konkret erwidert
  for (;;) {
    const w = await K.frage([{ t: 'Den Lagerhalter Kihei.', id: 'kihei' }, { t: 'Den Händler Masuya.', id: 'masuya' }, { t: 'Die Botin Chiyo.', id: 'chiyo' }, { t: 'Den Verwalter Sōan.', id: 'soan' }]);
    if (w === 'soan') break;
    K.Ton && K.Ton.effekt('falsch');
    if (w === 'kihei') { await sag('beamter', 'Kihei? Er hat Pfänder vermittelt und dafür Gebühren genommen, das ist bewiesen und wird bestraft. Aber in der Brandnacht stand er mit der halben Nachbarschaft am Brunnen und reichte Eimer. Zwanzig Zeugen.'); await sag('jubei', '*Stimmt. Ein Mitwisser, kein Mann im Lager.*'); }
    else if (w === 'masuya') { await sag('beamter', 'Masuya hat eine Schale in schlechtem Glauben gekauft und schleifen lassen. Er war an jenem Abend in seinem Teeraum, mit Gästen aus Sakai. Für Gier gibt es andere Strafen.'); }
    else { await sag('chiyo', 'Ich war auf einem Dach, Herr Mizuno. Dächer haben keine Luken.', { stimmung: 'ernst' }); await sag('beamter', 'Die Botin hat ausgesagt, nicht gestanden. Verwechselt das nicht.'); }
  }
  await sag('jubei', 'Ich beschuldige Sōan, Verwalter dieses Hauses.');
  await sag('soan', 'Natürlich.', { stimmung: 'laecheln' });
  await sag('beamter', 'Dann baut Eure Anklage auf. Drei Dinge müsst Ihr zeigen, jedes mit zwei Belegen. Herr Sōan darf widersprechen.');
  for (let i = 0; i < ANKLAGE.length; i++) {
    const a = ANKLAGE[i];
    if (a.id === 'lager' && !S.flags.kampf4) await kampf4();
    await sag('jubei', a.t);
    const genutzt = [];
    while (genutzt.length < 2) {
      const id = await K.Buch.waehlen('Anklage ' + (i + 1) + ' von 3 – Beleg ' + (genutzt.length + 1) + ' von 2', a.t + (genutzt.length ? ' (Schon vorgelegt: ' + K.BEWEISE[genutzt[0]].titel + ')' : ''), null);
      if (!id) { await sag('beamter', 'Wir warten, Herr Mizuno. Der Regen wartet auch.'); continue; }
      if (genutzt.indexOf(id) >= 0) { await sag('beamter', 'Das habt Ihr schon vorgelegt. Ein Beleg zählt einmal.'); continue; }
      if (a.richtig.indexOf(id) < 0) { K.Ton && K.Ton.effekt('falsch'); await sag('soan', a.gegen[id] || 'Das beweist nichts von dem, was Ihr behauptet. Ihr legt Papier auf Papier, Herr Mizuno.', { stimmung: 'laecheln' }); continue; }
      if (id === 'gonrokuAussage' && !K.hatB('gonrokuGlaubwuerdig')) { await sag('soan', 'Ein Träger, der Pfänder unterschlagen hat und sich versteckt. Beweist erst, dass er überhaupt sehen konnte, was er sagt.'); continue; }
      if (id === 'gonrokuAussage') { await sag('soan', 'Ein Dieb!'); await sag('jubei', 'Ein Dieb, der vor der Öffnung des Lagers beschrieb, was nur von der Ladeluke aus zu sehen war: die leeren Kisten, verkehrt herum, unter dem Tisch. Der Brandboden zeigt genau das. O-Fumi hat es gehört, zur Stunde des Tigers.'); await sag('beamter', 'Die Händlerin hat es mir heute Morgen bestätigt. Fahrt fort.'); }
      K.Ton && K.Ton.effekt('richtig');
      genutzt.push(id);
      await sag('beamter', genutzt.length === 1 ? 'Ein Beleg. Weiter.' : 'Zwei Belege. Das genügt für diesen Punkt.');
    }
    if (a.id === 'ware') await sag('fuyuno', 'Meine Schalen. Verpfändet. Unter meinem Dach.', { stimmung: 'ernst' });
    if (a.id === 'widerruf') await sag('nui', 'Er wollte es sagen. Vor allen. Das war sein letzter Satz.', { stimmung: 'ernst' });
  }
  // Stille, dann die letzte Frage
  await sag(null, 'Dann wird es still. Nur der Regen auf den Dachrändern.');
  await sag('soan', 'Ein Dieb, eine Botin, die Briefe liest, ein Blinder, der Stimmen kennt. Und ein Rōnin, der seinem Lehrer nie verziehen hat.', { stimmung: 'ernst' });
  await sag('soan', 'Ich war an jenem Abend nicht im Lager. Ich habe die Schalen verpfändet, um dieses Haus zu nähren – das gebe ich zu, vor meinem Herrn. Aber ich habe niemanden erschlagen.');
  await sag('jubei', '*Eine letzte Frage. Eine, auf die es keine zweite glaubwürdige Antwort gibt. Welcher Beleg?*');
  for (;;) {
    const id = await K.Buch.waehlen('Der letzte Beleg', 'Lege Sōan den Beleg vor, aus dem die letzte Frage folgt.', null);
    if (!id) { await sag('beamter', 'Wir warten.'); continue; }
    if (id !== 'diktat' && id !== 'lampeWiderspruch') {
      const ant = { gonrokuAussage: 'Das Wort eines Diebes. Ihr habt es schon vorgelegt.', chiyoSahSoan: 'Sie sah einen Gang im Dunkeln. Ich gehe wie viele alte Männer.', alibiFalsch: 'Ich habe mich in der Zeit geirrt. Ein Irrtum ist kein Schlag.', widerrufEntwurf: 'Ein Entwurf. Ein alter Mann zerreißt Papier.', lampeHaken: 'Ein Haken in Ryōsais Zimmer. Wir waren nicht in Ryōsais Zimmer.', achteBeiMasuya: 'Die Schale. Ich habe gestanden, dass ich verpfändet habe.' };
      K.Ton && K.Ton.effekt('falsch'); await sag('soan', ant[id] || 'Und? Darauf habe ich Euch schon geantwortet.'); continue;
    }
    break;
  }
  await sag('jubei', 'Am Morgen nach dem Brand habt Ihr Kihei diktiert: „Die Lampe stand auf dem Arbeitstisch. Das Öl muss übergelaufen sein.“ Ich habe die Abschrift hier, in Kiheis Hand.');
  await sag('jubei', 'Ryōsai stellte nie Licht neben Papier. Er hängte die Lampe an den Haken, sein Leben lang. Und als das Lager geöffnet wurde, war vom Tisch nur Kohle übrig. Niemand konnte erkennen, was darauf gestanden hatte.');
  for (;;) {
    const q = await K.frage([
      { t: '„Habt Ihr Ryōsai getötet?“', id: 'a' },
      { t: '„Warum habt Ihr die Schalen verpfändet?“', id: 'b' },
      { t: '„Wer hat Euch von der Lampe erzählt?“', id: 'd' },
      { t: '„Wann habt Ihr die Lampe auf dem Tisch gesehen, Sōan?“', id: 'c' }
    ]);
    if (q === 'c') break;
    K.Ton && K.Ton.effekt('falsch');
    if (q === 'a') await sag('soan', 'Nein. Dreißig Jahre Dienst sagen nein.');
    else if (q === 'b') await sag('soan', 'Um Löhne zu zahlen. Fragt O-Kiku, fragt den Jungen, der das Holz bringt. Das ist eine Schande. Kein Mord.');
    else await sag('soan', 'Niemand. Es war eine Vermutung. Wo stellt man eine Lampe hin?');
    await sag('jubei', '*Darauf hat er eine Antwort. Eine schlechte vielleicht – aber eine.*');
  }
  await sag('jubei', 'Wann habt Ihr die Lampe auf dem Tisch gesehen, Sōan?');
  await K.warte(900);
  await sag(null, 'Sōan öffnet den Mund. Schließt ihn. Der Regen fällt weiter.');
  await sag('soan', '…', { stimmung: 'ernst' });
  await sag('soan', 'Ich habe sie selbst dorthin gestellt. Damit er meine Liste lesen kann. Er wollte sie lesen, ehe er sie widerrief, Wort für Wort. So war er.', { stimmung: 'ernst' });
  await sag('soan', 'Er sagte: „Ich ziehe mein Siegel zurück.“ Und ich sah dieses Haus vor mir. Die Köchin, den Jungen mit dem Holz, Kanbeis Vater, der hier gestorben ist. Alle Namen. Ich kenne sie alle.');
  await sag('soan', 'Seinen Namen hätte ich auch kennen sollen.');
  await sag('fuyuno', 'Sōan.', { stimmung: 'ernst' });
  await sag('beamter', 'Der Verwalter Sōan gesteht, Tsuji Ryōsai im Lager des Hauses Izutsuya erschlagen und das Feuer gelegt zu haben. Darauf steht der Tod.');
  await sag('fuyuno', 'Er hat meinem Haus dreißig Jahre gedient. Er hat aus eigener Tasche Löhne gezahlt, als ich es nicht konnte. Gewährt ihm, dass er es selbst tut.', { stimmung: 'ernst' });
  await sag('beamter', 'Morgen früh, in diesem Hof. Der Lagerhalter Kihei wird für die Pfandvermittlung belangt. Und wer die Shinobi am Fluss bezahlt hat, steht wohl auch fest.');
  await sag('soan', 'Ich danke Euch, Herr. Kanbei – wenn du es tust, zittert die Klinge nicht.', { stimmung: 'ernst' });
  await sag('kanbei', 'Sie wird nicht zittern.');
  await sag('jubei', 'Und der Träger Gonroku?');
  await sag('beamter', 'Er hat zwei Pfänder unterschlagen.');
  K.weg('gi');
  await sag('jubei', 'Und kam in der Nacht zurück, um eines davon wiederzubringen. Ich sage für ihn aus. Die Marken liegen hier; die Eigentümer bekommen ihre Pfänder von ihm selbst zurück.');
  await sag('beamter', '… Das Wort eines Rōnin wiegt nicht viel. Aber es wiegt. Er wird die Pfänder zurückbringen und die Gebühren abarbeiten. Bei Sumiya, scheint mir.');
  await sag('gonroku', 'Holzkohle. Natürlich Holzkohle.');
  setF('gestaendnis');
  await K.Film.spielen('soan');
  await K.Kampf.spielen('k5');
  await epilog();
}
K.KAEMPFE.k4 = {
  hg: 'innenhof', breite: 384, licht: 'regen', regen: true,
  akteure: { jubei: { x: 160, y: 196, dir: 'r', pose: 'stehen' }, gonroku: { x: 214, y: 206, dir: 'l', pose: 'knien' }, gonza: { x: 46, y: 182, dir: 'r', pose: 'stehen' }, soan: { x: 84, y: 176, dir: 'r', pose: 'stehen' }, kanbei: { x: 330, y: 180, dir: 'l', pose: 'stehen' }, nui: { x: 270, y: 204, dir: 'l', pose: 'stehen' } },
  schritte: [
    { t: 0, a: 'gonza', pose: 'k_ziehen', text: 'Sōans Gefolgsmann Gonza tritt vor. Er will die Anhörung beenden, bevor der Träger spricht.' },
    { t: 700, a: 'gonza', x: 150, y: 200, d: 650, pose: 'k_hoch', ton: 'zisch' }, { t: 700, a: 'nui', pose: 'staunen' },
    { t: 950, a: 'jubei', x: 192, y: 202, d: 260, pose: 'k_ziehen', dir: 'l', text: 'Jūbei stellt sich zwischen Gonza und Gonroku.' },
    { t: 1450, a: 'gonza', pose: 'k_schlag', dir: 'r' },
    { t: 1500, a: 'jubei', pose: 'k_parade', ton: 'schwert', funken: [186, 150], blitz: true, wackel: 3, text: 'Eine einzige Parade. Stahl auf Stahl, dann nur noch Regen.' },
    { t: 2100, a: 'jubei', pose: 'k_schlag', ton: 'schlag' }, { t: 2100, a: 'gonza', pose: 'k_taumel', x: 132, d: 250 },
    { t: 2600, a: 'gonza', pose: 'k_fall', ton: 'fall' }, { t: 2600, a: 'kanbei', x: 160, y: 194, d: 600, pose: 'gehen' },
    { t: 3200, a: 'kanbei', pose: 'k_fangen', text: 'Kanbei drückt Gonza in den Kies. „Nicht in diesem Hof.“' },
    { t: 3900, a: 'jubei', pose: 'stehen', text: 'Dann ist es still. Niemand rührt sich.' }, { t: 3900, a: 'nui', pose: 'stehen' },
    { t: 4600, text: '' }
  ],
  dauer: 5000
};
async function kampf4() {
  const S = K.GS;
  await sag('jubei', 'Ich rufe den Träger Gonroku.');
  await sag('gonroku', 'Ich … ich stand an der Ladeluke, in der Nacht, als –');
  await K.Kampf.spielen('k4');
  setF('kampf4'); K.figurenNeu();
  await sag('fuyuno', 'Gonza! In meinem Hof!', { stimmung: 'zorn' });
  await sag('kanbei', 'Er hat das Schwert gegen einen Zeugen gezogen, Herr. Ich habe ihn gehindert. Bestraft mich, wenn das falsch war.');
  await sag('fuyuno', 'Nein, Kanbei. Das war das Erste heute, das richtig war.');
  await sag('beamter', 'Der Zeuge spricht weiter. Die Anklage auch.');
}

// ---------------------------------------------------------------- Epilog
async function epilog() {
  const S = K.GS;
  await K.blende(true, 900);
  await sag(null, 'Später. Der Regen hat aufgehört. Im Hof stehen nur noch Jūbei und Nui.');
  await K.blende(false, 600);
  await sag('nui', 'Er hat sich geirrt, Jūbei. Er hat ein Siegel unter eine Liste gesetzt, die er nicht geprüft hat. Und dann wollte er es berichtigen und ist dafür gestorben.');
  await sag('nui', 'Was sagen wir über ihn? Ich will es nicht allein entscheiden.', { stimmung: 'ernst' });
  const w = await K.frage([
    { t: '„Öffentlich: Er hat sich geirrt, und er wollte es sagen. Beides soll man über ihn wissen.“', id: 'oeffentlich' },
    { t: '„Im engen Kreis: das Haus Fuyuno, die Gläubiger, wir. Die Stadt muss nicht alles wissen, um das Richtige zu wissen.“', id: 'eng' }
  ]);
  S.flags.epilog = w; K.weg(w === 'oeffentlich' ? 'makoto' : 'jin');
  if (w === 'oeffentlich') {
    await sag('nui', 'Ja. Er hat mir beigebracht, dass man eine Zeichnung nicht schöner macht, als das Stück ist.');
    await K.betreten('gasse', 330, 186, 'r');
    await sag(null, 'Sieben Tage später, in der Geschäftsstraße. Vor O-Fumis Laden hängt ein Blatt: Ryōsais Widerruf, abgeschrieben in Nuis Hand, darunter ihre Zeichnung der achten Schale – mit dem Ausbruch.');
    await sag('ofumi', 'Die Leute bleiben stehen und lesen. Einer hat gesagt: „Ein Schätzer, der zugibt, dass er nicht hingesehen hat.“ Ein anderer: „Das hätte ich ihm nicht zugetraut.“ Beides ist ein Lob, wenn man es richtig hört.');
    await sag('genshichi', 'Ich spiele heute die ganze Strophe. Bis zum Ende. Es ist nicht fröhlich, aber es ist zu Ende.');
    await sag('jubei', '*Ich habe ihm einmal vor allen Leuten widersprochen. Jetzt widerspricht er sich selbst, vor denselben Leuten. Er hat gewonnen.*');
  } else {
    await sag('nui', 'Ja. Die, die es wissen müssen, werden es wissen. Die anderen erinnern sich an einen Mann, der gut hinsah – meistens.');
    await K.betreten('studier', 200, 196, 'l');
    await sag(null, 'Sieben Tage später, in Ryōsais Arbeitszimmer. Herr Fuyuno hat einen Brief geschickt, mit seinem Siegel: Das Haus erkennt an, dass Tsuji Ryōsai seinen Fehler selbst berichtigen wollte, und bittet um Verzeihung. Der Brief liegt in der Nische, neben der Schale in Tusche.');
    await sag('nui', 'Die Gläubiger haben ihre Pfänder dem Haus Fuyuno zurückgegeben, gegen das, was Masuya zahlen muss. O-Sen hat mir eine Kerze geschickt.');
    await sag('jubei', '*Kein Blatt an einer Ladentür. Ein Brief in einer Nische. Manche Wahrheiten wiegen mehr, wenn man sie nicht ausruft.*');
  }
  await sag('nui', 'Die achte Schale geht morgen zurück nach Kamigyō. Masuya hat ihren Ausbruch wegschleifen lassen, damit niemand sie erkennt.', { stimmung: 'ernst' });
  await sag('nui', 'O-Fumi hat mir Scherben geschickt, Lack und ein wenig Gold. Man könnte die Stelle füllen – so, dass man sieht, wo sie war.');
  const kw = await K.frage([{ t: '„Zeigt her. Wir machen es zusammen.“', id: 'ja' }, { t: '„Lasst sie, wie sie ist. Auch glatt ist sie eine Wahrheit.“', id: 'nein' }]);
  if (kw === 'ja') { const ok = await K.UI.nahansicht('kintsugi'); if (ok) { S.flags.kintsugi = true; K.vertrauen('kintsugi'); await sag('nui', 'Man sieht es. Gut so.', { stimmung: 'laecheln' }); } }
  else await sag('nui', 'Vielleicht. Er hätte gesagt: Der Fuß weiß es trotzdem.');
  if ((S.nuiVertrauen || 0) >= 2) await sag('nui', 'Wenn Ihr ein Gutachten macht – fangt Ihr dann auch beim Fuß an?');
  await sag('nui', 'Was macht Ihr jetzt, Jūbei? Kisten zählen?');
  await sag('jubei', 'Man hat mich gefragt, ob ich ein Gutachten prüfen kann. Ich habe gesagt: nur mit jemandem, der zeichnet.');
  await sag('nui', '… Ich mische die Tusche selbst. Das ist teurer.', { stimmung: 'laecheln' });
  await K.Film.spielen('epilog');
  S.ende = true;
  K.kein_auto = true;
  await abspann();
}
async function abspann() {
  const S = K.GS;
  const nf = (K.NEBENFAELLE || []).filter(function (n) { return n.fertig(S); }).length;
  const d = K.UI.el('div', 'abspann');
  d.innerHTML = '<p style="font-size:1.2em"><b>Die achte Schale von Kyōto</b></p>' +
    '<p>Sōan ist überführt. ' + (S.flags.wegChiyo ? 'Chiyo hat ihre Quelle offengelegt und ist frei, ihren eigenen Weg zu laufen.' : 'Nuis Zeichnung hat die Herkunft der achten Schale belegt; Chiyos Quelle blieb verborgen.') + ' ' + (S.flags.epilog === 'oeffentlich' ? 'Ryōsai wird öffentlich als fehlbarer Mann gewürdigt.' : 'Ryōsais Mitschuld wurde im engen Kreis geklärt.') + '</p>' +
    '<p class="klein">Spielzeit: ' + K.UI.zeitText(S.spielMs) + ' · Hilfen genutzt: ' + S.hilfeGenutzt + ' · Nebenfälle: ' + nf + ' von 3 · Einträge im Notizbuch: ' + S.beweise.length + '</p>' +
    '<p class="klein">Geschichte, Figuren, Orte, Grafik, Musik und Programm sind für dieses Spiel neu entstanden. Schrift: Atkinson Hyperlegible (SIL Open Font License).</p>';
  const b = K.UI.el('button', 'knopf breit', 'Zum Titelbild'); b.onclick = function () { K.UI.alleFensterZu(); K.kein_auto = false; K.UI.titel(); };
  d.appendChild(b);
  K.UI.fenster('fEnde', 'Ende', d, { ohneZu: true });
}

// ---------------------------------------------------------------- Aufgaben Akt V
K.aufgaben([
  { id: 'a5_ofumi', akt: 5, t: 'Hören, was O-Fumi über den gesprungenen Krug zu sagen hat.', fertig: function () { return K.hatB('gonrokuFrueh'); }, hilfe: ['O-Fumi hat nach dir geschickt.', 'Frag sie nach dem Krug.', 'O-Fumi → „Der Krug – gehört er Gonroku?“'] },
  { id: 'a5_krug', akt: 5, t: 'Den Krug untersuchen.', sichtbar: function () { return K.hat('krug') || K.hat('pfandmarken'); }, fertig: function () { return K.hatB('pfandmarken'); }, hilfe: ['Im Krug klappert etwas.', 'Sieh dir den Krug im Tragetuch an.', 'Krug antippen → Ansehen.'] },
  { id: 'a5_luke', akt: 5, t: 'Am Brandhof prüfen, was man von der Ladeluke aus sieht.', sichtbar: function () { return K.hatB('gonrokuFrueh'); }, fertig: function () { return K.hatB('sichtLuke'); }, hilfe: ['Gonroku stand an der Ladeluke. Konnte er von dort sehen, was er beschrieb?', 'Brandhof → Ladeluke → genau untersuchen. Tippe alles an, was du von dort aus siehst – und was nicht.', 'Tischplatz, unter dem Tisch, Lampenplatz, Fundort und das Haupttor antippen.'] },
  { id: 'a5_schluss', akt: 5, t: 'Im Notizbuch klären, ob Gonroku glaubwürdig ist.', sichtbar: function () { return K.hatB('gonrokuFrueh'); }, fertig: function () { return K.hatB('gonrokuGlaubwuerdig'); }, hilfe: ['Was Gonroku vor der Öffnung sagte, passt zu etwas, das du im ersten Akt gesehen hast.', 'Stelle seine frühe Aussage den Kisten unter dem Tisch gegenüber, dann das Ergebnis der Sichtprüfung.', '„O-Fumi: Was Gonroku vor der Öffnung sagte“ ↔ „Leere Kisten unter dem Arbeitstisch“; dann „Gonroku sah ins Lager …“ ↔ „Von der Ladeluke sieht man unter den Tisch“.'] },
  { id: 'a5_gonroku', akt: 5, t: 'Gonroku finden und zur Aussage bewegen.', sichtbar: function () { return K.hatB('gonrokuFrueh'); }, fertig: function (S) { return !!S.flags.gonrokuMit; }, hilfe: ['Wer sich am Kamo versteckt, ist schnell weg – sagt Sumiya.', 'Am Kamo-Ufer, hinter den Holzbündeln. Drohungen und Geld helfen nicht.', 'Kamo-Ufer → Gonroku → „Ich sage für dich aus … Marken zurückgeben“ (dafür die Pfandmarken aus dem Krug holen).'] },
  { id: 'a5_anhoerung', akt: 5, t: 'Zur Anhörung in die Residenz Fuyuno gehen.', sichtbar: function (S) { return !!S.flags.gonrokuMit; }, fertig: function (S) { return !!S.flags.gestaendnis; }, hilfe: ['Kamigyō, das Tor der Residenz. Kanbei sagt dir, ob dir noch etwas fehlt.', 'In der Anhörung brauchst du für jede Behauptung zwei Belege. Zum Schluss: Woher wusste Sōan, wo die Lampe stand?', 'Belege: Ware fort / sieben bei Gläubigern; Widerruf / Matsu hörte; Gonrokus Aussage / Chiyo sah Sōan. Zuletzt „Sōans Diktat“ vorlegen und fragen: „Wann habt Ihr die Lampe auf dem Tisch gesehen?“'] }
]);
})(K);
