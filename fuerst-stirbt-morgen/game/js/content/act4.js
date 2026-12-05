/* act4.js — AKT IV „Die Nacht der zwei Brüder“: Galerie (Signale durch die Papierwand mit Ayame), Zeitreise über
   Tadas Laden bei Nacht (Katze), Archiv (Tadamasa, Erlass, Daigos Geständnis), Rückzug und Entscheidung, Morgengrauen. */
(function (FS) {
'use strict';
const F = FS.F, T = FS.T, R = FS.R, Img = FS.Img, ramp = FS.ramp, hash = FS.hash, bayer = FS.bayer, sc = FS.sc, tex = FS.tex;
const ACT4 = FS.ACT4 = Object.assign(FS.ACT4 || {}, {});
const ZEICHEN = { fuchs: 'Fuchs', kranich: 'Kranich', faust: 'Faust' };
function meaning(G, z) { const m = G.flags['a4.sig'] || {}; return Object.keys(m).filter(function (k) { return m[k] === z; })[0]; }
function zeichenFuer(G, bedeutung) { const m = G.flags['a4.sig'] || {}; return m[bedeutung]; }

// ================================================================== NÄCHTLICHE GALERIE
const GW = 480;
FS.room({
  id: 'galerie', name: 'Nächtliche Galerie im Ostflügel', width: GW, floor: 'holz', music: 'nacht', amb: 'nacht', start: [40, 126, 'R'], entries: { plan: [30, 126, 'R'], zurueck: [404, 126, 'L'] },
  walk: [[[10, 112], [470, 112], [470, 138], [10, 138]]], scale: function (y) { return 0.92 + (y - 112) * 0.004; },
  init: function () { return { lampX: 150 }; },
  paint: function (S, G) {
    const b = new Img(GW, 144, F.k0);
    // Papierwände der Innenräume; dahinter Licht, wenn Ayame Licht hat
    for (let y = 0; y < 112; y++) for (let x = 0; x < GW; x++) b.px(x, y, F.k1);
    sc.beam(b, 0, GW, 0, 6, 'k1 b0 b1 b2'); sc.beam(b, 0, GW, 16, 3, 'k1 b0 b1');
    for (let x = 20; x < 380; x += 36) FS.shoji(b, x, 20, 34, 88, { lit: true, v: 0.45 });
    // die eiserne Tür zum Archivgewölbe
    b.rect(392, 22, 48, 90, F.g0); for (let y = 26; y < 110; y += 12) b.hl(394, 437, y, F.g2); for (let y = 30; y < 108; y += 12) for (let x = 398; x < 436; x += 9) b.px(x, y, F.g3); b.ellipse(416, 70, 4, 4, F.k2); b.rect(414, 68, 4, 6, F.g3);
    // Geländer zum Hof rechts
    for (let x = 446; x < GW; x += 8) b.vl(x, 80, 112, F.b2); b.hl(444, GW - 1, 80, F.b3);
    for (let y = 20; y < 80; y++) for (let x = 446; x < GW; x++) b.px(x, y, ramp(R('k0 n0 n1 n2'), 0.3 + (80 - y) / 120, x, y));
    FS.moon(b, 466, 34, 6, 12);
    for (let y = 112; y < 144; y++) for (let x = 0; x < GW; x++) b.px(x, y, tex.planksH(x, y, R('b0 b1 b2 b3'), 4, 6));
    sc.night(b, function (x, y) { return false; });
    // Mondlicht durch das Geländer
    FS.light(b, FS.lf.sum(FS.lf.circle(460, 120, 90, 40, 1.2), FS.lf.hband(0, GW, -0.5, 0.3)));
    return b;
  },
  anim: function (fb, v) {
    const S = v.S, G = v.G;
    // Ayames Schatten auf den Papierwänden
    const ay = FS.ACTORS.ayameS; if (ay) { }
    // Laternenschein auf dem Boden und an der Wand
    const lx = (S.lampX || 150) - v.kx; FS.glow(fb, lx, 100, 30, v.t, 0.9, 144);
    if (G.flags['a4.licht']) for (let y = 22; y < 106; y++) for (let x = Math.max(0, lx - 40); x < Math.min(320, lx + 40); x++) if (bayer(x, y) < 0.25 * (1 - Math.abs(x - lx) / 40)) fb.px(x, y, FS.UP[fb.get(x, y)]);
  },
  layers: function (S, G) {
    const out = []; const l = new Img(GW, 144); const x = S.lampX || 150;
    l.rect(x - 3, 96, 6, 22, F.b2); l.rect(x - 6, 82, 12, 16, G.flags['a4.lampeAus'] ? F.g1 : F.o4); l.rect(x - 7, 81, 14, 2, F.k2); l.rect(x - 7, 97, 14, 2, F.k2); l.rect(x - 5, 118, 10, 2, F.b1);
    out.push({ img: l, y: 119 });
    return out;
  },
  figLut: function (x) { return FS.LUT.moon; },
  npcs: function (S, G) {
    const f = G.flags, l = [];
    if (G.act !== 4) return l;
    if (!f['a4.ayameDrin']) l.push({ id: 'ayame', cast: 'ayameN', x: 80, y: 124, dir: 'R' });
    else if (!f['a4.archivFertig']) l.push({ key: 'ayameS', id: 'ayame', cast: 'ayameN', x: f['a4.licht'] ? 300 : 230, y: 104, dir: 'L', name: 'Ayames Schatten', hot: true, z: -50 });
    if (f['a4.archivFertig'] && !f['a4.kampf']) l.push({ id: 'ayame', cast: 'ayameN', x: 360, y: 126, dir: 'L' });
    if (f['a4.wacheKommt'] && !f['a4.wacheWeg']) l.push({ key: 'wache1', id: 'wache', x: 420, y: 126, dir: 'L', name: 'Wache' });
    if (f['a4.kampf']) { l.push({ id: 'ayame', cast: 'ayameN', x: 300, y: 126, dir: 'L' }); if (G.wahl4 === 'zeugen') { l.push({ id: 'kotaro', x: 330, y: 128, dir: 'L' }); l.push({ id: 'bunzo', x: 352, y: 126, dir: 'L' }); } else l.push({ id: 'kotaro', x: 330, y: 128, dir: 'L' }); l.push({ id: 'daigo', x: 420, y: 126, dir: 'L' }); }
    return l;
  },
  enter: async function (A, entry) {
    // Ayames Schatten: als Silhouette auf das Papier projiziert
    const s = A.npc('ayameS'); if (s) { s.silhouette = FS.toneLut('k0 k1', 0.2, 0); s.clip = function (x, y) { return y > 21 && y < 101; }; }
    if (A.G.act === 4 && entry !== 'zurueck' && A.erstmals('a4.start')) await ACT4.start(A);
    if (entry === 'zurueck') await ACT4.zurueck(A);
  },
  tick: function (A, dt) { const s = A.npc('ayameS'); if (s && !s.silhouette) { s.silhouette = FS.toneLut('k0 k1', 0.2, 0); s.clip = function (x, y) { return y > 21 && y < 101; }; } },
  maskUse: function (A) { return ACT4.maskeGalerie(A); },
  hotspots: [
    { id: 'lampe', name: 'Standlaterne', r: function (S) { return [(S.lampX || 150) - 8, 80, 16, 40]; }, st: function (S) { return [(S.lampX || 150) - 16, 128, 'R']; },
      schau: function (A) { return A.f('a4.licht') ? A.sag('Die Laterne steht jetzt dicht an der Papierwand. Drüben ist es hell genug zum Lesen.') : A.sag('Eine Standlaterne aus Holz und Papier. Ihr Licht fällt auf die Papierwand. Was ich davor mache, sieht man drüben als Schatten.'); },
      benutze: async function (A) { return ACT4.zeichenMachen(A); },
      schiebe: async function (A) { if (A.f('a4.licht')) return A.sag('Näher geht nicht, sonst brennt die Wand.'); if (!A.f('a4.faustGesehen')) return A.sag('Warum sollte ich sie verschieben? Hier steht sie gut.'); await A.pose('push', 500); A.S.lampX = 300; A.set('a4.licht'); A.neu(); A.refresh(); A.pose(null); await ACT4.licht(A); } },
    { id: 'papierwand', name: 'Papierwand', r: [20, 20, 360, 88], st: null, bg: true, prio: -5, schau: function (A) { return A.f('a4.ayameDrin') ? A.sag('Hinter dem Papier bewegt sich Ayames Schatten. Wenn sie ein Zeichen macht, sehe ich es.') : A.sag('Papierwände, dahinter die Amtsräume des Kanzlers. Nachts verschlossen. Für Leute, die durch Türen gehen.'); } },
    { id: 'tuer', name: 'Eiserne Tür', r: [390, 20, 52, 92], st: [404, 126, 'R'], schau: 'Eine Tür aus Eisen, mitten in einer Burg aus Holz und Papier. Das Archivgewölbe. Kein Schloss, das ich kenne, und kein Schlüssel, den ich habe.', oeffne: async function (A) { await A.sag('Verschlossen. Innen hängt der Schlüssel – oder an Suginos Gürtel. Beides gleich weit weg.'); if (A.f('a4.planGelesen')) await A.sag('Aber eine Tür hat nur eine Zeit. Ich habe zwei.'); }, schiebe: 'Eisen gibt nicht nach. Eisen ist der Kanzler unter den Metallen.' },
    { id: 'gelaender', name: 'Geländer zum Hof', r: [444, 76, 36, 36], st: [450, 126, 'R'], schau: 'Unten der Hof. Oben der Mond. Dazwischen ich, als Einbrecher in der Burg, die ich bewacht habe.' }
  ],
  talk: {
    ayame: { rede: function (A) { return dlgAyame4(A); } },
    ayameS: { name: 'Ayames Schatten', rede: async function (A) { await A.sag('(flüsternd) Ayame?'); await A.sagt('ayameS', '(durch das Papier) Pst. Zeichen, Ren. Wir haben Zeichen vereinbart.'); }, schau: async function (A) { if (A.f('a4.faustGesehen') && !A.f('a4.licht')) return A.sag('Ihr Schatten zeigt eine geballte Faust. Wieder und wieder. Faust heißt – ' + (meaning(A.G, 'faust') === 'licht' ? 'Licht. Sie braucht Licht.' : 'nach unserer Abmachung: ' + ({ gefahr: 'Gefahr?', frei: 'frei?' }[meaning(A.G, 'faust')] || '…') + ' Aber sie steht still. Sie will etwas anderes.')); await A.sag('Ayames Schatten, groß auf dem Papier. Sie bewegt sich wie Tinte im Wasser.'); } },
    wache1: { name: 'Wache', rede: 'Mit der Wache rede ich lieber nicht. Ich bin nicht eingeladen.' },
    kotaro: { rede: async function (A) { await A.sagt('kotaro', 'Ich hab gesagt, ich sag aus. Ich sag aus! Was ich unter der Bühne gesehen hab! Auch wenn meine Knie zittern.'); } },
    bunzo: { rede: async function (A) { await A.sagt('bunzo', 'Ich habe zwei Fassungen meines Lebens geschrieben. In der einen bin ich feige. Ich habe die andere gewählt. Ich bereue es schon. Ich bleibe trotzdem.'); } },
    daigo: { rede: async function (A) { await A.sagt('daigo', 'Morgen am Tor, Ren. Sie bringen den Fürsten auf der Bahre hinaus und den Reis auf Wagen. Dort entscheidet es sich.'); } }
  }
});
ACT4.start = async function (A) {
  await A.erz('Über die Dächer, an Regenrinnen entlang, durch ein Fenster, das Ayame kennt. Die Galerie im Ostflügel liegt im Mondlicht.');
  await A.erz('Ayame trägt kein Papierhändlerinnen-Kimono mehr. Dunkles Tuch, eng gewickelte Ärmel, ein Kopftuch, das nur die Augen frei lässt, an der Hüfte ein kurzes Schwert und ein Beutel, der leise klirrt.');
  await A.sag('Shinobi.');
  await A.sagt('ayame', 'Papier verkaufe ich am Tag. Nachts verkaufe ich nichts. Und Sugino hat Schattenkrieger aus den Iga-Bergen angeheuert. Wenn wir einen davon sehen, ist es meistens zu spät.');
  await A.sagt('ayame', 'Daigo ist meine Quelle. Seit drei Jahren. Er wollte, dass du es von mir erfährst und nicht von ihm. Er glaubt, du würdest ihm nicht zuhören.');
  await A.sag('Daigo. Der Mann, der mich vor Gericht verraten hat.');
  await A.sagt('ayame', 'Der Mann, der jeden Abend in meinem Laden Papier kauft, das er nicht braucht, um mir zu sagen, was Sugino tut. Rede später mit ihm. Jetzt arbeiten wir.');
  await A.sagt('ayame', 'Ich gehe in die Amtsräume hinter der Papierwand. Du bleibst hier und passt auf. Wir reden mit Schatten: Du machst Zeichen vor der Laterne, ich vor meiner Lampe. Drei Zeichen. Du bestimmst, welches was heißt.');
  const used = {}; const m = {};
  for (const bed of [['gefahr', 'Welches Zeichen heißt: Gefahr, versteck dich?'], ['frei', 'Und welches: Die Luft ist rein?'], ['licht', 'Und welches: Ich brauche Licht?']]) {
    await A.sagt('ayame', bed[1]);
    const k = await A.wahl(['fuchs', 'kranich', 'faust'].filter(function (z) { return !used[z]; }).map(function (z) { return { t: { fuchs: 'Der Fuchs (zwei Finger hoch, Daumen vor)', kranich: 'Der Kranich (Hand gestreckt, Daumen als Schnabel)', faust: 'Die Faust' }[z], k: z }; }));
    used[k] = 1; m[bed[0]] = k;
  }
  A.set('a4.sig', m);
  await A.sagt('ayame', ZEICHEN[m.gefahr] + ' heißt Gefahr, ' + ZEICHEN[m.frei] + ' heißt frei, ' + ZEICHEN[m.licht] + ' heißt Licht. Merk es dir. Ich merke es mir besser.');
  A.notiz('Schattenzeichen mit Ayame: ' + ZEICHEN[m.gefahr] + ' = Gefahr · ' + ZEICHEN[m.frei] + ' = frei · ' + ZEICHEN[m.licht] + ' = ich brauche Licht.');
  await A.npcGeh('ayame', 120, 114); A.set('a4.ayameDrin'); A.refresh();
  await A.erz('Ayame schiebt ein Papierfenster auf, gleitet hindurch, schiebt es zu. Einen Atemzug später erscheint ihr Schatten groß auf der Wand.');
  A.aufgabe();
  await A.wait(800);
  // Die Wache kommt
  A.set('a4.wacheKommt'); A.refresh(); A.sfx('schritt', 'holz');
  await A.erz('Schritte. Am Ende der Galerie, bei der eisernen Tür, taucht eine Wache auf, mit einer Lampe in der Hand.');
  await A.sag('Wenn die Wache Ayames Schatten sieht … Ich muss sie warnen. Mit der Laterne.');
};
ACT4.zeichenMachen = async function (A) {
  const k = await A.wahl([{ t: '(Fuchs vor der Laterne)', k: 'fuchs' }, { t: '(Kranich vor der Laterne)', k: 'kranich' }, { t: '(Faust vor der Laterne)', k: 'faust' }, { t: '(Doch kein Zeichen.)', k: 'nein' }]);
  if (k === 'nein') return;
  await A.pose('point', 700);
  const bed = meaning(A.G, k);
  if (A.f('a4.wacheKommt') && !A.f('a4.gewarnt')) {
    A.set('a4.gewarnt');
    if (bed === 'gefahr') { await A.erz('Auf dem Papier erscheint mein ' + ZEICHEN[k] + ', riesig. Ayames Schatten erstarrt – und ist weg, als hätte jemand eine Kerze ausgeblasen.'); A.set('a4.warnungRichtig'); }
    else { await A.erz('Mein ' + ZEICHEN[k] + ' tanzt über das Papier. Ayames Schatten hält inne – dann duckt sie sich trotzdem.'); await A.sagt('ayameS', '(zischend durchs Papier) ' + ZEICHEN[k] + '? Das heißt „' + ({ frei: 'frei', licht: 'Licht' }[bed]) + '“! Ich habe mich trotzdem versteckt. Ich kenne dich.'); }
    await A.wait(400);
    await A.sagt('wache1', 'Hm? War da was? … Nur der Mond.');
    await A.npcGeh('wache1', 500, 126); A.set('a4.wacheWeg'); A.refresh();
    await A.erz('Die Wache geht weiter. Kurz darauf ist Ayames Schatten wieder da. Sie hebt eine Hand, ballt sie zur Faust. Immer wieder.');
    A.set('a4.faustGesehen'); A.aufgabe();
    return;
  }
  if (A.f('a4.faustGesehen') && !A.f('a4.licht')) { await A.erz('Mein ' + ZEICHEN[k] + ' erscheint auf dem Papier. Ayames Schatten schüttelt den Kopf und ballt wieder die Faust.'); if (meaning(A.G, 'faust') === 'licht') await A.sag('Faust. Licht. Sie braucht Licht – und meine Laterne steht zu weit weg.'); else await A.sag('Faust heißt bei uns etwas anderes. Aber sie meint etwas Bestimmtes – sie steht im Dunkeln. Vielleicht braucht sie einfach Licht.'); return; }
  if (A.f('a4.licht') && !A.f('a4.planGelesen')) { await A.erz('Ayame winkt ab. Sie liest.'); return; }
  await A.erz('Mein ' + ZEICHEN[k] + ' auf dem Papier. Von drüben kommt ein leises, ungeduldiges „Pst!“.');
};
ACT4.licht = async function (A) {
  await A.erz('Ich rücke die Laterne dicht an die Papierwand. Drüben wird es hell. Ayames Schatten beugt sich über etwas – Papiere – und blättert, schnell wie ein Wiesel.');
  await A.wait(600);
  await A.sagt('ayameS', 'Gefunden. Ein Plan des Ostflügels, mit Suginos Zeichen: „Gewölbe – der Gast.“ Er hält den Fürsten im Archivgewölbe. Hinter der eisernen Tür. Und hier – eine Liste: „Bahre, Morgengrauen, Wagen sieben bis zwölf: Reis flussabwärts.“');
  await A.sagt('ayameS', 'Den Schlüssel trägt Sugino am Gürtel. Ich kann die Tür nicht öffnen. Du auch nicht.');
  A.set('a4.planGelesen');
  A.notiz('Ayame hat den Plan gefunden: Tadamasa wird im Archivgewölbe hinter der eisernen Tür festgehalten. Morgen früh: Bahre und Reiswagen durchs Tor. Den Schlüssel hat Sugino.');
  await A.erz('Ayames Schatten richtet sich auf – und verschwindet. Kurz darauf klappert draußen im Hof etwas, ein Wassereimer, ein Fluch. Ayame hat den Rest der Wache in die falsche Richtung gelockt, ohne dass ich sie darum gebeten habe.');
  A.set('a4.ayameDrin', false); A.set('a4.archivFertig'); A.refresh();
  await A.sagt('ayame', '(zurück an meiner Seite, außer Atem) So. Jetzt sind wir allein mit einer Tür, die keiner öffnen kann. Hast du eine Idee, oder soll ich eine haben?');
  A.aufgabe();
};
async function dlgAyame4(A) {
  for (;;) {
    const k = await A.wahl([
      { t: 'Eine Tür hat nur eine Zeit. Ich habe zwei. Dreh dich um und zähl bis zehn.', k: 'umdrehen', when: A.f('a4.archivFertig') && !A.f('a4.umgedreht') },
      { t: 'Was weißt du über Daigo?', k: 'daigo' },
      { t: 'Warum tust du das alles?', k: 'warum' },
      { t: 'Du kletterst besser als jeder Wächter, den ich kenne.', k: 'flirt', heart: 1, when: !A.f('a4.ayFlirt') },
      { t: 'Gleich.', k: 'ende' }
    ]);
    if (k === 'ende') return;
    if (k === 'umdrehen') { await A.sagt('ayame', 'Umdrehen? Zählen? Ren, das klingt nach einem Spiel für Kinder. Oder nach Kiris Lehrer.'); await A.sag('Vertrau mir. Und wenn du eine Maske fallen hörst: Heb sie auf und pass auf sie auf.'); await A.sagt('ayame', '…Gut. Eins. Zwei.'); await A.npcBlick('ayame', 'B'); A.set('a4.umgedreht'); A.notiz('Ayame hat sich umgedreht und zählt. Niemand sieht mich an.'); A.aufgabe(); return; }
    if (k === 'daigo') await A.sagt('ayame', 'Er kauft jeden Abend drei Bogen graues Papier und schreibt nie etwas darauf. Er erzählt mir, was er sieht, während ich das Papier einwickle. Er hat noch nie gelächelt. Nur einmal, als er deinen Namen gesagt hat.');
    if (k === 'warum') await A.sagt('ayame', 'Weil die halbe Stadt bei mir einkauft. Und die halbe Stadt hungert. Ich verkaufe ungern an Leute, die bald nicht mehr da sind.');
    if (k === 'flirt') { A.set('a4.ayFlirt'); await A.sagt('ayame', 'Ich klettere besser als jeder Mann, den du kennst. Das ist ein Unterschied.'); await A.sagt('ayame', 'Frag mich nach dieser Nacht noch mal. Wenn wir beide noch Hände haben.'); A.herz('ayame', 1); }
  }
}
ACT4.maskeGalerie = async function (A) {
  if (A.G.act !== 4) return A.sag('Nicht jetzt.');
  if (!A.f('a4.archivFertig')) return A.sag('Erst muss ich wissen, wohin ich will. Und wer mir dabei zusieht.');
  if (A.ren.x < 380) { await A.sag('Wenn ich die Zeit wechsle, lande ich am selben Ort. Ich sollte direkt vor der eisernen Tür stehen.'); await A.geh(404, 126); }
  if (!A.f('a4.umgedreht')) { await A.sagt('ayame', 'Was hast du mit der Maske vor? Warum guckst du so?'); return A.sag('Sie sieht mich an. Solange sie mich ansieht, ist die Maske nur Holz.'); }
  await A.sagt('ayame', 'Fünf. Sechs …');
  A.sfx('zeit'); await A.pose('peek', 700); await A.blitz(300);
  A.weg('maske'); A.set('a4.maskeBeiAyame'); A.set('a4.gereist');
  await A.blende(1, 700);
  await A.sagt('ayame', '(von fern) … zehn. Ren? REN?', { pos: null });
  await A.erz('Holz klappert auf Dielen. Dann ist es still, sehr still. Und es regnet.');
  await A.gehZu('laden', [130, 122, 'R']);
};

// ================================================================== Tadas Laden bei Nacht
ACT4.ladenEnter = async function (A) {
  await A.erz('Gegenwart. Nacht. Tada-sans Laden, dunkel bis auf die Leuchtreklame draußen. Ich stehe genau dort, wo die Hinterbühne war.');
  await A.sag('Und auf dem Tresen liegt die alte Maske. Daneben ein Zettel.');
  const c = A.npc('katze'); if (c) c.catLook = 'me';
};
ACT4.ladenMaske = async function (A) {
  await A.doku('Zettel auf dem Tresen', 'Ich dachte mir, dass Sie wiederkommen.\nDie Maske liegt auf dem Tresen.\nIch schaue nicht hin.\n\n— T.\n\nPS: Die Katze schon.');
  await A.greif('mittel'); A.gib('maske_alt'); A.set('a4.maskeGenommen'); A.neu();
  await A.sag('Er wusste es. Er wusste, dass ich zurückkomme, und wann. Wer ist dieser Mann?');
  A.notiz('Tadas Zettel: „Ich schaue nicht hin. PS: Die Katze schon.“ Das Hinterzimmer steht dort, wo das Archiv war.');
  A.aufgabe();
};
ACT4.katzeSchau = async function (A) { if (A.f('p4.katzeWeg')) return A.sag('Die Katze ist mit der Wolle beschäftigt und hat mir den Rücken zugedreht. Vorbildlich.'); await A.sag('Die Katze sitzt vor dem Durchgang zum Hinterzimmer und sieht mich an. Mit beiden Augen. Ein Auge ist ein Auge, hat Kiri gesagt.'); };
ACT4.katzeRede = async function (A) { if (A.f('p4.katzeWeg')) return A.sag('Sie hört nicht zu. Sie hat Wichtigeres.'); await A.sag('„Dreh dich um. Zähl bis zehn.“ Die Katze blinzelt. Langsam. Mit Verachtung.'); A.sfx('miau'); };
ACT4.nimmWolle = async function (A) { await A.greif('mittel'); A.gib('wolle'); A.set('p4.wolle'); A.neu(); await A.sag('Rosa Wolle. Entschuldigung, Tada-san.'); };
ACT4.hinterzimmer = async function (A) {
  if (!A.hat('maske_alt')) return A.sag('Ohne die Maske komme ich nicht zurück. Sie liegt auf dem Tresen.');
  if (!A.f('p4.katzeWeg')) { await A.sag('Die Katze sitzt vor dem Durchgang und starrt mich an. Wenn ich hinter dem Vorhang die Maske aufsetze, sieht sie es.'); A.sfx('miau'); return; }
  await A.geh(304, 118); A.zeige(false); await A.erz('Hinter dem Noren: ein Lagerraum. Kisten, ein Schreibtisch, an der Wand ein alter Grundriss: „Burg Mizuhara – Archivgewölbe“. Genau hier.');
  await A.erz('Niemand sieht mich. Nicht einmal eine Katze.');
  A.sfx('zeit'); await A.blitz(300); A.weg('maske_alt'); await A.blende(1, 700);
  await A.gehZu('archiv', 'zeit');
};
FS.ROOMS.laden.talk.katze.with = {
  wolle: async function (A) { A.weg('wolle'); A.set('p4.katzeWeg'); const c = A.npc('katze'); if (c) { c.catLook = 'away'; c.dir = 'R'; c.x = 200; } await A.erz('Ich rolle das Knäuel über die Dielen. Die Katze vergisst schlagartig, dass es mich gibt, und jagt der Wolle hinterher – mit dem Rücken zu mir.'); A.aufgabe(); },
  maske_alt: 'Die Katze schnuppert an der Maske. Dann sieht sie mich wieder an. Masken beeindrucken Katzen nicht.',
  teeschale: 'Kalter Tee. Die Katze ist beleidigt.'
};
FS.ROOMS.laden.hotspots.push({ id: 'schalter', name: 'Lichtschalter', r: [74, 70, 8, 10], st: [78, 120, 'B'], when: function (S, G) { return G.act === 4; }, schau: 'Ein Lichtschalter. Moderne Zauberei.', benutze: async function (A) { A.sfx('klick'); await A.blende(0.8, 200); await A.erz('Dunkel. Zwei gelbe Punkte in der Dunkelheit. Die Katze sieht im Dunkeln besser als bei Licht.'); A.sfx('klick'); await A.blende(0, 200); await A.sag('Katzen. Die einzigen Wesen, denen Dunkelheit nicht beim Verschwinden hilft.'); } });

// ================================================================== ARCHIVGEWÖLBE
FS.room({
  id: 'archiv', name: 'Archivgewölbe', width: 320, floor: 'holz', music: 'nacht', amb: 'innen', start: [280, 126, 'L'], entries: { zeit: [270, 126, 'L'] },
  walk: [[[24, 112], [300, 112], [300, 140], [24, 140]]], blocked: function () { return [[86, 108, 42, 10]]; }, scale: function (y) { return 0.95 + (y - 112) * 0.003; },
  // 2.4: Nacht, eine einzige Öllampe am Balken. Ihr Lichtkreis fasst Pfeiler, Fürst und Truhe; Tür und Regale versinken.
  // Kalt dagegen: ein Mondschlitz hoch in der Wand. Licht von oben-mitte, warm, kurzreichweitig – das Gegenteil der Schreibstube.
  smooth: 'aus', light: { x: 179, y: 64, k: 1, shaft: function (x, y) { const d = Math.hypot(x - 182, (y - 118) * 1.6); return d < 46 ? 1 : 0; } },
  paint: function (S, G) {
    const b = new Img(320, 144, F.k0), m = FS.mat, VX = 170, VY = 62, TOP = 18, BOT = 106;
    const side = function (y) { return y < TOP ? (VY - y) / (VY - TOP) : (y > BOT ? (y - VY) / (BOT - VY) : 1); };
    // Decke: schwere Balken
    for (let y = 0; y < TOP; y++) { const s = side(y); for (let x = 0; x < 320; x++) { const u = (x - VX) / s, fr = ((u + 500) % 46) / 46; b.px(x, y, ramp(R('k0 k1 b0 b1 b2'), fr < 0.2 ? 0.55 - (fr < 0.05 ? -0.2 : 0) : 0.22 + (y % 6 === 0 ? -0.1 : 0), x, y)); } }
    // Rückwand: oben dunkle Bohlen, unten Steinsockel
    for (let y = TOP; y < BOT; y++) for (let x = 0; x < 320; x++) { const d = Math.hypot(x - 179, (y - 64) * 1.3), w = d < 70 - FS.hash(x >> 3, y >> 2) * 18; b.px(x, y, y < 64 ? tex.planksV(x, y, R(w ? 'k0 b0 b1 b2 b3' : 'k0 k1 b0 b1 b2'), 9, 4) : tex.stone(x, y, R(w ? 'k0 k1 b0 b1 b2 y2' : 'k0 n0 n1 g0 g1 g2'))); }
    m.wood(b, 0, 62, 320, 3, { v: 0.4, vert: false, seed: 7 });
    // Mondschlitz mit Gitter, kalter Schein
    for (let y = 24; y < 34; y++) for (let x = 146; x < 162; x++) b.px(x, y, ((x - 146) % 4 === 0) ? F.k0 : ramp(R('n2 n4 n6 g5'), 0.6 - (y - 24) / 20, x, y));
    // Eiserne Tür links: Platten, Bänder, Nieten; die Kante zur Lampe fängt Licht
    for (let y = 22; y < BOT; y++) for (let x = 20; x < 70; x++) { const band = (y - 22) % 20 < 3, rivet = band && (x - 22) % 8 === 0 && (y - 22) % 20 === 1; b.px(x, y, rivet ? F.g3 : ramp(R('k0 k1 k2 g0 g1'), (band ? 0.55 : 0.35) + (FS.noise(x * 0.3, y * 0.2) - 0.5) * 0.15 + (x > 66 ? 0.3 : 0), x, y)); }
    b.rect(18, 20, 2, BOT - 20, F.k0); b.rect(70, 20, 2, BOT - 20, F.b1); b.rect(18, 20, 54, 2, F.k0);
    // Regale rechts: Rahmen, Fächer, Rollenenden, wenige Siegelbänder
    m.wood(b, 236, 20, 66, 84, { v: 0.35, vert: false, R: 'k0 b0 b1 b2 b3' });
    for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) { const x0 = 238 + c * 13, y0 = 22 + r * 16; b.rect(x0, y0, 11, 14, F.k0);
      for (let k = 0; k < 3; k++) { const cx = x0 + 1 + k * 3, cy = y0 + 10 - (k % 2); b.rect(cx, cy, 2, 2, F.g2); b.px(cx, cy, F.w0); }
      if ((r * 3 + c * 2) % 5 === 1) b.vl(x0 + 4, y0 + 12, y0 + 13, F.r2); }
    // Pfeiler, an den der Fürst gekettet ist
    m.wood(b, 208, 0, 10, 122, { R: 'k0 b0 b1 b2 b3 b4', v: 0.4, lit: -1, knots: true, seed: 3 });
    b.line(214, 112, 221, 120, F.g3); b.line(215, 112, 222, 121, F.g1); for (let k = 0; k < 4; k++) b.px(216 + k * 2, 114 + k * 2, F.g4);
    // Öllampe am Balken: Kette, Schale, Flamme
    b.vl(179, 0, 56, F.g1); for (let y = 2; y < 56; y += 3) b.px(180, y, F.g2);
    b.poly([[174, 58], [184, 58], [182, 66], [176, 66]], function (x, y) { return ramp(R('k1 g0 g1 g2'), 0.5 - (x - 174) / 20, x, y); }); b.hl(173, 185, 58, F.g3);
    b.rect(178, 54, 3, 4, F.o4); b.px(179, 53, F.o5); b.px(179, 55, F.o6); b.rect(177, 59, 5, 2, F.o3);
    // Boden: Bohlen zum Fluchtpunkt
    for (let y = BOT; y < 144; y++) { const s = side(y); for (let x = 0; x < 320; x++) { const u = (x - VX) / s, col = Math.floor((u + 600) / 16), fx = ((u + 600) % 16) / 16; let v = 0.32 + FS.hash(col, 3) * 0.16 + (FS.noise(col * 2.7 + fx, 30 / (y - VY) * 9) - 0.5) * 0.16; if (fx * 16 * s < 0.9) v = 0.08; b.px(x, y, ramp(R('k0 b0 b1 b2 b3 b4 b5'), v, x, y)); } }
    // Lacktruhe mit dem Erlass
    b.poly([[90, 98], [124, 98], [126, 101], [88, 101]], function (x, y) { return ramp(R('r0 r1 r2 r3'), 0.6 - (x - 88) / 120, x, y); });
    b.rect(88, 101, 38, 14, function (x, y) { return ramp(R('r0 r1 r2 r3 r4'), 0.48 + (x - 88) / 90 - (y - 101) / 40, x, y); });
    b.hl(88, 125, 101, F.r4); b.hl(120, 125, 101, F.r5); b.rect(104, 105, 6, 4, F.y3); b.px(105, 106, F.y5); [89, 124].forEach(function (x) { b.rect(x, 101, 1, 14, F.y2); });
    // Licht: Lampe (warm, kurz), Mondschlitz (kalt, schmal), alles andere sinkt ins Dunkel
    FS.light(b, function (x, y) { const d = Math.hypot(x - 179, (y - 66) * 1.25); let v = d < 160 ? 3.4 * Math.pow(1 - d / 160, 1.6) - 1.8 : -1.8; const vb = Math.abs(x - 154 - (y - 34) * 0.45) < 6 - (y - 34) * 0.02 && y > 34 && y < 140 ? 0.55 * (1 - (y - 34) / 130) : 0; return v + vb + (x < 14 ? -0.8 : 0); });
    // Mondfleck auf dem Boden
    for (let y = 116; y < 132; y++) { const x0 = 104 + (y - 116) * 0.7; for (let x = Math.round(x0); x < x0 + 30; x++) { const u = (x - x0) / 30; if (Math.floor(u * 4 * 1.0) !== Math.floor((u * 4 - 0.12)) || ((x + y) & 1)) continue; const k = b.get(x, y), n = FS.lum(k) < 60 ? F.n2 : F.n3; b.px(x, y, n); } }
    for (let y = 34; y < 116; y++) { const x0 = 146 - (y - 34) * 0.52; for (let x = Math.round(x0); x < x0 + 16 + (y - 34) * 0.17; x++) if (((x * 3 + y * 5) % 11) === 0) b.px(x, y, FS.UP[b.get(x, y)]); }
    return b;
  },
  anim: function (fb, v) { FS.glow(fb, 179 - v.kx, 56, 30, v.t * 2, 1); if (Math.sin(v.t * 9) > 0.6) fb.px(179 - v.kx, 52, F.o5); },
  front: function (fb, v) {   // Kistenstapel im Vordergrund links, Silhouette mit Lichtkante zur Lampe
    for (let y = 112; y < 144; y++) for (let x = 0; x < 26 - Math.max(0, 120 - y); x++) fb.px(x - v.kx, y, x > 20 - Math.max(0, 120 - y) && y < 128 ? F.b1 : ((y - 112) % 11 === 0 ? F.k1 : F.k0));
  },
  npcs: function (S, G) { const l = [{ id: 'tadamasa', x: 222, y: 126, dir: 'R', pose: 'kneelHurt' }]; if (G.flags['a4.daigoDa']) l.push({ id: 'daigo', x: 60, y: 126, dir: 'R' }); return l; },
  enter: async function (A, entry) {
    if (entry === 'zeit') A.set('a4.archiv');
    if (entry === 'zeit' && A.erstmals('a4.archiv')) {
      await A.erz('Ich stehe im Archivgewölbe. Eine Öllampe, Regale voller Rollen. An einem Pfeiler kniet ein Mann in einem zerknitterten Untergewand, an den Fuß gekettet.');
      await A.sagt('tadamasa', 'Wer … Wie bist du hier hereingekommen? Die Tür ist zu. Bist du ein Geist? Bist du der Geist meines Bruders? Du bist zu jung für meinen Bruder.');
      await A.sag('Tono. Ich bin Hayami Ren. Wächter am Flusstor.');
      await A.sagt('tadamasa', 'Der Feigling? Wunderbar. Ein Feigling rettet mich. Das wird eine Geschichte für die Chronik. Wenn ich die Chronik überlebe.');
    }
  },
  hotspots: [
    { id: 'truhe', name: 'Lacktruhe', r: [88, 94, 38, 22], st: [106, 128, 'B'], schau: 'Eine rote Lacktruhe mit dem Zeichen des Kanzlers. Nicht verschlossen. Sugino glaubt an Eisentüren, nicht an Schlösser.', oeffne: async function (A) { if (A.f('a4.erlassGesehen')) return A.sag('Der Erlass liegt darin. Ich lasse ihn noch – wenn ich ihn jetzt einstecke und erwischt werde, ist er weg.'); await A.greif('tief'); A.set('a4.erlassGesehen'); await FS.ITEMS.urkunde.look(A); A.notiz('Im Archiv liegt der Erlass des alten Fürsten aus der Flutnacht: der Befehl an mich, Suginos Verrat, das Siegel.'); await A.sagt('tadamasa', 'Was ist das? Zeig her! … Das ist die Hand meines Bruders.'); await ACT4.brueder(A); } },
    { id: 'rollen', name: 'Regale mit Rollen', r: [236, 20, 66, 84], st: [262, 128, 'R'], schau: 'Steuerlisten, Lehensbriefe, Chroniken. Irgendwo hier steht, wer ich war. Wahrscheinlich unter „Deserteure“.' },
    { id: 'tuerInnen', name: 'Eiserne Tür (innen)', r: [18, 16, 54, 96], st: [64, 128, 'L'], schau: 'Die eiserne Tür, von innen. Auch von hier kein Griff, kein Riegel. Eine Tür, die nur von außen denkt.' },
    { id: 'kette', name: 'Kette', r: [212, 90, 14, 30], st: [200, 128, 'R'], schau: 'Eine Kette um den Knöchel des Fürsten, an den Pfeiler geschlossen. Das Schloss ist neu. Den Schlüssel trägt der Kanzler, sagt der Fürst.', benutze: 'Mit dem Schwert? Ich würde den Pfeiler eher fällen als die Kette. Und mit dem Pfeiler die Burg.' }
  ],
  talk: { tadamasa: { rede: function (A) { return dlgTadamasa4(A); } }, daigo: { rede: function (A) { return dlgDaigo4(A); } } }
});
async function dlgTadamasa4(A) {
  for (;;) {
    const k = await A.wahl([
      { t: 'Wie seid Ihr hierhergekommen, Tono?', k: 'wie' },
      { t: 'Warum habt Ihr Eure eigene Beerdigung geprobt?', k: 'warum' },
      { t: 'Euer Bruder ist nicht geflohen.', k: 'bruder', when: A.f('a4.erlassGesehen') && !A.f('a4.brueder') },
      { t: 'Wartet hier. Ich hole Hilfe.', k: 'ende' }
    ]);
    if (k === 'ende') return;
    if (k === 'wie') { await A.sagt('tadamasa', 'Tee. Beim Umbau. Mein Schwager hat mir den Mantel abgenommen und mir Tee gegeben, für die Stimme. Dann war es dunkel, und es roch nach Bühnenboden. Ich bin unter meiner eigenen Beerdigung hindurchgetragen worden. Wie demütigend.'); }
    if (k === 'warum') { await A.sagt('tadamasa', 'Sugino sagte, ein Mörder sei am Hof. Wenn ich sterbe – zum Schein –, zeigt er sich. Und die Trauerzeit erlaubt es, die Speicher zu schließen, bis die Händler aus dem Süden aufhören zu drängen.'); await A.sagt('tadamasa', 'Außerdem wollte ich sehen, wer um mich weint. Ich gebe zu, das war der schönere Teil.'); A.notiz('Tadamasa: Sugino überredete ihn zum Scheintod – angeblich, um einen Mörder hervorzulocken und die Speicher in der Trauerzeit zu schließen.'); }
    if (k === 'bruder') await ACT4.brueder(A);
  }
}
ACT4.brueder = async function (A) {
  if (A.f('a4.brueder')) return;
  A.set('a4.brueder');
  await A.sagt('tadamasa', '„Der Kanzler hat Reis an fremde Heere verkauft. Ich stelle ihn heute Nacht am Tor zur Rede.“ – Er hat ihn zur Rede gestellt? Tadaoki? Mein Bruder, der beim Teetrinken Angst hatte, laut zu schlürfen?');
  await A.sag('Und danach war er verschwunden. Man sagte, er sei geflohen. Und ich hätte ihn im Stich gelassen.');
  A.sfx('schiebetuer'); await A.erz('Ein Schlüssel im Schloss. Die eiserne Tür schwingt auf. Ich lege die Hand an das Schwert.');
  A.set('a4.daigoDa'); A.refresh();
  await A.sagt('daigo', 'Ruhig, Ren. Ich bin es. Ich bringe ihm jede Nacht Essen. Sugino denkt, er verhungert langsam und schön.');
  await A.sag('Du hast einen Schlüssel.');
  await A.sagt('daigo', 'Ich bin Hauptmann der Torwache. Ich habe zu allem einen Schlüssel. Nur zu dieser Kette nicht.');
  await A.npcGeste('daigo', 'jaw', 900);
  await A.sagt('daigo', 'Hör zu. Beide. Ich war auf dem Turm, in der Flutnacht. Ich habe gesehen, wie Sugino Euren Bruder niedergestochen hat, Tono. Und Yasuda-taichō, als der dazwischenging.');
  await A.film('wahrheit');   // Zwischensequenz: die Flutnacht aus Daigos Sicht
  await A.sagt('daigo', 'Eine Stunde später kamst du, Ren. Du hast die Maske aus dem Wasser gefischt. Und dann warst auch du fort.');
  await A.sag('Und vor Gericht hast du gesagt, ich hätte meinen Posten verlassen. Ohne den Befehl.');
  await A.sagt('daigo', 'Sugino hat alle gesucht, die in jener Nacht etwas gesehen hatten. Hätte ich den Befehl erwähnt, hätte er geglaubt, der Fürst habe dich eingeweiht. Dann hätte er dich getötet. Einen Feigling verbannt man. Einen Mitwisser begräbt man.');
  await A.sagt('daigo', 'Ich habe gelogen, damit du lebst. Und dann bin ich in seiner Nähe geblieben. Drei Jahre lang. Um irgendwann beweisen zu können, was ich nicht sagen durfte.');
  await A.erz('Stille. Die Lampe knistert. Daigo reibt sich nicht das Kinn.');
  const k = await A.wahl([{ t: 'Du hättest es mir sagen können.', k: 'sagen' }, { t: 'Drei Jahre, Daigo. Ich war drei Jahre ein Feigling. Für dich.', k: 'bitter' }, { t: '(Schweigen. Ihm die Hand auf die Schulter legen.)', k: 'hand' }]);
  if (k === 'sagen') await A.sagt('daigo', 'Wann? Du warst weg. Spurlos. Ich dachte, du bist tot. Ich habe jede Nacht drei Bogen Papier gekauft und nichts darauf geschrieben.');
  if (k === 'bitter') await A.sagt('daigo', 'Nicht für mich. Für Sugino. Ich wollte, dass du es mir eines Tages ins Gesicht sagst. Das hier ist der Tag.');
  if (k === 'hand') { await A.erz('Er erstarrt unter meiner Hand. Dann lässt er den Kopf sinken.'); await A.sagt('daigo', 'Der Ochse von Hanazawa hat uns beide getragen. Weißt du noch?'); }
  await A.sagt('tadamasa', 'Mein Bruder ist nicht geflohen. Er wurde niedergestochen. Von meinem Schwager. Und ich habe drei Jahre lang seine Beerdigung nicht einmal geprobt.');
  A.notiz('Daigo gesteht: Er sah Sugino Tadaoki-sama und Yasuda-taichō niederstechen. Tadaoki verschwand mit der Maske. Daigo verschwieg den Befehl, damit Sugino mich nicht als Mitwisser tötet.');
  // Der Kanzler vor der Tür
  await A.erz('Draußen, vor der Galerie, Stimmen. Eine davon weint nicht.');
  await A.sagt('sugino', '(gedämpft) Morgen früh legt ihr ihn auf die Bahre. Betäubt, aber atmend – der Hof soll ihn atmen sehen, wenn wir ihn hinaustragen. Der Fürst stirbt erst morgen. Am Tor, auf dem Holzstoß.', { pos: null, name: 'Sugino (vor der Tür)' });
  await A.sagt('sugino', '(gedämpft) Und schüttet Öl in das Archiv. Ich will nicht, dass irgendetwas von damals den Morgen erlebt.', { pos: null, name: 'Sugino (vor der Tür)' });
  await A.sagt('daigo', 'Raus. Sofort. Die Kette kriegen wir nicht auf. Tono, wir holen Euch morgen von der Bahre.');
  await A.sagt('tadamasa', 'Geht. Und wenn ich morgen von meiner Bahre aufstehe – dann richtig.');
  A.notiz('Sugino: „Der Fürst stirbt erst morgen. Am Tor, auf dem Holzstoß.“ Er lässt Öl ins Archiv schütten.');
  await A.gehZu('galerie', 'zurueck');
};
async function dlgDaigo4(A) { await A.sagt('daigo', 'Später, Ren. Wenn wir ein Später haben.'); }

// ================================================================== Rückzug: die Entscheidung
ACT4.zurueck = async function (A) {
  if (A.f('a4.kampf')) return;
  A.set('a4.archivFertig'); A.refresh();
  await A.erz('Zurück in der Galerie – Daigo zieht mich durch die eiserne Tür. Ayame wartet. In ihrer Hand: die Maske, die sie aufgehoben hat.');
  await A.sagt('ayame', 'Du warst weg. Einfach weg. Und dann kommst du durch eine Tür, die keiner öffnen kann. Du schuldest mir eine Erklärung und ein Abendessen.');
  await A.erz('Hinter der Papierwand: Kotarō und Bunzō, die Ayame hierher gebracht hat, damit sie morgen aussagen. Und von beiden Seiten der Galerie: Schritte. Viele.');
  await A.erz('Links schütten Suginos Männer Lampenöl in das offene Archiv. Rechts lassen sich drei schwarz Vermummte von den Dachbalken fallen – Suginos Schattenkrieger – und gehen auf Kotarō und Bunzō zu.');
  const k = await A.entscheidung('Was tut Ren?', [
    { k: 'zeugen', t: 'Sich vor die Zeugen stellen', d: 'Kotarō sah die Männer unter der Bühne, Bunzō schrieb die Zettel auf Diktat. Lebende Zeugen können morgen vor dem Hof sprechen – aber ihr Wort ist das Wort eines Kindes und eines Schreibers. Ayame versucht, die Urkunde aus dem Feuer zu holen.' },
    { k: 'urkunde', t: 'Die Originalurkunde sichern', d: 'Der Erlass des alten Fürsten trägt sein Siegel: Er beweist Rens Befehl und Suginos Verrat, gegen jedes Wort. Aber Ren muss ins brennende Archiv. Die Zeugen schützt Ayame allein.' }
  ], 'Das Öl brennt in wenigen Atemzügen. Beides zugleich geht nicht.');
  A.G.wahl4 = k;
  await A.kampf(k === 'zeugen' ? 'k3a' : 'k3b');
  A.set('a4.kampf'); A.G.wahl4 = k; A.refresh();
  if (k === 'zeugen') {
    A.gib('halburkunde');
    await A.sagt('ayame', '(hält mir einen angesengten Bogen hin, die Hand rot und blasig) Mehr war nicht zu retten. Das Siegel ist verbrannt. Die Hälfte des Textes auch.');
    await A.sag('Deine Hand.');
    await A.sagt('ayame', 'Heilt. Papier wächst nicht nach.');
    await A.sagt('kotaro', 'Du hast dich vor uns gestellt! Wie ein … wie ein Wächter!');
    await A.sagt('bunzo', 'Ich lebe. Ich muss das aufschreiben. In einer einzigen Fassung.');
    A.notiz('Wahl in Akt IV: Ich habe die Zeugen geschützt. Kotarō und Bunzō werden aussagen. Ayame rettete eine halbe Urkunde ohne Siegel und verbrannte sich die Hand.');
  } else {
    A.gib('urkunde');
    await A.sagt('ayame', '(kniend, ein Schnitt am Arm) Sie haben Bunzō. Zwei haben ihn gepackt und weggeschleppt, Richtung Speichersteg. Kotarō hat sich versteckt. Ich konnte nicht beide halten.');
    await A.sag('Ayame, dein Arm –');
    await A.sagt('ayame', 'Kratzer. Du hast die Urkunde?');
    await A.sag('Mit Siegel.');
    await A.sagt('ayame', 'Dann war es den Kratzer wert. Den Schreiber holen wir uns morgen zurück. Er sitzt bestimmt auf einem Reiswagen. Sugino verschwendet nichts, nicht mal Geiseln.');
    A.notiz('Wahl in Akt IV: Ich habe die Urkunde gerettet – mit Siegel. Bunzō wurde verschleppt (vermutlich auf einen Reiswagen). Ayame ist am Arm verletzt.');
  }
  await A.sagt('ayame', 'Und noch etwas. Als ich mit dem Feuer beschäftigt war, hat einer mir die Maske vom Gürtel gerissen. Ein Schattenkrieger. Er rief: „Der Kanzler will sie! Sie gehört auf die Bahre!“ Dann war er über das Dach verschwunden, wie sie es eben tun.');
  await A.sag('Sugino hat die Maske. Er weiß, was sie kann.');
  await A.sagt('daigo', 'Er hat es gesehen, in der Flutnacht, genau wie ich. Er will nicht nur herrschen. Er will verschwinden können, wenn es schiefgeht.');
  await A.sagt('daigo', 'Morgen bei Sonnenaufgang, am Tor. Ich muss dort sein, als Hauptmann. Sugino wird mir befehlen, dich aufzuhalten.');
  await A.sag('Und wirst du?');
  await A.sagt('daigo', 'Ich weiß es nicht, Ren. Das ist die Wahrheit. Die erste seit drei Jahren.');
  A.notiz('Sugino hat die Maske. Morgen bei Sonnenaufgang am Tor: Bahre mit dem betäubten Fürsten, Reiswagen, und Daigo als Hauptmann.');
  A.sichern();
  await ACT4.letzteStunden(A);
};
ACT4.letzteStunden = async function (A) {
  await A.erz('Bis zum Morgengrauen bleiben ein paar Stunden. Die Zeugen verstecken sich bei Tome. Die Stadt schläft, als wüsste sie von nichts.');
  const H = A.G.heart, opts = [];
  if (H.ayame >= 2) opts.push({ t: 'Bei Ayame bleiben. Ihre Wunde verbinden.', k: 'ayame', heart: 1 });
  if (H.kaede >= 2) opts.push({ t: 'Zu Kaede gehen. Sie zählt bestimmt noch.', k: 'kaede', heart: 1 });
  if (H.kiri >= 2 && !A.G.night.kiri) opts.push({ t: 'Zu Kiri in die Werkstatt.', k: 'kiri', heart: 1 });
  if (H.suzu >= 2 && !A.G.night.suzu) opts.push({ t: 'Zu Suzu in die Garderobe.', k: 'suzu', heart: 1 });
  opts.push({ t: 'Allein am Fluss sitzen. Mit Daigo, wenn er kommt.', k: 'allein' });
  await A.sag('Wohin gehe ich in den letzten Stunden?');
  const k = await A.wahl(opts);
  if (k === 'ayame') {
    await A.erz('Auf dem Dach von Ayames Laden. Ich wickle einen Streifen Seidenpapier um ihre ' + (A.G.wahl4 === 'zeugen' ? 'Hand' : 'Wunde am Arm') + '. Sie sieht mir dabei zu, als würde sie meine Bestellung lesen.');
    await A.sagt('ayame', 'Ich verrate dir meine Quelle nie, hatte ich gesagt. Jetzt kennst du sie. Ich habe nichts mehr, was ich vor dir verstecke.');
    if (A.herzen('ayame') >= 3) { const k2 = await A.wahl([{ t: 'Dann versteck dich auch nicht.', k: 'ja', heart: 1 }, { t: 'Ruh dich aus, Ayame. Ich halte Wache.', k: 'nein' }]); if (k2 === 'ja') return FS.nacht(A, 'ayame', { nah: [['ayame', 'Ich habe immer einen Bogen mehr bestellt. Für den Fall, dass jemand Interessantes kommt.'], ['ren', 'Und?'], ['ayame', 'Er ist gekommen. Spät. Wie alle guten Lieferungen.'], ['#', 'Über uns die Sterne, unter uns die schlafende Stadt. Ayames Lachen ist leise, wie Papier, das man faltet.']], morgen: 'Im Morgengrauen findet Ren einen gefalteten Kranich in seinem Ärmel. Der Schnabel zeigt zum Tor.', kurz: 'Ayame zieht ihn in den Schatten des Dachfirsts. Die Sterne sehen weg.' }); else { await A.sagt('ayame', 'Ein Wächter. Natürlich.'); await A.erz('Sie schläft an meiner Schulter ein. Ich bewege mich nicht, bis der Himmel grau wird.'); A.herz('ayame', 1); } }
    return;
  }
  if (k === 'kaede') {
    await A.erz('Kaedes Küche. Das Feuer ist fast aus. Sie sitzt am Abakus, aber sie rechnet nicht.');
    await A.sagt('kaede', 'Morgen öffnen sich die Speicher. Oder ich hänge. Oder beides. Ich habe es durchgerechnet. Die Zahlen sind auf keiner Seite.');
    await A.sag('Dann hör auf zu rechnen.');
    await A.sagt('kaede', 'Das ist das Unvernünftigste, was mir je ein Mann geraten hat.');
    await A.erz('Sie legt den Abakus weg. Zum ersten Mal sehe ich ihre Hände still.');
    if (A.herzen('kaede') >= 4) { const k2 = await A.wahl([{ t: '(Ihre Hand nehmen.)', k: 'ja', heart: 1 }, { t: 'Schlaf ein paar Stunden. Ich bleibe hier.', k: 'nein' }]); if (k2 === 'ja') return FS.nacht(A, 'kaede', { nah: [['kaede', 'Ich habe seit drei Jahren niemanden mehr an meinen Herd gelassen.'], ['ren', 'Ich habe nur Leim darauf gekocht.'], ['kaede', 'Eben. Das war schon zu viel Vertrauen.'], ['#', 'Sie löst das Band in ihrem Haar. Es ist länger, als ich dachte. Das Feuer im Herd ist die einzige Lampe, und sie lässt es ausgehen.']], morgen: 'Am Morgen liegt auf dem Abakus ein Zettel: „Zwei Schalen.“', kurz: 'Kaede lässt das Feuer im Herd ausgehen.' }); else { await A.sagt('kaede', 'Du bleibst. Gut. Dann zähle ich dich mit.'); A.herz('kaede', 1); } }
    else { await A.erz('Wir sitzen bis zum Morgengrauen am Herd. Sie lehnt sich irgendwann an mich, sehr gerade, sehr kurz. Dann küsst sie mich auf die Stirn, wie man einen Brief versiegelt.'); A.herz('kaede', 1); }
    return;
  }
  if (k === 'kiri') { await A.erz('Kiris Werkstatt. Sie schnitzt, mitten in der Nacht. Als ich eintrete, legt sie den Beitel weg.'); await A.sagt('kiri', 'Ich konnte nicht schlafen. Du auch nicht. Dann lass uns wenigstens zusammen nicht schlafen.'); if (A.herzen('kiri') >= 3) return FS.nacht(A, 'kiri', { nah: [['kiri', 'Ich habe dein Gesicht fertig. Willst du es sehen?'], ['ren', 'Später.'], ['kiri', 'Gute Antwort.'], ['#', 'Die Späne rascheln unter uns. Ihre Hände riechen nach Zypresse und wissen genau, was sie wollen.']], morgen: 'Im Morgengrauen hat die Maske ohne Augen Augen. Sie lächeln.', kurz: 'Kiri löscht die Lampe.' }); await A.erz('Wir sitzen zwischen den Spänen, bis es hell wird. Sie zeigt mir, wie man einem Gesicht die Augen gibt.'); A.herz('kiri', 1); return; }
  if (k === 'suzu') { await A.erz('Suzus Garderobe. Sie probt bei einer Kerze einen Text, den ich nicht kenne.'); await A.sagt('suzu', 'Mein Auftritt morgen. Am Tor. Ich spiele das Volk.'); if (A.herzen('suzu') >= 4) return FS.nacht(A, 'suzu', { nah: [['suzu', 'Zugabe?'], ['ren', 'Du hast gesagt: nach Vereinbarung.'], ['suzu', 'Hiermit vereinbart.'], ['#', 'Sie bläst die Kerze aus, mit einer Geste, die ein ganzes Theater zum Schweigen bringen würde.']], morgen: 'Am Morgen trägt Ren Suzus Fächer im Gürtel. Er weiß nicht, wie er dahin gekommen ist.', kurz: 'Suzu bläst die Kerze aus.' }); await A.erz('Ich sehe ihr zu, bis die Kerze herunterbrennt.'); A.herz('suzu', 1); return; }
  await A.erz('Am Fluss, auf Tomes Steg. Nach einer Weile setzt sich jemand neben mich. Daigo. Er sagt nichts. Ich auch nicht.');
  await A.sagt('daigo', 'Der Ochse.');
  await A.sag('Hat Okiku je erfahren, dass es deine Idee war?');
  await A.sagt('daigo', 'Sie hat ihn geheiratet. Den Ochsenbesitzer. Er war der Einzige von uns, der trocken geblieben ist.');
  await A.erz('Wir lachen. Leise, damit der Fluss nicht aufwacht. Dann wird der Himmel grau.');
  A.set('a4.freundschaft');
};
ACT4.after = async function (A) {
  if (A.G.act === 4 && A.f('a4.kampf') && !A.f('a4.ende')) { A.set('a4.ende'); await A.karte('Ende des vierten Aktes', 'Zwei Brüder, einer im Wasser verschwunden, einer an einen Pfeiler gekettet.\nEin falsches Zeugnis, aus Liebe abgelegt. Und eine Maske in den falschen Händen.', 4500); await A.akt(5); }
};
// Fährhütte in Akt IV/V: Tome
ACT4.dlgTome = async function (A) { await A.sagt('tome', 'Mm. Kinder versteckt. Schreiber auch.'); };
ACT4.kuecheEnter = async function (A) { };
ACT4.dlgKaede = async function (A) { await A.sagt('kaede', 'Es ist Nacht. Wer nachts in meine Küche kommt, will entweder Reis oder Ärger. Morgen bekommst du beides.'); };

FS.act(4, { title: 'Die Nacht der zwei Brüder', haiku: 'Papierwand im Mond –\nein Schatten zeigt den Kranich,\nder andre die Faust.', room: 'galerie', entry: 'plan',
  setup: function (G) { Object.assign(G.flags, { 'p0.geloest': true, 'p0.gereist': true, 'a1.fertig': true, 'a1.staebchen': true, 'a2.mantel': true, 'a2.beweis': true, maskeRepariert: true, wasserzeichen: true, pegelGezaehlt: true, 'a2.bestellung': true, 'a2.kaedeFutter': true, 'a2.ende': true, 'a2.faden': true, 'a2.sackGesehen': true, 'a3.forderung': true, 'a3.duell': true, 'a3.absicht': true, 'a3.treffpunkt': true, 'a3.ende': true, spiegelGenommen: true, 'a3.getauscht': true, 'a3.jubel': true, 'a2.vierzig': true, widerspruchPapier: true, widerspruchFluss: true, 'a2.kiriMaske': true, 'a2.kastenFrei': true, 'a2.kastenOffen': true, 'a2.pfloeckeGenommen': true, 'a2.pfloeckeDa': true, 'a2.leimDa': true, 'a2.ordnung': true }); G.inv = ['maske', 'futter', 'staebchen', 'zettel', 'knotenschnur', 'bestellung', 'spiegel', 'sackfaden']; G.heart = { kiri: 1, ayame: 2, suzu: 2, kaede: 1 }; },
  begin: async function (A) { }
});
FS.tasks([
  { act: 4, text: 'Mit Ayame Schattenzeichen vereinbaren.', done: function (G) { return !!G.flags['a4.sig']; } },
  { act: 4, text: 'Ayame vor der Wache warnen.', when: function (G) { return G.flags['a4.wacheKommt']; }, done: function (G) { return G.flags['a4.gewarnt']; } },
  { act: 4, text: 'Ayames Zeichen deuten und ihr helfen.', when: function (G) { return G.flags['a4.faustGesehen']; }, done: function (G) { return G.flags['a4.licht']; } },
  { act: 4, text: 'Ins Archiv hinter der eisernen Tür gelangen.', when: function (G) { return G.flags['a4.planGelesen']; }, done: function (G) { return G.flags['a4.archiv']; } },
  { act: 4, text: 'In der Gegenwart: unbeobachtet ins Hinterzimmer.', when: function (G) { return G.flags['a4.gereist'] && !G.flags['a4.archiv']; }, done: function (G) { return G.flags['a4.archiv']; } },
  { act: 4, text: 'Die Wahrheit über die Brüder erfahren.', when: function (G) { return G.flags['a4.archiv']; }, done: function (G) { return G.flags['a4.brueder']; } }
]);
FS.hints([
  { act: 4, id: 'h4a', title: 'Die Wache', when: function (G) { return G.flags['a4.wacheKommt'] && !G.flags['a4.gewarnt']; }, steps: ['Ayame sieht nur Schatten auf dem Papier. Womit wirfst du einen?', 'Die Standlaterne. Mach davor das Zeichen, das ihr für „Gefahr“ vereinbart habt (siehe Notizbuch).', 'Laterne benutzen → das Zeichen für Gefahr wählen.'] },
  { act: 4, id: 'h4b', title: 'Ayames Faust', when: function (G) { return G.flags['a4.faustGesehen'] && !G.flags['a4.licht']; }, steps: ['Ayame ballt die Faust. Was hattet ihr dafür vereinbart? Und wo steht sie – im Hellen oder im Dunkeln?', 'Sie braucht Licht. Deine Laterne steht zu weit von ihrer Wand weg.', 'Schiebe die Standlaterne an die Papierwand.'] },
  { act: 4, id: 'h4c', title: 'Die eiserne Tür', when: function (G) { return G.flags['a4.planGelesen'] && !G.flags['a4.gereist']; }, steps: ['Die Tür lässt sich in dieser Zeit nicht öffnen. Aber du kennst eine Regel, die Orte in zwei Zeiten verbindet.', 'Die Maske wirkt nur ungesehen. Ayame darf nicht hinsehen. Stell dich vor die eiserne Tür.', 'Bitte Ayame, sich umzudrehen und zu zählen, dann benutze die Maske vor der eisernen Tür.'] },
  { act: 4, id: 'h4d', title: 'Die Katze', when: function (G) { return G.flags['a4.gereist'] && !G.flags['a4.archiv']; }, steps: ['Im Laden liegt die alte Maske. Das Hinterzimmer steht dort, wo das Archiv war. Aber jemand sieht zu.', 'Die Katze. Im Dunkeln sieht sie noch besser. Womit lenkt man eine Katze ab?', 'Nimm die Maske vom Tresen, nimm die Wolle aus dem Korb, gib sie der Katze und geh ins Hinterzimmer.'] },
  { act: 4, id: 'h4e', title: 'Im Archiv', when: function (G) { return G.flags['a4.archiv'] && !G.flags['a4.brueder']; }, steps: ['Hier liegt etwas aus der Flutnacht.', 'Die Lacktruhe ist nicht verschlossen.', 'Öffne die Lacktruhe.'] }
]);
})(FS);
