/* akt4.js — Akt IV „Der Fuß der Schale“: Masuyas Lieferhof, Teeraum, Vorbereitungsraum. Verzweigung: Chiyo legt
   ihre Quelle offen – oder Nui belegt die Herkunft mit ihrer Zeichnung. Kampf III im Lieferhof. */
(function (K) {
'use strict';
const sag = function (w, t, o) { return K.sag(w, t, o); };
const setF = K.setF, H = K.H;
K.AKTE[4] = { titel: 'Der Fuß der Schale', zeile: 'Eine Teezusammenkunft. Man dreht die Schale, man lobt sie. Man starrt nicht auf ihren Boden.' };
K.Akt.nachspann[4] = async function () {
  await sag('chiyo', 'Hinterhof des Hauses Masuya. Vorne kommen die Gäste, hinten die Wahrheit. Meistens in Kisten.');
  await sag('chiyo', 'Ihr geht als Gast eines Gastes in den Teeraum. Mein Herr zeigt die Schale. Ihr dürft sie halten. Ihr dürft sie nicht umdrehen wie ein Pfandleiher.');
  await sag('chiyo', 'Und nehmt das. Ohne Seidentuch seht Ihr aus wie ein Mann, der Kisten zählt.');
  K.gib('fukusa');
  await sag('chiyo', 'Eure Zeichnerin wartet am Hintertor. Ich habe sie geholt. Falls Ihr ihre Blätter braucht.');
};

// ---------------------------------------------------------------- Lieferhof
K.raum({
  id: 'masuyaHof', name: 'Masuyas Lieferhof', ortsteil: 'Haus Masuya, Shimogyō', breite: 448, ton: 'masuya', figurTon: 'abend',
  malen: function (g, S) { K.MALEN.masuyaHof(g, S); },
  laufen: [[[0, 146], [448, 146], [448, 214], [0, 214]]],
  sperren: function () { return [[118, 148, 46, 18]]; },
  figuren: function (S) {
    const l = [];
    if (S.akt === 4) { l.push({ id: 'chiyo', x: 330, y: 176, ansicht: 'l' }); l.push({ id: 'nui', x: 420, y: 160, ansicht: 'l' }); }
    return l;
  },
  takt: function (dt, t) { if (Math.random() < dt / 300) K.partikel.push({ x: 340 + Math.random() * 90, y: 60 + Math.random() * 30, vx: -12 - Math.random() * 10, vy: 18 + Math.random() * 10, c: ['#ad4f25', '#cc6f34', '#b8412a', '#c49f3a'][Math.floor(Math.random() * 4)], leben: 6000 }); },
  hotspots: [
    { id: 'chiyo', figur: 'chiyo', name: 'Chiyo', rede: function () { return redeChiyo4(); }, schau: 'Chiyo, Botin des Hauses. Sie kennt hier jede Tür, auch die, die keiner benutzt.' },
    { id: 'nui', figur: 'nui', name: 'Nui', rede: function () { return K.redeNui4(); }, schau: 'Nui am Hintertor, die Rolle unter dem Arm. Sie sieht den Ahorn an, als müsste sie ihn zeichnen.' },
    { id: 'speicher', name: 'Masuyas Speicher', r: [10, 22, 140, 120], hin: [80, 160], schau: 'Ein Speicher mit Ziegeldach und dickem weißem Putz. Masuya hat Geld. Und Geld braucht dicke Wände.' },
    { id: 'kisten', name: 'Kisten', r: [118, 146, 46, 20], hin: [140, 176], schau: 'Kisten für den Abtransport. Auf einer steht mit Kreide: „Zum Speicher am Fluss“.' },
    { id: 'ahorn', name: 'Ahorn', r: [340, 50, 90, 90], hin: [380, 166], schau: 'Der Ahorn wirft sein Laub in den Hof. Jemand wird es morgen kehren. Heute nicht.' }
  ],
  ausgaenge: [
    { id: 'tee', name: 'Zum Teeraum', r: [250, 68, 80, 74], hin: [290, 152], nach: 'chashitsu', ankunft: [300, 186, 'l'], geh: async function (S) { if (S.flags.kampf3) { await sag('jubei', 'Die Gäste sind gegangen. Masuya auch – in sich selbst.'); return; } await K.betreten('chashitsu', 330, 190, 'l'); } },
    { id: 'mizuya', name: 'Zum Vorbereitungsraum', r: [170, 64, 70, 64], hin: [204, 152], nach: 'mizuya', ankunft: [60, 190, 'r'], wenn: function (S) { return S.flags.teeGesehen && !S.flags.kampf3; } },
    { id: 'raus', name: 'Hinaus (Stadtplan)', r: [410, 60, 38, 154], hin: [436, 186], nach: 'karte', wenn: function (S) { return S.flags.akt4Ende || S.akt > 4; }, geh: async function () { await K.UI.karte(); } }
  ]
});
async function redeChiyo4() {
  return H.gespraech('chiyo', [
    { id: 'gesehen', t: 'Was habt Ihr an jenem Abend gesehen?', f: async function () { await sag('chiyo', 'Erst die Schale. Wenn sie nicht die achte ist, habe ich nichts gesehen und Ihr nichts gehört.'); } },
    { id: 'masuya', t: 'Warum dient Ihr Masuya?', f: async function () { await sag('chiyo', 'Er zahlt pünktlich und fragt nicht, welchen Weg ich nehme. Dafür fragt er manchmal nach Dingen, die mich nichts angehen sollten. Das ist der Handel.'); await sag('chiyo', 'Er will, dass Izutsuya fällt. Mit Kihei, mit dem Lager, mit allem. Das wisst Ihr jetzt auch.'); } },
    { id: 'privat', t: 'Jetzt, wo die Schale gefunden ist: Was habt Ihr gesehen?', wichtig: true, wenn: function () { return K.F('wegNui') && !K.hatB('chiyoSahSoan'); }, f: async function () { await chiyoErzaehlt(); } }
  ], 'Gleich.');
}
K.redeNui4 = async function () {
  return H.gespraech('nui', [
    { id: 'warten', t: 'Danke, dass Ihr gekommen seid.', f: async function () { await sag('nui', 'Chiyo hat geklopft, als wäre sie das Wetter. Ich habe die Originale dabei. Alle acht. Mit Datum.'); } },
    { id: 'achte', t: 'Die Schale hier ist Nr. 8. Der Ausbruch ist weggeschliffen.', wenn: function () { return K.hatB('schale8Erkannt'); }, f: async function () { await sag('nui', 'Weggeschliffen. Dann haben sie sie hübscher gemacht, als sie war.', { stimmung: 'ernst' }); await sag('nui', 'Ich habe den Ausbruch gezeichnet, Jūbei. Maßgetreu. Wenn jemand fragt, zeige ich es ihm.'); } }
  ], 'Wartet hier.');
};

// ---------------------------------------------------------------- Teeraum
K.raum({
  id: 'chashitsu', name: 'Masuyas Teeraum', ortsteil: 'Vier Matten und eine halbe', ton: 'masuya',
  malen: function (g, S) { K.MALEN.chashitsu(g, S); },
  laufen: [[[150, 184], [370, 184], [370, 214], [150, 214]]],
  figuren: function (S) {
    if (S.flags.kampf3) return [];
    const l = [{ id: 'masuya', x: 196, y: 168, ansicht: 'r', anim: 'sitzen' }, { id: 'gast', x: 110, y: 196, ansicht: 'r', anim: 'sitzen', name: 'Teemeister Dōkyū' }];
    if (S.flags.nuiImTee) l.push({ id: 'nui', x: 260, y: 200, ansicht: 'l', anim: 'sitzen' });
    if (S.flags.chiyoImTee) l.push({ id: 'chiyo', x: 300, y: 204, ansicht: 'l', anim: 'sitzen' });
    return l;
  },
  hotspots: [
    { id: 'masuya', figur: 'masuya', name: 'Masuya Tokuemon', starr: true, rede: function () { return redeMasuya(); }, schau: 'Masuya, der Gastgeber. Geschorener Kopf, Dōbuku in Tee-Oliv. Er bewegt die Hände so ruhig, dass man vergisst, wie viel Geld darin liegt.' },
    { id: 'gast', figur: 'gast', name: 'Teemeister Dōkyū', starr: true, rede: async function () { await sag('gast', 'Ein Mino-Schwarz der neuen Art. Man sagt, sie ziehen es glühend aus dem Ofen. Ich sage: Man sieht es. Wer das nicht sieht, sollte Tee trinken, nicht ansehen.'); }, schau: 'Ein Teemeister aus Sakai, Masuyas Ehrengast. Er hat die Augen eines Mannes, der Schalen nach ihrem Gewicht im Herzen bewertet. Und nach ihrem Gewicht im Beutel.' },
    { id: 'nische', name: 'Bildnische', r: [20, 30, 96, 96], hin: [170, 196], schau: 'Eine Rolle mit einem einzelnen Kiefernzweig in Tusche, darunter eine Knospe in einer Bambusvase. Mehr braucht dieser Raum nicht. Mehr verträgt er nicht.' },
    { id: 'kessel', name: 'Kessel', r: [176, 156, 30, 28], hin: [210, 196], schau: 'Der Kessel singt leise. Masuya sagt, er singe in der Tonart des Herbstes. Ich höre nur Wasser.' },
    { id: 'fenster', name: 'Fenster mit Bambusgitter', r: [150, 46, 54, 40], hin: [190, 196], schau: 'Ein Fenster aus Lehm und Bambus. Das Licht kommt gedämpft herein. Für einen Fußring zu gedämpft.' }
  ],
  ausgaenge: [{ id: 'raus', name: 'Durch den Kriecheingang hinaus', r: [318, 94, 40, 40], hin: [338, 192], nach: 'masuyaHof', ankunft: [290, 156, 'r'] }],
  betreten: async function (S) { if (!S.flags.teeGesehen) await teezeremonie(); }
});
async function teezeremonie() {
  const S = K.GS;
  K.AKT.jubei.anim = 'sitzen';
  await sag(null, 'Jūbei kriecht durch den niedrigen Eingang. Hier ist jeder gleich klein. Er kniet sich neben den Teemeister.');
  await sag('masuya', 'Willkommen, Gast eines Gastes. Ein Rōnin im Teeraum. Mein Großvater hätte gesagt: Die Welt ist aus den Fugen. Ich sage: Sie hat neue Fugen.');
  await sag(null, 'Masuya bereitet den Tee. Bambusbesen, heißes Wasser, ein grüner Schaum. Dann reicht er die Schale weiter – schwarz, hoch, ein wenig unregelmäßig.');
  await K.UI.nahansicht('teeschale');
  S.flags.teeGesehen = true;
  K.AKT.jubei.anim = 'sitzen';
  if (!K.hatB('schale8Seite')) await sag('jubei', '*Ich habe zu wenig gesehen. Ich sollte die Schauseite noch einmal anschauen, wenn sich die Gelegenheit ergibt.*');
  await sag('masuya', 'Sie heißt „Herbstabend“. Ein Erbstück aus Sakai.');
  await sag(null, 'Eine Dienerin trägt die Schale ab, durch die Dienertür, in den Vorbereitungsraum.');
  await sag('jubei', '*Ein runder Fuß, heller Ton, etwas Mattes unter meinen Fingern. Mehr nicht. Wer die Schale wäscht, hält sie am längsten.*');
  K.AKT.jubei.anim = 'stehen';
  K.UI.toast('Neuer Weg im Lieferhof: zum Vorbereitungsraum.');
}
async function redeMasuya() {
  const S = K.GS;
  return H.gespraech('masuya', [
    { id: 'herkunft', t: 'Woher stammt „Herbstabend“?', f: async function () { await sag('masuya', 'Aus Sakai, von meinem Großvater. Seit drei Generationen im Haus.'); await sag('jubei', '*Mino-Schwarz dieser Art gibt es seit ein paar Jahren. Sein Großvater müsste sie im Traum gesehen haben.*'); } },
    { id: 'nochmal', t: 'Darf ich die Schale noch einmal betrachten?', wenn: function () { return !K.hatB('schale8Seite'); }, f: async function () { await sag('masuya', 'Ein Gast, der zweimal schauen will, hat beim ersten Mal nicht geschaut. Bitte.'); await K.UI.nahansicht('teeschale'); } },
    { id: 'anklage', t: 'Diese Schale ist Nr. 8 des Hauses Fuyuno.', wichtig: true, wenn: function () { return K.hatB('schale8Erkannt') && !K.hatB('achteBeiMasuya'); }, f: async function () { await herkunftStreit(); return 'ende'; } }
  ], 'Ich danke für den Tee.');
}
async function herkunftStreit() {
  const S = K.GS;
  await sag('jubei', 'Sie war bis zum Frühsommer im Haus Fuyuno. Am Fuß war ein halbmondförmiger Ausbruch. Jemand hat ihn glattgeschliffen, nach dem siebten Monat.');
  await sag('masuya', 'Ein Gast, der seinen Gastgeber einen Hehler nennt. In meinem Teeraum.', { stimmung: 'zorn' });
  await sag('masuya', 'Beweist es. Vor meinem Ehrengast. Ein Rōnin sagt viel, wenn der Tag lang ist.');
  await sag('jubei', '*Zwei Wege. Chiyo weiß, wie die Schale hierherkam – aber sie müsste sagen, wessen Briefe sie gelesen hat. Nui hat die Zeichnung vom Frühjahr, mit dem Ausbruch.*');
  const w = await K.frage([
    { t: 'Chiyo bitten, vor Zeugen zu sagen, woher sie es weiß.', id: 'chiyo' },
    { t: 'Nui hereinbitten: Ihre Zeichnung soll sprechen.', id: 'nui' }
  ]);
  if (w === 'chiyo') {
    S.flags.wegChiyo = true; S.flags.chiyoImTee = true; K.figurenNeu();
    await sag(null, 'Chiyo kommt durch die Dienertür und kniet sich ans untere Ende der Matte.');
    await sag('chiyo', 'Herr. Ich habe im sechsten Monat einen Brief des Verwalters Sōan an den Lagerhalter Kihei gelesen. Ihr hattet mich auf Kiheis Briefe angesetzt.', { stimmung: 'ernst' });
    await sag('chiyo', 'Darin stand: Nr. 8 an Masuya, gegen Zinsen, das Haus Fuyuno dürfe davon nichts erfahren. Ihr wusstet, woher die Schale kam. Und Ihr habt den Ausbruch wegschleifen lassen, damit sie niemand wiedererkennt.');
    K.beweis('chiyoBrief');
    await sag('masuya', 'Du … du hast für mich Briefe gelesen und liest sie jetzt gegen mich!', { stimmung: 'zorn' });
    await sag('chiyo', 'Ich habe für Euch gelesen, Herr. Jetzt lese ich für mich.');
    await sag('masuya', 'Dann lies dir eine neue Arbeit. Hier bist du entlassen.');
    await sag('gast', 'Masuya. Ein Erbstück von deinem Großvater? Du hast mir „Herbstabend“ für zweihundert Kan angeboten.');
    await chiyoErzaehlt(true);
  } else {
    S.flags.wegNui = true; S.flags.nuiImTee = true; K.vertrauen('teeraum'); K.figurenNeu();
    await sag(null, 'Nui kriecht durch den Eingang, die Rolle voran, und legt ein Blatt auf die Matte.');
    await sag('nui', 'Schale Nr. 8 des Hauses Fuyuno, gezeichnet im dritten Monat. Seht den Fuß: ein Ausbruch, halbmondförmig, bei vier Uhr, zwei Fingerbreit lang.');
    await sag('nui', 'Ich habe ihn gezeichnet, weil man mir sagte, man müsse ihn eines Tages wiederfinden können.', { stimmung: 'ernst' });
    await sag('gast', 'Zeigt her.');
    await sag(null, 'Der Teemeister dreht die Schale – diesmal ganz – und legt sie neben das Blatt.');
    await sag('gast', 'Lage, Länge, Krümmung. Frisch geschliffen. Masuya, das ist dieselbe Schale. Dein Großvater hätte sie nicht erkannt.');
    K.beweis('nuiHerkunft');
    await sag('masuya', 'Ich habe sie in gutem Glauben erworben. Von einem Vermittler.', { stimmung: 'ernst' });
    await sag('jubei', 'Von Kihei. Für das Haus Fuyuno.');
  }
  K.beweis('achteBeiMasuya');
  await sag('masuya', 'Genug. Bringt den Kasten in den Speicher am Fluss! Sofort!');
  await sag(null, 'Draußen im Lieferhof heben zwei Träger den Schalenkasten auf eine Stange.');
  await kampf3();
}
async function chiyoErzaehlt(offen) {
  if (offen) await sag('chiyo', 'Und weil es jetzt ohnehin keinen Unterschied mehr macht: In der Brandnacht lag ich auf dem Dach des Nachbarspeichers am Lager. Ich las Kiheis Briefe.');
  else { await sag('chiyo', 'Ihr habt meine Quelle nicht verraten. Dafür sage ich Euch, was ich gesehen habe – Euch, und später jedem, der fragt, ohne zu sagen, wobei.'); await sag('chiyo', 'In der Brandnacht lag ich auf dem Dach des Nachbarspeichers am Lager.'); }
  await sag('chiyo', 'Bei Yanagiya fing gerade die Laute an, man hört sie bis dorthin. Da kam Sōan durchs Seitentor des Lagers. Ich kenne seinen Gang: kurze Schritte, als würde er die Steine zählen. Drinnen brannte schon Licht.');
  K.beweis('chiyoSahSoan');
}
K.KAEMPFE.k3 = {
  hg: 'masuyaHof', breite: 448, kamera: 32, figurTon: 'abend',
  akteure: { jubei: { x: 280, y: 160, dir: 'r', pose: 'gehen' }, chiyo: { x: 330, y: 176, dir: 'l', pose: 'stehen' }, traeger2: { x: 140, y: 180, dir: 'r', pose: 'tragen', sp: 'traeger2' }, helfer: { x: 110, y: 190, dir: 'r', pose: 'k_stand' } },
  vorn: function (ctx, t) { for (let i = 0; i < 26; i++) { const x = (i * 47 + t * 0.02 * (1 + i % 3)) % 470 + 10, y = (i * 29 + t * 0.03) % 200; ctx.fillStyle = ['#ad4f25', '#cc6f34', '#b8412a', '#c49f3a'][i % 4]; ctx.fillRect(Math.round(x), Math.round(y), 1 + (i % 2), 1); } },
  schritte: [
    { t: 0, a: 'traeger2', x: 260, d: 1600, text: 'Ein Träger mit dem Schalenkasten an der Stange, Richtung Hintertor.' }, { t: 0, a: 'helfer', x: 220, d: 1400, pose: 'gehen' },
    { t: 200, a: 'jubei', x: 300, y: 180, d: 600 },
    { t: 1000, a: 'jubei', pose: 'k_abwehr', dir: 'l', text: 'Jūbei stellt sich in den Weg.' }, { t: 1400, a: 'helfer', pose: 'k_hoch' },
    { t: 1700, a: 'helfer', pose: 'k_schlag', ton: 'zisch' }, { t: 1750, a: 'jubei', pose: 'k_parade', ton: 'schlag', funken: [292, 150] },
    { t: 2200, a: 'chiyo', x: 270, y: 186, d: 350, pose: 'k_schlag', text: 'Chiyo fegt dem Träger die Beine weg.' }, { t: 2300, a: 'traeger2', pose: 'k_taumel', ton: 'fall', wackel: 3 },
    { t: 2600, a: 'jubei', pose: 'k_fangen', x: 276, d: 200, text: 'Die Stange kippt – Jūbei fängt den Kasten, bevor er auf den Stein schlägt.' },
    { t: 3300, a: 'helfer', pose: 'k_taumel', x: 200, d: 400 }, { t: 3300, a: 'chiyo', pose: 'k_stand' },
    { t: 3900, a: 'helfer', pose: 'gehen', dir: 'l', x: -20, d: 1100, text: 'Masuyas Leute geben auf. Gegen eine Botin und einen Rōnin kämpft man nicht für einen Kasten.' }, { t: 4100, a: 'traeger2', pose: 'gehen', dir: 'l', x: -20, d: 1300 },
    { t: 5200, a: 'jubei', pose: 'stehen' }, { t: 5200, a: 'chiyo', pose: 'stehen', text: '' }
  ],
  dauer: 5800
};
async function kampf3() {
  const S = K.GS;
  await K.betreten('masuyaHof', 280, 160, 'r', true);
  await K.Kampf.spielen('k3');
  setF('kampf3');
  K.AKT.jubei.x = 276; K.AKT.jubei.y = 180;
  K.gib('schale8');
  await sag('chiyo', 'Habt Ihr sie?');
  await sag('jubei', 'Unversehrt. Der Kasten hat einen Kratzer. Der Kasten wird es überleben.');
  if (!K.hatB('chiyoSahSoan')) await chiyoErzaehlt(false);
  await sag('nui', 'Die Ältesten der Nachbarschaft sind schon unterwegs. Ich habe nach ihnen geschickt, als Masuya zu schreien anfing.');
  await sag(null, 'Die Ältesten versiegeln den Kasten. Masuya muss die Schale herausgeben, bis das Haus Fuyuno entscheidet.');
  await sag('nui', 'Alle acht. Keine war im Feuer.', { stimmung: 'ernst' });
  await sag('nui', 'Und Vater ist trotzdem tot.');
  await sag('jubei', 'Dann bleibt die Frage, wer an jenem Abend bei ihm im Lager war. Und warum.');
  setF('akt4Ende');
  await sag(null, 'Am nächsten Morgen lässt O-Fumi ausrichten, sie müsse Jūbei sprechen. Dringend. Sie habe auch einen Krug für ihn.');
  await K.Akt.start(5);
}

// ---------------------------------------------------------------- Vorbereitungsraum
K.raum({
  id: 'mizuya', name: 'Vorbereitungsraum', ortsteil: 'Haus Masuya', ton: 'masuya',
  malen: function (g, S) { K.MALEN.mizuya(g, S); },
  laufen: [[[0, 172], [384, 172], [384, 214], [0, 214]]],
  figuren: function (S) { return [{ id: 'orin', x: 240, y: 180, ansicht: 'l', anim: 'greifen' }]; },
  hotspots: [
    { id: 'orin', figur: 'orin', name: 'O-Rin, Dienerin', rede: function () { return redeORin(); }, schau: async function (S) { S.flags.orinBeobachtet = true; await sag('jubei', 'O-Rin spült die Schale, dann nimmt sie ein eigenes, kleines Tuch – nur für den Fuß. Sie trocknet den Standring zuerst, ganz rundherum, ehe sie den Körper berührt.'); } },
    { id: 'regal', name: 'Regal mit Teegerät', r: [20, 26, 200, 78], hin: [120, 186], schau: 'Teedosen, Schöpfer, Bambusbesen. Alles hat seinen Platz, und O-Rin weiß, welcher es ist.' },
    { id: 'becken', name: 'Spülbecken', r: [240, 84, 120, 40], hin: [300, 186], schau: 'Ein Rost aus Bambus über einem Becken. Das Wasser läuft in eine Rinne nach draußen.' },
    { id: 'fenster', name: 'Fenster', r: [260, 30, 80, 46], hin: [300, 186], schau: 'Ein helles Fenster. Hier sieht man einen Fußring, wie er ist.' }
  ],
  ausgaenge: [{ id: 'raus', name: 'Zum Lieferhof', r: [0, 120, 24, 94], hin: [20, 190], nach: 'masuyaHof', ankunft: [204, 156, 'r'] }]
});
async function redeORin() {
  const S = K.GS;
  return H.gespraech('orin', [
    { id: 'lob1', t: 'Schöne Schalen habt Ihr hier.', f: async function () { await sag('orin', 'Es sind die Schalen meines Herrn, Herr.', { stimmung: 'laecheln' }); await sag('jubei', '*Höflich. Und keinen Fingerbreit näher.*'); } },
    { id: 'fuss', t: 'Ihr trocknet den Fuß zuerst – mit einem eigenen Tuch.', wichtig: true, wenn: function (S) { return S.flags.orinBeobachtet && !K.hatB('schale8Erkannt'); }, f: async function () {
      await sag('orin', 'Ihr habt das gesehen? Niemand sieht das.', { stimmung: 'laecheln' });
      await sag('orin', 'Wenn der Fuß feucht in den Kasten kommt, wird der Ton fleckig. Der Fuß ist das Erste, was verdirbt, und das Letzte, was die Gäste ansehen. Darum zuerst.');
      await sag('jubei', 'Darf ich ihn sehen? Am Fenster. Ich halte ihn so, wie Ihr ihn haltet.');
      await sag('orin', 'Mit trockenen Händen. Und nicht lange.');
      await K.UI.nahansicht('fussAchte');
      if (K.hatB('schale8Erkannt')) { await sag('orin', 'Der Herr hat sie im Sommer zum Schleifer gebracht. Er sagte, sie habe eine hässliche Stelle. Ich fand sie nicht hässlich.'); await sag('jubei', '*Nr. 8. Jetzt muss ich es Masuya vor Zeugen sagen.*'); }
    } },
    { id: 'nachher', t: 'Danke, O-Rin.', wenn: function () { return K.hatB('schale8Erkannt'); }, f: async function () { await sag('orin', 'Ihr seid ein seltsamer Gast. Ihr lobt die Arbeit und nicht die Schale.'); } }
  ], 'Ich gehe.');
}

// ---------------------------------------------------------------- Aufgaben Akt IV
K.aufgaben([
  { id: 'a4_tee', akt: 4, t: 'An der Teezusammenkunft teilnehmen und die Schale ansehen.', fertig: function (S) { return !!S.flags.teeGesehen; }, hilfe: ['Der Teeraum liegt hinter dem Noren im Lieferhof.', 'Geh hinein. Beim Betrachten auf die helle Stelle der Schauseite tippen.', 'Lieferhof → „Zum Teeraum“; in der Nahansicht die helle Stelle antippen, dann zurückgeben.'] },
  { id: 'a4_fuss', akt: 4, t: 'Den Fuß der Schale in Ruhe ansehen.', sichtbar: function (S) { return !!S.flags.teeGesehen; }, fertig: function () { return K.hatB('schale8Erkannt'); }, hilfe: ['Im Teeraum kann man nicht lange auf den Boden starren. Wer hält die Schale danach?', 'O-Rin im Vorbereitungsraum. Sieh dir erst genau an, wie sie arbeitet – dann lob, was du gesehen hast.', 'O-Rin ansehen; dann „Ihr trocknet den Fuß zuerst …“; matte Stelle bei vier Uhr antippen, dann „Zeichnung Nr. 8 darüberlegen“.'] },
  { id: 'a4_herkunft', akt: 4, t: 'Vor Zeugen belegen, dass die Schale Nr. 8 ist.', sichtbar: function () { return K.hatB('schale8Erkannt'); }, fertig: function () { return K.hatB('achteBeiMasuya'); }, hilfe: ['Masuya leugnet. Wer kann die Herkunft bezeugen?', 'Zwei Wege: Chiyo legt ihre Quelle offen, oder Nui zeigt ihre Zeichnung vom Frühjahr. Beide reichen.', 'Teeraum → Masuya → „Diese Schale ist Nr. 8 …“ → einen der beiden Wege wählen.'] },
  { id: 'a4_chiyo', akt: 4, t: 'Chiyo fragen, was sie in der Brandnacht gesehen hat.', sichtbar: function (S) { return !!S.flags.wegNui && !K.hatB('chiyoSahSoan'); }, fertig: function () { return K.hatB('chiyoSahSoan'); }, hilfe: ['Chiyo wollte reden, sobald die Schale gefunden ist.', 'Sprich sie im Lieferhof an.', 'Chiyo → „Jetzt, wo die Schale gefunden ist …“'] }
]);
})(K);
