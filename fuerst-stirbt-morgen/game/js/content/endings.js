/* endings.js — drei Enden als kurze, begehbare Epiloge in veränderten Räumen, mit Varianten nach Zeugnis,
   Reis-Treuhand, Wahl in Akt IV und der Frau, der Ren am nächsten gekommen ist (oder Freundschaft). */
(function (FS) {
'use strict';
const EPI = FS.EPI = {};
function partner(G) {
  const ids = ['kiri', 'ayame', 'suzu', 'kaede'];
  let best = null, bh = -1; ids.forEach(function (id) { if (G.night[id] && G.heart[id] > bh) { best = id; bh = G.heart[id]; } });
  if (best) return { id: best, nacht: true };
  ids.forEach(function (id) { if (G.heart[id] >= 4 && G.heart[id] > bh) { best = id; bh = G.heart[id]; } });
  return best ? { id: best, nacht: false } : null;
}
EPI.partner = partner;
const NAMEN = { kiri: 'Kiri', ayame: 'Ayame', suzu: 'Suzu', kaede: 'Kaede' };
// NPC-Aufstellung in den Epilog-Räumen
const npcs0 = { tor: FS.ROOMS.tor.npcs, faehre: FS.ROOMS.faehre.npcs };
FS.ROOMS.tor.npcs = function (S, G) {
  if (G.act !== 6) return npcs0.tor(S, G);
  const l = [{ id: 'shinkichi', x: 300, y: 126, dir: 'L' }];
  if (G.zeugnis !== 'still' && !G.flags.daigoTot) l.push({ id: 'daigo', x: 250, y: 126, dir: 'L' });
  if (G.reis === 'kaede' || G.zeugnis === 'ganz') l.push({ id: 'kaede', x: 120, y: 124, dir: 'R' });
  if (G.reis === 'tadamasa') l.push({ id: 'tadamasa', x: 160, y: 122, dir: 'R' });
  if (G.reis === 'familien') { l.push({ id: 'tome', x: 140, y: 124, dir: 'R' }); l.push({ id: 'ochika', x: 100, y: 126, dir: 'R' }); }
  l.push({ id: 'kotaro', x: 200, y: 130, dir: 'R' });
  const p = partner(G); if (p && p.id !== 'kaede') l.push({ id: p.id, x: 60, y: 128, dir: 'R' });
  return l;
};
FS.ROOMS.faehre.npcs = function (S, G) {
  if (G.act !== 6) return npcs0.faehre(S, G);
  const l = [{ id: 'tome', x: 180, y: 122, dir: 'L', pose: 'seiza' }, { id: 'daigo', x: 220, y: 124, dir: 'L', pose: 'seiza' }];
  const p = partner(G); if (p) l.push({ id: p.id, x: 260, y: 124, dir: 'L' });
  return l;
};
FS.ROOMS.laden.entries = Object.assign(FS.ROOMS.laden.entries || {}, { epi: [60, 124, 'R'] });

async function zeile(A, wer, text) { if (wer === '#') return A.erz(text); if (wer === 'ren') return A.sag(text); return A.sagt(wer, text); }
async function folge(A, l) { for (let i = 0; i < l.length; i++) if (l[i]) await zeile(A, l[i][0], l[i][1]); }

function reisZeilen(G) {
  if (G.reis === 'kaede') return [['kaede', 'Vierhundertzwölf Ballen ausgegeben, keine Leiche auf der Liste. Ich zähle jetzt nur noch Lebende. Es sind mehr, als ich dachte.']];
  if (G.reis === 'tadamasa') return [['tadamasa', 'Ich habe die Speicher selbst geöffnet. Mit einer Rede. Drei Leute haben geweint. Echt, diesmal. Einer davon war ich.']];
  return [['tome', 'Reis. Überall.'], ['ochika', 'Die Boote sind die ganze Nacht gefahren. Keine Liste, kein Siegel. Nur Säcke. Mit Kaedes Knoten.']];
}
function wahl4Zeile(G) { return G.wahl4 === 'urkunde' ? ['#', 'Der Erlass des alten Fürsten hängt jetzt im Torbau, hinter Glas aus Glimmer. Wer durch das Tor geht, kann den Befehl lesen, der mich hinausgeschickt hat.'] : ['kotaro', 'Ich bin jetzt Page am Tor! Und Bunzō schreibt die Chronik. In einer einzigen Fassung. Er sagt, es fühlt sich nackt an.']; }
function partnerTor(G) {
  const p = partner(G); if (!p) return [['#', 'Abends sitzen Daigo und Kotarō mit mir auf der Torbrüstung, wenn Daigo da ist, und Kotarō allein, wenn nicht. Wir reden über Ochsen. Es ist ein gutes Leben.']];
  if (p.id === 'kiri') return [['kiri', 'Ich habe dem Tor ein Gesicht geschnitzt. Einen Wächter über dem Durchgang. Er hat deine Augen. Gleichzeitig zurück und nach vorn.'], ['ren', 'Und Kyōto?'], ['kiri', 'Der Hof hat bezahlt. Kyōto kann warten. Oder kommen. Ich habe hier ein Gesicht, das ich noch nicht fertig habe.']].concat(p.nacht ? [['#', 'Sie stellt sich auf die Zehenspitzen und bläst mir einen Span aus dem Haar. Dann bleibt sie da.']] : []);
  if (p.id === 'suzu') return [['suzu', 'Heute Abend spiele ich auf der Burgbühne. „Der Rōnin, der sich zu lange verbeugte.“ Du sitzt auf Platz eins. Da sieht man nur den Ärmel – aber den sehr gut.'], ['ren', 'Ich darf mich hinterher verbeugen?'], ['suzu', 'Du darfst so lange stehen bleiben, wie du willst. Ich sehe es sowieso.']];
  if (p.id === 'ayame') return [['#', 'Ein Papierkranich landet auf der Torbrüstung. Der Schnabel zeigt auf das Dach der Papierhandlung. Dort sitzt Ayame und hebt eine Hand: Kranich. Frei.'], ['ayame', '(von fern) Ich habe einen Bogen mehr bestellt!']];
  if (p.id === 'kaede') return [['kaede', 'Zwei Schalen, heute Abend. Ich habe nachgerechnet. Es geht auf.'], ['ren', 'Das Unvernünftigste, was du je gesagt hast.'], ['kaede', 'Ich weiß. Ich übe.']];
  return [];
}
function partnerSiegel(G) {
  const p = partner(G); if (!p) return [['#', 'Später kommt Kotarō vorbei, mit einem Korb Pflaumen, und erzählt Tome von Ochsen, die in Flüsse gehen. Tome lacht. Zweimal.']];
  if (p.id === 'kiri') return [['kiri', 'Die Maske, die du mir nicht gezeigt hast – die Flussgott-Maske. Sie liegt jetzt im Schrein am Tor. Ich habe einen Zettel darangelegt: „Nicht aufsetzen, wenn keiner hinsieht.“'], ['#', 'Sie setzt sich neben mich, so nah, dass unsere Schultern sich berühren, und isst aus meiner Schale.']];
  if (p.id === 'suzu') return [['suzu', 'Am Tor nennen sie dich noch immer den Mann, der ging. Am Fluss den Mann, der blieb. Ich nenne dich gar nicht. Ich zeige auf dich.']];
  if (p.id === 'ayame') return [['ayame', 'Daigo kauft jetzt nur noch einen Bogen am Abend. Er schreibt darauf. An wen, verrät er nicht. Ich auch nicht. Wir sind gut im Schweigen, wir drei.']];
  if (p.id === 'kaede') return [['kaede', 'Mein zweites Buch habe ich verbrannt. Das erste ist jetzt richtig. Niemand weiß, warum. Nur du.'], ['#', 'Sie stellt eine dritte Schale dazu. Tome sieht sie lange an und nickt.']];
  return [];
}
function geschenk(G) {
  const p = partner(G);
  if (!p) return [['tada', 'Ich habe etwas für Sie, aus einer Chronik der Burgstadt.'], ['#', 'Er schlägt ein altes Buch auf. „Kotarō, später Hauptmann der Torwache, ließ am Flusstor einen Stein setzen: Für den Wächter, der auf Befehl ging.“'], ['ren', 'Der kleine Kotarō. Er hat nie aufgehört, Sandalen zu tragen, die ihm zu groß waren.']];
  if (p.id === 'kiri') return [['tada', 'Und das hier lag in derselben Versteigerung wie die Maske. Adressiert an einen „Ren mit den zwei Augen“. Ich dachte, das sind Sie.'], ['#', 'Eine kleine Holzfigur: eine Frau mit hochgebundenen Ärmeln, einen Beitel hinter dem Ohr. Auf der Unterseite eingeritzt: „Ich habe dein Gesicht fertig. Es lächelt. – K.“']];
  if (p.id === 'ayame') return [['tada', 'In der Altstadt gibt es eine Papierhandlung, Kōzo-ya, gegründet um 1590. Die Besitzerin sagt, in der Familie gebe es einen Brief, der „an den Mann, der Schatten lesen kann“ gerichtet ist. Sie hat ihn mir für Sie mitgegeben.'], ['#', 'Darin: ein vergilbter Papierkranich. Und ein Satz in schneller, kluger Schrift: „Ein Bogen mehr. Für alle Fälle. – A.“']];
  if (p.id === 'suzu') return [['tada', 'Das Flusstheater, an dem Sie arbeiten, hat übrigens ein altes Repertoire. Sehen Sie sich das an.'], ['#', 'Ein Programmzettel: „Truppe Suzu vom Fluss, gegründet 1594. Das älteste Stück im Repertoire: Der Rōnin, der sich zu lange verbeugte.“ Darunter, handschriftlich: „Doch. – S.“']];
  if (p.id === 'kaede') return [['tada', 'Draußen am Fluss steht ein kleiner Schrein zwischen den Reisfeldern. Ich habe den Stein für Sie abgerieben.'], ['#', '„Yasuda Kaede, die die Toten zählte, damit die Lebenden aßen. Sie stellte immer zwei Schalen hin.“']];
  return [];
}

FS.showEnding = async function (id) {
  const A = FS.API, G = FS.GS;
  G.act = 6; G.ending = id;
  G.flags['a5.durch'] = true; G.flags['a5.torOffen'] = true; G.flags['a5.reisZurueck'] = true;
  try { const g = JSON.parse(FS.rd('fsm.enden') || '{}'); g[id] = 1; FS.wr('fsm.enden', JSON.stringify(g)); } catch (e) { }
  if (id === 'zeit') {
    await A.erz('Niemand sieht hin. Ich setze die Maske auf.');
    A.sfx('zeit'); await A.blitz(400); await A.wait(300);
    A.weg('maske');
    await A.erz('Holz fällt ins Wasser des Grabens. Die Maske treibt im Morgenlicht, wo sie vor drei Jahren trieb. Jemand wird sie finden. In vierhundert Jahren findet sie wieder jemand.');
    await A.gehZu('laden', 'epi');
    await folge(A, [
      ['#', 'Gegenwart. Der nächste Morgen. Tada-sans Laden riecht nach Tee.'],
      ['tada', 'Sie sind zurück. Ich habe zwei Tassen hingestellt. Ich stelle seit drei Jahren jeden Morgen zwei Tassen hin.'],
      ['ren', 'Tada-san.']
    ]);
    A.npcGeste('tada', 'bowDeep', 2200);
    await folge(A, [
      ['#', 'Er verbeugt sich. Nicht wie ein Ladenbesitzer. Wie ein Fürst vor einem Wächter, den er einmal fortgeschickt hat. Am Schlüsselbein, über dem Kragen, eine alte Narbe.'],
      ['ren', 'Tadaoki-sama.'],
      ['tada', 'Seit drei Jahren hat mich niemand so genannt. Ich hatte gehofft, es nie wieder zu hören. Und ich habe auf nichts anderes gewartet.'],
      ['tada', 'Ich bin geflohen, Ren. Ich lag im Wasser, und als der Junge auf dem Turm wegsah, setzte ich die Maske auf. Ich habe mein Haus im Stich gelassen.'],
      ['ren', 'Ihr wurdet niedergestochen. Von Sugino. Daigo hat es gesehen. Ihr seid nicht geflohen, Ihr seid gefallen – nur weiter als die anderen.'],
      ['#', 'Der alte Mann setzt die Teetasse ab. Er schlürft nicht. Er hat nie geschlürft.'],
      ['tada', 'Und mein Bruder?'],
      ['ren', G.reis === 'tadamasa' ? 'Er hat die Speicher selbst geöffnet. Mit einer Rede. Er hat geweint, sagt man. Echt.' : 'Er lebt. Er ist von seiner Bahre aufgestanden und hat aufgehört zu proben. Die Speicher sind offen.'],
      ['tada', 'Dann war es richtig, Sie gehen zu lassen. Zweimal.']
    ]);
    if (G.zeugnis === 'ganz') await zeile(A, 'ren', 'Daigo hat öffentlich gestanden. Kaede auch. Die Familien vom Fluss sind für sie eingetreten.');
    else if (G.zeugnis === 'still') await zeile(A, 'ren', 'Ich habe nur Sugino genannt. Die anderen tragen ihre Schuld still. Ich weiß nicht, ob das richtig war.');
    if (G.flags.daigoTot) await folge(A, [['ren', 'Daigo ist tot. Er hat Seppuku begangen, am Tor. Ich war sein Kaishakunin.'], ['#', 'Tada-san schließt die Augen. Lange.'], ['tada', 'Dann hatte er den Mut, den ich nicht hatte. Und einen Bruder, den ich nicht verdient habe.']]);
    await zeile(A, 'tada', G.wahl4 === 'urkunde' ? 'Im Stadtmuseum hängt übrigens ein Erlass mit meinem Siegel. Ich gehe jede Woche hin und lese, dass ich nicht geflohen bin.' : 'Ich habe in den Chroniken gelesen, dass ein Kind und ein Schreiber vor dem Hof ausgesagt haben. Ich habe es nicht verstanden. Jetzt verstehe ich es.');
    await folge(A, geschenk(G));
    await folge(A, [['tada', 'Das Theater sucht übrigens noch jemanden, der weiß, wie man Licht setzt, damit ein Publikum das Richtige sieht.'], ['ren', 'Ich glaube, das kann ich jetzt.']]);
    await endKarte(A, 'Die andere Zeit', 'Ren lebt in der Gegenwart. Er setzt Licht in einem kleinen Theater am Fluss und trinkt jeden Morgen Tee mit einem alten Mann, der zwei Tassen hinstellt.');
    return;
  }
  if (id === 'tor') {
    await A.blende(1, 600);
    await A.gehZu('tor', [40, 128, 'R']);
    await folge(A, [
      ['#', 'Einen Monat später. Das Flusstor steht offen. Ich trage wieder das Abzeichen der Wache. Außen.'],
      ['shinkichi', 'Hayami-taichō! Mein Vater hat einen neuen Satz gelernt: Wer ein Tor auf Befehl verlässt, kommt als Hauptmann zurück. Er sagt ihn jeden Abend. Meine Mutter sagt, er irrt sich nie.']
    ]);
    if (G.flags.daigoTot) await folge(A, [
      ['#', 'Neben dem Tor steht ein neuer Stein. Darauf: „Sōma Daigo. Er log, damit sein Bruder lebte, und starb, als die Wahrheit frei war.“ Am Stein hängt ein Stück nachtblaues Futter, Mond über drei Wellen, außen.'],
      ['ren', 'Der Ochse, Daigo. Er hat uns beide getragen. Jetzt trage ich allein.'],
      ['#', 'Jeden Morgen stellt jemand eine Schale Reis vor den Stein. Ich weiß nicht, wer. Ich frage nicht.']
    ]);
    else if (G.zeugnis !== 'still') await folge(A, [
      ['daigo', 'Tadamasa-sama hat mich nicht zum Tod verurteilt. Nur zum Gehen. Drei Jahre Verbannung, für drei Jahre Lüge. Gerecht.'],
      G.flags['a5.futterZurueck'] ? ['#', 'Am Ärmel seines Reisemantels, außen, ein Stück nachtblaues Futter mit einem goldenen Mond über drei Wellen.'] : null,
      ['ren', 'Pass auf Ochsen auf.'], ['daigo', 'Und du auf Flüsse.'],
      ['#', 'Wir lachen. Dann geht Daigo durch das Tor, das ich bewache, und dreht sich nicht um. Er weiß, dass ich hinsehe.']
    ]);
    if (G.zeugnis === 'ganz') await zeile(A, 'kaede', 'Der Hof hat mich angeklagt. Und dann standen zweihundert Leute im Burghof und sagten „Sie hat uns gefüttert“, bis der Fürst sich die Ohren zuhielt. Jetzt bin ich offiziell Speicherverwalterin. Mit einem Buch.');
    await folge(A, reisZeilen(G)); await zeile(A, wahl4Zeile(G)[0], wahl4Zeile(G)[1]);
    await folge(A, partnerTor(G));
    await endKarte(A, 'Das offene Tor', 'Ren bleibt. Er bewacht das Tor, das er einmal verlassen hat, und es bleibt offen – für Reis, für Wahrheit, und für Menschen, die auf Befehl gehen und zurückkommen dürfen.');
    return;
  }
  // Das stille Siegel
  await A.blende(1, 600);
  await A.gehZu('faehre', [60, 126, 'R']);
  await folge(A, [
    ['#', 'Einen Monat später. Tomes Fährhütte. Auf dem Boden stehen zwei Schalen. Dann drei.'],
    ['#', 'Daigo kniet am Herd, noch immer Hauptmann der Torwache. Er isst schweigend. Ich auch.'],
    ['daigo', 'Am Tor nennen sie dich noch den Mann, der ging.'],
    ['ren', 'Am Fluss stellen sie mir eine Schale hin. Das reicht.'],
    ['daigo', 'Ich trage es weiter. Das, was ich getan habe. Jeden Tag im Tor.'],
    ['ren', 'Ich weiß. Ich trage mit.']
  ]);
  await folge(A, reisZeilen(G)); await zeile(A, wahl4Zeile(G)[0], wahl4Zeile(G)[1]);
  await zeile(A, '#', 'Kaede hat niemand genannt. Sie zählt weiter, im Hellen jetzt. Manchmal liegt vor Tomes Tür ein Sack mit einem Knoten, der mit einem Zug aufgeht.');
  await folge(A, partnerSiegel(G));
  await endKarte(A, 'Das stille Siegel', 'Ren bleibt. Sugino ist gefallen, die Speicher sind offen. Was Daigo und Kaede getan haben, bleibt versiegelt – getragen von dreien, die schweigen können.');
};
async function endKarte(A, titel, text) {
  const G = FS.GS, p = partner(G);
  const extra = [];
  extra.push(G.wahl4 === 'urkunde' ? 'In der Nacht der zwei Brüder rettete Ren die Urkunde.' : 'In der Nacht der zwei Brüder stellte sich Ren vor die Zeugen.');
  extra.push({ ganz: 'Er legte das ganze Zeugnis ab.', daigo: 'Er nannte Sugino und Daigos Schweigen, aber nicht Kaede.', still: 'Er nannte nur Sugino.' }[G.zeugnis] || '');
  extra.push({ kaede: 'Den Reis vertraute er Kaede an.', tadamasa: 'Den Reis vertraute er dem Fürsten an.', familien: 'Den Reis gab er den Familien am Fluss.' }[G.reis] || '');
  extra.push('Sugino Ukon starb am Abend durch Seppuku; sein Kaishakunin war ' + ({ ren: 'Ren', daigo: 'Daigo', hoefling: 'ein Wächter des Fürsten' }[G.kaishaku] || 'ein Wächter des Fürsten') + '.');
  if (G.flags.daigoTot) extra.push('Daigo starb durch eigene Hand, mit Ren als Kaishakunin.'); else if (G.flags.daigoGerettet) extra.push('Ren hielt Daigo vom Seppuku ab.');
  extra.push(p ? (p.nacht ? NAMEN[p.id] + ' und Ren gehören zueinander, über jede Zeit hinweg.' : 'Ren und ' + NAMEN[p.id] + ' sind einander nahegekommen.') : 'Ren blieb ein Freund – Daigos, Kotarōs, der Stadt.');
  await A.karte(titel, text + '\n\n' + extra.join(' '), 9000);
  await A.karte('Der Fürst stirbt erst morgen', 'Ende.\n\nSpielzeit: ' + Math.round(G.ms / 60000) + ' Minuten · Tipps genutzt: ' + G.hintsUsed + '\nDanke fürs Spielen. Im Menü lassen sich alle Kämpfe noch einmal ansehen.', 7000);
  FS.G.toTitle();
}
})(FS);
