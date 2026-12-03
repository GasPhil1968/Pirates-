/* akt3.js — Akt III „Das abgebrochene Lied“: Kamigyō-Straße, Residenz (Vordach, Küchenhof), Yanagiyas Dienerschaft,
   Genshichi, die Tagesuhr, der nächtliche Heimweg am Kamo (Kampf II). */
(function (K) {
'use strict';
const sag = function (w, t, o) { return K.sag(w, t, o); };
const setF = K.setF, H = K.H;
K.AKTE[3] = { titel: 'Das abgebrochene Lied', zeile: 'Ein Abend in zwei Häusern. Eine Strophe, die nicht zu Ende gespielt wurde.' };
K.pruefeUhr = function () { if (K.hatB('kikuAbend') && K.hatB('magdAbend') && !K.F('tagesuhr')) { setF('tagesuhr'); K.UI.toast('Im Notizbuch: Lesezeichen „Tagesuhr“ – lege die Handlungen des Abends in ihre Reihenfolge.'); } };
K.Akt.nachspann[3] = async function () {
  await sag('jubei', '*Kamigyō. Hier sind die Straßen breiter und die Mauern höher. Man hört eine Baustelle im Westen – der neue Palast des Kampaku. Die Steinkarren lassen keinen Tag aus.*');
  K.UI.toast('Das Tor der Residenz Fuyuno liegt links.');
};

// ---------------------------------------------------------------- Kamigyō-Straße
K.raum({
  id: 'kamigasse', name: 'Straße in Kamigyō', ortsteil: 'Oberstadt, vor der Residenz Fuyuno', breite: 576, ton: 'kamigyo',
  malen: function (g, S) { K.MALEN.kamigasse(g, S); },
  laufen: [[[0, 152], [576, 152], [576, 214], [0, 214]]],
  figuren: function (S) {
    const l = [];
    if (S.akt === 3) l.push({ id: 'genshichi', x: 436, y: 158, ansicht: 'l', anim: 'sitzen' });
    if (S.akt === 3) l.push({ id: 'moench', x: 300, y: 196, ansicht: 'l', leben: function (a, dt) { if (Math.random() < dt / 6000) K.geh(a.id, 40 + Math.random() * 280, 176 + Math.random() * 34); } });
    if (S.akt === 5) l.push({ id: 'kanbei', x: 124, y: 162, ansicht: 'r' });
    return l;
  },
  hotspots: [
    { id: 'genshichi', figur: 'genshichi', name: 'Genshichi, Lautenspieler', starr: true, rede: function () { return redeGenshichi(); }, gib: { plektron: function () { return plektronGeben(); } }, schau: 'Ein blinder Lautenspieler mit geschorenem Kopf, die Biwa auf den Knien. Er stimmt, obwohl alles gestimmt ist.' },
    { id: 'moench', figur: 'moench', name: 'Wandermönch', wenn: function (S) { return S.akt === 3; }, rede: async function () { await sag('moench', 'Der Palast da drüben wird so groß, dass man ihn von Shimogyō aus sehen wird. Dann wissen die unten wenigstens, wohin sie die Steuern tragen.'); } },
    { id: 'kanbei', figur: 'kanbei', name: 'Kanbei', wenn: function (S) { return S.akt === 5; }, rede: function () { return K.redeKanbei5(); }, schau: 'Kanbei steht am Tor wie ein Pfosten, der sich entschieden hat.' },
    { id: 'laterne', name: 'Steinlaterne', r: [228, 100, 16, 46], hin: [236, 168], schau: 'Eine Steinlaterne vor dem Tor. Nachts brennt darin ein einzelnes Licht, damit Gäste den Weg finden – und damit man sieht, wer kommt.' },
    { id: 'mauer', name: 'Erdmauer', r: [0, 96, 140, 50], hin: [70, 166], schau: 'Eine Erdmauer mit Ziegelkappe. Sie sagt: Hier wohnt jemand, der es sich leisten kann, nicht gesehen zu werden.' },
    { id: 'baustelle', name: 'Baustelle in der Ferne', r: [320, 30, 100, 46], nichtHin: true, schau: 'Gerüste. Der Kampaku baut sich einen Palast, und halb Kyōto trägt Steine. Die andere Hälfte schaut zu und rechnet.' }
  ],
  ausgaenge: [
    { id: 'tor', name: 'Tor der Residenz Fuyuno', r: [152, 86, 58, 60], hin: [182, 160], nach: 'vordach', ankunft: [60, 186, 'r'], geh: async function (S) {
      if (S.akt === 5) { await K.anhoerungTor(); return; }
      if (S.akt < 3) { await sag('jubei', 'Ich habe dort nichts verloren. Noch nicht.'); return; }
      await K.betreten('vordach', 60, 186, 'r');
    } },
    { id: 'sued', name: 'Nach Süden (Stadtplan)', r: [540, 150, 36, 64], hin: [560, 186], nach: 'karte', geh: async function () { await K.UI.karte(); } }
  ]
});
async function redeGenshichi() {
  const S = K.GS;
  if (!S.flags.genshichiBegruesst) {
    S.flags.genshichiBegruesst = true;
    await sag('genshichi', 'Holzsohlen, die hinten etwas schleifen. Ein Schwert, das beim Gehen an die Hüfte schlägt. Ihr seid kein Bote und kein Kaufmann.');
    await sag('jubei', 'Mizuno Jūbei. Ich frage nach dem Abend des Brandes.');
    await sag('genshichi', 'Dann fragt. Aber fragt nach dem, was ich gehört habe. Gesehen habe ich seit dreißig Jahren nichts.', { stimmung: 'laecheln' });
  }
  return H.gespraech('genshichi', [
    { id: 'wo', t: 'Wo habt Ihr an jenem Abend gespielt?', f: async function () { await sag('genshichi', 'Bei Yanagiya, im Küchenhof, für die Dienerschaft. Ein Gast hatte die Strophe vom Abschied des Atsumori bestellt.'); } },
    { id: 'suggestiv1', t: 'Sōan kam also mitten im Lied zurück?', f: async function () { await sag('genshichi', 'Langsam, Herr. Ich habe niemanden „zurückkommen“ sehen. Ich habe gar niemanden gesehen.'); await sag('genshichi', 'Und Sōans Stimme kenne ich nicht. Ich kenne eine Stimme. Ob sie Sōan gehört, müsst Ihr herausfinden, nicht ich.', { stimmung: 'ernst' }); } },
    { id: 'abbruch', t: 'Was habt Ihr gehört, als Ihr abbracht?', wichtig: true, f: async function () { await sag('genshichi', 'Schritte von der Hintergasse. Holzsohlen auf den Steinen vor dem Küchentor. Der Knecht fragte etwas. Eine Stimme antwortete: „Ich habe nur nach meinem Träger gesehen.“'); await sag('genshichi', 'Die Diener standen auf, um sich zu verneigen. Man spielt nicht in Rücken. Also hörte ich auf.'); S.flags.genshichiAbbruch = true; } },
    { id: 'stimme', t: 'Kanntet Ihr die Stimme?', wichtig: true, wenn: function (S) { return S.flags.genshichiAbbruch; }, f: async function () { await sag('genshichi', 'Ja. Es war dieselbe Stimme, die vorher vom Gastzimmer her die Strophe für uns bestellt hatte. Sie hat einen Hauch Kamigyō in den Vokalen, und sie wartet nie auf Antwort.'); await sag('genshichi', 'Wer im Gastzimmer sitzt, kommt nicht von der Hintergasse herein. Es sei denn, er war vorher hinausgegangen.'); K.beweis('genshichiStimme'); } },
    { id: 'suggestiv2', t: 'Dann hat die Feuerglocke Euch unterbrochen?', f: async function () { await sag('genshichi', 'Habe ich das gesagt? Nein.'); } },
    { id: 'glocke', t: 'Wann habt Ihr die Feuerglocke gehört?', wichtig: true, f: async function () { await sag('genshichi', 'Viel später. Da war meine Laute schon im Sack und mein Brei gegessen. Die Mägde spülten, ich hörte das Wasser.'); K.beweis('genshichiGlocke'); } },
    { id: 'spielen', t: 'Spielt mir die Strophe, so weit wie an jenem Abend.', f: async function () { await K.UI.nahansicht('lied'); await sag('genshichi', 'Hier hörte ich auf. „Er wendet sein Pferd im Wellensaum, und –“. Der Rest gehört einem anderen Abend.'); } },
    { id: 'plektron', t: 'Ihr sucht etwas in Euren Ärmeln.', wenn: function (S) { return !S.flags.nf_plektron; }, f: async function (S) { S.flags.nfPlektronGesehen = true; await sag('genshichi', 'Meinen Ersatzstreifen. Horn, für das Plektrum. Ich habe ihn an jenem Abend verloren, bei Yanagiya. Ohne ihn spiele ich mit einem Riss im Klang.'); } },
    { id: 'plektronGeben', t: 'Ist das Euer Hornstreifen?', wenn: function (S) { return K.hat('plektron'); }, f: function () { return plektronGeben(); } }, 
    { id: 'heim', t: 'Darf ich Euch heute Abend nach Hause begleiten?', wichtig: true, wenn: function () { return K.hatB('alibiFalsch') && K.hatB('genshichiStimme') && !K.F('kampf2'); }, f: async function () { await K.nachtweg(); return 'ende'; } }
  ], 'Danke, Genshichi.');
}

async function plektronGeben() { K.weg_('plektron'); await sag('jubei', 'Ist das Euer Hornstreifen? Er lag bei Yanagiya unter der Matte.'); await sag('genshichi', 'Das ist er. Ich kenne ihn an der Kerbe.'); await sag('genshichi', 'Dafür ein Rat, umsonst: Frag nie einen Zeugen, ob er etwas gesehen hat. Frag ihn, was er wahrgenommen hat. Dann lügt er seltener – auch sich selbst nicht an.'); H.nebenfall('plektron'); }
// ---------------------------------------------------------------- Residenz: Vordach
K.raum({
  id: 'vordach', name: 'Unter dem Vordach', ortsteil: 'Residenz Fuyuno, Kamigyō', ton: 'kamigyo',
  malen: function (g, S) { K.MALEN.vordach(g, S); }, vorne: function (g) { K.MALEN.vordachVorne(g); },
  laufen: [[[12, 152], [372, 152], [372, 214], [12, 214]]],
  figuren: function (S) { const l = []; if (S.flags.soanVordach && !S.flags.vordachRaus) l.push({ id: 'soan', x: 300, y: 172, ansicht: 'l' }); if (S.flags.soanVordach && !S.flags.vordachRaus) l.push({ id: 'kanbei', x: 344, y: 190, ansicht: 'l' }); return l; },
  hotspots: [
    { id: 'soan', figur: 'soan', name: 'Sōan', wenn: function (S) { return S.flags.soanVordach && !S.flags.vordachRaus; }, rede: function () { return redeSoan3(); }, schau: 'Sōan, hier in seinem Haus. Er wirkt größer als im Brandhof. Häuser machen das mit ihren Verwaltern.' },
    { id: 'kanbei', figur: 'kanbei', name: 'Kanbei, Samurai der Residenz', wenn: function (S) { return S.flags.soanVordach && !S.flags.vordachRaus; }, rede: async function () { await sag('kanbei', 'Ich bin hier, damit Ihr den Ausgang findet, Herr Mizuno. Wenn es so weit ist.'); }, schau: 'Ein Samurai im kieferngrünen Kataginu. Er sieht mich an, wie man ein Pferd ansieht, das man noch nicht kennt.' },
    { id: 'blick1', name: 'erste Öffnung', r: [40, 44, 70, 92], hin: [76, 168], schau: 'Durch die erste Öffnung: weißer Kies und eine Kiefer. Mehr nicht. Man soll den Garten ahnen, nicht besitzen.' },
    { id: 'blick2', name: 'zweite Öffnung', r: [196, 70, 84, 66], hin: [238, 168], schau: 'Die zweite Öffnung, gegen die erste versetzt: ein Stück Teich, eine Steinlaterne, Ahorn. Von keinem Platz aus sieht man beides zugleich.' },
    { id: 'wand', name: 'bemalte Wand', r: [128, 50, 54, 84], hin: [154, 168], schau: 'Ein Wolkenband auf Putz, ohne Gold. Hier wartet man. Für Wartende gibt man kein Gold aus.' },
    { id: 'bank', name: 'Bank', r: [118, 150, 70, 16], hin: [150, 176], benutze: async function () { await sag('jubei', 'Ich setze mich. Unter dem Vordach hört man Schritte im Haus, nah und fern. Niemand kommt.'); }, schau: 'Eine Bank für Wartende. Glatt gesessen.' }
  ],
  ausgaenge: [{ id: 'tor', name: 'Zurück zum Tor', r: [12, 150, 30, 64], hin: [24, 190], nach: 'kamigasse', ankunft: [182, 168, 'r'], wenn: function (S) { return !S.flags.soanVordach || S.flags.vordachRaus; } }],
  betreten: async function (S) {
    if (S.akt === 3 && !S.flags.soanVordach) {
      await sag('jubei', '*Man lässt mich unter dem Vordach warten. Durch zwei versetzte Öffnungen sieht man den Garten nur in Stücken.*');
      await K.warte(600);
      S.flags.soanVordach = true; K.figurenNeu();
      await sag('soan', 'Herr Mizuno. Verzeiht das Warten. In diesem Haus wartet jeder irgendwann, sogar der Herr.');
    }
  }
});
async function redeSoan3() {
  const S = K.GS;
  return H.gespraech('soan', [
    { id: 'pfand', t: 'Die Schalen waren verpfändet. Alle.', wichtig: true, wenn: function () { return K.hatB('siebenBeiGlaeubigern') && !K.F('soanPfand'); }, f: async function () {
      setF('soanPfand');
      await sag('soan', 'Ich weiß. Ich habe es gestern erfahren, wie Ihr. Kihei hat sie hinter meinem Rücken verpfändet, er hatte die Schlüssel und meine Briefe.', { stimmung: 'ernst' });
      await sag('soan', 'Er ist ein kleiner Mann mit großen Gebühren. Ich habe ihn der Nachbarschaft gemeldet.');
      await sag('jubei', '*Gut gespielt. Kihei sagt, Sōan habe verpfändet. Sōan sagt, Kihei. Einer von beiden lügt – oder beide ein bisschen.*');
    } },
    { id: 'abend', t: 'Wo wart Ihr am Abend des Brandes?', wichtig: true, f: async function () {
      await sag('soan', 'Ihr verhört mich? Gut. Ihr seid gründlich, dafür bezahle ich Euch.');
      await sag('soan', 'Ich ging nach dem Abendessen. Ich saß bei Yanagiya im Gastzimmer, hörte die ganze Strophe, die ich seinen Leuten bestellt hatte, bis die Feuerglocke das Lied abbrach. Dann bin ich mit seinen Leuten zum Brand gelaufen.');
      K.beweis('soanAlibi');
      await sag('soan', 'Fragt meinetwegen in der Küche nach, wann ich ging. Kanbei, führt Herrn Mizuno durch den Küchenhof hinaus. Es ist kürzer.');
      setF('vordachRaus');
      await sag('jubei', '*Hinausgeführt – auf einem anderen Weg, als ich hereinkam.*');
      await K.betreten('kueche', 400, 190, 'l');
      return 'ende';
    } },
    { id: 'lampe', t: 'Woher wusstet Ihr, wo die Lampe stand?', wenn: function () { return K.hatB('lampeWiderspruch'); }, f: async function () { await sag('soan', 'Die Lampe? Wo stellt man eine Lampe hin, wenn man Schalen prüft? Auf den Tisch. Das war eine Vermutung, Herr Mizuno, für einen Schreiber, der eine Ursache hören wollte.'); await sag('jubei', '*Eine Vermutung. Diktiert wie ein Befund. Ich merke mir das.*'); } }
  ], 'Ich habe genug gehört.');
}

// ---------------------------------------------------------------- Residenz: Küchenhof
K.raum({
  id: 'kueche', name: 'Küchenhof der Residenz', ortsteil: 'Residenz Fuyuno, Kamigyō', breite: 448, ton: 'kamigyo',
  malen: function (g, S) { K.MALEN.kueche(g, S); },
  laufen: [[[18, 148], [448, 148], [448, 214], [18, 214]]],
  figuren: function (S) { const l = []; if (S.akt === 3) { l.push({ id: 'okiku', x: 110, y: 160, ansicht: 'r' }); l.push({ id: 'kanbei', x: 360, y: 192, ansicht: 'l' }); } return l; },
  hotspots: [
    { id: 'okiku', figur: 'okiku', name: 'O-Kiku, Küchenfrau', rede: function () { return redeKiku(); }, schau: 'Die Küchenfrau. Mehl an den Unterarmen, ein Blick wie ein geschliffenes Messer: nützlich und gefährlich.' },
    { id: 'kanbei', figur: 'kanbei', name: 'Kanbei', rede: function () { return redeKanbei3(); }, schau: 'Kanbei wartet. Er wartet gut.' },
    { id: 'herd', name: 'Herd mit Reiskesseln', r: [30, 98, 110, 48], hin: [86, 162], schau: 'Drei Kessel. Im mittleren wird der Reis warm gehalten, wenn der Herr spät kommt. Er kommt oft spät.' },
    { id: 'tabletts', name: 'Lacktabletts', r: [180, 64, 100, 36], hin: [230, 160], schau: 'Rote Tabletts für die Herrschaft, schwarze für die Gäste. Jedes Stück abgezählt. Hier wird nicht verpfändet, hier wird poliert.' },
    { id: 'laternen', name: 'Laternen der Galerie', r: [316, 46, 120, 14], hin: [376, 160], schau: 'Laternen an der Galerie. Abends zündet sie jemand an – O-Kiku sagt, immer erst, wenn der Herr zurück ist.' }
  ],
  ausgaenge: [{ id: 'gasse', name: 'Durchs Küchentor hinaus (hier ging Sōan an jenem Abend)', r: [0, 78, 22, 136], hin: [26, 186], nach: 'kamigasse', ankunft: [120, 176, 'r'] }]
});
async function redeKiku() {
  return H.gespraech('okiku', [
    { id: 'abend', t: 'Wie war der Abend des Brandes hier in der Küche?', wichtig: true, wenn: function () { return !K.hatB('kikuAbend'); }, f: async function () {
      await sag('okiku', 'Der Herr kam spät vom Palastbau zurück. Das Essen wurde verschoben. Der Reis stand im Topf und wartete, wie immer, wenn er spät kommt.');
      await sag('jubei', 'Und Sōan?');
      await sag('okiku', 'Ging durchs Küchentor, als der Reis wartete. Danach erst zündeten wir die Lampen in der Galerie an, und noch viel später trugen wir auf. Er hat nicht mitgegessen. Sein Tablett stand bis zum Morgen.');
      K.beweis('kikuAbend'); K.pruefeUhr();
      await sag('okiku', 'Er sagt, er ging nach dem Essen? Dann hat er das Essen vergessen. Das passiert ihm sonst nie. Er zählt die Reiskörner.');
    } },
    { id: 'soan', t: 'Was ist Sōan für ein Mann?', f: async function () { await sag('okiku', 'Er kennt jeden Namen in diesem Haus, auch meinen, auch den des Jungen, der das Holz bringt. Als die Löhne ausblieben, hat er aus eigener Tasche gezahlt, bis nichts mehr drin war.'); await sag('okiku', 'Er würde für dieses Haus alles tun. Das sage ich nicht als Lob.'); } }
  ], 'Danke, O-Kiku.');
}
async function redeKanbei3() {
  return H.gespraech('kanbei', [
    { id: 'wer', t: 'Wer seid Ihr?', f: async function () { await sag('kanbei', 'Hayashi Kanbei. Ich diene dem Haus Fuyuno. Mein Vater diente ihm, sein Vater auch. Wir sind sozusagen das Mobiliar.'); } },
    { id: 'auftrag', t: 'Sōan hat Euch auf mich angesetzt.', f: async function () { await sag('kanbei', 'Er bat mich, ein Auge auf Euch zu haben. Das habe ich. Es ist ein gesundes Auge, und es sieht ziemlich viel.', { stimmung: 'laecheln' }); await sag('kanbei', 'Ich diene dem Haus, Herr Mizuno. Nicht jedem, der in seinem Namen spricht. Merkt Euch das, falls es einmal darauf ankommt.'); } }
  ], 'Ich finde hinaus.');
}

// ---------------------------------------------------------------- Yanagiyas Torknecht (Akt III)
K.redeTorknecht = async function () {
  return H.gespraech('torknecht', [
    { id: 'abend', t: 'Wer kam am Abend des Brandes durch dieses Tor?', wichtig: true, wenn: function () { return !K.hatB('torknechtHerr'); }, f: async function () { await sag('torknecht', 'Mitten im Lied kam ein Herr von der Hintergasse herein. Ich fragte: Habt Ihr Euch verlaufen? Er sagte: „Ich habe nur nach meinem Träger gesehen.“'); await sag('jubei', 'Wie sah er aus?'); await sag('torknecht', 'Es war dunkel, Herr, und ich habe mich verneigt. Wer sich verneigt, sieht Füße. Gute Sohlen, Holz, aber keine Strohsandalen.'); K.beweis('torknechtHerr'); K.pruefeUhr(); } },
    { id: 'traeger', t: 'Hatte er einen Träger dabei?', wenn: function () { return K.hatB('torknechtHerr'); }, f: async function () { await sag('torknecht', 'Einen Träger? Der Gast kam zu Fuß und allein. Ich hab mich noch gewundert, nach welchem Träger er da gesehen hat.'); } }
  ], 'Danke.');
};

// ---------------------------------------------------------------- Kamo bei Nacht (Kampf II)
K.raum({
  id: 'ufernacht', name: 'Am Kamo, nachts', ortsteil: 'Kiesbett bei Shijō', breite: 640, ton: 'ufernacht', licht: 'nacht',
  malen: function (g, S) { K.MALEN.ufer(g, S, true); },
  nachLicht: function (g) { K.BAU.schein(g, 360, 150, 22, 'l0'); K.BAU.laterne(g, 358, 140, true); },
  laufen: [[[0, 150], [640, 150], [640, 214], [0, 214]]],
  figuren: function (S) { const l = []; if (S.flags.kampf2) { l.push({ id: 'genshichi', x: 300, y: 186, ansicht: 'r' }); l.push({ id: 'kanbei', x: 380, y: 186, ansicht: 'l' }); if (S.flags.chiyoNacht) l.push({ id: 'chiyo', x: 470, y: 180, ansicht: 'l' }); } return l; },
  hotspots: [
    { id: 'genshichi', figur: 'genshichi', name: 'Genshichi', rede: async function () { await sag('genshichi', 'Drei Paar Füße kamen, zwei sind gerannt. Das dritte Paar steht noch hier und atmet ruhig. Ein guter Atem.'); } },
    { id: 'kanbei', figur: 'kanbei', name: 'Kanbei', rede: function () { return redeKanbeiNacht(); } },
    { id: 'chiyo', figur: 'chiyo', name: 'Chiyo', wenn: function (S) { return S.flags.chiyoNacht; }, rede: function () { return redeChiyoNacht(); }, schau: 'Die Botin vom Haus Masuya. Im Dunkeln sieht man sie erst, wenn sie es will.' }
  ],
  ausgaenge: [{ id: 'raus', name: 'Weiter (Stadtplan)', r: [600, 140, 40, 74], hin: [620, 186], nach: 'karte', wenn: function (S) { return S.akt > 3; }, geh: async function () { await K.UI.karte(); } }]
});
K.KAEMPFE.k2 = {
  hg: 'uferNacht', breite: 640, kamera: 200, licht: 'tag', figurTon: 'nacht',
  nachLicht: function (g) { K.BAU.schein(g, 360, 150, 24, 'l0'); },
  akteure: { jubei: { x: 300, y: 184, dir: 'r', pose: 'gehen' }, genshichi: { x: 330, y: 186, dir: 'r', pose: 'gehen' }, tota: { x: 470, y: 180, dir: 'l', pose: 'stehen', sicht: false }, helfer: { x: 250, y: 194, dir: 'r', pose: 'stehen', sicht: false }, kanbei: { x: 600, y: 190, dir: 'l', pose: 'gehen', sicht: false } },
  hinten: function (ctx, t) { ctx.fillStyle = 'rgba(255,210,122,0.9)'; const fl = t < 3600 ? 1 : 0; if (fl) { ctx.fillRect(357, 141, 5, 8); } else { ctx.fillStyle = 'rgba(255,210,122,0.5)'; ctx.fillRect(357, 118 + Math.min(14, (t - 3600) / 40), 5, 2); } },
  schritte: [
    { t: 0, a: 'jubei', x: 340, d: 1400, text: 'Nachts am Kamo. Genshichi hört die Schritte zuerst.' }, { t: 0, a: 'genshichi', x: 368, d: 1400 },
    { t: 1400, a: 'jubei', pose: 'stehen' }, { t: 1400, a: 'genshichi', pose: 'stehen' },
    { t: 1500, a: 'tota', sicht: true, pose: 'k_stand', text: 'Vorn Tōta, hinten ein zweiter mit einem Knüppel.' }, { t: 1500, a: 'helfer', sicht: true, pose: 'k_stand' },
    { t: 2100, a: 'jubei', pose: 'k_ziehen', dir: 'l' }, { t: 2100, a: 'helfer', x: 300, d: 400, pose: 'k_hoch' },
    { t: 2600, a: 'helfer', pose: 'k_schlag', ton: 'zisch' }, { t: 2650, a: 'jubei', pose: 'k_parade', ton: 'schlag', funken: [314, 140] },
    { t: 3100, a: 'tota', x: 386, d: 300, pose: 'k_stoss', text: 'Tōta greift nach Genshichi – der Blinde soll nicht mehr aussagen.' }, { t: 3100, a: 'genshichi', pose: 'k_taumel' },
    { t: 3600, a: 'kanbei', sicht: true, x: 420, d: 450, pose: 'gehen', text: 'Ein Samurai aus der Residenz läuft heran: Kanbei.' }, { t: 3600, ton: 'zisch' },
    { t: 4050, a: 'kanbei', pose: 'k_schlag', dir: 'l', ton: 'schlag', wackel: 3 }, { t: 4050, a: 'tota', pose: 'k_taumel', x: 400, d: 200 },
    { t: 4300, text: 'Die Laterne fällt ins Wasser. Kanbei schlägt mit der Scheide, nicht mit der Klinge.' },
    { t: 4500, a: 'jubei', pose: 'k_schlag', dir: 'l', ton: 'schlag' }, { t: 4500, a: 'helfer', pose: 'k_fall', ton: 'fall' },
    { t: 5200, a: 'tota', pose: 'gehen', dir: 'r', x: 660, d: 900, text: 'Tōta flieht über den Kies. Der andere kriecht hinterher.' }, { t: 5400, a: 'helfer', pose: 'gehen', dir: 'l', x: 160, d: 1000 },
    { t: 6000, a: 'kanbei', pose: 'stehen' }, { t: 6000, a: 'jubei', pose: 'stehen' }, { t: 6000, a: 'genshichi', pose: 'stehen', text: '' }
  ],
  dauer: 6700
};
K.nachtweg = async function () {
  await sag('genshichi', 'Ihr meint, jemand könnte mir auflauern? Weil ich zu genau zugehört habe?');
  await sag('genshichi', 'Gut. Heute Abend spiele ich bei Yanagiya. Holt mich danach ab. Ich gehe am Fluss entlang, da ist der Weg weich.');
  await K.blende(true, 600);
  await sag(null, 'Am Abend. Genshichi spielt bei Yanagiya, diesmal die ganze Strophe. Dann der Heimweg am Kamo, unter einer einzelnen Laterne.');
  await K.betreten('ufernacht', 300, 186, 'r', true);
  await K.blende(false, 400);
  await K.Kampf.spielen('k2');
  setF('kampf2'); K.figurenNeu();
  if (K.GS.flags.wegTota === 'jin') await sag('genshichi', 'Einer von ihnen stand die ganze Zeit hinten bei den Booten. Er hat nicht mitgemacht. Er roch nach Kiheis Hof.');
  K.AKT.jubei.x = 340; K.AKT.jubei.y = 186;
  await sag('kanbei', 'Seid Ihr unverletzt, Genshichi?');
  await sag('genshichi', 'Mein Stolz hat einen Kratzer. Die Laute nicht.');
  await sag('jubei', 'Ihr wart zufällig hier, Kanbei?');
  await sag('kanbei', 'Nein. Sōan bat mich, Euch zu folgen. Er sagte nicht, dass ich zusehen soll, wie man einen Blinden in den Fluss stößt. Also habe ich es nicht getan.', { stimmung: 'ernst' });
  await sag('kanbei', 'Wenn das, was dieser Mann gehört hat, meinem Herrn schadet, dann soll es ihm schaden. Ein Haus, das Zeugen ertränkt, ist kein Haus mehr. Nur noch Mauern.');
  await sag('kanbei', 'Und das waren keine Strauchdiebe. Shinobi, gemietet, aus Kōka – man erkennt sie an den Knoten an den Ärmeln. Tōta allein hätte die nicht bezahlen können.', { stimmung: 'ernst' });
  K.GS.flags.chiyoNacht = true; K.figurenNeu();
  await sag(null, 'Aus dem Dunkel zwischen den Holzbündeln tritt eine Botin.');
};
async function redeKanbeiNacht() { await sag('kanbei', 'Geht nach Hause, Herr Mizuno. Morgen sehe ich mir an, wer in Kamigyō Shinobi aus Kōka bezahlt. Viele sind es nicht.'); }
async function redeChiyoNacht() {
  const S = K.GS;
  await sag('chiyo', 'Ihr habt nach dem Abend gefragt. Jetzt reden wir über Schalen.');
  await sag('chiyo', 'Mein Herr, Masuya, hat eine schwarze Mino-Schale, seit dem Frühsommer. Morgen Abend gibt er eine Teezusammenkunft und zeigt sie her.');
  await sag('jubei', 'Und warum sagt Ihr mir das? Er ist Euer Herr.');
  await sag('chiyo', 'Weil ich an jenem Abend etwas gesehen habe, das ich nicht erzählen kann, ohne zu sagen, wobei ich es gesehen habe. Erst muss die Schale gefunden sein. Dann sehen wir weiter.');
  await sag('chiyo', 'Hier. Eine Einladung, für den Gast eines Gastes. Zieht etwas Ordentliches an.');
  K.gib('einladung');
  await K.Akt.start(4);
}

// ---------------------------------------------------------------- Aufgaben Akt III
K.aufgaben([
  { id: 'a3_soan', akt: 3, t: 'In der Residenz Sōan nach seinem Abend fragen.', fertig: function () { return K.hatB('soanAlibi'); }, hilfe: ['Das Tor der Residenz Fuyuno liegt links in der Kamigyō-Straße.', 'Warte unter dem Vordach, bis Sōan kommt, und sprich ihn an.', 'Sōan → „Wo wart Ihr am Abend des Brandes?“'] },
  { id: 'a3_kiku', akt: 3, t: 'In der Küche der Residenz nachfragen, wann Sōan ging.', sichtbar: function () { return K.hatB('soanAlibi'); }, fertig: function () { return K.hatB('kikuAbend'); }, hilfe: ['Sōan selbst schickt dich in die Küche.', 'O-Kiku weiß, was an jenem Abend gekocht und wann aufgetragen wurde.', 'Küchenhof → O-Kiku → „Wie war der Abend des Brandes …?“'] },
  { id: 'a3_yanagiya', akt: 3, t: 'Bei Yanagiyas Dienerschaft nach dem Abend fragen.', sichtbar: function () { return K.hatB('soanAlibi'); }, fertig: function () { return K.hatB('magdAbend') && K.hatB('torknechtHerr'); }, hilfe: ['Sōan sagt, er saß bei Yanagiya. Wer war dort noch?', 'Die Küchenmagd und der Torknecht waren den ganzen Abend im Küchenhof.', 'Stadtplan → Yanagiya → Magd → „Wie war der Abend …?“ und Torknecht → „Wer kam … durch dieses Tor?“'] },
  { id: 'a3_genshichi', akt: 3, t: 'Genshichi befragen – nach dem, was er gehört hat.', sichtbar: function () { return K.hatB('soanAlibi'); }, fertig: function () { return K.hatB('genshichiStimme') && K.hatB('genshichiGlocke'); }, hilfe: ['Genshichi sitzt vor seiner Pforte in der Kamigyō-Straße.', 'Leg ihm nichts in den Mund. Frag, was er gehört hat, nicht wen er gesehen hat.', 'Genshichi → „Was habt Ihr gehört, als Ihr abbracht?“ → „Kanntet Ihr die Stimme?“ und „Wann habt Ihr die Feuerglocke gehört?“'] },
  { id: 'a3_uhr', akt: 3, t: 'Auf der Tagesuhr den Abend ordnen und Sōans Fehler finden.', sichtbar: function () { return K.F('tagesuhr'); }, fertig: function () { return K.hatB('alibiFalsch'); }, hilfe: ['Im Notizbuch liegt die Tagesuhr. Niemand nennt eine Stunde – nur Handlungen.', 'Oben die Residenz, unten Yanagiya. Dann lege Sōans Sätze daneben: Welche Handlung widerspricht?', 'Residenz: Reis wartet → Sōan geht → Lampen → Essen. Yanagiya: bestellt → Lied → Herr kommt zurück → Brei → Glocke. Widersprüche: „Sōan geht“, „Brei“, „Herr kommt zurück“.'] },
  { id: 'a3_heim', akt: 3, t: 'Genshichi nach Hause begleiten.', sichtbar: function () { return K.hatB('alibiFalsch') && K.hatB('genshichiStimme'); }, fertig: function () { return K.F('kampf2'); }, hilfe: ['Wer so genau zuhört, lebt gefährlich.', 'Biete Genshichi an, ihn heimzubringen.', 'Genshichi → „Darf ich Euch heute Abend nach Hause begleiten?“'] },
  { id: 'a3_chiyo', akt: 3, t: 'Mit der Botin am Fluss sprechen.', sichtbar: function () { return K.F('kampf2'); }, fertig: function (S) { return S.akt > 3; }, hilfe: ['Jemand wartet zwischen den Holzbündeln.', 'Sprich mit Chiyo.', 'Chiyo ansprechen.'] }
]);
})(K);
