/* akt1.js — Akt I „Was das Feuer übrig ließ“: Brandhof, Geschäftsstraße, Kiheis Kontor. Dazu gemeinsame Helfer. */
(function (K) {
'use strict';
const S_ = function () { return K.GS; };
const sag = function (w, t, o) { return K.sag(w, t, o); };
const F = K.F, setF = K.setF;
K.AKTE[1] = { titel: 'Was das Feuer übrig ließ', zeile: 'Ein Lager in Shimogyō ist abgebrannt. Der Schätzer, der acht Teeschalen prüfen sollte, liegt tot in der Asche.' };

// ---------------------------------------------------------------- Helfer
const H = K.H = {};
K.Akt = K.Akt || { vorspann: {}, nachspann: {} };
H.gespraech = function (wer, themen, abschied) { return K.UI.themenGespraech(wer, themen, abschied); };
// Beleg vorlegen, bis der richtige kommt (oder abgebrochen wird). Liefert die ID oder null.
H.vorlegen = async function (o) {
  for (;;) {
    const id = await K.Buch.waehlen(o.titel || 'Beleg vorlegen', o.aufforderung, o.filter);
    if (!id) { if (o.abbruch) await sag(o.abbruchWer || 'jubei', o.abbruch); return null; }
    if (o.richtig.indexOf(id) >= 0) return id;
    K.Ton && K.Ton.effekt('falsch');
    const t = (o.antworten && o.antworten[id]) || (typeof o.sonst === 'function' ? o.sonst(id) : o.sonst) || 'Das beweist hier nichts.';
    await sag(o.wer, t, { stimmung: o.stimmung });
    if (o.einmal) return null;
  }
};
H.nebenfall = function (id) { if (!K.GS.flags['nf_' + id]) { K.GS.flags['nf_' + id] = true; K.UI.toast('<b>Nebenfall gelöst:</b> ' + K.esc(K.NEBENFAELLE.find(function (n) { return n.id === id; }).t)); K.Ton && K.Ton.effekt('richtig'); } };
K.NEBENFAELLE = [
  { id: 'faecher', t: 'Zwei Preise für einen Fächer', sichtbar: function (S) { return !!S.flags.nfFaecherGesehen; }, fertig: function (S) { return !!S.flags.nf_faecher; } },
  { id: 'magd', t: 'Die zerbrochene Reisschale bei Yanagiya', sichtbar: function (S) { return !!S.flags.nfMagdGesehen; }, fertig: function (S) { return !!S.flags.nf_magd; } },
  { id: 'plektron', t: 'Genshichis verlorenes Plektrum', sichtbar: function (S) { return !!S.flags.nfPlektronGesehen; }, fertig: function (S) { return !!S.flags.nf_plektron; } }
];

// ---------------------------------------------------------------- Brandhof
K.raum({
  id: 'brandhof', name: 'Der Brandhof', ortsteil: 'Lagerhof des Hauses Izutsuya, Shimogyō', breite: 512, ton: 'shimogyo',
  malen: function (g, S) { K.MALEN.brandhof(g, S); }, vorne: function (g, S) { K.MALEN.brandhofVorne(g, S); },
  laufen: [[[42, 126], [396, 124], [500, 126], [508, 214], [42, 214]]],
  sperren: function (S) { return [[298, 184, 60, 18], [406, 168, 34, 22]]; },
  figuren: function (S) {
    const l = [];
    if (S.akt === 1) {
      l.push({ id: 'soan', x: 452, y: 180, ansicht: 'l', leben: lebenSoan });
      if (!S.flags.kampf1) l.push({ id: 'kihei', x: 396, y: 190, ansicht: 'r' });
      l.push({ id: 'matsu', x: 290, y: 198, ansicht: 'r', anim: S.flags.kehrichtFrei ? 'stehen' : 'greifen', leben: S.flags.kehrichtFrei ? null : lebenMatsu });
      if (S.flags.nuiDa) l.push({ id: 'nui', x: 250, y: 176, ansicht: 'r' });
    }
    if (S.akt === 5 && !S.flags.sichtGeprueft) l.push({ id: 'nui', x: 300, y: 150, ansicht: 'l' });
    return l;
  },
  hotspots: [
    { id: 'matsu', figur: 'matsu', name: 'Matsu, der Lehrling', rede: function () { return redeMatsu(); }, schau: function (S) { return S.flags.kehrichtFrei ? 'Matsu lehnt am Besen und tut so, als würde er nicht zuhören.' : 'Ein Junge von vielleicht dreizehn Jahren, barfuß, der den Brandschutt zu einem Haufen kehrt. Gründlich. Zu gründlich für meinen Geschmack.'; } },
    { id: 'soan', figur: 'soan', name: 'Sōan, der Verwalter', rede: function () { return redeSoan1(); }, schau: 'Ein Mann um die fünfzig mit hoher Kappe, Verwalter einer adeligen Residenz in Kamigyō. Er diktiert, ohne in seine Notizen zu sehen.' },
    { id: 'kihei', figur: 'kihei', name: 'Kihei, der Lagerhalter', wenn: function (S) { return S.akt === 1 && !S.flags.kampf1; }, rede: function () { return redeKihei1(); }, schau: 'Der Lagerhalter. Er schreibt, was Sōan sagt, und schwitzt dabei mehr, als das Wetter verlangt.' },
    { id: 'nui', figur: 'nui', name: 'Nui', wenn: function (S) { return (S.akt === 1 && S.flags.nuiDa) || (S.akt === 5 && !S.flags.sichtGeprueft); }, rede: function () { return K.GS.akt === 5 ? K.redeNui5() : redeNui1(); }, schau: 'Nui, Ryōsais Tochter. Tusche an den Fingern, eine Rolle unter dem Arm, die sie hält wie andere ein Kind.' },
    { id: 'kehricht', name: 'Kehrichthaufen', r: [298, 180, 60, 24], hin: [296, 206], blick: 'r',
      nah: function () { return kehricht(); }, schau: function (S) { return S.flags.kehrichtGesucht ? 'Asche und Holzkohle. Was darin zu finden war, habe ich.' : S.flags.kehrichtFrei ? 'Matsu lässt ihn liegen. Jetzt kann ich in Ruhe suchen.' : 'Der Kehricht des Brandes. Der Junge fegt ihn zusammen; gleich ist er im Korb.'; } },
    { id: 'tisch', name: 'Platz des Arbeitstischs', r: [236, 132, 66, 26], hin: [268, 162], blick: 'r', wenn: function (S) { return S.flags.hofFrei || S.akt > 1; },
      nah: async function () { await K.UI.nahansicht('tischplatz'); await nuiPruefen(); }, schau: 'Hier an der Rückwand stand der Arbeitstisch, direkt vor der Ladeluke. Die Platte ist nach hinten gekippt.' },
    { id: 'regal', name: 'Reste des Wandregals', r: [130, 132, 48, 30], hin: [160, 170], blick: 'l', wenn: function (S) { return S.flags.hofFrei || S.akt > 1; },
      schau: async function (S) { await sag('jubei', 'Hier soll das Regal mit den acht Kästen gestanden haben. Der Boden ist am tiefsten verkohlt, der Ruß fettig.'); if (!K.hatB('brandherd')) { K.beweis('brandherd'); await sag('jubei', 'So brennt Öl. Nicht Holz allein.'); } await nuiPruefen(); } },
    { id: 'luke', name: 'Ladeluke in der Rückwand', r: [252, 118, 24, 14], hin: [266, 136], blick: 'l', wenn: function (S) { return S.flags.hofFrei || S.akt > 1; },
      nah: function () { if (K.GS.akt >= 5 && K.hatB('gonrokuFrueh')) return K.UI.nahansicht('sichtlinie'); return sag('jubei', 'Ich könnte mich hinknien und hindurchsehen. Aber wonach suche ich? Noch weiß ich nicht, was man von hier sehen müsste.'); },
      schau: 'Eine kniehohe Ladeluke mit Steinrahmen. Von der Hintergasse reicht man hier Kisten herein – ohne durchs Tor zu müssen.' },
    { id: 'fundort', name: 'gestreutes Salz', r: [212, 152, 24, 12], hin: [224, 170], wenn: function (S) { return S.flags.hofFrei || S.akt > 1; },
      schau: async function () { await sag('jubei', 'Hier lag er. Jemand hat Salz gestreut. Zwischen Tisch und Regal, mit dem Kopf zum Tisch.'); await sag('jubei', 'Die eingestürzten Balken liegen weiter rechts. Er lag nicht darunter.'); K.beweis('fundort'); await nuiPruefen(); } },
    { id: 'balken', name: 'eingestürzte Balken', r: [300, 90, 70, 60], hin: [334, 164], wenn: function (S) { return S.flags.hofFrei || S.akt > 1; }, schau: 'Die Dachbalken sind nach rechts gestürzt, weg vom Tisch. Einer ragt noch schräg in die Luft wie ein Finger, der auf etwas zeigt, das keiner sehen will.' },
    { id: 'pult', name: 'Schreibpult', r: [406, 164, 34, 26], hin: [420, 194], schau: function (S) { return S.akt === 1 ? 'Kiheis Schreibzeug. Auf dem Blatt Sōans Diktat, noch feucht.' : 'Das Pult steht noch da. Niemand hat es weggeräumt.'; } },
    { id: 'eimer', name: 'Löscheimer', r: [50, 174, 14, 16], schau: 'Ein Löscheimer der Nachbarschaft. Er hat getan, was er konnte.' },
    { id: 'speicher', name: 'Lehmspeicher des Nachbarn', r: [150, 22, 70, 96], hin: [190, 130], schau: 'Ein Speicher mit dickem Lehmputz. Er hat das Feuer kaum bemerkt. Von seinem Dach aus sieht man in den ganzen Hof.' }
  ],
  ausgaenge: [
    { id: 'zurStrasse', name: 'Tor zur Geschäftsstraße', r: [400, 56, 96, 66], hin: [448, 128], nach: 'gasse', ankunft: [42, 176, 'r'] },
    { id: 'zumKontor', name: 'Zum Kontor (Izutsuya)', r: [0, 118, 40, 96], hin: [48, 170], nach: 'kontor', ankunft: [300, 186, 'l'], wenn: function (S) { return S.flags.kampf1 || S.akt > 1; } }
  ],
  betreten: async function (S) {
    if (S.akt === 1 && !S.flags.intro) { S.flags.intro = true; await intro(); }
    if (S.akt === 1 && S.flags.hofFrei && S.flags.kehrichtGesucht && !S.flags.nuiDa) await nuiKommt();
  }
});

let soanTakt = 0, soanZeile = 0;
const DIKTAT = ['Schreibt: Regale, zwei, verbrannt.', 'Ein Lackkasten für Teedosen, nicht unser – streicht das.', 'Schreibt: der Schätzer hat versucht, sie zu retten.', 'Und dass mein Herr nicht zu verständigen war.', 'Die Kästen waren versiegelt. Das Siegel des Hauses, ja.'];
function lebenSoan(a, dt) { if (K.GS.flags.hofFrei) return; soanTakt += dt; if (soanTakt > 7000) { soanTakt = 0; K.UI.bark('soan', DIKTAT[soanZeile++ % DIKTAT.length]); } }
let matsuTakt = 0;
function lebenMatsu(a, dt) { matsuTakt += dt; if (matsuTakt > 700) { matsuTakt = 0; a.anim = a.anim === 'greifen' ? 'stehen' : 'greifen'; a.ansicht = Math.random() < 0.3 ? 'l' : 'r'; } }

async function intro() {
  K.UI.sperren(true);
  K.blendeSofort(1);
  await K.Film.spielen('prolog');
  await K.UI.aktKarte(1);
  K.Ton && K.Ton.besen(7);
  await sag(null, 'Schwarz. Man hört einen Besen über Holz kratzen.');
  K.AKT.jubei.x = 470; K.AKT.jubei.y = 130; K.AKT.jubei.ansicht = 'l';
  K.setKamera(256, true);
  await K.blende(false, 1200);
  await sag(null, 'Kyōto, im Herbst des vierzehnten Jahres Tenshō. Der Morgen nach dem Brand. Am anderen Ende der Straße hat der Handel schon wieder begonnen.');
  await sag('soan', '… achtens: eine schwarze Teeschale aus Mino, im eigenen Kasten, hoch, mit hellem Glasurfenster. Schreibt: verbrannt.');
  await sag('kihei', 'Verbrannt.');
  await sag('soan', 'Die Lampe stand auf dem Arbeitstisch. Das Öl muss übergelaufen sein. Schreibt auch das.');
  K.beweis('diktat', true);
  await sag('kihei', '… übergelaufen sein.');
  await K.geh('jubei', 430, 150);
  await sag('soan', 'Mizuno Jūbei? Ihr seid schnell. Bitte – seht Euch um, wenn Ihr mögt. Ich diktiere nur noch die Regale.');
  await sag('jubei', '*Acht Schalen, jede einzeln aufgeführt. Und der Mann, der sie gestern Abend prüfen sollte, war mein Lehrer. Wir haben seit Jahren kein Wort gewechselt. Jetzt wird es auch keins mehr.*');
  K.UI.toast('Tippe auf Personen und Dinge. „Zeigen“ markiert alle Stellen.');
  K.UI.sperren(false);
}
async function kehricht() {
  const S = S_();
  if (!S.flags.kehrichtFrei) { await sag('jubei', 'Kaum beuge ich mich darüber, fegt Matsu den nächsten Schwung darauf. Ich sollte ihn bitten, kurz aufzuhören.'); return; }
  if (S.flags.kehrichtGesucht) { await K.UI.nahansicht('fundstueck'); return; }
  await K.anim('jubei', 'buecken');
  await K.UI.nahansicht('kehricht');
  K.anim('jubei', 'stehen');
  if (S.flags.kehrichtGesucht) await sag('jubei', 'Ein Krugfuß, eine Lampenschale, ein Beschlag. Von acht Mino-Schalen nicht ein Splitter.');
}
async function redeMatsu() {
  const S = S_();
  if (S.akt === 1) {
    return H.gespraech('matsu', [
      { id: 'liegen', t: 'Lass den Haufen einen Moment liegen.', wichtig: true, wenn: function (S) { return !S.flags.kehrichtFrei; }, f: async function (S) {
        await sag('matsu', 'Herr Kihei sagt, bis Mittag muss der Hof sauber sein. Sonst gibt es nichts zu essen.');
        await sag('jubei', 'Dann sag ihm, ein Fremder mit zwei Schwertern hat dich daran gehindert. Das glaubt er sofort.');
        await sag('matsu', '… Das stimmt ja sogar.');
        setF('kehrichtFrei'); K.AKT.matsu.leben = null; K.AKT.matsu.anim = 'stehen';
        await sag('matsu', 'Die Scherbe da hab ich drüben am Regal aufgekehrt. Falls Ihr das wissen wollt. Wollt Ihr wahrscheinlich nicht.');
        return 'ende';
      } },
      { id: 'nacht', t: 'Warst du hier, als es brannte?', f: async function (S) { await sag('matsu', 'Ich schlafe oben im Laden. Ich bin von der Glocke wach geworden und vom Rauch.'); await sag('matsu', 'Mehr weiß ich nicht.'); await sag('jubei', '*Er sieht dabei auf seine Füße. Kinder, die nichts wissen, sehen einen an.*'); } },
      { id: 'kisten', t: 'Hast du die Schalenkisten gesehen?', f: async function (S) { await sag('matsu', 'Die kamen am Zwölften. Gonroku hat sie getragen, der Träger. Er hat gesagt, sie sind leicht wie Reisstroh.'); await sag('matsu', 'Herr Kihei hat ihm gesagt, er soll den Mund halten.'); } },
      { id: 'angreifer', t: 'Der Mann mit dem Messer – kanntest du ihn?', wichtig: true, wenn: function (S) { return S.flags.kampf1; }, f: async function (S) { await sag('matsu', '… Der war gestern Abend im Kontor. Herr Kihei hat ihm Geld gegeben. Ich sollte draußen kehren.'); K.beweis('matsuAngreifer'); await sag('matsu', 'Sagt ihm nicht, dass ich das gesagt hab.'); } }
    ], 'Kehr ruhig weiter. Nur nicht hier.');
  }
  return sag('matsu', 'Ich kehre. Ich kehre immer.');
}
async function redeSoan1() {
  const S = S_();
  return H.gespraech('soan', [
    { id: 'wer', t: 'Ihr habt nach mir geschickt.', wichtig: true, f: async function (S) {
      await sag('soan', 'Ich bin Sōan, Verwalter der Residenz Fuyuno in Kamigyō. Mein Herr wird mich fragen, was verloren ist. Ich möchte ihm nicht nur meine eigene Zählung vorlegen.');
      await sag('soan', 'Man sagt, Ihr seht einer Kiste an, wie oft sie geöffnet wurde. Bestätigt mir den Verlust, Stück für Stück. Dafür zahle ich Euch.');
      if (!K.hat('vorschuss')) { await sag('soan', 'Hier, ein Vorschuss. Ich habe ihn zweimal gezählt.'); K.gib('vorschuss'); await sag('soan', 'Habt Ihr gegessen? Der Junge da hat seit Sonnenaufgang nichts im Magen. Matsu! Nimm dir einen Reisball aus meinem Korb.'); }
    } },
    { id: 'schalen', t: 'Erzählt mir von den acht Schalen.', f: async function (S) { await sag('soan', 'Schwarze Mino-Schalen, im Frühjahr begutachtet. Mein Herr wollte sie am Zwanzigsten bei einer Zusammenkunft zeigen. Wir haben sie hierher gebracht, damit Ryōsai sie ein letztes Mal prüft, in Ruhe, weg vom Haus.'); await sag('soan', 'Ein Lager in Shimogyō ist sicherer als man denkt. Bis man es ausprobiert.'); } },
    { id: 'ryosai', t: 'Der Tote war mein Lehrer.', f: async function (S) { await sag('soan', 'Ich weiß. Und ich weiß auch, dass Ihr ihm vor Jahren öffentlich widersprochen habt. Kyōto vergisst so etwas nicht.'); await sag('soan', 'Er wollte die Schalen retten, nehme ich an. Ein alter Mann, der sein Werk nicht brennen sehen wollte. Es ehrt ihn.'); } },
    { id: 'liste', t: 'Ich brauche eine Abschrift Eurer Schadensliste.', wenn: function () { return !K.hat('schadensliste'); }, f: async function (S) { await sag('soan', 'Selbstverständlich. Kihei, schreibt Herrn Mizuno eine Abschrift. Ordentlich.'); await sag('kihei', '… Ordentlich.'); K.gib('schadensliste'); await sag('jubei', '*„Die Lampe stand auf dem Arbeitstisch.“ Er hat es diktiert, als hätte er sie dort stehen sehen.*'); } },
    { id: 'fehlt', t: 'Von den Schalen fehlt jede Spur.', wichtig: true, wenn: function (S) { return S.flags.kehrichtGesucht && !S.flags.hofFrei; }, f: async function (S) {
      await sag('jubei', 'Im Kehricht liegen ein Krugfuß, eine Lampenschale, ein Beschlag. Von acht Mino-Schalen kein Splitter.');
      await sag('soan', 'Habt Ihr den ganzen Hof durchsucht? Oder nur den Haufen, auf den Ihr gerade zeigt?', { stimmung: 'laecheln' });
      await sag('jubei', '*Ein fairer Einwand. Das ärgert mich mehr, als es sollte.*');
      setF('hofFrei');
      K.UI.toast('Der ganze Hof lässt sich jetzt untersuchen.');
      return 'ende';
    } },
    { id: 'fuss', t: 'Füße überstehen jedes Feuer. Wo sind sie?', wenn: function () { return K.hatB('keineSchaleVerbrannt') && !K.F('soanFussGefragt'); }, f: async function (S) { setF('soanFussGefragt'); await sag('soan', 'Ihr meint, die Diebe haben die Schalen genommen und das Feuer gelegt? Dann findet die Diebe, Herr Mizuno. Dafür habe ich Euch nicht bezahlt – aber ich zahle es gern dazu.'); await sag('jubei', '*Er ist nicht erschrocken. Er ist hilfsbereit. Das ist schlimmer.*'); } }
  ], 'Ich sehe mich weiter um.');
}
async function redeKihei1() {
  return H.gespraech('kihei', [
    { id: 'lager', t: 'Wem gehört das Lager?', f: async function () { await sag('kihei', 'Dem Haus Izutsuya. Der Herr ist in Sakai, Geschäfte. Ich halte das Lager. Hielt.'); } },
    { id: 'kisten', t: 'Wo standen die Schalenkisten?', f: async function () { await sag('kihei', 'Acht versiegelte Kästen auf dem Wandregal. Ich hatte als Einziger den Schlüssel. Der alte Schätzer kam mit meiner Erlaubnis, allein.'); K.beweis('kiheiRegal'); } },
    { id: 'tisch', t: 'Der Arbeitstisch wackelte, nicht wahr?', wenn: function () { return K.hatB('kistenUnterTisch'); }, f: async function () { await sag('kihei', 'Was? Der Tisch? Ein Bein war kurz. Ich hab was druntergestellt.'); await sag('jubei', 'Was denn?'); await sag('kihei', 'Was halt da war. Ich muss schreiben.'); } },
    { id: 'offen', t: 'Wann wurde das Lager geöffnet?', f: async function () { await sag('kihei', 'Zur Stunde des Drachen, mit den Ältesten der Nachbarschaft. Vorher war alles zu. Versiegelt.'); } }
  ], 'Schreibt weiter.');
}

// ---------------------------------------------------------------- Nui kommt
async function nuiPruefen() { const S = S_(); if (S.akt === 1 && S.flags.hofFrei && !S.flags.nuiDa && (K.hatB('kistenUnterTisch') || (K.hatB('fundort') && K.hatB('brandherd')))) await nuiKommt(); }
async function nuiKommt() {
  const S = S_(); S.flags.nuiDa = true;
  const n = K.figurAuftritt('nui', 'nui', 470, 130, 'l');
  await sag(null, 'Eine junge Frau kommt durchs Tor, eine Rolle unter dem Arm. Sie bleibt stehen, wo das Salz gestreut ist.');
  await K.geh('nui', 250, 176);
  await sag('soan', 'Nui. Es tut mir leid. Wenn das Haus Fuyuno etwas für Euch tun kann …');
  await sag('nui', 'Danke, Herr Sōan.', { stimmung: 'ernst' });
  n._gesetzt = true; n.name = 'Nui';
}
async function redeNui1() {
  const S = S_();
  return H.gespraech('nui', [
    { id: 'beileid', t: 'Euer Vater …', f: async function () { K.vertrauen('beileid'); await sag('nui', 'Ihr seid Mizuno Jūbei. Ihr habt ihn vor dem ganzen Markt einen Schätzer genannt, der sieht, was er sehen will.', { stimmung: 'ernst' }); await sag('jubei', 'Ich hatte damals recht mit dem Stück. Mit ihm vielleicht nicht.'); await sag('nui', 'Das hat er auch gesagt. Später. Nie zu Euch.'); } },
    { id: 'rolle', t: 'Was tragt Ihr da?', f: async function () { await sag('nui', 'Die Zeichnungen der acht Schalen. Von der Seite und von unten, maßgetreu. Ich habe sie im Frühjahr im Haus Fuyuno gemacht.'); await sag('jubei', 'Ihr? Ich dachte immer, Euer Vater …'); await sag('nui', 'Mein Vater hat geschaut. Ich habe gezeichnet. Ich mische auch die Tusche. Das denkt nie jemand.'); K.beweis('nuiZeichnungen'); } },
    { id: 'vergleich', t: 'Lasst mich die Fundstücke mit Euren Zeichnungen vergleichen.', wichtig: true, wenn: function () { return !K.F('sortiert'); }, f: async function (S) {
      if (!S.flags.nuiVertraut) {
        await sag('nui', 'Wozu? Damit Ihr beweist, dass er sich wieder geirrt hat?', { stimmung: 'ernst' });
        const w = await K.frage([
          { t: 'Ich will beweisen, dass Euer Vater keinen Fehler gemacht hat.', id: 'a' },
          { t: 'Ich will wissen, was hier stand. Was immer das über ihn sagt.', id: 'b' },
          { t: 'Weil Sōan mich dafür bezahlt.', id: 'c' }
        ]);
        if (w === 'a') { await sag('nui', 'Das wisst Ihr nicht. Niemand weiß das. Versprecht mir nichts, was Ihr nicht halten könnt.'); return; }
        if (w === 'c') { await sag('nui', 'Dann lasst Euch von ihm zeigen, was Ihr sehen sollt.'); return; }
        await sag('nui', '… Gut. Das ist wenigstens ehrlich.');
        S.flags.nuiVertraut = true;
      }
      if (!K.hat('krugfuss')) { await sag('nui', 'Welche Fundstücke? Zeigt mir erst, was Ihr habt.'); return; }
      await sag('nui', 'Hier. Jede Schale von unten. Der Fuß verrät sie, nicht die Schauseite.');
      await K.UI.nahansicht('sortieren');
      if (K.F('sortiert')) { await sag('nui', 'Nichts davon. Gar nichts.'); await sag('nui', 'Aber die Schalen können doch nicht einfach … weg sein.'); await sag('jubei', 'Schalen zerspringen. Ob ihre Füße auch verschwinden, weiß eine, die Asche siebt. Die Händlerin gegenüber.'); if (!K.F('kampf1')) { await K.kampf1(); return 'ende'; } }
    } },
    { id: 'lampe', t: 'Euer Vater und Licht neben Papier …', wenn: function () { return K.hatB('diktat') && !K.hatB('lampeHaken'); }, f: async function () { await sag('nui', 'Er hängte die Lampe immer an den Haken. Über Papier stellt man kein Licht. Das war das Erste, was er mir beibrachte.'); K.beweis('lampeHaken'); } },
    { id: 'schluss', t: 'Ich weiß jetzt, was vor dem Brand im Lager war.', wichtig: true, wenn: function () { return K.hatB('wareFort') && K.hatB('angreiferKihei') && !K.F('akt1Ende'); }, f: async function () { await akt1Ende(); return 'ende'; } }
  ], 'Ich lasse Euch einen Moment.');
}

// ---------------------------------------------------------------- Angriff (Kampf I) – nach dem Vergleich
K.KAEMPFE.k1 = {
  hg: 'brandhof', breite: 512, kamera: 128,
  akteure: { jubei: { x: 290, y: 180, dir: 'r', pose: 'stehen' }, nui: { x: 320, y: 184, dir: 'l', pose: 'stehen' }, tota: { x: 470, y: 130, dir: 'l', pose: 'gehen' }, ofumi: { x: 470, y: 128, dir: 'l', pose: 'stehen', sicht: false }, faechermacherin: { x: 490, y: 130, dir: 'l', pose: 'stehen', sicht: false }, matsu: { x: 300, y: 204, dir: 'r', pose: 'staunen' } },
  schritte: [
    { t: 0, a: 'tota', x: 372, y: 182, d: 1100, text: 'Ein Mann mit einer Narbe drängt durchs Tor – geradewegs auf Nui zu.' },
    { t: 1100, a: 'tota', pose: 'greifen', text: 'Er greift nach dem Zeichenbogen.' }, { t: 1100, a: 'nui', pose: 'staunen' },
    { t: 1500, a: 'jubei', x: 344, y: 182, d: 280, pose: 'k_ziehen' }, { t: 1500, a: 'nui', x: 300, y: 188, d: 300, dir: 'r' },
    { t: 1900, a: 'tota', pose: 'k_stoss', ton: 'zisch', text: 'Ein Messer. Jūbei zieht nicht blank – er nimmt die Scheide.' },
    { t: 2200, a: 'jubei', pose: 'k_parade', ton: 'schlag', funken: [358, 140], wackel: 2 },
    { t: 2650, a: 'jubei', pose: 'k_schlag', ton: 'schlag', wackel: 3 }, { t: 2650, a: 'tota', pose: 'k_taumel', x: 384, d: 250 },
    { t: 2900, text: 'Ein Schlag aufs Handgelenk. Das Messer fällt in die Asche.' },
    { t: 3500, a: 'tota', pose: 'k_abwehr' }, { t: 3500, a: 'jubei', pose: 'k_hoch' },
    { t: 4100, text: 'Ringsum gehen die Läden auf. Die Nachbarn treten heraus.' }, { t: 4100, a: 'ofumi', sicht: true }, { t: 4300, a: 'faechermacherin', sicht: true },
    { t: 4900, a: 'tota', dir: 'r', pose: 'stehen', text: 'Zu viele Augen. Wer ihn hier erkennt, kennt bald seinen Auftraggeber.' },
    { t: 5500, a: 'tota', pose: 'gehen', x: 530, y: 132, d: 1000 }, { t: 5500, a: 'jubei', pose: 'stehen' },
    { t: 6600, text: '' }
  ],
  dauer: 7000
};
async function totaWahl() {
  const S = S_();
  await sag(null, 'Tōta kniet im Staub, das Handgelenk an die Brust gedrückt. Bevor er in der Gasse verschwindet, bekommt Jūbei seinen Ärmel zu fassen.');
  const w = await K.frage([
    { t: '„Lauf. Und such dir einen Herrn, der dich nicht für ein paar Kupferstücke verheizt.“', id: 'jin' },
    { t: '„Matsu, hol die Wache. Er hat am hellen Tag ein Messer gezogen.“', id: 'gi' },
    { t: '„Wer hat dich geschickt? Sag es, dann lasse ich los.“', id: 'makoto' }
  ], 'jubei');
  S.flags.wegTota = w; K.weg(w);
  if (w === 'jin') { await sag('tota', '… Ihr seid ein seltsamer Rōnin.'); await sag(null, 'Er rennt. An der Ecke sieht er sich einmal um.'); }
  else if (w === 'gi') { await sag('matsu', 'Die Wache? Die kommt erst, wenn es dunkel ist, Herr!'); await sag(null, 'Tōta reißt sich los und ist fort, bevor Matsu das Tor erreicht.'); await sag('jubei', '*Pflicht ohne Wache ist ein Wort. Gesagt habe ich es trotzdem.*'); }
  else { await sag('tota', 'Einer, der zahlt. Wie alle.', { stimmung: 'zorn' }); await sag(null, 'Er windet sich los und rennt.'); await sag('jubei', '*Einer, der zahlt. Und Kihei ist eben verschwunden.*'); }
}
K.kampf1 = async function () {
  const S = S_(); S.flags.kampfFaellig = false;
  await sag(null, 'Hinter Kiheis Pult ist niemand mehr. Vom Tor her kommen schnelle Schritte.');
  await K.Kampf.spielen('k1');
  setF('kampf1');
  await totaWahl();
  K.figurWeg('kihei');
  K.AKT.jubei.x = 344; K.AKT.jubei.y = 182; K.AKT.nui.x = 300; K.AKT.nui.y = 188;
  await sag('nui', 'Er wollte die Zeichnungen. Nicht mich. Die Zeichnungen.', { stimmung: 'erschrocken' });
  await sag('soan', 'Ein Dieb am hellen Tag! Nui, gebt die Blätter mir. Im Haus Fuyuno sind sie sicher.');
  const w = await K.frage([{ t: '„Sie gehören Nui. Sie entscheidet.“', id: 'a' }, { t: '„Bei Sōan wären sie sicher, Nui.“', id: 'b' }]);
  if (w === 'b') await sag('nui', 'Nein. Danke. Ich habe sie gezeichnet, ich trage sie.');
  else await sag('nui', 'Ich trage sie selbst. Danke, Herr Sōan.');
  await sag('soan', 'Wie Ihr wollt.', { stimmung: 'laecheln' });
  await sag('jubei', '*Kihei ist verschwunden. Die Nachbarn stehen noch auf der Straße. Wer hat den Mann kommen sehen?*');
  K.UI.toast('Neue Aufgabe: die Zuschauer befragen.');
};

// ---------------------------------------------------------------- Akt I Ende
async function akt1Ende() {
  setF('akt1Ende');
  await sag('jubei', 'Die Schalen waren nicht im Lager, als es brannte. Die Kisten standen schon leer unter dem Tisch. Und Kihei schickt Schläger nach Euren Zeichnungen.');
  await sag('nui', 'Dann ist Vater nicht für Schalen gestorben, die es gar nicht gab.');
  await sag('nui', 'Wofür dann?', { stimmung: 'ernst' });
  await sag('jubei', 'Wenn die Schalen nicht verbrannt sind, sind sie irgendwo. Schalen dieser Art wandern nicht. Man trägt sie – in Pfandhäuser, zu Gläubigern.');
  await sag('nui', 'Nehmt das. Eine Abschrift der Fußzeichnungen, alle acht. Das Original behalte ich.');
  K.gib('zeichnungen');
  await sag('nui', 'Ich gehe nach Hause. Vaters Gutachtenbuch liegt dort. Kommt, wenn Ihr wollt.');
  await K.Akt.start(2);
}

// ---------------------------------------------------------------- Geschäftsstraße
K.raum({
  id: 'gasse', name: 'Geschäftsstraße', ortsteil: 'Shimogyō', breite: 640, ton: 'shimogyo',
  malen: function (g, S) { K.MALEN.gasse(g, S); }, vorne: function (g, S) { K.MALEN.gasseVorne(g, S); },
  laufen: [[[0, 158], [640, 158], [640, 214], [0, 214]]],
  sperren: function () { return [[348, 156, 38, 12]]; },
  figuren: function (S) {
    const l = [{ id: 'ofumi', x: 372, y: 166, ansicht: 'l' }];
    if (S.akt <= 2) l.push({ id: 'faechermacherin', x: 262, y: 164, ansicht: 'r' });
    if (S.akt <= 2 && !S.flags.nf_faecher && (S.akt > 1 || S.flags.intro)) l.push({ id: 'kunde', x: 292, y: 174, ansicht: 'l' });
    if (S.akt === 2 && S.flags.chiyoGasse) l.push({ id: 'chiyo', x: 560, y: 170, ansicht: 'l' });
    if (S.akt === 4 && !S.flags.akt4Ende) l.push({ id: 'nui', x: 180, y: 176, ansicht: 'r' });
    if (S.akt === 2) l.push({ id: 'traeger3', x: 600, y: 196, ansicht: 'l', name: 'Träger' });
    l.push({ id: 'passantin', x: 500, y: 190, ansicht: 'l', leben: lebenPassant });
    if (S.akt >= 3) l.push({ id: 'traeger2', x: 600, y: 204, ansicht: 'l', leben: lebenPassant });
    return l;
  },
  hotspots: [
    { id: 'ofumi', figur: 'ofumi', name: 'O-Fumi', rede: function () { return K.redeOFumi(); }, schau: 'O-Fumi, Händlerin für gebrauchte Keramik. Breite Schultern, ein Kopftuch in Indigo, Augen, die jeden Kunden schon beim Eintreten schätzen – und meistens zu niedrig.' },
    { id: 'faechermacherin', figur: 'faechermacherin', name: 'Fächerhändlerin', rede: function () { return redeFaecher(); }, schau: 'Die Fächerhändlerin. Sie hält einen Fächer wie ein Schwert, wenn sie verhandelt.' },
    { id: 'kunde', figur: 'kunde', name: 'verärgerter Kunde', rede: function () { return redeKunde(); }, schau: async function (S) { S.flags.faecherLack = true; await sag('jubei', 'Ein Handwerker, ein Fächer in der Hand. Die Rippen glänzen – Lack, nicht blankes Bambus.'); } },
    { id: 'chiyo', figur: 'chiyo', name: 'Botin', wenn: function (S) { return S.akt === 2 && S.flags.chiyoGasse; }, rede: function () { return K.redeChiyo2(); }, schau: 'Eine Botin mit Bündel. Sie steht, als wäre sie schon wieder unterwegs.' },
    { id: 'nui4', figur: 'nui', name: 'Nui', wenn: function (S) { return S.akt === 4 && !S.flags.akt4Ende; }, rede: function () { return K.redeNui4 ? K.redeNui4() : null; }, schau: 'Nui wartet mit ihrer Rolle.' },
    { id: 'traeger3', figur: 'traeger3', name: 'Träger', wenn: function (S) { return S.akt === 2; }, rede: async function () { await sag('traeger3', 'Ich bring Reis nach Kamigyō, Herr. Wer da oben isst, isst spät und viel.'); } },
    { id: 'passantin', figur: 'passantin', name: 'Passantin', wenn: function (S) { return S.akt === 1; }, rede: async function () { await sag('passantin', 'Ein Brand und gleich ein Toter. Und trotzdem hat der Tofumann schon wieder auf. So ist Shimogyō.'); } },
    { id: 'auslage', name: 'O-Fumis Auslage', r: [300, 112, 128, 18], hin: [360, 170], blick: 'r', schau: 'Umgedrehte Schalen in Reihen, die hellen Standringe nach oben. Man erkennt O-Fumis Laden von der Kreuzung aus.' },
    { id: 'krug', name: 'gesprungener Krug', r: [392, 112, 16, 14], hin: [396, 168], wenn: function (S) { return !S.flags.krugGekauft; }, schau: 'Ein gesprungener Krug auf dem besten Platz der Auslage. Kein Preisschild. Ein schlechtes Zeichen.' },
    { id: 'faecher', name: 'Fächer und Preiszettel', r: [212, 98, 30, 32], hin: [226, 168], blick: 'r', schau: async function (S) { S.flags.faecherZettel = true; await sag('jubei', 'Zettel an den Fächern: Papierfächer achtzig Mon. Lackierte Rippen hundertzwanzig.'); } },
    { id: 'izutsuya', name: 'Haus Izutsuya', r: [100, 40, 104, 26], hin: [150, 168], schau: 'Das Haus Izutsuya, Indigo-Noren mit einem Brunnenring. Kiheis Kontor. Die Tür steht einen Spalt offen.' },
    { id: 'pagode', name: 'Pagode in der Ferne', r: [460, 0, 26, 40], nichtHin: true, schau: 'Die Pagode drüben am Hang, über den Dächern. Wer sich in Shimogyō verläuft, sucht sie.' }
  ],
  ausgaenge: [
    { id: 'zumHof', name: 'Zum Brandhof', r: [12, 60, 68, 90], hin: [40, 168], nach: 'brandhof', ankunft: [448, 130, 'l'] },
    { id: 'zumKontor', name: 'Ins Kontor (Izutsuya)', r: [110, 86, 90, 62], hin: [150, 166], nach: 'kontor', ankunft: [356, 170, 'l'], wenn: function (S) { return S.flags.kampf1 || S.akt > 1; } },
    { id: 'stadt', name: 'In die Stadt (Stadtplan)', r: [548, 56, 72, 92], hin: [584, 170], nach: 'karte', geh: async function (S) { if (!K.F('karte')) { await sag('jubei', 'Erst will ich wissen, was hier im Hof geschehen ist.'); return; } await K.UI.karte(); } }
  ],
  betreten: async function (S) { if (S.akt === 1 && !S.flags.nfFaecherGesehen) { S.flags.nfFaecherGesehen = true; K.UI.bark('kunde', 'Achtzig! Ihr habt achtzig gesagt!'); setTimeout(function () { K.UI.bark('faechermacherin', 'Hundertzwanzig, und das wisst Ihr!'); }, 1600); } if (K.Akt.betreten) await K.Akt.betreten('gasse'); }
});
function lebenPassant(a, dt, t) { if (Math.random() < dt / 4000) { const x = 380 + Math.random() * 220; K.geh(a.id, x, 180 + Math.random() * 30); } }
async function redeFaecher() {
  const S = S_();
  return H.gespraech('faechermacherin', [
    { id: 'preis', t: 'Worum geht der Streit?', wenn: function (S) { return !S.flags.nf_faecher; }, f: async function (S) { S.flags.nfFaecherGesehen = true; await sag('faechermacherin', 'Er hat einen Fächer genommen und will achtzig zahlen. Der kostet hundertzwanzig. Ich lüge nicht, Herr.'); await sag('jubei', '*Zwei ehrbare Leute, zwei Preise. Mein altes Handwerk.*'); } },
    { id: 'loesung', t: 'Ich glaube, Ihr habt beide recht.', wenn: function (S) { return !S.flags.nf_faecher && S.flags.faecherLack && S.flags.faecherZettel; }, f: async function (S) {
      const w = await K.frage([{ t: '„Er zahlt hundertzwanzig. Basta.“', id: 'a' }, { t: '„Sie nimmt achtzig. Basta.“', id: 'b' }, { t: '„Er fragte nach einem Papierfächer und griff dann zum lackierten. Er tauscht – oder zahlt hundertzwanzig.“', id: 'c' }]);
      if (w === 'a') { await sag('kunde', 'Sie hat achtzig gesagt! Ich hab Ohren!'); return; }
      if (w === 'b') { await sag('faechermacherin', 'Achtzig für Lackrippen? Dann schenk ich ihm gleich den Laden.'); return; }
      await sag('kunde', '… Lack? Ich dachte, das glänzt vom Anfassen.'); await sag('faechermacherin', 'Achtzig für Papier, hundertzwanzig für Lack. Ich hab nur „achtzig“ gesagt, weil er „Papier“ sagte.');
      await sag('kunde', 'Dann nehm ich den aus Papier. Der hier ist mir zu fein.'); H.nebenfall('faecher'); K.figurWeg('kunde');
      await sag('faechermacherin', 'Ihr solltet Richter werden. Oder Fächerhändler.');
    } },
    { id: 'angreifer', t: 'Habt Ihr den Mann gesehen, der durchs Tor lief?', wichtig: true, wenn: function (S) { return S.flags.kampf1; }, f: async function () { await sag('faechermacherin', 'Eine Narbe über der rechten Braue. So einer trinkt am Fluss, bei den Trägern. Tōta nennen sie ihn.'); K.beweis('faecherAngreifer'); } },
    { id: 'botin', t: 'Seht Ihr hier viele Boten?', wenn: function (S) { return S.flags.nf_faecher; }, f: async function () { await sag('faechermacherin', 'Eine kommt oft vorbei, eine junge, mit einem blauen Bündel. Für das Haus Masuya. Die läuft nie den kurzen Weg, immer den, auf dem sie die meisten Höfe sieht.'); } }
  ], 'Gute Geschäfte.');
}
async function redeKunde() { S_().flags.nfFaecherGesehen = true; await sag('kunde', 'Achtzig hat sie gesagt! Ich hab nach einem einfachen Fächer gefragt, sie sagt achtzig, und jetzt will sie hundertzwanzig!'); if (!K.F('faecherLack')) await sag('jubei', '*Ich sollte mir den Fächer in seiner Hand ansehen.*'); }

// ---------------------------------------------------------------- O-Fumi (Akte I–V)
K.redeOFumi = async function () {
  const S = S_();
  return H.gespraech('ofumi', [
    { id: 'hallo', t: 'Guten Morgen.', f: async function () { await sag('ofumi', 'Ihr seid der Rōnin, der Kisten zählt. Man redet über Euch. Meistens, dass Ihr zu genau seid.'); await sag('jubei', 'Und was redet man über Euch?'); await sag('ofumi', 'Dass ich gute Ware erkenne. Und Fragen stelle, auf die man lieber keine Antwort gibt.'); } },
    { id: 'krug', t: 'Was kostet der gesprungene Krug?', wenn: function (S) { return !S.flags.krugGekauft; }, f: async function (S) { if (S.akt < 5) { await sag('ofumi', 'Zwei Kan in Silber.'); await sag('jubei', 'Für einen gesprungenen Krug?'); await sag('ofumi', 'Für diesen gesprungenen Krug.'); await sag('jubei', '*Für zwei Kan bekäme man ein Pferd. Ein lahmes, aber eins.*'); } else { await K.redeOFumiKrug(); } } },
    { id: 'feuer', t: 'Was macht ein Feuer mit Keramik?', wichtig: true, f: async function () { await sag('ofumi', 'Eine Schale springt im Feuer, gewiss. Glasur wirft Blasen, Ton wird mürbe.'); await sag('ofumi', 'Aber der Fuß? Der ist dick und gebrannt, der bleibt ein Ring. Nach jedem Brand in Shimogyō siebe ich die Asche. Füße finde ich immer. Von Krügen, von Tellern, von allem.'); K.beweis('fuesseUeberstehen'); } },
    { id: 'brand', t: 'Habt Ihr in der Brandnacht etwas bemerkt?', f: async function () { await sag('ofumi', 'Die Glocke. Den Rauch. Was alle bemerkt haben.'); await sag('ofumi', 'Ich schlage meinen Stand vor allen anderen auf, zur Stunde des Tigers. Wer früh kommt, kauft billig – und redet viel.'); await sag('jubei', '*Sie sieht mich an, als wollte sie noch etwas sagen. Dann richtet sie eine Schale gerade, die gerade stand.*'); } },
    { id: 'ryosai', t: 'Kanntet Ihr Ryōsai?', f: async function () { await sag('ofumi', 'Ein ehrlicher Mann mit einer Schwäche: Er glaubte zu gern, was er schon einmal gezeichnet hatte.'); await sag('ofumi', 'Seine Tochter zeichnet besser als er. Das darf man nur nicht laut sagen. Jetzt vielleicht doch.'); } },
    { id: 'angreifer', t: 'Habt Ihr den Angreifer gesehen?', wichtig: true, wenn: function (S) { return S.flags.kampf1; }, f: async function () { await sag('ofumi', 'Der Kerl stand schon eine Weile im Seitengang von Izutsuya. Von dort, wo Kihei seine Hintertür hat.'); K.beweis('ofumiAngreifer'); await sag('ofumi', 'Ich habe es nicht gesagt. Ich verkaufe Krüge.'); } },
    { id: 'pfand', t: 'Wer nimmt schwarze Mino-Schalen als Pfand?', wichtig: true, wenn: function (S) { return S.akt >= 2 && !K.hatB('ofumiGlaeubiger'); }, f: async function (S) { await K.ofumiProbe(); } },
    { id: 'schale', t: 'Habt Ihr eine schlichte Reisschale?', wenn: function (S) { return S.flags.nfMagdGesehen && !S.flags.nf_magd && !K.hat('ersatzschale'); }, f: async function () { await sag('ofumi', 'Eine schlichte Reisschale. Für den Mann, der Mino-Schwarz sucht. Das Leben ist voller Wunder.'); await sag('ofumi', 'Zehn Mon. Für Euch: zehn Mon.'); K.gib('ersatzschale'); await sag('jubei', '*Ich zahle aus Sōans Vorschuss. Es fühlt sich richtig an.*'); } },
    { id: 'gonroku', t: 'Der Krug – gehört er Gonroku?', wichtig: true, wenn: function (S) { return S.akt === 5 && !K.hatB('gonrokuFrueh'); }, f: async function () { await K.redeOFumiKrug(); return 'ende'; } }
  ], 'Ich komme wieder.');
};
K.ofumiProbe = async function () {
  await sag('ofumi', 'Pfand. Mino-Schwarz. Und wer fragt? Ein Mann, der einem toten Schätzer einmal widersprochen hat.');
  await sag('ofumi', 'Gut. Wenn Ihr so ein Kenner seid: Eine dieser drei ist keine Seto-Ware. Zeigt mir, welche – und warum.');
  const ok = await K.UI.nahansicht('ofumiProbe');
  if (!ok) { await sag('ofumi', 'Wenn Ihr es Euch überlegt habt, kommt wieder.'); return; }
  await sag('jubei', 'Die dritte. Glasur im Fußring. Wer Mino-Schwarz kennt, sucht dort den hellen Ton.');
  await sag('ofumi', 'Hm. Die hat mir ein Händler aus Sakai für echt verkauft. Ich behalte sie, um mich zu ärgern.');
  await sag('ofumi', 'Also: Wer nimmt schwarze Mino-Ware als Pfand? Yanagiya, der Brauer. Die Witwe Aburaya, die Ölhändlerin. Und Sumiya, der Holzkohlenhändler drüben am Fluss.');
  await sag('ofumi', 'Vermittelt hat es einer, der sich die Hände nicht schmutzig macht. Fragt im Kontor nebenan. Ich habe nichts gesagt.');
  K.beweis('ofumiGlaeubiger'); K.setF('ofumiProbe');
  K.UI.toast('Auf dem Stadtplan: Yanagiya, Ölhandlung Aburaya, Kamo-Ufer.');
};

// ---------------------------------------------------------------- Kiheis Kontor
K.raum({
  id: 'kontor', name: 'Kiheis Kontor', ortsteil: 'Haus Izutsuya, Shimogyō', ton: 'innen',
  malen: function (g, S) { K.MALEN.kontor(g, S); },
  laufen: [[[0, 178], [250, 178], [250, 130], [384, 130], [384, 214], [0, 214]]],
  figuren: function (S) {
    const l = [];
    if ((S.akt === 1 && S.flags.kampf1) || (S.akt === 2 && !S.flags.kiheiGestanden)) l.push({ id: 'kihei', x: 100, y: 182, ansicht: 'r' });
    if (S.akt === 2 && S.flags.kiheiGestanden) l.push({ id: 'kihei', x: 60, y: 184, ansicht: 'r', anim: 'sitzen' });
    if (S.akt === 2 || (S.akt === 5 && !K.hatB('matsuHoerte'))) l.push({ id: 'matsu', x: 300, y: 200, ansicht: 'l' });
    return l;
  },
  hotspots: [
    { id: 'kihei', figur: 'kihei', name: 'Kihei', rede: function () { return K.redeKihei2(); }, schau: function (S) { return S.flags.kiheiGestanden ? 'Kihei sitzt da wie ein Sack Reis, den keiner mehr kaufen will.' : 'Kihei rechnet an seinem Pult. Er rechnet sehr laut.'; } },
    { id: 'matsu', figur: 'matsu', name: 'Matsu', rede: function () { return K.redeMatsu2(); }, schau: 'Matsu hockt am Eingang und zählt Striche auf einem Zettel. Er zählt sie zum dritten Mal.' },
    { id: 'regal', name: 'Regal mit Pfändern', r: [16, 22, 124, 82], hin: [80, 186], blick: 'l', schau: 'In Tücher gewickelte Bündel, mit Holzmarken. So viele Pfänder für ein Lagerhaus? Izutsuya lagert offenbar nicht nur Reis.' },
    { id: 'truhe', name: 'Truhe', r: [178, 134, 44, 26], hin: [200, 184], blick: 'r', schau: function (S) { return K.hatB('matsuBuch') ? 'Die Truhe mit dem doppelten Boden. Der Riegel sitzt unter dem Beschlag, sagt Matsu.' : 'Eine schwere Truhe. Kihei sieht hin, wenn er denkt, dass niemand hinsieht.'; },
      benutze: async function (S) { if (!K.hatB('matsuBuch')) { await sag('jubei', 'Verschlossen. Und Kihei sitzt daneben.'); return; } if (K.hatB('gebuehrenbuch')) { await sag('jubei', 'Leer bis auf Tücher.'); return; } await sag('jubei', 'Nicht hinter seinem Rücken. Ich will, dass er es selbst öffnet – vor Zeugen.'); } },
    { id: 'pult', name: 'Kassenpult', r: [68, 120, 64, 30], hin: [100, 186], schau: 'Waage, Gewichte, ein Kassenbuch in braunem Umschlag. Sauber geführt. Zu sauber für einen Mann, der so schwitzt.' },
    { id: 'shoji', name: 'Schiebetüren', r: [160, 30, 70, 86], hin: [196, 182], schau: 'Dahinter geht es in die Wohnräume. Kihei lebt, wo er arbeitet. Und umgekehrt.' }
  ],
  ausgaenge: [
    { id: 'raus', name: 'Zur Straße', r: [334, 40, 46, 96], hin: [356, 172], nach: 'gasse', ankunft: [150, 172, 'r'] },
    { id: 'hof', name: 'Zum Brandhof', r: [0, 120, 20, 50], hin: [20, 190], nach: 'brandhof', ankunft: [56, 172, 'r'] }
  ],
  betreten: async function (S) { if (S.akt === 1 && S.flags.kampf1 && !S.flags.kiheiAkt1) { S.flags.kiheiAkt1 = true; await sag('kihei', 'Was wollt Ihr? Ich habe zu tun. Sehr viel. Ein ganzes Lager ist verbrannt.'); } }
});
K.redeKihei2 = async function () {
  const S = S_();
  if (S.akt === 1) {
    return H.gespraech('kihei', [
      { id: 'tota', t: 'Kennt Ihr einen Tōta?', wenn: function () { return K.hatB('angreiferKihei'); }, f: async function () { await sag('kihei', 'Nie gehört. Shimogyō ist voll von Tōtas.'); await sag('jubei', 'Dieser stand in Eurem Seitengang und hat von Euch Geld bekommen.'); await sag('kihei', 'Beweist es. Mit was anderem als dem Gerede eines Jungen, der kehren soll.'); } },
      { id: 'kisten', t: 'Warum standen Schalenkisten unter Eurem Tisch?', wenn: function () { return K.hatB('kistenUnterTisch'); }, f: async function () { await sag('kihei', 'Weil der Tisch wackelte. Leere Kisten sind leere Kisten.'); await sag('jubei', 'Acht volle Kisten auf dem Regal, habt Ihr gesagt.'); await sag('kihei', 'Ich habe viel gesagt. Es war eine lange Nacht.'); } }
    ], 'Rechnet weiter.');
  }
  return K.redeKihei2Akt2 ? K.redeKihei2Akt2() : null;
};
K.redeMatsu2 = async function () { return K.redeMatsuAkt2 ? K.redeMatsuAkt2() : null; };

// ---------------------------------------------------------------- Akt I: Aufgaben und Hilfen
K.aufgaben([
  { id: 'a1_kehricht', akt: 1, t: 'Den Kehricht durchsehen, bevor er weggetragen wird.', fertig: function (S) { return !!S.flags.kehrichtGesucht; }, hilfe: ['Der Lehrling kehrt gerade alles zusammen. Vielleicht lässt er dich vorher schauen.', 'Sprich mit Matsu und bitte ihn, den Haufen liegen zu lassen.', 'Matsu → „Lass den Haufen einen Moment liegen.“ Dann den Kehrichthaufen „genau untersuchen“ und Krugfuß, Scherbe und Eisen antippen.'] },
  { id: 'a1_soan', akt: 1, t: 'Sōan auf die fehlenden Schalen ansprechen.', sichtbar: function (S) { return !!S.flags.kehrichtGesucht; }, fertig: function (S) { return !!S.flags.hofFrei; }, hilfe: ['Im Kehricht war keine Spur der Schalen. Wer hat Euch hergebeten?', 'Sōan hat dich bezahlt. Erzähl ihm, was du nicht gefunden hast.', 'Sōan → „Von den Schalen fehlt jede Spur.“'] },
  { id: 'a1_hof', akt: 1, t: 'Den ganzen Hof untersuchen: Tischplatz, Regal, Fundort.', sichtbar: function (S) { return !!S.flags.hofFrei; }, fertig: function () { return K.hatB('kistenUnterTisch') && K.hatB('brandherd') && K.hatB('fundort'); }, hilfe: ['Wo standen Tisch und Regal? Wo lag der Tote?', 'Am Platz des Arbeitstischs gibt es helle Flächen im verkohlten Boden. Der Beschlag aus dem Kehricht hilft beim Deuten.', 'Tischplatz genau untersuchen, alle drei hellen Rechtecke antippen, dann „Beschlag an eine Ecke legen“ und ein Rechteck wählen. Regalreste und gestreutes Salz ansehen.'] },
  { id: 'a1_nui', akt: 1, t: 'Die Fundstücke mit Nuis Zeichnungen vergleichen.', sichtbar: function (S) { return !!S.flags.nuiDa; }, fertig: function (S) { return !!S.flags.sortiert; }, hilfe: ['Nui hat die acht Schalen gezeichnet – von unten.', 'Nui misstraut dir. Sag ihr ehrlich, was du willst – nicht, was sie hören möchte.', 'Nui → „Lasst mich vergleichen“ → „Ich will wissen, was hier stand. Was immer das über ihn sagt.“ Dann jedes Fundstück auf „keine der acht“ legen.'] },
  { id: 'a1_ofumi', akt: 1, t: 'Herausfinden, was ein Feuer von Keramik übrig lässt.', sichtbar: function (S) { return !!S.flags.sortiert || !!S.flags.kehrichtGesucht; }, fertig: function () { return K.hatB('fuesseUeberstehen'); }, hilfe: ['Wer handelt gegenüber mit gebrauchter Keramik?', 'O-Fumi siebt nach jedem Brand die Asche.', 'Geschäftsstraße → O-Fumi → „Was macht ein Feuer mit Keramik?“'] },
  { id: 'a1_kampf', akt: 1, t: 'Die Zuschauer nach dem Angreifer befragen.', sichtbar: function (S) { return !!S.flags.kampf1; }, fertig: function () { return K.hatB('angreiferKihei'); }, hilfe: ['Wer hat den Mann gesehen? Die Nachbarn standen auf der Straße, der Lehrling im Hof.', 'Frag O-Fumi, die Fächerhändlerin und Matsu. Dann stelle im Notizbuch zwei Aussagen einander gegenüber.', 'Notizbuch: „O-Fumi: Der Angreifer kam aus Kiheis Seitengang“ gegenüberstellen mit „Matsu: Tōta war gestern bei Kihei“.'] },
  { id: 'a1_schluss', akt: 1, t: 'Im Notizbuch klären: Was war vor dem Brand im Lager?', sichtbar: function () { return K.hatB('keinMinoFuss') || K.hatB('kistenUnterTisch'); }, fertig: function () { return K.hatB('wareFort'); }, hilfe: ['Zwei Beobachtungen ergeben einen Schluss, wenn du sie gegenüberstellst.', 'Erst: „Kein Fuß der acht Schalen“ + „O-Fumi: Der Fuß überlebt jedes Feuer“. Das Ergebnis dann mit den leeren Kisten unter dem Tisch.', 'Notizbuch: „Kein Fuß einer der acht Schalen im Schutt“ ↔ „O-Fumi: Der Fuß überlebt jedes Feuer“; dann „Im Lager ist keine Mino-Schale verbrannt“ ↔ „Leere Kisten unter dem Arbeitstisch“.'] },
  { id: 'a1_ende', akt: 1, t: 'Nui erzählen, was du herausgefunden hast.', sichtbar: function () { return K.hatB('wareFort') && K.hatB('angreiferKihei'); }, fertig: function (S) { return !!S.flags.akt1Ende; }, hilfe: ['Nui ist noch im Brandhof.', 'Sprich mit Nui.', 'Nui → „Ich weiß jetzt, was vor dem Brand im Lager war.“'] }
]);
})(K);
