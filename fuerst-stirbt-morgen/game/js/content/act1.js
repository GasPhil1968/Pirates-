/* act1.js — AKT I „Die leere Bahre“: Antiquitätenladen (Gegenwart), Maskenrätsel, Bühne im Burghof (Probe, Sichtachsen,
   leere Bahre, Schattenkampf, Ärmelfutter). */
(function (FS) {
'use strict';
const F = FS.F, T = FS.T, R = FS.R, Img = FS.Img, ramp = FS.ramp, hash = FS.hash, bayer = FS.bayer, sc = FS.sc, tex = FS.tex;

// ================================================================== LADEN TADA (Gegenwart)
function paintLaden(S, G) {
  const night = G.act === 4, b = new Img(320, 144, F.k0);
  // Rückwand: Holzpaneele unten, Papiertapete oben
  for (let y = 0; y < 100; y++) for (let x = 0; x < 320; x++) b.px(x, y, y > 62 ? tex.planksV(x, y, R('b1 b2 b3 b4'), 9, 2) : tex.plaster(x, y, R('w0 w1 w2 w3'), 0.42));
  sc.beam(b, 0, 320, 60, 4); sc.beam(b, 0, 320, 0, 6);
  for (let x = 0; x < 320; x += 80) sc.pillar(b, x, 0, 100, 5);
  // Fenster links: Regen, Stadt, Leuchtschrift
  b.rect(14, 16, 54, 42, F.b1); for (let y = 18; y < 56; y++) for (let x = 16; x < 66; x++) b.px(x, y, ramp(R('k0 n0 n1 n2 v1'), 0.3 + (56 - y) / 80 + (hash(x >> 2, y >> 3) < 0.15 ? 0.35 : 0), x, y));
  for (let i = 0; i < 6; i++) { const wx = 18 + i * 8, wy = 30 + (i % 3) * 6; b.rect(wx, wy, 3, 2, i % 2 ? F.o4 : F.t6); }
  b.rect(20, 22, 18, 4, F.q3); b.vl(41, 18, 55, F.b2); b.hl(16, 65, 37, F.b2);
  // Hängerolle mit Gedicht
  b.rect(108, 8, 26, 48, F.w3); b.rect(110, 10, 22, 44, F.w4); b.rect(106, 7, 30, 2, F.b2); b.rect(106, 55, 30, 3, F.b2);
  for (let c = 0; c < 3; c++) for (let k = 0; k < 6; k++) { const gx = 127 - c * 7, gy = 13 + k * 6; b.vl(gx, gy, gy + 3, F.k1); if ((c + k) % 2) b.px(gx - 1, gy + 1, F.k1); else b.px(gx + 1, gy + 2, F.k1); }
  b.ellipse(116, 50, 2, 2, F.r3);
  // Holzschnitt der Burgbühne
  b.rect(150, 18, 40, 30, F.b1); b.rect(152, 20, 36, 26, F.w2); sc.roof(b, 154, 186, 22, 27, 'k1 g1 g2', 2); b.rect(158, 28, 24, 12, F.c3); FS.pine(b, 170, 38, 12, R('p1 p2 p3'), F.b2); b.rect(154, 40, 32, 4, F.b4);
  // Regale rechts
  for (let s = 0; s < 3; s++) { const y = 22 + s * 22; b.rect(214, y, 70, 3, F.b3); b.hl(214, 283, y, F.b5); }
  [[218, 14, 'vase'], [236, 16, 'box'], [256, 13, 'helm'], [272, 15, 'vase'], [220, 36, 'box'], [240, 37, 'fan'], [262, 35, 'vase'], [224, 58, 'helm'], [250, 59, 'box'], [268, 57, 'vase']].forEach(function (o) {
    const x = o[0], y = o[1];
    if (o[2] === 'vase') { b.ellipse(x + 4, y + 4, 4, 5, function (xx, yy) { return ramp(R('t2 t3 t4 t5'), 0.7 - (xx - x) / 10, xx, yy); }); b.rect(x + 3, y - 2, 3, 3, F.t3); }
    else if (o[2] === 'box') { b.rect(x, y, 12, 8, F.r2); b.hl(x, x + 11, y, F.r4); b.px(x + 6, y + 4, F.y4); }
    else if (o[2] === 'helm') { b.ellipse(x + 6, y + 5, 7, 5, F.k2); b.hl(x - 1, x + 13, y + 7, F.g2); b.poly([[x + 4, y], [x + 8, y], [x + 6, y - 5]], F.y3); }
    else { b.poly([[x, y + 8], [x + 7, y], [x + 14, y + 8]], F.q3); b.line(x + 7, y + 8, x + 7, y, F.b2); }
  });
  // Durchgang ins Hinterzimmer mit Noren
  b.rect(290, 30, 28, 70, F.k1); sc.noren(b, 291, 30, 26, 26, 'i1 i2 i3 i4', true);
  // Boden
  sc.boards(b, 0, 320, 100, 144, 'b1 b2 b3 b4', 160);
  // Tresen
  b.rect(96, 82, 92, 24, F.b2); b.hl(94, 189, 81, F.b5); b.hl(94, 189, 82, F.b4); for (let x = 100; x < 186; x += 22) { b.rect(x, 88, 18, 15, F.b1); b.hl(x, x + 17, 88, F.b3); }
  // Kasse, Wollkorb, Lampe
  b.rect(170, 72, 14, 9, F.g1); b.rect(171, 73, 12, 3, F.t5); b.rect(98, 74, 12, 7, F.c2);
  if (!G.flags['p4.wolle']) { b.ellipse(104, 74, 4, 3, F.q3); b.px(103, 73, F.q4); }
  if (!night || !G.flags['a4.maskeGenommen']) { if (!G.flags['p0.maskeGenommen'] || night) { b.ellipse(140, 77, 6, 4, F.c3); b.ellipse(140, 76, 4, 2, F.c4); if (night) b.rect(146, 76, 8, 5, F.w4); } }
  FS.lantern(b, 140, 2, 12, 14, true);
  // Licht
  if (!night) { FS.light(b, FS.lf.sum(FS.lf.circle(146, 40, 150, 120, 1.6), FS.lf.vignette(320, 144, 1.4))); sc.warm(b, FS.lf.circle(146, 40, 170, 140, 0.55)); }
  else { FS.light(b, FS.lf.sum(FS.lf.circle(40, 40, 90, 80, 1.0), FS.lf.vignette(320, 144, 2))); sc.night(b, function (x, y) { return x > 15 && x < 66 && y > 17 && y < 57; }); }
  return b;
}
FS.room({
  id: 'laden', name: function (S, G) { return G.act === 4 ? 'Tada-sans Laden – nachts' : 'Antiquitäten Tada – Gegenwart'; }, width: 320, floor: 'holz', noSave: false,
  music: function (S, G) { return G.act === 4 ? 'nacht' : 'laden'; }, amb: 'regen', start: [60, 124, 'R'],
  walk: [[[10, 108], [312, 108], [312, 140], [10, 140]]],
  blocked: function () { return [[94, 100, 96, 10]]; },
  scale: function (y) { return 0.92 + (y - 110) * 0.004; },
  paint: paintLaden,
  anim: function (fb, v) { FS.rain(fb.constructor ? { line: function (x0, y0, x1, y1, c) { if (x0 > 16 && x0 < 66 && y0 > 18 && y0 < 56) fb.line(x0, y0, x1, y1, c); } } : fb, v.t, { n: 60, h: 144, c: F.n4, c2: F.n5 }); if (v.G.act < 4) FS.glow(fb, 146, 9, 20, v.t, 0.7); },
  figLut: function (x, y, S, G) { return G.act === 4 ? FS.LUT.moon : null; },
  npcs: function (S, G) {
    const l = [];
    if (G.act < 4 && !G.flags['p0.teeWeg']) l.push({ id: 'tada', x: 158, y: 112, dir: 'L' });
    l.push({ id: 'katze', cast: 'katze', x: G.flags['p4.katzeWeg'] ? 200 : (G.act >= 4 ? 276 : 250), y: 124, dir: G.flags['p4.katzeWeg'] ? 'R' : 'L', name: 'Katze' });
    if (G.act >= 6) l.push({ id: 'tada', x: 158, y: 112, dir: 'L' });
    return l;
  },
  enter: async function (A) {
    if (A.G.act === 1 && A.erstmals('p0.intro')) {
      await A.erz('Gegenwart. Eine kleine Stadt am Fluss, drei Jahre nach der Flut.');
      await A.sag('Ich komme direkt von der Probe, noch im Kostüm. Das Kostüm sind meine alten Kleider. Das Schwert ist mein altes Schwert. Das Theater findet das authentisch.');
      await A.sag('Und im Schaufenster lag eine Maske, die es nicht geben dürfte.');
      await A.sagt('tada', 'Guten Abend. Sie standen zehn Minuten im Regen vor meinem Fenster. Wollen Sie sie ansehen?');
    }
    if (A.G.act === 4 && A.erstmals('a4.laden')) await FS.ACT4.ladenEnter(A);
  },
  hotspots: [
    { id: 'rolle', name: 'Hängerolle', r: [104, 6, 34, 52], st: [122, 112, 'B'], schau: async function (A) { await A.doku('Hängerolle', 'Drei Zeilen in alter Schrift, von rechts nach links zu lesen:\n\n„Erst steigt die Welle,\ndann der Mond –\ndie Kiefer bleibt am Ufer.“'); A.set('p0.rolleGelesen'); if (A.erstmals('rolle1')) await A.sag('Man liest es von rechts nach links. Das hat mir im Theater keiner glauben wollen, als ich die alten Programmzettel richtig herum aufgehängt habe.'); } },
    { id: 'druck', name: 'Holzschnitt', r: [148, 16, 44, 34], st: [170, 112, 'B'], schau: async function (A) { await A.sag('Ein Holzschnitt: „Die Bühne im Burghof von Mizuhara, um 1590.“ Ich kenne sie. Ich habe vor ihr Wache gestanden.'); if (A.G.act < 4) await A.sagt('tada', 'Hier stand früher die Hinterbühne der Burg. Genau hier, wo Sie stehen. Sagt man.'); } },
    { id: 'fenster', name: 'Fenster', r: [12, 14, 58, 46], st: [40, 112, 'B'], schau: function (A) { return A.G.act >= 4 ? A.sag('Nachts, Regen, Leuchtschrift. Eine Stadt, die nie schläft, aber auch nie richtig wach ist.') : A.sag('Regen, Ampeln, eine Leuchtreklame für Ramen. Drei Jahre, und ich muss immer noch zweimal hinsehen.'); } },
    { id: 'regal', name: 'Regal mit Antiquitäten', r: [212, 8, 76, 66], st: [250, 112, 'B'], schau: ['Teekannen, Helme, Fächer. Alles aus meiner Zeit, alles mit Preisschild. Ein Helm wie der von Yasuda-taichō kostet so viel wie ein Fahrrad.', 'Auf einer Lackdose klebt ein Zettel: „Nicht anfassen. Sie fasst zurück.“ Tada-san hat Humor. Oder Erfahrung.'] },
    { id: 'tuer', name: 'Ladentür', r: [0, 60, 12, 48], st: [16, 124, 'L'], schau: 'Die Tür nach draußen.', benutze: function (A) { return A.G.act >= 4 ? A.sag('Draußen ist nicht mein Weg. Mein Weg ist das Hinterzimmer.') : A.sag('Ich gehe nicht ohne diese Maske. Und kaufen kann ich sie nicht. Ein Requisiteur verdient so viel wie ein Requisit.'); } },
    { id: 'hinten', name: 'Durchgang zum Hinterzimmer', r: [288, 28, 32, 72], st: [298, 118, 'R'], schau: 'Ein Noren mit Wellenmuster. Dahinter das Hinterzimmer.', benutze: function (A) { return A.G.act >= 4 ? FS.ACT4.hinterzimmer(A) : A.sag('Das Hinterzimmer ist privat. Tada-san hat das mit einem Lächeln gesagt, das keine Widerrede erlaubt.'); } },
    { id: 'maske', name: 'Maske', r: [132, 70, 18, 12], st: [140, 112, 'B'], when: function (S, G) { return (G.act < 4 && !G.flags['p0.maskeGenommen']) || (G.act >= 4 && !G.flags['a4.maskeGenommen']); },
      schau: function (A) { return A.G.act >= 4 ? A.sag('Die alte Maske. Und ein Zettel daneben.') : A.sag('Die Maske aus dem Fenster. Tada-san hat sie auf den Tresen gelegt, als hätte er gewusst, dass ich komme.'); },
      nimm: async function (A) { if (A.G.act >= 4) return FS.ACT4.ladenMaske(A); await A.greif('mittel'); A.gib('maske_alt'); A.set('p0.maskeGenommen'); A.neu(); await A.sagt('tada', 'Vorsicht. Sie ist älter als die Stadt. Und nachtragend.'); } },
    { id: 'wolle', name: 'Wollkorb', r: [96, 68, 16, 12], st: [104, 112, 'B'], when: function (S, G) { return !G.flags['p4.wolle']; }, schau: 'Ein Korb mit Wolle und einem halbfertigen Schal. Rosa.', nimm: function (A) { return A.G.act >= 4 ? FS.ACT4.nimmWolle(A) : A.sag('Ich nehme einem Mann nicht die Wolle weg. Ich bin Rōnin, kein Unmensch.'); } }
  ],
  talk: {
    tada: { name: 'Tada-san', rede: function (A) { return dlgTada(A); }, with: {
      maske_alt: async function (A) { if (!A.f('p0.geloest')) return A.sagt('tada', 'Sehen Sie sich die Innenseite an. Die Pflöcke. Wer sie richtig dreht, sieht, wem sie gehört hat.'); await A.sagt('tada', 'Behalten Sie sie noch einen Moment. Ich glaube, sie hat Sie gesucht.'); } } },
    katze: { name: 'Katze', rede: function (A) { return A.G.act >= 4 ? FS.ACT4.katzeRede(A) : A.sag('„Na?“ Die Katze sieht mich an, als hätte ich ihr Geld geschuldet. Seit drei Jahren.'); }, schau: function (A) { return A.G.act >= 4 ? FS.ACT4.katzeSchau(A) : A.sag('Eine graue Ladenkatze. Sie schläft. Mit einem Auge.'); }, with: {} }
  },
  check: async function (A) {
    if (A.G.act === 1 && A.f('p0.geloest') && !A.f('p0.teeAngekuendigt') && A.f('p0.maskeAuf1')) {
      A.set('p0.teeAngekuendigt');
      await A.sagt('tada', 'Ich mache uns Tee. Es dauert ein wenig. Ich sehe Sie dabei nicht an. Versprochen.');
      await A.npcGeh('tada', 300, 118); A.npcWeg('tada'); A.set('p0.teeWeg'); A.sfx('schiebetuer');
      await A.sag('Er ist gegangen. Die Katze schläft. Und niemand sieht mich an.');
      A.aufgabe();
    }
  }
});
async function dlgTada(A) {
  for (;;) {
    const k = await A.wahl([
      { t: 'Woher haben Sie die Maske?', k: 'woher' },
      { t: 'Was wissen Sie über das Zeichen innen?', k: 'zeichen', when: A.hat('maske_alt') },
      { t: 'Warum sagen Sie ständig „sagt man“?', k: 'sagtman', when: A.f('p0.sagtman') },
      { t: 'Kennen wir uns?', k: 'kennen' },
      { t: 'Ich sehe mir noch etwas um.', k: 'ende' }
    ]);
    if (k === 'ende') return;
    if (k === 'woher') { await A.sagt('tada', 'Versteigerung in Kyōto. Die Händler wollten sie nicht. Der Riss, sagten sie. Ich fand, die Reparatur ist das Schönste daran.'); await A.sagt('tada', 'Sie dürfen sie ansehen. Nur aufsetzen sollten Sie sie nicht, solange jemand hinsieht. Sagt man.'); A.set('p0.sagtman'); A.notiz('Tada-san: „Aufsetzen nur, wenn keiner hinsieht. Sagt man.“'); }
    if (k === 'zeichen') { if (!A.f('p0.geloest')) await A.sagt('tada', 'Die drei Pflöcke kann man drehen. Wenn sie in der richtigen Reihenfolge stehen, ergibt die Maserung ein Wappen. In meinem Laden liest man übrigens von rechts nach links. Wie die Rolle dort.'); else await A.sagt('tada', 'Mond über drei Wellen. Ein kleines Haus am Fluss, längst vergessen. Ein Fürst, der Prunk nicht leiden konnte.'); }
    if (k === 'sagtman') { await A.sagt('tada', 'Weil ich alt genug bin, um zu wissen, dass das meiste, was man weiß, nur gesagt wurde.'); await A.sagt('tada', 'Und weil man über manche Dinge nicht sagen kann: „Ich habe es selbst erlebt.“'); }
    if (k === 'kennen') { await A.sagt('tada', 'Sie sind der Requisiteur vom Flusstheater. Ren-san, nicht wahr? Sie tragen Ihr Schwert, als hätten Sie es nicht vom Fundus.'); await A.sag('Ich habe ihm meinen Namen nicht gesagt.'); await A.sagt('tada', 'Die Stadt ist klein. Und Sie haben Hände wie jemand, der einmal etwas Schweres getragen hat. Kinder vielleicht.'); }
  }
}

// ---- Nahansicht: Innenseite der Maske, drei drehbare Pflöcke
const SYM = ['Welle', 'Mond', 'Kiefer'];
function drawPlug(b, cx, cy, s, solved) {
  b.ellipse(cx, cy, 10, 10, function (x, y) { return ramp(R('c1 c2 c3 c4'), 0.7 - Math.hypot(x - cx + 3, y - cy + 3) / 18, x, y); }); b.ring(cx + 0.5, cy + 0.5, 10, 10, F.b1);
  const C = solved ? F.y4 : F.b1;
  if (s === 0) { for (let x = -6; x <= 6; x++) { b.px(cx + x, cy + 2 + Math.round(Math.sin(x * 0.9) * 2), C); b.px(cx + x, cy + 5 + Math.round(Math.sin(x * 0.9 + 1) * 2), C); } }
  else if (s === 1) { b.ellipse(cx, cy, 5, 5, C); b.ellipse(cx + 2, cy - 1, 4, 4, ramp(R('c2 c3'), 0.5, cx, cy)); }
  else { b.vl(cx, cy - 6, cy + 6, C); b.line(cx, cy - 4, cx - 5, cy - 1, C); b.line(cx, cy - 4, cx + 5, cy - 1, C); b.line(cx, cy, cx - 6, cy + 3, C); b.line(cx, cy, cx + 6, cy + 3, C); }
}
FS.room({
  id: 'maskenah', name: 'Innenseite der Maske', noRen: true, noSave: true, width: 320, camX: 0,
  init: function () { return { p: [1, 2, 0] }; },
  paint: function (S, G) {
    const b = new Img(320, 144, F.k0); for (let y = 0; y < 144; y++) for (let x = 0; x < 320; x++) b.px(x, y, ramp(R('k0 b0 b1 b2'), 0.5 - Math.hypot(x - 160, y - 72) / 260, x, y));
    b.ellipse(160, 72, 70, 66, function (x, y) { return ramp(R('b2 b3 c1 c2 c3'), 0.55 - Math.hypot(x - 140, y - 50) / 160 + Math.sin(y * 0.5 + Math.sin(x * 0.05) * 3) * 0.08, x, y); });
    b.ellipse(132, 58, 11, 6, F.k0); b.ellipse(188, 58, 11, 6, F.k0); b.ellipse(160, 108, 9, 4, F.k1);
    b.line(168, 8, 160, 70, F.b1); b.line(160, 70, 164, 136, F.b1); b.line(169, 8, 161, 70, F.b2);
    const solved = G.flags['p0.geloest'];
    [110, 160, 210].forEach(function (x, i) { drawPlug(b, x, 92, S.p[i], solved); });
    if (solved) { b.ellipse(160, 30, 8, 8, F.y4); for (let k = 0; k < 3; k++) for (let x = -14; x <= 14; x++) b.px(160 + x, 42 + k * 4 + Math.round(Math.sin(x * 0.6 + k) * 1.5), F.y4); FS.light(b, FS.lf.circle(160, 40, 50, 30, 1.5)); }
    return b;
  },
  hotspots: [0, 1, 2].map(function (i) {
    return { id: 'pflock' + i, name: ['Linker Pflock', 'Mittlerer Pflock', 'Rechter Pflock'][i], r: [98 + i * 50, 80, 24, 24],
      schau: function (A) { return A.sag('Ein Holzpflock mit eingeschnitzter ' + SYM[A.S.p[i]] + '. Er lässt sich drehen.'); },
      benutze: async function (A) {
        if (A.f('p0.geloest')) return A.sag('Die Pflöcke sitzen jetzt fest. Als hätten sie nur darauf gewartet.');
        A.S.p[i] = (A.S.p[i] + 1) % 3; A.sfx('holz'); A.neu();
        const p = A.S.p;
        if (p[2] === 0 && p[1] === 1 && p[0] === 2) { A.set('p0.geloest'); A.neu(); A.sfx('hinweis'); await A.wait(500); await A.sag('Die Maserung schließt sich. Ein Mond. Darunter drei Wellen.'); await A.sag('Das Zeichen meines Herrn. Mizuhara Tadaoki-sama. Der Mann, den ich in der Flutnacht im Stich gelassen haben soll.'); A.notiz('Maske: Pflöcke von rechts nach links – Welle, Mond, Kiefer. Darunter erscheint das Zeichen meines Herrn: Mond über drei Wellen.'); A.aufgabe(); }
        else if (p[0] === 0 && p[1] === 1 && p[2] === 2) { await A.sag('Welle, Mond, Kiefer – von links gelesen. Die Pflöcke rasten nicht ein. Die Maserung läuft gegen die Schrift.'); }
      }
    };
  }).concat([{ id: 'riss', name: 'Riss', r: [150, 6, 24, 130], prio: -1, schau: 'Ein alter Riss, quer durchs Holz. Die Pflöcke halten ihn zusammen wie Nähte.' }])
});
FS.items({});
FS.ITEMS.maske_alt.use = async function (A) {
  if (A.room.id !== 'laden' || A.G.act !== 1) return A.sag('Nicht hier.');
  if (!A.f('p0.geloest')) { await A.sag('Erst will ich wissen, was ihre Innenseite verbirgt.'); return A.nah('maskenah'); }
  if (!A.f('p0.teeWeg')) {
    await A.pose('peek', 900); A.set('p0.maskeAuf1');
    await A.sag('Ich setze sie auf. Holz riecht nach Fluss.'); await A.wait(400); await A.sag('Nichts.');
    await A.sagt('tada', 'Steht Ihnen. Aber sie tut nichts, solange einer zusieht. Sagt man.');
    A.notiz('Ich habe die Maske unter Tadas Blick aufgesetzt: nichts geschah.');
    return;
  }
  return FS.ACT1.reise(A);
};
FS.ITEMS.maske_alt.look2 = true;
FS.ITEMS.maske_alt.fail = 'Die Maske will nicht an Dinge. Sie will an ein Gesicht.';
// Innenseite ansehen über die Nahansicht
const lookAlt = FS.ITEMS.maske_alt.look;
FS.ITEMS.maske_alt.look = async function (A) { await lookAlt(A); if (A.room.id === 'laden' && A.G.act === 1 && !A.f('p0.geloest')) { await A.sag('Die Pflöcke lassen sich drehen.'); await A.nah('maskenah'); } };

// ================================================================== Zeitreise und Rückblende
FS.ACT1 = {};
function drawFlood(fb, t, m) {
  const k = Math.min(1, t / 3);
  for (let y = 0; y < 144; y++) for (let x = 0; x < 320; x++) fb.px(x, y, ramp(R('k0 n0 n1 n2'), 0.2 + (y < 70 ? (70 - y) / 300 : 0) + (FS.noise(x * 0.04 + t * 0.4, y * 0.06) - 0.5) * 0.25, x, y));
  // Tor in der Ferne, Fackeln
  fb.rect(210, 30, 70, 60, F.k1); sc.roof(fb, 202, 288, 22, 32, 'k0 k1 g0', 4); fb.rect(232, 54, 26, 36, F.k0);
  [[214, 52], [276, 52]].forEach(function (p) { fb.ellipse(p[0], p[1], 2, 3, F.o4); FS.glow(fb, p[0], p[1], 14, t, 1, 144); });
  FS.water(fb, 0, 88, 320, 56, t, R('k0 n0 n1 n2 n3 t3'), t * 10);
  // Ren trägt zwei Kinder durchs Wasser
  const x = 90 + t * 8;
  const r = FS.drawFigure(FS.CAST.ren, FS.animPose(FS.CAST.ren, 'walk', t, { walkPh: t * 4 }), 'R', 1.15, t);
  fb.blit(r.img, x - r.ox, 118 - r.oy, false, FS.LUT.moon, function (xx, yy) { return yy < 106; });
  fb.ellipse(x + 5, 70, 5, 6, F.n4); fb.ellipse(x - 3, 66, 4, 5, F.n4);
  FS.rain(fb, t, { n: 140, c: F.n4, c2: F.n5 });
}
FS.ACT1.reise = async function (A) {
  A.set('p0.gereist'); A.sfx('zeit'); await A.pose('peek', 600);
  await A.blitz(400); await A.blende(1, 900); A.weg('maske_alt');
  await A.film('flutnacht');   // Zwischensequenz: die Flutnacht, vom Befehl am Tor bis zum Gericht
  await A.gehZu('buehne', 'ankunft');
};

// ================================================================== BÜHNE IM BURGHOF
const BW = 480;
function paintBuehne(S, G) {
  const b = new Img(BW, 144, F.k0), act = G.act, morning = act === 2, nightish = act === 1;
  // Himmel über dem Burghof (rechts sichtbar über den Zuschauern)
  sc.sky(b, BW, 60, morning ? 'dawn' : 'dusk');
  sc.hills(b, BW, 56, 'v1 v2 n3 n4', 3, 12);
  // Rückwand der Hinterbühne (links)
  for (let y = 0; y < 104; y++) for (let x = 0; x < 176; x++) b.px(x, y, tex.planksV(x, y, R('k1 b0 b1 b2 b3'), 8, 4));
  sc.beam(b, 0, 176, 14, 4, 'k1 b0 b1 b2'); for (let x = 0; x < 176; x += 58) sc.pillar(b, x, 0, 104, 5, 'k1 b0 b1 b2');
  // Kostümstange
  b.hl(18, 70, 30, F.b3); [[20, 'q2'], [34, 'i3'], [48, 'y2'], [60, 'p3']].forEach(function (c) { const Rr = R(c[1].charAt(0) + '0 ' + c[1].charAt(0) + '1 ' + c[1]); b.poly([[c[0], 31], [c[0] + 10, 31], [c[0] + 12, 74], [c[0] - 2, 74]], function (x, y) { return ramp(Rr, 0.6 - (x - c[0]) / 20, x, y); }); });
  // Hauptbühne: Rückwand mit gemalter Kiefer (Kagami-ita)
  for (let y = 10; y < 100; y++) for (let x = 176; x < 368; x++) b.px(x, y, tex.planksV(x, y, R('c1 c2 c3 c4'), 10, 6));
  FS.pine(b, 268, 96, 72, R('p0 p1 p2 p3 p4'), F.b2);
  sc.roof(b, 168, 376, 0, 12, 'k1 g0 g1 g2', 0); sc.pillar(b, 176, 0, 104, 6); sc.pillar(b, 362, 0, 104, 6);
  // Bühnenpodest
  for (let y = 98; y < 126; y++) for (let x = 176; x < 368; x++) b.px(x, y, tex.planksH(x, y, R('c0 c1 c2 c3 c4'), 4, 8));
  // Vorderkante des Podests (zwei Pixel Stufe) und davor fester Dielenboden: wer vor der Bühne geht, steht auf Holz, nicht im Schwarz
  b.hl(176, 367, 125, F.b1); b.rect(176, 126, 192, 2, F.k1); sc.boards(b, 176, 368, 128, 144, 'b0 b1 b2 b3', 80); b.hl(176, 367, 128, F.b0);
  // Bodenklappe am Kopfende der Bahre
  b.rect(244, 112, 16, 6, act >= 2 || G.flags['a1.probe2'] ? F.c4 : F.c2); b.hl(244, 259, 112, F.b1); b.hl(244, 259, 117, F.b1); if (G.flags['a1.probe2']) b.px(252, 114, F.y5);
  // Bahre
  b.rect(256, 104, 48, 8, F.b2); b.rect(256, 102, 48, 3, F.w3); b.hl(256, 303, 101, F.w4); [258, 300].forEach(function (x) { b.rect(x, 110, 3, 8, F.b1); });
  // Totenaltar mit Reisschale und Stäbchen
  // Totenaltar – Blickpunkt der Szene: schwarzer Lacktisch, weißes Tuch, Ahnentafel, Kerze; die beiden Stäbchen hell und senkrecht
  // im Reis (je ein heller und ein dunkler Pixel), damit sie auch auf einem kleinen Schirm als Paar lesbar sind – wie im Beutel.
  b.rect(316, 100, 26, 2, F.w3); b.rect(316, 102, 26, 3, F.k1); b.rect(318, 102, 22, 5, F.w2); b.hl(318, 339, 106, F.w1);
  b.rect(318, 105, 2, 11, F.k1); b.rect(338, 105, 2, 11, F.k1); b.hl(316, 341, 99, F.k2);
  b.rect(319, 84, 6, 15, F.k1); b.rect(320, 85, 4, 13, F.k2); b.vl(322, 87, 95, F.y3); b.rect(318, 98, 8, 2, F.k1);
  b.ellipse(331, 97, 5, 2.4, F.w3); b.hl(327, 335, 98, F.w1); b.ellipse(331, 95.4, 3.6, 1.8, F.l0); b.px(330, 95, F.w4);
  if (!G.flags['a1.staebchen']) { [329, 332].forEach(function (x) { b.vl(x, 84, 95, F.w4); b.vl(x + 1, 84, 95, F.b2); b.px(x, 84, F.l0); }); }
  b.rect(336, 97, 3, 2, F.g2); b.vl(337, 90, 96, F.r3); b.px(337, 89, F.o5);
  b.vl(340, 93, 99, F.w4); b.px(340, 92, F.o5); b.px(340, 91, F.o4);
  // Hängeschirm (Rolle) über der Bahre
  b.rect(234, 22, 80, 4, F.b2);
  // Zuschauerbereich (rechts): Tatami, Kissen, Laternen
  sc.tatami(b, 368, BW, 100, 144, 430);
  for (let x = 368; x < BW; x++) for (let y = 60; y < 100; y++) b.px(x, y, ramp(R('p0 p1 p2'), 0.4 + (FS.hash(x >> 2, y >> 2) - 0.5) * 0.3, x, y));
  sc.bush(b, 392, 82, 18, 14); sc.bush(b, 450, 80, 22, 16, 'p1 p2 p3 p4'); FS.maple(b, 470, 98, 30, 9);
  sc.beam(b, 368, BW, 56, 3);
  const seats = act === 2 && !G.flags['a2.kissenGelegt'] ? [] : [[392, 1], [420, 2], [448, 3]];
  if (act !== 2) seats.forEach(function (s) { b.poly([[s[0] - 8, 122], [s[0], 118], [s[0] + 8, 122], [s[0], 126]], F.r3); b.hl(s[0] - 7, s[0] + 7, 122, F.r2); });
  // Abdrücke auf den Matten (sichtbar im Morgenlicht)
  if (act === 2) { [[396, 1], [430, 2], [452, 3]].forEach(function (s) { if (G.flags['a2.kissen' + s[1]]) { b.poly([[s[0] - 8, 122], [s[0], 118], [s[0] + 8, 122], [s[0], 126]], F.r3); b.hl(s[0] - 7, s[0] + 7, 122, F.r2); } else { b.ring(s[0] + 0.5, 122.5, 8, 3, F.m1); b.ring(s[0] + 0.5, 122.5, 6, 2, F.m2); } }); b.line(372, 128, 386, 126, F.m1); b.line(373, 129, 387, 127, F.m1); }
  // Bodendielen Hinterbühne
  sc.boards(b, 0, 176, 104, 144, 'b0 b1 b2 b3', 80);
  b.hl(0, 175, 104, F.k1);
  // Ausgang links: Gang zur Garderobe – dunkle Öffnung mit Indigo-Noren, ein Streifen Licht fällt auf die Dielen
  b.rect(0, 44, 15, 62, F.k0); sc.noren(b, 0, 44, 15, 26, 'i1 i2 i3 i4'); b.vl(15, 40, 105, F.b2); b.hl(0, 15, 43, F.b2);
  for (let x = 0; x < 22; x++) b.px(x, 105 + (x >> 3), F.b4);
  // Ausgang rechts: Lücke zum mondhellen Burghof, Trittsteine führen hinaus
  for (let y = 58; y < 144; y++) for (let x = 470; x < BW; x++) b.px(x, y, y < 100 ? ramp(R('n2 n3 n4'), 0.3 + (y - 58) / 120, x, y) : ramp(R('g1 g2 g3'), 0.35 + FS.hash(x, y) * 0.25, x, y));
  b.vl(469, 56, 143, F.b1); b.vl(468, 56, 143, F.b2);
  [[474, 112], [477, 124], [473, 137]].forEach(function (p) { b.ellipse(p[0], p[1], 4, 1.6, F.g5); b.hl(p[0] - 3, p[0] + 3, p[1] + 1, F.g3); });
  // Dielenritze mit Futter
  if (G.flags['a1.futterImSpalt'] && !G.flags['a1.futter']) { b.hl(118, 134, 132, F.k0); b.hl(118, 134, 133, F.k0); b.px(126, 132, F.y4); b.px(127, 132, F.n4); }
  else b.hl(118, 134, 132, F.k1);
  // Laternen (Andon) im Zuschauerbereich, Lampenhaken auf der Bühne
  [[380, 92], [466, 92]].forEach(function (p) { b.rect(p[0] - 4, p[1], 8, 14, F.w3); b.rect(p[0] - 5, p[1] - 1, 10, 2, F.k2); b.rect(p[0] - 5, p[1] + 14, 10, 2, F.k2); });
  FS.lantern(b, 196, 30, 10, 13, true); FS.lantern(b, 344, 30, 10, 13, true);
  // Licht
  if (nightish) {
    // eine Lichtinsel über Bahre und Altar (Blickpunkt), die Hinterbühne bleibt im Halbdunkel, der Hof kühl
    FS.light(b, FS.lf.sum(FS.lf.circle(300, 92, 110, 62, 1.6), FS.lf.circle(270, 50, 150, 90, 0.6), FS.lf.circle(380, 98, 40, 30, 1.2), FS.lf.circle(466, 98, 40, 30, 1.2), FS.lf.hband(0, 170, -2.2, -0.6)));
    sc.warm(b, FS.lf.circle(270, 70, 170, 120, 0.5));
  } else {
    FS.light(b, FS.lf.sum(FS.lf.hband(0, 170, -1.8, -0.2), FS.lf.circle(420, 120, 80, 40, 0.8)));
    sc.warm(b, function (x, y) { return x > 360 ? 0.25 : 0; });
  }
  return b;
}
function screenLayer(S, G) {  // Faltschirm zwischen Hinter- und Hauptbühne (Vordergrund)
  const out = [];
  if (!G.flags['a1.kampf']) {
    const l = new Img(BW, 144); const ang = G.flags['a1.wagen'] ? 1 : 0;
    const panels = [[148, 156], [156, 164], [164, 172], [172, 180]];
    panels.forEach(function (p, i) { const sk = ang && i < 2 ? -3 : 0; sc.screenPanel(l, p[0] + sk, 44 + (i % 2) * 2, 8, 74, i % 2 ? 'waves' : 'pine'); });
    // Spalt
    l.rect(163, 78, 1, 10, T);
    FS.light(l, FS.lf.hband(140, 185, -1.2, 0.6));
    out.push({ img: l, y: 200 });
  }
  // Vordergrund: Behang über der Hauptbühne rahmt das Bild und gibt Tiefe (liegt nur oben, nie über Köpfen)
  const dr = new Img(BW, 144);
  for (let x = 166; x < 378; x++) { const sag = Math.round(3 + 3 * Math.sin((x - 166) / 212 * Math.PI * 3) ** 2); for (let y = 0; y < 6 + sag; y++) dr.px(x, y, ramp(R('i0 i1 i2 i3'), 0.55 - y / 22 + ((x >> 2) % 2 ? 0.06 : 0), x, y)); dr.px(x, 6 + sag, F.k0); }
  [[214, 6], [272, 7], [330, 6]].forEach(function (m) { dr.ring(m[0] + 0.5, m[1] + 0.5, 2.6, 1, F.w3); });
  out.push({ img: dr, y: 300 });
  if (G.flags['a1.haengeschirm']) { const h = new Img(BW, 144); sc.screenPanel(h, 236, 26, 76, 86, 'moon'); out.push({ img: h, y: 119 }); }
  // Requisitenwagen
  const w = new Img(BW, 144), wx = G.flags['a1.wagen'] ? 136 : 100;
  w.rect(wx, 96, 34, 20, F.b2); w.hl(wx, wx + 33, 96, F.b4); w.rect(wx + 2, 86, 10, 10, F.r2); w.rect(wx + 14, 82, 8, 14, F.y2); w.ellipse(wx + 28, 90, 5, 6, F.w3);
  [wx + 5, wx + 28].forEach(function (x) { w.ellipse(x, 118, 4, 4, F.k2); w.px(x, 118, F.b4); });
  FS.light(w, FS.lf.hband(0, 170, -1.4, -0.4), null, wx - 2, 80, wx + 40, 124);
  out.push({ img: w, y: 117 });
  return out;
}
FS.room({
  id: 'buehne', name: function (S, G) { return G.act === 2 ? 'Bühne im Burghof – Morgen' : 'Bühne im Burghof'; }, width: BW, floor: 'holz',
  music: function (S, G) { return G.act === 1 && !G.flags['a1.probe2'] ? 'buehne' : (G.act === 2 ? 'stadt' : 'nacht'); }, amb: 'innen',
  start: [60, 124, 'R'], entries: { ankunft: [40, 126, 'R'], links: [20, 124, 'R'], rechts: [460, 128, 'L'] },
  walk: [[[6, 108], [474, 108], [474, 140], [6, 140]]],
  blocked: function (S, G) { const bl = []; if (G.act === 1 && !G.flags['a1.kampf']) bl.push([146, 100, 340, 44]); const wx = G.flags['a1.wagen'] ? 136 : 100; bl.push([wx, 110, 34, 9]); if (G.act !== 1) bl.push([256, 108, 48, 6]); return bl; },
  scale: function (y) { return 0.9 + (y - 110) * 0.004; },
  paint: paintBuehne, layers: screenLayer, smooth: 'fein',
  figLut: function (x, y, S, G) { if (x < 150) return -1; return null; },   // Hinterbühne: im Halbschatten, aber lesbar (Ren bleibt die hellste Figur seiner Umgebung)
  anim: function (fb, v) { [[380, 98], [466, 98]].forEach(function (p) { FS.glow(fb, p[0] - v.kx, p[1], 10, v.t, 0.8); }); FS.glow(fb, 337 - v.kx, 89, 4, v.t * 3, 0.9); FS.glow(fb, 340 - v.kx, 92, 7, v.t * 2, 0.9); for (let i = 0; i < 10; i++) { const k = ((v.t * 0.4 + i / 10) % 1), y = 88 - k * 40, x = 337 + Math.sin(k * 9 + v.t) * (2 + k * 5) - v.kx; if (FS.bayer(Math.round(x), Math.round(y)) < 0.6 - k * 0.5) fb.px(Math.round(x), Math.round(y), F.g4); } if (v.G.act === 1) { FS.glow(fb, 201 - v.kx, 36, 14, v.t, 0.6); FS.glow(fb, 349 - v.kx, 36, 14, v.t, 0.6); } },
  npcs: function (S, G) {
    const f = G.flags, l = [];
    if (G.act === 1) {
      if (!f['a1.kampf'] || f['a1.futter']) l.push({ id: 'suzu', x: 70, y: 118, dir: 'R' });
      l.push({ id: 'kotaro', x: f['a1.kampf'] ? 108 : 36, y: 128, dir: 'R' });
      l.push({ id: 'sugino', x: 228, y: 120, dir: 'R', pose: f['a1.probe2'] ? null : 'seiza' });
      if (!f['a1.probe2']) l.push({ id: 'tadamasa', x: 290, y: 106, dir: 'R', pose: f['a1.aufgesetzt'] && !f['a1.haengeschirm'] ? 'sitBier' : 'lyingUp', z: 2 });
      l.push({ id: 'gonsuke', x: 355, y: 126, dir: 'L' });   // steht neben, nicht vor dem Altar
      if (!f['a1.probe2']) { l.push({ key: 'dame1', id: 'hofdame', x: 212, y: 116, dir: 'R', pose: 'seiza', hot: false }); }
      l.push({ id: 'matsuzo', x: 392, y: 124, dir: 'L', pose: f['a1.probe2'] ? null : 'seiza' });
      if (f['a1.probe2']) l.push({ key: 'hoefling1', id: 'hoefling', x: 430, y: 130, dir: 'L', hot: false });
    }
    if (G.act === 2) { l.push({ id: 'matsuzo', x: 436, y: 132, dir: 'L' }); }
    return l;
  },
  enter: async function (A, entry) {
    if (entry === 'ankunft' && A.erstmals('a1.ankunft')) {
      A.platz(40, 126, 'R'); await A.pose('kneelHurt', 0); await A.wait(800); A.pose(null);
      await A.erz('Dunkelheit. Holzgeruch. Ein bemalter Wandschirm, Gold und Kiefern.');
      await A.sagt('suzu', 'Da bist du ja endlich! Hier, nimm die.');
      A.gib('maske'); await A.npcGeste('suzu', 'fanFlip', 700);
      await A.sagt('suzu', 'Wenn er gleich wieder aufsteht, spiel einfach weiter.');
      await A.sag('Eine Maske. Dieselbe Maske. Nur jünger: frischer Riss, keine Pflöcke.');
      await A.sag('Ich bin zurück. In der Burg. Hinter der Bühne. Und offenbar bin ich ein Statist.');
      await A.sagt('gonsuke', 'RUHE hinter dem Schirm! Die Probe der fürstlichen Beerdigung beginnt! Trauernde: TRAUERN!');
      A.notiz('Ich bin in die Burgstadt zurückgekehrt – mitten in eine Probe für die Beerdigung des jetzigen Fürsten Tadamasa.');
      A.aufgabe();
    }
    if (A.G.act === 2 && A.erstmals('a2.buehne')) await FS.ACT2.buehneEnter(A);
  },
  hotspots: [
    { id: 'spalt', name: 'Spalt im Wandschirm', r: [158, 74, 12, 18], st: [140, 124, 'R'], when: function (S, G) { return G.act === 1 && !G.flags['a1.kampf']; },
      schau: function (A) { return peek(A); }, benutze: function (A) { return peek(A); } },
    { id: 'schirm', name: 'Wandschirm', r: [146, 42, 36, 78], st: [136, 124, 'R'], prio: -2, when: function (S, G) { return G.act === 1 && !G.flags['a1.kampf']; },
      schau: ['Ein Faltschirm mit Goldgrund, Kiefern und Wellen. Teuer, alt, und zwischen dem zweiten und dritten Blatt klafft ein Spalt.', 'Die Blätter hängen an Scharnieren. Wer das untere Ende verschiebt, dreht den ganzen Schirm.'],
      schiebe: 'Mit bloßen Händen? Der Schirm wiegt so viel wie ein Ochse und ist doppelt so empfindlich.', oeffne: 'Wenn ich jetzt um den Schirm herumgehe, stehe ich mitten in der Beerdigung. Ungünstig.' },
    { id: 'wagen', name: 'Requisitenwagen', r: function (S, G) { return [G.flags['a1.wagen'] ? 136 : 100, 80, 36, 40]; }, st: function (S, G) { return G.flags['a1.wagen'] ? [126, 126, 'R'] : [90, 126, 'R']; },
      schau: function (A) { return A.f('a1.wagen') ? A.sag('Der Wagen steht jetzt am Schirm. Das untere Scharnier hat sich gedreht.') : A.sag('Ein Requisitenwagen: Fächer, eine Lackkiste, ein Pappmond. Auf Rädern. Er steht einen Schritt vom Schirm entfernt.'); },
      schiebe: async function (A) { if (A.f('a1.wagen')) return A.sag('Weiter geht es nicht, sonst kippt der Schirm auf den Kanzler.'); if (!A.f('a1.probe1')) return A.sag('Warum sollte ich? Ich weiß noch nicht einmal, was ich sehen will.'); await A.pose('push', 300); A.sfx('holz'); A.set('a1.wagen'); A.refresh(); await A.wait(300); A.pose(null); await A.sag('Der Wagen stößt gegen das untere Scharnier. Die beiden linken Blätter drehen sich ein Stück.'); await A.sagt('suzu', 'Bist du wahnsinnig? Sugino-sama hat gesagt: Nie den Wagen an den Schirm!'); await A.sag('Sugino-sama ist gerade mit Weinen beschäftigt.'); A.aufgabe(); },
      nimm: 'Den ganzen Wagen? Mein Rücken hat schon in der Gegenwart protestiert.', ziehe: function (A) { return A.f('a1.wagen') ? A.sag('Er bleibt, wo er ist. Jetzt sehe ich, was ich sehen will.') : A.sag('Weiter weg vom Schirm bringt nichts.'); } },
    { id: 'kostueme', name: 'Kostümstange', r: [14, 26, 64, 50], st: [44, 124, 'B'], schau: ['Kostüme für das Trauerspiel. Weiß für die Toten, grau für die Trauernden, rosa für Suzu, weil Suzu rosa trägt.', 'Ein Kostüm hat einen eingenähten Bauch. Für die Rolle des Fürsten in der Parodie, vermute ich. Es ist verdächtig gut gepolstert.'] },
    { id: 'ritze', name: 'Dielenritze', r: [114, 128, 24, 8], st: [126, 136, 'B'], when: function (S, G) { return G.flags['a1.futterImSpalt'] && !G.flags['a1.futter']; },
      schau: 'Zwischen zwei Dielen steckt ein Fetzen Stoff. Nachtblau, mit etwas Goldenem darauf. Die Ritze ist schmal wie eine Ausrede.',
      nimm: async function (A) { await A.greif('tief'); await A.sag('Meine Finger sind für Schwertgriffe gemacht, nicht für Ritzen. Ich schiebe ihn nur tiefer hinein.'); },
      with: {
        staebchen: async function (A) { await A.greif('tief'); await A.wait(400); A.sfx('nimm'); A.set('a1.futter'); A.gib('futter'); A.neu(); await A.sag('Mit den Totenstäbchen. Behutsam, wie man es bei einem Fest nie tun dürfte. Er kommt heraus.'); await FS.ACT1.futterGefunden(A); },
        maske: 'Die Maske ist zu dick. Und sie sieht mich vorwurfsvoll an.', futter: 'Hab ich schon.'
      },
      wrong: async function (A, c) { await A.sag('Damit komme ich nicht in die Ritze. Ich brauche etwas Langes, Dünnes. Zwei davon wären noch besser.'); } },
    { id: 'klappe', name: 'Bodenklappe', r: [242, 110, 20, 10], st: [250, 126, 'B'], when: function (S, G) { return G.flags['a1.kampf'] || G.act >= 2; },
      schau: async function (A) { await A.sag('Eine Klappe im Bühnenboden, genau am Kopfende der Bahre. Die Ränder glänzen von frischem Öl.'); if (A.f('a1.sahKlappe')) await A.sag('Durch den Spalt habe ich gesehen, wie sie sich schloss. Von unten. Jemand hat den Fürsten nicht entführt, er hat ihn abgeholt.'); A.set('a1.klappeGesehen'); },
      oeffne: 'Von unten verriegelt. Wer immer darunter war, wollte nicht, dass man ihm folgt.', schiebe: 'Sie rührt sich nicht.' },
    { id: 'bahre', name: 'Bahre', r: [254, 98, 52, 16], st: [282, 126, 'B'], when: function (S, G) { return G.flags['a1.kampf'] || G.act >= 2; },
      schau: ['Die Bahre ist leer. Das Leintuch ist noch warm. Wer hier lag, ist nicht weit.', 'Am Kopfende hat jemand das Leintuch festgesteckt, damit es beim Hinausrutschen nicht verrutscht. Ein vorausschauender Fürst. Oder ein vorausschauender Entführer.'],
      benutze: 'Ich lege mich da nicht drauf. In dieser Burg verschwindet man davon.' },
    { id: 'altar', name: 'Totenaltar', r: [316, 86, 26, 18], st: [326, 126, 'B'], when: function (S, G) { return G.flags['a1.kampf'] || G.act >= 2; },
      schau: function (A) { return A.f('a1.staebchen') ? A.sag('Die Schale mit dem Totenreis. Ohne Stäbchen. Der Verstorbene muss jetzt mit den Fingern essen.') : A.sag('Eine Schale Totenreis, zwei Stäbchen senkrecht hineingesteckt, wie es sich für einen Verstorbenen gehört. Daneben Räucherwerk.'); },
      nimm: async function (A) { if (A.f('a1.staebchen')) return A.sag('Den Reis lasse ich. Auch Tote wollen essen, sagt meine Mutter.'); await A.greif('mittel'); A.set('a1.staebchen'); A.gib('staebchen'); A.neu(); await A.sag('Verzeiht, Tono. Ihr seid ohnehin gerade nicht hier.'); } },
    { id: 'ausgangL', name: 'Gang zur Garderobe', r: [0, 60, 10, 66], st: [10, 124, 'L'], schau: 'Der Gang hinter der Bühne.', exit: function (S, G) { return G.act >= 2 ? { to: 'karte' } : null; },
      canLeave: async function (A) { if (A.G.act === 1) { await A.sag('Erst muss ich wissen, was hier gespielt wird.'); return false; } return true; } },
    { id: 'ausgangR', name: 'Zum Burghof', r: [470, 60, 10, 80], st: [470, 128, 'R'], schau: 'Hinaus in den Burghof.', when: function (S, G) { return G.act >= 2 || G.flags['a1.kampf']; }, exit: function (S, G) { return G.act >= 2 ? { to: 'karte' } : null; },
      canLeave: async function (A) { if (A.G.act === 1) { await A.sag('Hier ist mein Faden. Ich gehe nicht, bevor ich ihn in der Hand habe.'); return false; } return true; } },
    { id: 'pinie', name: 'Gemalte Kiefer', r: [220, 14, 100, 80], st: null, bg: true, prio: -5, when: function (S, G) { return G.flags['a1.kampf'] || G.act >= 2; }, schau: 'Die alte Kiefer auf der Bühnenrückwand. Sie hat schon Göttern zugesehen. Heute sieht sie einem Kanzler zu.' }
  ],
  talk: {
    suzu: { rede: function (A) { return dlgSuzu1(A); }, with: { maske: 'Suzu: „Die gehört jetzt dir. Ich spiele mit meinem eigenen Gesicht, danke.“' } },
    kotaro: { rede: function (A) { return dlgKotaro1(A); }, with: { staebchen: async function (A) { await A.sagt('kotaro', 'Die Totenstäbchen! Das bringt Unglück!'); await A.sag('Mehr als heute?'); await A.sagt('kotaro', '… Nein, wahrscheinlich nicht.'); } } },
    sugino: { rede: function (A) { return dlgSugino1(A); } },
    tadamasa: { rede: async function (A) { await A.sag('Ich spreche nicht mit Leichen, die gleich aufstehen. Aus Prinzip.'); } , schau: 'Tadamasa-sama, der jetzige Fürst, jüngerer Bruder meines Herrn. Er liegt auf der Bahre und hat die Augen geschlossen. Ab und zu blinzelt er, um zu sehen, wer weint.' },
    gonsuke: { rede: function (A) { return dlgGonsuke1(A); } },
    matsuzo: { rede: function (A) { return dlgMatsuzo1(A); } }
  },
  check: async function (A) { if (A.G.act === 1 && A.f('a1.futter') && !A.f('a1.ende')) { A.set('a1.ende'); await FS.ACT1.aktEnde(A); } }
});
async function peek(A) {
  await A.pose('peek', 0);
  if (!A.f('a1.probe1')) {
    await A.nah('spalt1');
    return;
  }
  if (A.f('a1.wagen') && !A.f('a1.probe2')) { await A.nah('spalt2'); return; }
  if (!A.f('a1.probe2')) { A.pose(null); return A.sag('Durch den Spalt sehe ich wieder nur das Fußende der Bahre und den weinenden Kanzler. Das Kopfende bleibt hinter dem Rand des Schirmblatts.'); }
  A.pose(null);
}
// --- Nahansichten durch den Spalt
function paintSpalt(head) {
  return function (S, G) {
    const b = new Img(320, 144, F.k0);
    for (let y = 0; y < 144; y++) for (let x = 0; x < 320; x++) b.px(x, y, tex.planksV(x, y, R('c1 c2 c3 c4'), 14, 6));
    FS.pine(b, head ? 200 : 120, 100, 110, R('p0 p1 p2 p3 p4'), F.b2);
    for (let y = 100; y < 144; y++) for (let x = 0; x < 320; x++) b.px(x, y, tex.planksH(x, y, R('c0 c1 c2 c3 c4'), 6, 8));
    const off = head ? 140 : -40;
    // Bahre
    b.rect(60 + off, 96, 160, 18, F.b2); b.rect(60 + off, 90, 160, 8, F.w3); b.hl(60 + off, 219 + off, 89, F.w4);
    if (head) { b.rect(30, 116, 50, 14, G.flags['a1.probe2'] ? F.c4 : F.c2); b.hl(30, 79, 116, F.b1); b.hl(30, 79, 129, F.b1); if (G.flags['a1.probe2']) { b.px(54, 122, F.y5); b.px(56, 122, F.y5); } }
    // Rahmen: die Kanten der Schirmblätter
    for (let y = 0; y < 144; y++) for (let x = 0; x < 320; x++) { const e = Math.min(x, 319 - x); const f = head ? Math.min(x - 10, 319 - x) : Math.min(x - 60, 319 - x); if (f < 0 || e < 30 + Math.sin(y * 0.1) * 4) b.px(x, y, ramp(R('y0 y1 y2'), 0.5, x, y)); }
    FS.light(b, FS.lf.sum(FS.lf.circle(160, 60, 220, 150, 1.0), FS.lf.vignette(320, 144, 1.5)));
    sc.warm(b, FS.lf.circle(160, 60, 220, 150, 0.6));
    return b;
  };
}
FS.room({ id: 'spalt1', name: 'Blick durch den Spalt', noRen: true, noSave: true, camX: 0, paint: paintSpalt(false),
  npcs: function (S, G) { return [{ id: 'tadamasa', x: 190, y: 92, dir: 'R', pose: G.flags['a1.aufgesetzt'] ? 'sitBier' : 'lyingUp', scale: 1.8 }, { id: 'sugino', x: 90, y: 140, dir: 'R', pose: 'seiza', scale: 1.8 }]; },
  enter: async function (A) {
    if (A.f('a1.probe1')) return;
    await A.erz('Durch den Spalt: das Fußende der Bahre, zwei weiße Socken, Sugino-sama, der Kanzler, auf den Knien. Er weint. Laut. Professionell.');
    await A.npcGeste('sugino', 'dab', 2000);
    await A.erz('Eine Minute vergeht. Dann setzt sich der Tote auf.');
    A.set('a1.aufgesetzt'); A.refresh(); A.sfx('holz');
    await A.sagt('tadamasa', 'Ukon. Hör auf zu weinen.');
    await A.sagt('sugino', 'Tono, ich kann nicht anders, der Schmerz –');
    await A.sagt('tadamasa', 'Du hast bei meiner Hochzeit genauso geklungen.');
    await A.sagt('sugino', 'Da war der Schmerz auch echt, Tono.');
    await A.sagt('gonsuke', 'UND WEITER! Wer eine Maske hat: TRAUER!');
    A.nahZu(); await A.wait(500);
    await A.sag('Wer eine Maske hat. Das bin wohl ich. „Spiel einfach weiter.“');
    const k = await A.wahl([{ t: '(Tief verneigen und stumm bleiben.)', k: 'verneig' }, { t: '(Laut klagen, wie Sugino.)', k: 'klagen' }, { t: '(Die Maske aufsetzen und dramatisch die Arme heben.)', k: 'arme' }]);
    if (k === 'verneig') { await A.pose('bowDeep', 1400); await A.sagt('gonsuke', 'Gut! Ein Statist mit Würde! Endlich!'); }
    if (k === 'klagen') { await A.sag('Ooooh! Tono! Wie konntet Ihr nur!'); await A.sagt('tadamasa', 'Wer ist das? Der klingt ja noch falscher als mein Schwager.'); await A.sagt('suzu', '(flüsternd) Zu viel. Viel zu viel.'); }
    if (k === 'arme') { await A.pose('cheer', 1000); await A.sag('Ich hebe die Maske – und lasse sie. Nicht hier. Nicht, solange mich jemand sieht. Ich hebe nur die Arme.'); await A.sagt('suzu', '(flüsternd) Was soll das sein? Ein Kranich mit Zahnweh?'); }
    A.set('a1.probe1'); A.set('a1.haengeschirm'); A.refresh();
    await A.sagt('gonsuke', 'UMBAU! Hängeschirm runter! Zweiter Durchgang in Kürze!');
    A.sfx('holz'); await A.wait(400);
    await A.erz('Hinter dem Hängeschirm schabt etwas über Holz. Am Kopfende der Bahre.');
    await A.sag('Am Kopfende. Genau dort, wo ich durch den Spalt nichts sehe.');
    A.notiz('Erste Probe: Der Fürst setzt sich auf und beschwert sich über Suginos Weinen. Beim Umbau schabt etwas am Kopfende der Bahre. Durch den Spalt sehe ich nur das Fußende.');
    A.aufgabe();
  },
  hotspots: [{ id: 'fuss', name: 'Fußende der Bahre', r: [40, 86, 180, 30], schau: 'Das Fußende der Bahre. Mehr zeigt der Spalt nicht.' }]
});
FS.room({ id: 'spalt2', name: 'Blick durch den gedrehten Spalt', noRen: true, noSave: true, camX: 0, paint: paintSpalt(true),
  npcs: function (S, G) { return G.flags['a1.probe2'] ? [] : [{ id: 'tadamasa', x: 260, y: 92, dir: 'R', pose: 'lyingUp', scale: 1.8, hot: false }]; },
  enter: async function (A) {
    if (A.f('a1.probe2')) return;
    await A.erz('Jetzt zeigt der Spalt das Kopfende: das Kissen der Bahre und ein Stück Bühnenboden mit einer quadratischen Fuge.');
    await A.sagt('gonsuke', 'ZWEITER DURCHGANG! Hängeschirm HOCH!');
    A.sfx('gong'); A.set('a1.probe2'); A.set('a1.haengeschirm', false); A.refresh();
    await A.erz('Der Schirm hebt sich. Für einen Atemzug sehe ich, wie die Fuge im Boden sich schließt. Eine Hand zieht die Klappe von unten zu.');
    A.set('a1.sahKlappe');
    await A.erz('Die Bahre ist leer.');
    A.nahZu(); await A.wait(400);
    await FS.ACT1.leereBahre(A);
  },
  hotspots: [{ id: 'kopf', name: 'Kopfende', r: [20, 86, 120, 50], schau: 'Das Kopfende der Bahre. Und eine Fuge im Bühnenboden.' }]
});
FS.ACT1.leereBahre = async function (A) {
  A.sfx('raunen'); A.musik('nacht');
  await A.sagt('sugino', 'Der Fürst! Wo ist der Fürst?');
  await A.sagt('matsuzo', 'Ich hab ihn gesehen! Er ist aufgestanden und hinten raus! Ich schwör’s bei meiner Lampe!');
  await A.sagt('gonsuke', 'Niemand verlässt die Bühne! Das ist ein Befehl! Ich glaube, das darf ich befehlen!');
  // Der Maskierte greift nach dem Pagen
  const m = A.npcNeu('maskiert', { cast: 'maskiert', x: -10, y: 128, dir: 'R', hot: false });
  await A.npcGeh('maskiert', 26, 128, true);
  await A.sagt('kotaro', 'He! Lass mich los!');
  await A.sagt('maskiert', '(leise) Komm mit, sonst holen sie dich.');
  await A.blick(A.ren.x < 30 ? 'R' : 'L');
  await A.sag('Lass den Jungen los.');
  await A.geste('hilt', 700);
  await A.kampf('k1');
  A.npcWeg('maskiert');
  A.set('a1.kampf'); A.set('a1.futterImSpalt'); A.refresh();
  A.platz(96, 128, 'L');
  await A.sagt('kotaro', 'Er … er ist weg. Durch den Gang. Du hast ihn verjagt!');
  await A.sag('Etwas ist ihm abgerissen, als ich seinen Ärmel getroffen habe. Es ist zwischen die Dielen gefallen.');
  A.notiz('Zweite Probe: Die Bahre ist leer. Durch den Spalt sah ich eine Bodenklappe am Kopfende, die sich von unten schloss. Ein Maskierter wollte Kotarō mitnehmen. Im Kampf riss ihm ein Stück Ärmelfutter ab.');
  A.aufgabe();
};
FS.ACT1.futterGefunden = async function (A) {
  await A.sag('Nachtblaue Seide. Gestickt: ein goldener Mond über drei Wellen.');
  await A.sag('Das Abzeichen meiner alten Wache. Wir trugen es innen im Ärmel, am Herzen.');
  await A.sag('Wer immer den Jungen holen wollte, trug das Zeichen meines Herrn.');
};
FS.ACT1.aktEnde = async function (A) {
  await A.sagt('sugino', 'Hört mich an! Der Fürst hat sich zurückgezogen. Er bereitet sich auf seinen Tod vor, wie es in seiner Familie Brauch ist. Die Trauerzeit beginnt heute. Die Speicher bleiben versiegelt.');
  await A.sagt('suzu', 'In seiner Familie ist es Brauch, durch den Boden zu verschwinden? Das wusste ich nicht.');
  await A.sag('Das wusste niemand. Weil es nicht stimmt.');
  await A.sagt('suzu', 'Du bist kein Statist. Statisten ziehen kein Schwert, das schärfer ist als ihre Ausrede. Wer bist du?');
  await A.sag('Ren. Früher Wächter am Flusstor.');
  await A.sagt('suzu', 'DER Ren? Der Feigling vom Tor?');
  await A.sagt('suzu', 'Dann bist du der mutigste Feigling, den ich kenne. Komm in meine Garderobe, wenn du jemanden brauchst, der lügen kann. Ich bin Suzu.');
  A.herz('suzu', 1);
  A.set('a1.fertig');
  await A.karte('Ende des ersten Aktes', 'Ein Fürst ist verschwunden. Ein Zeuge schwört, er sei selbst gegangen.\nUnd in Rens Hand liegt das Zeichen seines alten Herrn.', 4500);
  await A.akt(2);
};
async function dlgSuzu1(A) {
  for (;;) {
    const k = await A.wahl([
      { t: 'Was wird hier gespielt?', k: 'was' },
      { t: 'Woher hast du diese Maske?', k: 'maske' },
      { t: 'Spielst du auch mit?', k: 'du' },
      { t: 'Du hast eine Stimme, die man nicht vergisst.', k: 'flirt', heart: 1, when: !A.f('a1.suzuFlirt') },
      { t: 'Schon gut.', k: 'ende' }
    ]);
    if (k === 'ende') return;
    if (k === 'was') { await A.sagt('suzu', 'Die Beerdigung des Fürsten. Seine eigene. Er will sehen, wer um ihn weint. Und wie schön.'); await A.sagt('suzu', 'Der Kanzler hat ihm die Idee eingeredet. Seitdem probt der Hof. Dreimal die Woche ist hier jemand tot.'); }
    if (k === 'maske') { await A.sagt('suzu', 'Aus der Requisitenkiste. Sie gehörte dem alten Fürsten. Man hat sie nach der Flut aus dem Wasser gefischt. Seitdem spielt sie die Trauer. Sehr überzeugend, finde ich.'); A.notiz('Suzu: Die Maske gehörte dem alten Fürsten. Man fand sie nach der Flut im Wasser.'); }
    if (k === 'du') { await A.sagt('suzu', 'Ich? Ich darf nicht. Ich habe den Fürsten vor seinem eigenen Hof nachgemacht. Jetzt bin ich verbannt – hinter den Schirm.'); await A.npcGeste('suzu', 'pose', 1200); await A.sagt('suzu', '„Schwager! Mein Profil! Von links bin ich unsterblich!“ So etwa. Es war ein großer Erfolg. Kurz.'); }
    if (k === 'flirt') { A.set('a1.suzuFlirt'); await A.sagt('suzu', 'Ach? Und du hast ein Gesicht, das man hinter einer Maske verstecken sollte. Das ist ein Kompliment. Masken sind teuer.'); A.herz('suzu', 1); }
  }
}
async function dlgKotaro1(A) {
  if (A.f('a1.kampf') && !A.f('a1.futter')) {
    const k = await A.wahl([{ t: 'Alles in Ordnung, Kleiner?', k: 'ok' }, { t: 'Kannst du mir etwas aus der Ritze holen? Du hast dünnere Finger.', k: 'ritze' }, { t: 'Was hast du gesehen?', k: 'gesehen' }]);
    if (k === 'ok') { await A.sagt('kotaro', 'Ich hab nicht geweint. Das war Staub. Der Mann hat nach Pferd gerochen. Und nach Wachstube.'); }
    if (k === 'gesehen') { await A.sagt('kotaro', 'Beim Umbau hab ich unter die Bühne geguckt. Da waren Männer. Einer hat mich gesehen. Deshalb wollte der Maskierte mich holen, glaube ich.'); await A.sagt('kotaro', 'Aber er hat gesagt, sonst holen „sie“ mich. Wer ist „sie“?'); A.notiz('Kotarō hat beim Umbau Männer unter der Bühne gesehen. Der Maskierte sagte: „Komm mit, sonst holen sie dich.“'); }
    if (k === 'ritze') { await A.sagt('kotaro', 'Für den, der mich gerettet hat? Klar!'); await A.npcGeh('kotaro', 128, 136); await A.npcPose('kotaro', 'reachLow', 700); A.sfx('nimm'); A.set('a1.futter'); A.gib('futter'); A.neu(); await A.npcPose('kotaro', null); await A.sagt('kotaro', 'Hier. Ist das Gold? Bin ich jetzt reich?'); await A.sag('Nein. Aber du hast mir mehr gegeben als Gold.'); await FS.ACT1.futterGefunden(A); if (A.room.check) await A.room.check(A); }
    return;
  }
  for (;;) {
    const k = await A.wahl([
      { t: 'Wer bist du?', k: 'wer' },
      { t: 'Was sieht man von wo aus auf die Bahre?', k: 'sicht', when: !A.f('a1.sicht') },
      { t: 'Kann man den Schirm drehen?', k: 'drehen', when: A.f('a1.probe1') && A.f('a1.sicht') },
      { t: 'Was hast du beim Umbau gesehen?', k: 'umbau', when: A.f('a1.probe1') },
      { t: 'Lauf nicht weg.', k: 'ende' }
    ]);
    if (k === 'ende') return;
    if (k === 'wer') { await A.sagt('kotaro', 'Kotarō! Page des Fürsten. Ich trage seine Sandalen. Heute trage ich gar nichts, weil er tot ist. Übungsweise.'); }
    if (k === 'sicht') { A.set('a1.sicht'); await A.sagt('kotaro', 'Das weiß ich genau, ich hab die Kissen gelegt! Vom Spalt sieht man nur die Füße. Von Platz eins im Zuschauerraum nur den Ärmel, weil der Schirm davor steht. Von Platz drei sieht man den Kopf.'); A.notiz('Kotarō: Vom Spalt sieht man nur das Fußende. Von Zuschauerplatz 1 nur den Ärmel des Fürsten, von Platz 3 den Kopf.'); }
    if (k === 'drehen') { await A.sagt('kotaro', 'Der Schirm hängt an Scharnieren. Sugino-sama sagt: Nie den Wagen an den Schirm, sonst dreht sich alles. Er sagt das immer zweimal. Dann wird er rot.'); }
    if (k === 'umbau') { await A.sagt('kotaro', 'Ich durfte nicht gucken. Der Kanzler hat dem Fürsten den Prunkmantel abgenommen. „Damit er nicht knittert.“ Dann kam der Hängeschirm runter.'); A.notiz('Kotarō: Beim Umbau nahm Sugino dem Fürsten den Prunkmantel ab, „damit er nicht knittert“.'); }
  }
}
async function dlgSugino1(A) {
  if (!A.f('a1.probe2')) return A.sag('Durch einen Wandschirm hindurch rede ich nicht mit einem weinenden Kanzler. Auch nicht ohne Wandschirm.');
  await A.sagt('sugino', 'Du da! Statist! Hast du etwas gesehen?');
  const k = await A.wahl([{ t: 'Eine Klappe im Boden.', k: 'klappe' }, { t: 'Nichts. Ich bin nur ein Statist.', k: 'nichts' }]);
  if (k === 'klappe') { await A.sagt('sugino', 'Eine Klappe? Für Geister, für den Auftritt der Ahnen. Uralt. Seit Jahren verriegelt.'); await A.sag('Und frisch geölt.'); await A.sagt('sugino', '… Wer bist du überhaupt?'); await A.npcGeste('sugino', 'dab', 900); }
  else { await A.sagt('sugino', 'Gut. Statisten sehen nichts. Dafür bezahlen wir sie.'); }
}
async function dlgGonsuke1(A) {
  if (!A.f('a1.probe2')) { await A.sagt('gonsuke', 'Hinter den Schirm! Hinter den Schirm! Ein Statist vor dem Schirm ist ein Zuschauer, und Zuschauer haben wir genug!'); return; }
  await A.sagt('gonsuke', 'Ich bin Gonsuke, Herold des Hofes und heute Spielleiter. Ich habe noch nie einen Fürsten verloren. Wie macht man das wieder rückgängig?');
  await A.sag('Man findet ihn.');
  await A.sagt('gonsuke', 'Ah. Ja. Das klingt nach Arbeit.');
}
async function dlgMatsuzo1(A) {
  if (!A.f('a1.probe2')) { await A.sagt('matsuzo', 'Pst! Ich bin nur der Lampenwärter. Ich sitze auf Platz eins, damit ich die Lampen erreiche.'); return; }
  await A.sagt('matsuzo', 'Ich hab’s gesehen. Der Fürst ist von der Bahre gestiegen und hinten raus. Den Ärmel, die Stickerei, die Kraniche – ich kenne den Mantel, ich hab ihn tausendmal angeleuchtet.');
  await A.sag('Sein Gesicht auch?');
  await A.sagt('matsuzo', 'Das Gesicht … Der Schirm stand davor. Aber der Ärmel! Ich schwöre bei meiner Lampe!');
  A.notiz('Matsuzō (Platz 1) schwört, der Fürst sei selbst gegangen. Gesehen hat er nur den Ärmel mit den Kranichen.');
}

// ================================================================== Akt-Definition, Aufgaben, Tipps
FS.act(1, { title: 'Die leere Bahre', haiku: 'Regen auf dem Tor –\neine Maske treibt im Fluss,\nniemand sieht ihr nach.', room: 'laden', entry: null,
  begin: async function (A) { } });
FS.tasks([
  { act: 1, text: 'Die Maske im Laden untersuchen.', done: function (G) { return G.flags['p0.geloest']; } },
  { act: 1, text: 'Herausfinden, was die Maske tut.', when: function (G) { return G.flags['p0.geloest']; }, done: function (G) { return G.flags['p0.gereist']; } },
  { act: 1, text: 'Die Probe beobachten.', when: function (G) { return G.flags['p0.gereist']; }, done: function (G) { return G.flags['a1.probe1']; } },
  { act: 1, text: 'Beim zweiten Durchgang das Kopfende der Bahre im Blick haben.', when: function (G) { return G.flags['a1.probe1']; }, done: function (G) { return G.flags['a1.probe2']; } },
  { act: 1, text: 'Das Stück Stoff aus der Dielenritze holen.', when: function (G) { return G.flags['a1.kampf']; }, done: function (G) { return G.flags['a1.futter']; } }
]);
FS.hints([
  { act: 1, id: 'h0a', title: 'Die Maske', when: function (G) { return !G.flags['p0.geloest']; }, done: function (G) { return G.flags['p0.geloest']; }, steps: ['Tada-san hat die Maske auf den Tresen gelegt. Nimm sie und sieh sie dir genau an.', 'Die drei Pflöcke auf der Innenseite lassen sich drehen. Die Hängerolle an der Wand verrät die Reihenfolge – aber wie liest man sie?', 'Von rechts nach links: rechter Pflock Welle, mittlerer Mond, linker Kiefer.'] },
  { act: 1, id: 'h0b', title: 'Was die Maske tut', when: function (G) { return G.flags['p0.geloest'] && !G.flags['p0.gereist']; }, steps: ['Tada-san sagt über die Maske etwas, das er „man sagt“ nennt. Probier aus, ob es stimmt.', 'Setz die Maske auf, während er zusieht (Maske im Inventar: Benutzen). Danach geht er Tee holen.', 'Wenn Tada-san im Hinterzimmer ist, benutze die Maske noch einmal.'] },
  { act: 1, id: 'h1a', title: 'Die erste Probe', when: function (G) { return G.flags['p0.gereist'] && !G.flags['a1.probe1']; }, steps: ['Was auf der Bühne geschieht, sieht man von hier aus nicht. Gibt es einen Weg hindurch?', 'Zwischen den Blättern des Wandschirms ist ein Spalt.', 'Schau durch den Spalt im Wandschirm.'] },
  { act: 1, id: 'h1b', title: 'Das Kopfende', when: function (G) { return G.flags['a1.probe1'] && !G.flags['a1.probe2']; }, steps: ['Vom Spalt aus siehst du nur das Fußende. Kotarō weiß, wer was sieht – und etwas über den Schirm.', 'Der Schirm hängt an Scharnieren. Etwas Schweres, das gegen das untere Scharnier stößt, dreht ihn.', 'Schiebe den Requisitenwagen gegen den Schirm, dann schau wieder durch den Spalt.'] },
  { act: 1, id: 'h1c', title: 'Der Stoff in der Ritze', when: function (G) { return G.flags['a1.kampf'] && !G.flags['a1.futter']; }, steps: ['Deine Finger sind zu dick. Du brauchst etwas Langes und Dünnes – oder jemanden mit dünneren Fingern.', 'Auf dem Totenaltar stecken zwei Stäbchen im Reis. Oder frag Kotarō.', 'Nimm die Totenstäbchen vom Altar und benutze sie an der Dielenritze. Oder bitte Kotarō, es herauszuholen.'] }
]);
})(FS);
