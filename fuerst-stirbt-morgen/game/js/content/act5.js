/* act5.js — AKT V „Der Eid am offenen Tor“: Morgengrauen am Tor, Shinkichi, Bunzō (Fassung B), Daigo (Kampf 4),
   „Alle Augen“ auf Sugino, die Bahre, die Entscheidungen. */
(function (FS) {
'use strict';
const F = FS.F, T = FS.T, R = FS.R, Img = FS.Img, ramp = FS.ramp, hash = FS.hash, bayer = FS.bayer, sc = FS.sc, tex = FS.tex;
const ACT5 = FS.ACT5 = {};
function B(G) { return G.wahl4 === 'urkunde'; }

// ---- Zeichnen: Reiswagen, Bahre, Holzstoß, Menge
FS.animTor = function (fb, v) {
  const G = v.G;
  // Die Noren der Häuser wehen im Wind vom Fluss
  for (let i = 0; i < 4; i++) { const x = i * 66 + 18 - v.kx; if (x < -30 || x > 330) continue; for (let k = 0; k < 22; k++) { const sw = Math.round(Math.sin(v.t * 2 + i + k * 0.2) * 1.5); fb.px(x + k + sw, 78, fb.get(x + k, 77)); } }
  if (G.act !== 5 && G.act !== 6) { const kr = (v.t * 18) % 520 - 60 - v.kx * 0.5; fb.px(Math.round(kr), 20 + Math.round(Math.sin(v.t * 3) * 2), F.k1); fb.px(Math.round(kr) + 1, 19 + Math.round(Math.sin(v.t * 3 + 1) * 2), F.k1); fb.px(Math.round(kr) - 1, 19 + Math.round(Math.sin(v.t * 3 + 1) * 2), F.k1); return; }
  const kx = v.kx, f = G.flags;
  // Reiswagen vor und hinter dem Tor
  const carts = f['a5.reisZurueck'] ? [[60], [104]] : [[96], [452]];
  carts.forEach(function (c) { const x = c[0] - kx; if (x < -60 || x > 340) return; fb.rect(x - 22, 112, 44, 8, F.b2); fb.hl(x - 22, x + 21, 112, F.b4); [x - 14, x + 14].forEach(function (w) { fb.ellipse(w, 122, 6, 6, F.b1); fb.ellipse(w, 122, 2, 2, F.b4); }); for (let i = 0; i < 5; i++) sc.tawara(fb, x - 20 + (i % 3) * 13, 100 - Math.floor(i / 3) * 8, 14, 9); });
  if (B(G) && G.act === 5 && !f['a5.bunzoFrei']) { const x = 96 - kx; fb.vl(x + 24, 96, 120, F.b3); }
  // Holzstoß jenseits des Tors
  const hx = 470 - kx; if (hx > -30 && hx < 350 && G.act === 5) for (let i = 0; i < 6; i++) fb.rect(hx - 14 + (i % 2) * 2, 112 - i * 3, 28, 3, i % 2 ? F.b2 : F.b3);
  // die Bahre
  if (G.act === 5) { const bx = 386 - kx; if (bx > -60 && bx < 360) { fb.rect(bx - 22, 110, 44, 8, F.b2); fb.rect(bx - 22, 104, 44, 7, f['a5.bahreOffen'] ? F.k1 : F.w3); fb.hl(bx - 22, bx + 21, 103, F.w4); if (!f['a5.bahreOffen']) [bx - 16, bx, bx + 16].forEach(function (p) { fb.rect(p, 102, 2, 3, F.b4); }); [bx - 20, bx + 18].forEach(function (p) { fb.rect(p, 116, 2, 6, F.b1); }); } }
  // Morgensonne hinter dem Tor
  if (f['a5.torOffen']) FS.glow(fb, 376 - kx, 84, 40, v.t, 0.7);
  // Lichtfleck des Spiegels auf Sugino
  if (f['a5.spiegel'] && !f['a5.entlarvt'] && FS.ACTORS.sugino) { const s = FS.ACTORS.sugino; FS.glow(fb, s.x - kx, s.y - 44, 14, v.t * 3, 1.6); }
};
FS.frontTor = function (fb, v) { };

ACT5.torNpcs = function (S, G) {
  const f = G.flags; let l = [];
  l.push({ id: 'shinkichi', x: f['a5.durch'] ? 286 : 300, y: 126, dir: f['a5.durch'] ? 'R' : 'L' });
  l.push({ id: 'kaede', x: 228, y: 124, dir: 'R' });
  l.push({ id: 'suzu', x: 176, y: 128, dir: 'R' });
  l.push({ id: 'gonsuke', x: 256, y: 120, dir: 'R' });
  if (!B(G)) { l.push({ id: 'tome', x: 150, y: 124, dir: 'R' }); l.push({ id: 'kotaro', x: 200, y: 130, dir: 'R' }); }
  if (B(G)) { if (f['a5.bunzoFrei']) l.push({ id: 'bunzo', x: 132, y: 126, dir: 'R' }); else l.push({ id: 'bunzo', x: 120, y: 118, dir: 'R', pose: 'arms', name: 'Bunzō (am Wagen gefesselt)' }); l.push({ id: 'kotaro', x: 200, y: 130, dir: 'R' }); }
  if (!f['a5.duell']) l.push({ id: 'daigo', x: 360, y: 124, dir: 'L' });
  else l.push({ id: 'daigo', x: 340, y: 128, dir: 'R', pose: f['a5.daigoLos'] ? 'kneelHurt' : 'lyingSword' });
  if (!f['a5.entlarvt']) l.push({ id: 'sugino', x: f['a5.flucht'] ? 372 : 414, y: 120, dir: 'L' });
  else l.push({ id: 'sugino', x: 430, y: 126, dir: 'L', pose: 'kneelHurt', name: 'Sugino (festgenommen)' });
  if (f['a5.bahreOffen']) l.push({ id: 'tadamasa', x: 396, y: 122, dir: 'L' });
  if (f['a5.anschlag']) l.push({ id: 'ayame', cast: 'ayameN', x: 456, y: 126, dir: 'L' });
  if (f['daigoTot']) l = l.filter(function (n) { return n.id !== 'daigo'; });
  return l;
};
ACT5.torEnter = async function (A) {
  if (A.erstmals('a5.start')) {
    await A.film('morgen');   // Zwischensequenz: der Morgen, an dem der Fürst sterben soll
    await A.erz('Das Flusstor. Hier hat alles angefangen.');
    await A.erz('Vor dem Tor: Reiswagen, hoch beladen, angeblich Opfergaben für die Ahnen. Jenseits des Tors ein Holzstoß. Davor die Bahre, der Deckel mit Pflöcken verschlossen.');
    await A.sagt('sugino', 'Der Fürst ist in der Nacht gestorben, friedlich, wie er es geprobt hat. Wir bringen ihn hinaus, und mit ihm die Gaben für die Ahnen. Öffnet das Tor!');
    await A.sag('Und Daigo steht im Tor. Wie ich damals.');
    if (B(A.G)) await A.sag('Auf dem ersten Reiswagen: Bunzō, gefesselt, mit einem Sack über dem Kopf. Sugino verschwendet wirklich nichts.');
    await A.sagt('shinkichi', 'Halt! Hayami Ren! Du kommst hier nicht durch. Mein Vater sagt –');
    await A.sag('– wer ein Tor einmal verlässt, kommt nicht durch dasselbe Tor zurück. Ich weiß.');
    A.aufgabe();
  }
};
// ---- Hotspots am Tor in Akt V
FS.ROOMS.tor.hotspots.push(
  { id: 'bahre', name: 'Bahre', r: [362, 98, 48, 22], st: [350, 126, 'R'], when: function (S, G) { return G.act === 5 && G.flags['a5.durch']; },
    schau: function (A) { return A.f('a5.bahreOffen') ? A.sag('Die Bahre ist offen. Und diesmal ist sie nicht leer – diesmal steht der Tote auf.') : A.sag('Die Bahre. Der Deckel ist mit drei Holzpflöcken verschlossen, wie es der Brauch will. Darunter atmet jemand.'); },
    oeffne: async function (A) { if (!A.f('a5.entlarvt')) return A.sag('Erst muss ich Sugino aufhalten, sonst ist er weg, bevor jemand begreift.'); return A.sag('Die Pflöcke sitzen fest. Mit bloßen Fingern bekomme ich sie nicht heraus. Ich brauche etwas Dünnes, das zwischen Pflock und Deckel passt.'); },
    with: {
      staebchen: async function (A) { if (!A.f('a5.entlarvt')) return A.sag('Erst Sugino. Sonst verschwindet er, während alle auf die Bahre starren.'); await A.greif('mittel'); A.weg('staebchen'); A.sfx('holz'); await A.wait(300); A.sfx('holz'); A.set('a5.bahreOffen'); A.refresh(); await ACT5.aufstehen(A); },
      urkunde: 'Mit dem Erlass die Pflöcke herausstemmen? Der arme Tadaoki.', halburkunde: 'Die halbe Urkunde ist schon genug beschädigt.', spiegel: 'Ich schaue in den Spiegel. Ich sehe einen Mann, der eine Bahre öffnen will. Hilft nicht.'
    },
    wrong: 'Das passt nicht zwischen Pflock und Deckel. Etwas Dünneres. Zwei davon wären ideal.' },
  { id: 'schwert5', name: 'Mein Schwert', r: [0, 0, 1, 1], when: function () { return false; } },
  { id: 'gong', name: 'Torgong', r: [446, 68, 24, 24], st: [440, 126, 'R'], when: function (S, G) { return G.act === 5 && G.flags['a5.durch']; },
    schau: 'Der Bronzegong des Tores. Man schlägt ihn bei Feuer, Flut und Fürsten.',
    benutze: async function (A) { if (!A.f('a5.flucht')) return A.sag('Noch nicht. Ein Gong will einen Grund.'); if (A.f('a5.gong')) return A.sag('Er dröhnt noch nach.'); await A.pose('reachHigh', 500); A.sfx('gong'); A.wackel(300); A.set('a5.gong'); await A.erz('BOOOMMM. Der Gong dröhnt über den Fluss. Jeder Kopf fährt herum – zum Gong, zu mir, zu dem Mann daneben im Torschatten.'); await ACT5.augen(A); } },
  { id: 'torschatten', name: 'Torschatten', r: [338, 56, 76, 56], st: null, bg: true, prio: -4, when: function (S, G) { return G.act === 5 && G.flags['a5.durch']; }, schau: 'Der dunkle Durchgang unter dem Torbau. Hier sieht einen niemand, wenn alle woanders hinschauen.' }
);
FS.ROOMS.tor.talk.kaede = { rede: function (A) { return dlgKaede5(A); }, with: { halburkunde: 'Kaede: „Ohne Siegel. Aber mit Zeugen. Das reicht für einen Hof, der hören will.“' } };
FS.ROOMS.tor.talk.suzu = { rede: function (A) { return dlgSuzu5(A); } };
FS.ROOMS.tor.talk.gonsuke = { rede: function (A) { return dlgGonsuke5(A); } };
FS.ROOMS.tor.talk.tome = { rede: function (A) { return dlgTome5(A); } };
FS.ROOMS.tor.talk.kotaro = { rede: async function (A) { if (!A.hat('staebchen') && !A.f('a5.bahreOffen')) { await A.sagt('kotaro', 'Ren-sama! Die Totenstäbchen vom Altar – ich hab sie nach dem Kampf eingesteckt. Für dich. Damit sie keiner wegwirft.'); A.gib('staebchen'); return; } await A.sagt('kotaro', 'Ich hab mich hinter Kaede-sama versteckt. Sie ist sehr gerade. Man kann sich gut hinter ihr verstecken.'); } };
FS.ROOMS.tor.talk.bunzo = { name: 'Bunzō', rede: function (A) { return dlgBunzo5(A); }, with: { sackfaden: async function (A) { return befreien(A); }, staebchen: 'Mit Stäbchen löse ich keinen Knoten. Ich kenne einen besseren Trick.' } };
FS.ROOMS.tor.talk.daigo = { rede: function (A) { return dlgDaigo5(A); }, with: { futter: function (A) { return daigoFutter(A); } } };
FS.ROOMS.tor.talk.sugino = { rede: function (A) { return dlgSugino5(A); }, with: { spiegel: async function (A) { return spiegelAuf(A); } } };
FS.ROOMS.tor.talk.ayame = { rede: async function (A) { await A.sagt('ayame', 'Ich war die ganze Zeit auf dem Dach. Ich mag es nicht, wenn man auf Leute zielt, die ich noch verhören will.'); } };
FS.ROOMS.tor.talk.tadamasa = { rede: async function (A) { await A.sagt('tadamasa', 'Ich lebe. Und diesmal stehe ich richtig auf.'); } };
FS.ROOMS.tor.talk.shinkichi.with = { urkunde: async function (A) { return shinkichiUrkunde(A); }, halburkunde: async function (A) { await A.sagt('shinkichi', 'Ohne Siegel? Das kann jeder geschrieben haben. Sogar du.'); await A.sag('Dann frag jemanden, der dabei war.'); }, futter: 'Shinkichi: „Das Zeichen der alten Wache. Mein Vater hat es ausgetrennt. Ich … hätte es gern behalten.“' };

async function befreien(A) {
  if (A.f('a5.bunzoFrei')) return;
  if (!(A.f('a2.faden') || A.f('a2.sackGesehen') || A.hat('sackfaden'))) { await A.sag('Ein kunstvoller Knoten. Ich zerre daran – er zieht sich fester. Wer hat so etwas erfunden?'); await A.sagt('kaede', '(von hinten) Ich. Zieh am kurzen Ende, Ren. Am kurzen.'); }
  else await A.sag('Zweimal umschlungen, durch sich selbst gesteckt. Kaedes Knoten – Suginos Männer benutzen ihre Säcke. Ein Zug am kurzen Ende …');
  await A.greif('mittel'); A.sfx('nimm'); A.set('a5.bunzoFrei'); A.refresh();
  await A.sagt('bunzo', 'Luft! Licht! Ein Kanzler weniger in meinem Leben, hoffentlich! Ich sage aus, Hayami-sama. Alles. In einer Fassung.');
  A.notiz('Bunzō ist frei und will aussagen.'); A.aufgabe();
}
async function dlgBunzo5(A) { if (!A.f('a5.bunzoFrei')) { await A.sagt('bunzo', '(unter dem Sack) Mmmf! Mmmmf-mmf!'); const k = await A.wahl([{ t: '(Den Knoten am Wagen lösen.)', k: 'los' }, { t: 'Gleich, Bunzō.', k: 'nein' }]); if (k === 'los') return befreien(A); return; } await A.sagt('bunzo', 'Wenn der Hof fragt, wer die Zettel geschrieben hat: ich. Wer sie diktiert hat: er.'); }
async function shinkichiUrkunde(A) {
  await A.sagt('shinkichi', '(liest) „Der Wächter Hayami Ren verlässt das Tor auf meinen Befehl, um die Kinder aus dem Wasser zu holen.“ Das Siegel … Mond über drei Wellen.');
  A.set('a5.beleg'); return shinkichiFrage(A);
}
async function shinkichiFrage(A) {
  await A.sagt('shinkichi', 'Aber mein Vater sagt –');
  const k = await A.wahl([{ t: 'Dein Vater hat nur den halben Satz gelernt. Wer ein Tor auf Befehl verlässt, kommt als Wächter zurück.', k: 'satz' }, { t: 'Dein Vater stand am anderen Tor und hat nichts gesehen.', k: 'hart' }]);
  if (k === 'hart') { await A.sagt('shinkichi', '…Das stimmt. Er erzählt jeden Abend, was er gesehen hätte.'); await A.sag('Dann erzähl ihm heute Abend, was du gesehen hast.'); }
  else await A.sagt('shinkichi', '„Als Wächter zurück.“ …Das klingt besser. Das sage ich ihm.');
  await A.npcPose('shinkichi', 'bow', 900);
  await A.sagt('shinkichi', 'Geh durch, Hayami-dono. Wächter.');
  A.set('a5.durch'); A.set('a5.torOffen'); A.neu(); A.refresh();
  A.notiz('Shinkichi hat mich durchgelassen.'); A.aufgabe();
  await A.wait(300);
  await A.sagt('sugino', 'Sōma-taichō! Halte den Deserteur auf! Das ist ein Befehl!');
  await A.sagt('daigo', '…Ja, Sugino-sama.');
}
FS.ROOMS.tor.talk.shinkichi.rede = function (A) { return ACT5.dlgShinkichi(A); };
ACT5.dlgShinkichi = async function (A) {
  if (A.f('a5.durch')) return A.sagt('shinkichi', 'Ich passe auf, dass niemand durchgeht, der nicht soll. Den Kanzler zum Beispiel.');
  const k = await A.wahl([
    { t: 'Ich habe den Befehl des alten Fürsten. Mit Siegel.', k: 'urkunde', when: A.hat('urkunde') },
    { t: 'Tome war in jener Nacht am Fluss. Frag sie.', k: 'tome', when: !B(A.G) && A.f('a5.tomeBereit') },
    { t: 'Bunzō hat gesehen, wie Sugino die Zettel diktierte.', k: 'bunzo', when: B(A.G) && A.f('a5.bunzoFrei') && !A.hat('urkunde') },
    { t: 'Lass mich durch, Shinkichi.', k: 'bitte' }
  ]);
  if (k === 'urkunde') return shinkichiUrkunde(A);
  if (k === 'tome') { await A.npcGeh('tome', 270, 126); await A.sagt('tome', 'Ich hab’s gehört. In der Nacht. Der Fürst hat gerufen: „Verlass das Tor, Ren. Hol die Kinder.“ Befehl.'); await A.sagt('shinkichi', 'Tome? Du redest? Mehr als ein Wort?'); await A.sagt('tome', 'Heute ja.'); A.set('a5.beleg'); return shinkichiFrage(A); }
  if (k === 'bunzo') { await A.sagt('bunzo', 'Ich bin Zeuge! Für alles! Auch für das hier!'); A.set('a5.beleg'); return shinkichiFrage(A); }
  await A.sagt('shinkichi', 'Nein. Ohne Beweis bist du der Mann, der gegangen ist. Ich bin der Mann, der bleibt.');
};
async function dlgTome5(A) {
  if (A.f('a5.tomeBereit')) return A.sagt('tome', 'Mm.');
  await A.sag('Tome-san. Du warst in jener Nacht am Fluss. Hast du gehört, was der Fürst mir zurief?');
  await A.erz('Tome sieht mich lange an. Dann nickt sie. Einmal.');
  await A.sagt('tome', 'Ich sag’s ihm.');
  A.set('a5.tomeBereit'); A.aufgabe();
}
async function dlgKaede5(A) {
  const k = await A.wahl([{ t: 'Was wird aus dir, wenn heute alles herauskommt?', k: 'du' }, { t: 'Kennst du den Knoten an Bunzōs Fesseln?', k: 'knoten', when: B(A.G) && !A.f('a5.bunzoFrei') }, { t: 'Bleib in der Nähe.', k: 'ende' }]);
  if (k === 'du') { await A.sagt('kaede', 'Das entscheidest heute du. Nicht ich. Ich habe zwei Jahre lang für Tote gezählt. Heute zähle ich auf dich.'); }
  if (k === 'knoten') { await A.sagt('kaede', 'Es ist meiner. Zieh am kurzen Ende. Er hält nur so lange, wie man nicht weiß, wie.'); }
}
async function dlgSuzu5(A) {
  const k = await A.wahl([{ t: 'Ich brauche deinen Spiegel.', k: 'spiegel', when: !A.hat('spiegel') && !A.f('a5.spiegel') }, { t: 'Kannst du den Herold dazu bringen, Suginos Namen zu rufen?', k: 'herold', when: A.f('a5.flucht') && !A.f('a5.herold') }, { t: 'Gut, dass du hier bist.', k: 'ende' }]);
  if (k === 'spiegel') { await A.sagt('suzu', 'Ich habe ihn mitgebracht. Ich dachte mir, dass heute jemand Licht braucht.'); A.set('spiegelGenommen'); A.gib('spiegel'); }
  if (k === 'herold') { await A.sagt('suzu', 'Mit Vergnügen.'); await A.sagt('suzu', '„GONSUKE! Verkünde meinen Namen! Laut! Jetzt!“', { color: '#a9d4a0', name: 'eine Stimme wie Sugino' }); await heroldRuft(A); }
  if (k === 'ende') await A.sagt('suzu', 'Ich bin immer da, wo das Publikum ist. Und heute bist du das Stück.');
}
async function dlgGonsuke5(A) {
  if (!A.f('a5.flucht')) return A.sagt('gonsuke', 'Ich warte auf meinen Einsatz. Ich habe die Totenrede einstudiert. Und eine zweite, falls er doch nicht tot ist. Man lernt.');
  if (A.f('a5.herold')) return A.sagt('gonsuke', 'Habe ich laut genug gerufen? Ich habe noch Reserven.');
  if (A.f('a3.jubel')) { await A.sag('Gonsuke! Ruf seinen Namen. So laut du kannst.'); await A.sagt('gonsuke', 'Für den Sieger von gestern? Mit dem größten Vergnügen!'); return heroldRuft(A); }
  await A.sag('Gonsuke! Ruf Suginos Namen!');
  await A.sagt('gonsuke', 'Ohne Auftrag des Kanzlers? Ich rufe nur, was befohlen ist. Oder was in meinem Ärmel steckt.');
  await A.sag('Dann muss ihm jemand befehlen, der wie der Kanzler klingt.');
}
async function heroldRuft(A) {
  await A.sagt('gonsuke', 'SUGINO UKON, KANZLER DES HAUSES MIZUHARA, STEHT IM TORSCHATTEN!');
  A.set('a5.herold'); await A.erz('Die Stimme des Herolds rollt über die Menge wie ein Wagen über Kopfstein. Hälse recken sich.');
  await ACT5.augen(A);
}
async function spiegelAuf(A) {
  if (!A.f('a5.flucht')) return A.sag('Noch steht er im Licht. Noch.');
  if (A.f('a5.spiegel')) return A.sag('Der Lichtfleck sitzt mitten auf seiner Stirn.');
  await A.pose('reachHigh', 0); A.weg('spiegel');
  A.set('a5.spiegel'); A.neu();
  await A.erz('Ich fange die Morgensonne mit Suzus Spiegel und werfe sie in den Torschatten. Ein heller Fleck landet mitten auf Suginos Gesicht. Er blinzelt wie eine Eule.');
  A.pose(null);
  await ACT5.augen(A);
}
FS.ITEMS.spiegel.on = { torschatten: async function (A) { return spiegelAuf(A); } };
ACT5.augen = async function (A) {
  const n = (A.f('a5.spiegel') ? 1 : 0) + (A.f('a5.gong') ? 1 : 0) + (A.f('a5.herold') ? 1 : 0);
  if (n === 1) await A.sag('Einige sehen hin. Nicht genug. Solange auch nur einer wegsieht, kann er verschwinden.');
  if (n === 2) await A.sag('Mehr Köpfe drehen sich. Noch nicht alle. Er wartet auf einen Augenblick, in dem keiner schaut.');
  if (n >= 3 && !A.f('a5.entlarvt')) {
    A.set('a5.entlarvt');
    await A.erz('Jetzt sieht ihn jeder. Der ganze Hof, die Menge, die Wachen, Kaede, Suzu, Shinkichi. Hunderte Augen auf einen Mann im Torschatten.');
    await A.sagt('sugino', 'Was starrt ihr? Seht weg! SEHT WEG!');
    await A.erz('Sugino reißt die Maske vors Gesicht. Er steht da, mit dem weißen Flussgott vor dem Gesicht, im Lichtfleck. Und nichts geschieht.');
    await A.sagt('sugino', 'Warum geht es nicht?! Sie hat ihn mitgenommen! Ihn und den Deserteur!');
    await A.sag('Weil dich alle ansehen, Ukon. Sie wirkt nur, wenn keiner hinsieht. Du hast drei Jahre dafür gesorgt, dass keiner hinsieht. Heute sehen alle hin.');
    await A.erz('Das Lachen fängt bei Suzu an. Dann lacht der Herold, dann ein Wasserträger, dann die halbe Menge. Ein Kanzler mit einer Maske im Lichtfleck.');
    A.refresh(); A.gib('maske');
    await A.sagt('shinkichi', 'Im Namen des Tores: Sugino-sama, Ihr seid festgenommen. Glaube ich. Darf ich das?');
    await A.sagt('kaede', 'Du darfst.');
    A.notiz('Sugino ist entlarvt: Unter allen Blicken blieb die Maske nur Holz. Ich habe sie zurück.');
    A.aufgabe(); A.sichern();
    await ACT5.anschlag(A);
  }
};
// Der Shinobi vom Torbau (läuft auch nach dem Laden eines Stands von direkt nach der Entlarvung)
ACT5.anschlag = async function (A) {
  await A.erz('Ein Ziegel klappert auf dem Torbau. Oben, gegen die Morgensonne, ein schwarzer Umriss.');
  await A.kampf('k5');
  A.set('a5.anschlag'); A.refresh();
  await A.sagt('ayame', 'Einer von Suginos Iga-Leuten. Er sollte seinen Herrn zum Schweigen bringen, bevor er redet. Shinobi räumen hinter sich auf.');
  await A.sagt('sugino', '(zitternd) Sie … sie sollten mich wegbringen. Nicht … nicht umbringen.');
  await A.sag('Deine eigenen Schatten wollten dich töten, Ukon. Du hast sie gut ausgesucht.');
  A.notiz('Ein Schattenkrieger sprang vom Torbau, um Sugino zu töten. Ayame hat ihn mit Shuriken vertrieben.');
  A.sichern();
  await A.sag('Jetzt die Bahre.');
};
async function dlgSugino5(A) {
  if (A.f('a5.entlarvt')) { await A.sagt('sugino', '(schluchzend, diesmal echt) Ich habe nur verkauft, was sonst verfault wäre. In der Trauerzeit. Für das Haus.'); return A.sag('Für dein Haus.'); }
  if (!A.f('a5.flucht')) return A.sagt('sugino', 'Ein tragischer Morgen. Ich weine schon. Sieh nur.');
  await A.sagt('sugino', 'Bleib, wo du bist, Deserteur. Noch ein Schritt, und ich bin fort. Für immer. Du weißt, was diese Maske kann.');
}
async function dlgDaigo5(A) {
  if (!A.f('a5.duell')) {
    await A.sagt('daigo', 'Sugino hat mir befohlen, dich aufzuhalten. Ich habe drei Jahre lang seine Befehle befolgt, um ihm nahe zu sein.');
    await A.sagt('daigo', 'Und ich habe drei Jahre lang gelogen. Ein Mann, der so lange lügt, schuldet jemandem einen ehrlichen Kampf. Dir.');
    const k = await A.wahl([{ t: 'Dann kämpfe. Aber ehrlich, diesmal.', k: 'los' }, { t: 'Du schuldest mir nichts.', k: 'nichts' }]);
    if (k === 'nichts') { await A.sagt('daigo', 'Doch. Und ich zahle meine Schulden. Zieh, Ren.'); }
    await A.kampf('k4');
    A.set('a5.duell'); A.refresh(); A.platz(170, 128, 'L');
    await A.erz('Daigo liegt im Staub vor dem offenen Tor. Genau wie gestern im Kies. Nur eins ist anders: Seine Hand hält das Schwert. Fest. Die Knöchel weiß.');
    await A.sagt('daigo', 'Gestern habe ich losgelassen, damit du gewinnst. Heute lasse ich nicht los. Wenn du willst, dass es vorbei ist, musst du es beenden.');
    A.notiz('Torduell: Daigo liegt am Boden wie im Duellhof – aber diesmal hält er das Schwert fest. Er will, dass ich es beende.');
    A.aufgabe(); return;
  }
  if (A.f('a5.daigoLos')) return A.sagt('daigo', 'Geh, Ren. Der Kanzler will verschwinden. Und keiner sieht hin, weil alle uns ansehen.');
  const k = await A.wahl([{ t: 'Lass los, Daigo. Ich nehme es dir nicht weg. Du legst es selbst hin.', k: 'los' }, { t: '(Neben ihm niederknien.) Der Ochse.', k: 'ochse' }, { t: 'Steh auf und kämpf weiter.', k: 'weiter' }]);
  if (k === 'weiter') { await A.sagt('daigo', 'Ich kann nicht aufstehen. Ich kann nur nicht loslassen. Das ist mein ganzes Problem, seit drei Jahren.'); return; }
  if (k === 'los') { await A.sagt('daigo', '…'); await A.erz('Lange nichts. Dann öffnet sich seine Hand, Finger für Finger, als müsste er jeden einzeln überreden.'); }
  if (k === 'ochse') { await A.pose('crouch', 0); await A.sagt('daigo', '…der in den Fluss ging.'); await A.erz('Er lacht, und dabei öffnet sich seine Hand ganz von allein. Das Schwert bleibt im Staub liegen.'); A.pose(null); }
  return daigoLos(A);
}
async function daigoFutter(A) {
  if (!A.f('a5.duell')) return A.sagt('daigo', 'Später.');
  await A.sag('Das gehört dir. Näh es wieder ein. Diesmal außen.');
  await A.erz('Daigo sieht das Stück Futter an, Mond über drei Wellen. Seine Hand öffnet sich, um es zu nehmen – und lässt dabei das Schwert los.');
  A.weg('futter'); A.set('a5.futterZurueck');
  return daigoLos(A);
}
async function daigoLos(A) {
  if (A.f('a5.daigoLos')) return;
  A.set('a5.daigoLos'); A.refresh();
  await A.sagt('daigo', 'Es ist vorbei. Zwischen uns.');
  await A.sagt('daigo', 'Ren. Sieh nicht mich an. Sieh zum Tor. Sugino.');
  A.set('a5.flucht'); A.refresh();
  await A.erz('Während alle auf uns starren, gleitet Sugino von der Bahre weg in den dunklen Torschatten. Er hält die Maske in beiden Händen. Er wartet auf den einen Augenblick, in dem niemand hinsieht.');
  await A.sag('Wenn er die Maske ungesehen aufsetzt, ist er fort. In die andere Zeit. Und mit ihm alles, was er getan hat. Alle müssen ihn ansehen. Alle.');
  A.notiz('Sugino will im Torschatten ungesehen die Maske aufsetzen. Ich muss dafür sorgen, dass ALLE ihn ansehen (Licht, Lärm, eine Stimme).');
  A.aufgabe();
}
ACT5.aufstehen = async function (A) {
  await A.erz('Mit den Totenstäbchen hebele ich die Pflöcke heraus. Die Stäbchen, die ich einem Toten gestohlen habe, der keiner war. Der Deckel hebt sich.');
  await A.erz('Der Fürst blinzelt ins Morgenlicht. Er setzt sich auf. Langsam. Würdevoll. Wie geprobt.');
  await A.sagt('tadamasa', 'Ukon. Hör auf zu weinen.');
  await A.erz('Der ganze Hof hält den Atem an. Dann fällt die Menge auf die Knie.');
  await A.sagt('suzu', '(leise, zu mir) Wenn er gleich wieder aufsteht, spiel einfach weiter.');
  await A.sagt('tadamasa', 'Ich habe drei Jahre lang um einen Bruder getrauert, der ermordet wurde, und eine Beerdigung geprobt, die mein Schwager ernst meinte. Ich bin fertig mit Proben. Hayami Ren. Tritt vor. Und sag dem Hof, was du weißt.');
  A.sichern();
  await ACT5.vorDemHof(A);
};
// Suginos Verteidigung vor dem Hof: Kreuzverhör, dann seine Rechnung als Zwischensequenz, dann Rens Zeugnis
ACT5.vorDemHof = async function (A) {
  if (!A.f('a5.verhoer')) {
    await A.sagt('sugino', 'Tono! Hört nicht auf einen Rōnin, der vor drei Jahren davongelaufen ist. Ich habe diesem Haus dreißig Jahre gedient. Hört mich an!');
    await A.sagt('tadamasa', 'Gut. Sprich, Ukon. Und du, Ren: Widersprich ihm. Aber nur mit Beweisen. Dieser Hof hat genug Geschichten gehört.');
    let runde = 0;
    while (!(await FS.RAETSEL.sugino(A))) {
      runde++;
      if (runde >= 3) { await A.sagt('tadamasa', 'Genug. Ich habe gesehen, wie er im Torschatten verschwinden wollte. Ein Unschuldiger flieht nicht vor seinem Fürsten.'); break; }
    }
    await A.sagt('sugino', '(lacht leise) Dreißig Jahre habe ich gezählt. Und ein Rōnin mit einer Maske zählt schneller.');
    await A.film('sugino');
    await A.sagt('tadamasa', 'Genug, Ukon. Ich habe genug gehört.');
    A.set('a5.verhoer'); A.sichern();   // erst nach seiner Rechnung erledigt – ein Stand davor zeigt sie nach dem Laden noch
  }
  await ACT5.entscheiden(A);
};
// Wird ein Spielstand mitten im Finale geladen (automatisch gesichert wird nach der Entlarvung, an der Bahre, nach dem
// Verhör und nach jeder Entscheidung), geht die Szene an genau dieser Stelle weiter – nichts läuft doppelt, nichts bleibt offen.
FS.ROOMS.tor.resume = async function (A) {
  const G = A.G;
  if (G.act !== 5) return;
  if (A.f('a5.entlarvt') && !A.f('a5.anschlag') && !A.f('a5.bahreOffen')) return ACT5.anschlag(A);
  if (!A.f('a5.bahreOffen')) return;
  if (!A.f('a5.urteil')) await A.erz('Der Hof wartet. Tadamasa sitzt aufrecht auf seiner Bahre, Sugino kniet gefesselt im Kies.');
  else if (G.zeit) await A.erz('Es ist dunkel. Der Hof kniet noch vor dem Schirm. Ich stehe im Torschatten, die Maske in der Hand.');
  await ACT5.vorDemHof(A);
};
// Rens Zeugnis, Daigos Bitte, der Reis, das Urteil, die Zeit. Jeder Schritt, der in einem Spielstand schon entschieden ist,
// wird übersprungen – so setzt „Fortsetzen“ an der richtigen Stelle ein.
ACT5.entscheiden = async function (A) {
  const G = A.G;
  let z = G.zeugnis;
  if (!z) {
    const beweis = B(G) ? 'den Erlass mit dem Siegel des alten Fürsten' : 'die Aussagen von Kotarō, Bunzō und Tome, dazu die halbe Urkunde';
    z = await A.entscheidung('Welches Zeugnis legt Ren ab?', [
      { k: 'ganz', t: 'Die ganze Wahrheit', d: 'Suginos Morde und Verkäufe. Daigos verschwiegener Befehl. Kaedes heimliche Ausgaben auf die Namen der Toten. Alles, mit allen Namen.' },
      { k: 'daigo', t: 'Sugino – und Daigos Schweigen', d: 'Suginos Verbrechen und Daigos falsches Zeugnis kommen ans Licht. Kaede und die Familien, die sie fütterte, bleiben ungenannt.' },
      { k: 'still', t: 'Nur Sugino', d: 'Ren nennt nur den Kanzler. Daigo und Kaede tragen ihre Schuld weiter still. Am Tor bleibt Ren für manche der Mann, der ging.' }
    ], 'Ren hat ' + beweis + '. Der Hof hört zu, und Tadamasa wird nach diesem Zeugnis richten.');
    G.zeugnis = z; A.sichern();
    if (z === 'ganz') { await A.sagt('daigo', 'Er sagt die Wahrheit. Ich habe vor drei Jahren gelogen. Damit er lebt. Ich nehme jede Strafe.'); await A.sagt('kaede', 'Und ich habe Reis auf Tote gebucht. Damit Lebende essen.'); await A.erz('Hinter Kaede tritt Ochika Haruno aus der Menge. Dann ein Fischer. Dann zehn, zwanzig. „Sie hat uns gefüttert“, sagen sie, einer nach dem anderen.'); }
    if (z === 'daigo') { await A.sagt('daigo', 'Er sagt die Wahrheit. Ich habe gelogen, damit er lebt. Ich nehme jede Strafe.'); await A.erz('Kaede sieht mich an. Sie sagt nichts. Ihre Finger zählen an ihrem Ärmel etwas ab, das ich nicht sehen kann. Dann nickt sie, kaum sichtbar.'); }
    if (z === 'still') { await A.erz('Ich nenne den Kanzler, seine Zettel, seine Toten, seine Boote. Daigo steht neben mir und schweigt. Kaede auch. Ihr Schweigen ist lauter als der Herold.'); }
  }
  if (z !== 'still' && !G.daigoWahl) await ACT5.daigoSeppuku(A);
  if (!G.reis) {
    const r = await A.entscheidung('Wem vertraut Ren den Reis und die Beweise an?', [
      { k: 'kaede', t: 'Kaede', d: 'Sie kennt jeden Ballen und jede Familie. Sie wird gerecht verteilen – und nachrechnen, bis niemand mehr hungert.' },
      { k: 'tadamasa', t: 'Tadamasa-sama', d: 'Der Fürst muss zeigen, dass er regieren kann, nicht nur proben. Öffnet er die Speicher selbst, glaubt ihm die Stadt vielleicht wieder.' },
      { k: 'familien', t: 'Die Familien am Fluss (über Tome)', d: 'Direkt zu denen, die hungern, ohne Siegel und Listen. Schnell, laut, ungeordnet – und niemand kann es wieder verschwinden lassen.' }
    ]);
    G.reis = r; A.set('a5.reisZurueck'); A.refresh(); A.sichern();
    await A.erz('Die Reiswagen wenden. Zum ersten Mal seit drei Jahren rollen sie in die Stadt hinein statt aus ihr hinaus.');
  }
  if (!A.f('a5.urteil')) await ACT5.urteil(A);
  if (!G.zeit) {
    await A.erz('Es ist dunkel geworden. Alle sehen noch auf den Schirm, hinter dem eben ein Kanzler gestorben ist. Niemand sieht zu mir. Ich stehe im Torschatten, mit der Maske in der Hand. Dort, wo ich vor drei Jahren stand.');
    const t = await A.entscheidung('In welcher Zeit will Ren leben?', [
      { k: 'bleiben', t: 'Hier bleiben', d: 'In der Burgstadt, am Tor, bei den Menschen, die ihn jetzt kennen. Die Maske bleibt im Wasser des Grabens zurück – und wandert durch die Jahrhunderte.' },
      { k: 'gehen', t: 'In die Gegenwart gehen', d: 'Ungesehen, jetzt, wo alle auf den Schirm starren. Die Maske fällt zurück ins Wasser am Tor. Drüben wartet ein kleines Theater – und ein Antiquitätenhändler mit Fragen, die Ren jetzt beantworten kann.' }
    ], 'Niemand sieht hin. Es wäre so leicht.');
    G.zeit = t; A.sichern();
  }
  const id = G.zeit === 'gehen' ? 'zeit' : (z === 'still' ? 'siegel' : 'tor');
  await A.ende(id);
};

ACT5.daigoSeppuku = async function (A) {
  await A.erz('Daigo tritt vor den Fürsten. Er kniet nieder, legt das lange Schwert neben sich und schlägt den Kimono auseinander. Aus dem Gürtel zieht er das kurze Schwert und wickelt die Klinge in ein Stück Papier.');
  await A.sagt('daigo', 'Drei Jahre Lüge vor dem Gericht dieses Hauses. Ein Samurai bezahlt das nicht mit Verbannung. Tono – erlaubt mir, es hier zu Ende zu bringen.');
  await A.sagt('daigo', 'Ren. Sei mein Kaishakunin. Deine Klinge ist die einzige, der ich traue. Mach es sauber. Lass ein Stück Haut, wie es sich gehört.');
  await A.erz('Der Hof ist still. Tadamasa sieht mich an. Er wartet. Es ist meine Entscheidung.');
  const d = await A.entscheidung('Was tut Ren?', [
    { k: 'halten', t: 'Daigo aufhalten', d: 'Ren fällt ihm in den Arm. Daigo muss weiterleben – mit der Schande, mit der Verbannung und mit Ren als Freund. Er wird es ihm vielleicht nie verzeihen.' },
    { k: 'kaishaku', t: 'Sein Kaishakunin sein', d: 'Ren achtet Daigos Entscheidung und steht ihm bei, wie es der Brauch verlangt: Wenn Daigo den Schnitt gesetzt hat, beendet Ren den Schmerz mit einem Hieb. Daigo stirbt mit Ehre. Ren verliert seinen Bruder.' }
  ], 'Daigo hat gelogen, um Ren zu retten. Jetzt bittet er um einen ehrenvollen Tod.');
  if (d === 'halten') {
    await A.erz('Ich bin bei ihm, bevor die Klinge seine Haut berührt. Meine Hand um sein Handgelenk. Er ist stärker als ich. Er lässt es trotzdem zu.');
    await A.sag('Du hast drei Jahre für mich gelogen. Jetzt lebst du für mich. Das ist meine Forderung, Daigo. Du kannst sie nicht ablehnen. Ich habe dich im Kies besiegt.');
    await A.sagt('tadamasa', 'Ich verbiete es. Dieses Haus hat genug Blut von Männern gesehen, die ihm treu waren. Sōma Daigo: drei Jahre Verbannung. Drei Jahre für drei Jahre.');
    await A.sagt('daigo', '…Du hast mir den Tod gestohlen, Ren.');
    await A.sag('Ich gebe ihn dir zurück. In vierzig Jahren. Wenn du alt bist und Ochsen fürchtest.');
    A.set('daigoGerettet');
  } else {
    await A.erz('Ich trete hinter ihn, links, einen Schritt zurück. Ich ziehe. Die Klinge fängt das Morgenlicht. Daigo nickt, ohne sich umzudrehen.');
    await A.sagt('daigo', 'Der Ochse …');
    await A.sag('… ging in den Fluss. Ich weiß.');
    FS.FIGHTS.k7.actors.d.cast = 'daigo';
    await A.kampf('k7');
    A.set('daigoTot'); A.refresh();
    await A.erz('Ich wische die Klinge mit Papier ab und lege das Papier neben ihn. Dann verneige ich mich vor meinem Bruder, so tief, wie ich mich nie vor einem Fürsten verneigt habe.');
    await A.sagt('tadamasa', 'Sōma Daigo stirbt als Samurai dieses Hauses. Seine Lüge ist bezahlt. Schreibt es auf, Bunzō. In einer Fassung.');
    A.notiz('Daigo hat am Tor Seppuku begangen. Ich war sein Kaishakunin.');
  }
  A.G.daigoWahl = d;   // erst jetzt erledigt: ein Stand mitten in der Szene fragt nach dem Laden noch einmal
  A.sichern();
};
ACT5.urteil = async function (A) {
  await A.sagt('tadamasa', 'Sugino Ukon. Du hast meinen Bruder niedergestochen und Yasuda-taichō getötet. Du hast den Reis der Toten verkauft und mich auf einen Holzstoß legen wollen.');
  await A.sagt('tadamasa', 'Ich gewähre dir, was du meinem Bruder verweigert hast: einen Tod mit Würde. Seppuku. Hier am Tor, wenn die Sonne sinkt. Hinter einem Schirm – der Hof hat genug Theater gesehen.');
  await A.sagt('sugino', 'Tono … ich bin Euer Schwager … Eure Frau, mein kleiner Neffe –');
  await A.sagt('tadamasa', 'Deshalb Seppuku und nicht der Richtplatz. Du stirbst als Samurai. Mehr Gnade hast du nicht verdient.');
  const opts = [{ k: 'ren', t: 'Ren', d: 'Ren übernimmt die Aufgabe selbst. Der Mann, der ihn drei Jahre lang zum Feigling gemacht hat, stirbt durch seine Klinge – sauber und ohne Hass, so gut er kann.' }];
  if (!A.f('daigoTot')) opts.push({ k: 'daigo', t: 'Daigo', d: 'Daigo hat drei Jahre neben Sugino gestanden, um diesen Abend zu erleben. Er wird es mit ruhiger Hand tun.' });
  opts.push({ k: 'hoefling', t: 'Einen Wächter des Fürsten', d: 'Ren lehnt ab. Er will Suginos Blut nicht an seiner Klinge. Ein Wächter des Hauses übernimmt.' });
  const kai = await A.entscheidung('Wer wird Suginos Kaishakunin?', opts, 'Der Kaishakunin steht hinter dem Verurteilten und beendet mit einem Hieb dessen Schmerz. Es ist eine Ehre und eine Last.');
  A.G.kaishaku = kai;
  FS.FIGHTS.k6.actors.kai.cast = kai === 'hoefling' ? 'wache' : kai;
  await A.erz('Am Abend. Vor dem Tor steht ein weißer Schirm, von hinten mit Fackeln beleuchtet. Der Hof kniet davor. Was hinter dem Papier geschieht, sieht man als Schatten.');
  await A.kampf('k6');
  A.set('a5.urteil');
  await A.erz('Rot sickert durch das Papier, langsam, wie Tinte. Niemand spricht. Dann verneigt sich der ganze Hof, zuerst Kaede, dann alle anderen.');
  if (kai === 'ren') await A.sag('Ich hatte gedacht, ich würde etwas fühlen. Triumph. Erleichterung. Ich fühle nur das Gewicht der Klinge.');
  if (kai === 'daigo') await A.sagt('daigo', 'Es ist vorbei, Tadaoki-sama. Es ist vorbei, Yasuda-taichō.');
  A.notiz('Sugino Ukon hat am Tor Seppuku begangen. Kaishakunin: ' + ({ ren: 'ich', daigo: 'Daigo', hoefling: 'ein Wächter des Fürsten' }[kai]) + '.');
  A.sichern();
};
ACT5.after = async function (A) { };

FS.act(5, { title: 'Der Eid am offenen Tor', haiku: 'Morgengrauen, kalt –\nalle Augen auf dem Tor,\nniemand sieht mehr weg.', room: 'tor', entry: 'plan',
  setup: function (G) { Object.assign(G.flags, { 'p0.geloest': true, 'p0.gereist': true, 'a1.fertig': true, 'a1.staebchen': true, 'a2.mantel': true, 'a2.beweis': true, maskeRepariert: true, 'a2.faden': true, 'a2.sackGesehen': true, 'a3.duell': true, 'a3.absicht': true, 'a3.ende': true, spiegelGenommen: true, 'a3.jubel': true, 'a4.sig': { gefahr: 'fuchs', frei: 'kranich', licht: 'faust' }, 'a4.brueder': true, 'a4.kampf': true, 'a4.ende': true, 'a4.archiv': true, 'a4.planGelesen': true, 'a4.erlassGesehen': true, 'a2.bestellung': true, wasserzeichen: true, pegelGezaehlt: true, widerspruchPapier: true, widerspruchFluss: true, 'a2.vierzig': true, 'a2.kiriMaske': true, 'a2.kastenFrei': true, 'a2.kastenOffen': true, 'a2.pfloeckeGenommen': true, 'a2.pfloeckeDa': true, 'a2.leimDa': true, 'a2.ordnung': true }); G.wahl4 = 'zeugen'; G.inv = ['futter', 'staebchen', 'spiegel', 'sackfaden', 'halburkunde']; G.heart = { kiri: 1, ayame: 2, suzu: 2, kaede: 1 }; },
  begin: async function (A) { }
});
FS.tasks([
  { act: 5, text: 'Durch das Tor kommen (Shinkichi).', done: function (G) { return G.flags['a5.durch']; } },
  { act: 5, text: 'Bunzō vom Reiswagen befreien.', when: function (G) { return G.wahl4 === 'urkunde'; }, done: function (G) { return G.flags['a5.bunzoFrei']; } },
  { act: 5, text: 'Sich Daigo stellen.', when: function (G) { return G.flags['a5.durch']; }, done: function (G) { return G.flags['a5.daigoLos']; } },
  { act: 5, text: 'Dafür sorgen, dass alle Sugino ansehen.', when: function (G) { return G.flags['a5.flucht']; }, done: function (G) { return G.flags['a5.entlarvt']; } },
  { act: 5, text: 'Die Bahre öffnen.', when: function (G) { return G.flags['a5.entlarvt']; }, done: function (G) { return G.flags['a5.bahreOffen']; } }
]);
FS.hints([
  { act: 5, id: 'h5a', title: 'Shinkichi', when: function (G) { return !G.flags['a5.durch']; }, steps: ['Shinkichi lässt dich nur mit einem Beweis durch, dass du auf Befehl gegangen bist. Ein Papier – oder ein Mensch, der dabei war.', 'Mit dem Erlass (Siegel) geht es sofort. Ohne ihn: Tome war in jener Nacht am Fluss und hat den Befehl gehört. In Fassung „Urkunde“ kann auch der befreite Bunzō bürgen.', 'Zeig Shinkichi den Erlass – oder sprich mit Tome und dann mit Shinkichi. Danach den Satz seines Vaters richtigstellen.'] },
  { act: 5, id: 'h5b', title: 'Daigo', when: function (G) { return G.flags['a5.duell'] && !G.flags['a5.daigoLos']; }, steps: ['Daigo will nicht verlieren, er will, dass du es beendest. Es gibt andere Wege, einen Kampf zu beenden.', 'Erinnere ihn an etwas, das euch verbindet. Oder gib ihm zurück, was ihm gehört.', 'Sprich mit Daigo („Der Ochse“ oder „Lass los“) oder gib ihm das Ärmelfutter.'] },
  { act: 5, id: 'h5c', title: 'Alle Augen', when: function (G) { return G.flags['a5.flucht'] && !G.flags['a5.entlarvt']; }, steps: ['Die Maske wirkt nur ungesehen. Wie bringst du eine ganze Menge dazu, auf einen Mann zu sehen?', 'Licht, Lärm, eine Stimme: ein Spiegel in der Morgensonne, der Torgong, der Herold.', 'Spiegel auf Sugino oder den Torschatten, den Gong benutzen, und Gonsuke rufen lassen (wenn er zögert: Suzu macht den Kanzler nach).'] },
  { act: 5, id: 'h5d', title: 'Die Bahre', when: function (G) { return G.flags['a5.entlarvt'] && !G.flags['a5.bahreOffen']; }, steps: ['Der Deckel ist mit Pflöcken verschlossen. Du brauchst etwas Dünnes.', 'Etwas, das du vor langer Zeit einem Toten weggenommen hast, der keiner war.', 'Benutze die Totenstäbchen mit der Bahre.'] }
]);
})(FS);
