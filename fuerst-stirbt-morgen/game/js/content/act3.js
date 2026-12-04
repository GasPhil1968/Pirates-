/* act3.js — AKT III „Der falsche Sieger“: Herausforderung, privater Moment, Schreibstube (Siegesgedicht, Kassenbuch,
   Spielverbot), Herold, Duell, Daigos Absicht, Suzus Verbeugung; dazu die gemeinsame Nachtszene und der Aktwechsel. */
(function (FS) {
'use strict';
const F = FS.F, T = FS.T, R = FS.R, Img = FS.Img, ramp = FS.ramp, hash = FS.hash, bayer = FS.bayer, sc = FS.sc, tex = FS.tex;
const ACT3 = FS.ACT3 = {};

// ================================================================== Aktwechsel nach jeder Handlung prüfen
FS.afterAction = async function (A) {
  if (!A.room) return;
  const G = A.G, f = G.flags;
  if (G.act === 2 && FS.ACT2.fertig(G) && !f['a2.ende']) { f['a2.ende'] = true; await ACT3.aktEnde2(A); return; }
  if (FS.ACT4 && FS.ACT4.after) await FS.ACT4.after(A);
  if (FS.ACT5 && FS.ACT5.after) await FS.ACT5.after(A);
};
ACT3.aktEnde2 = async function (A) {
  await A.wait(300);
  await A.erz('Am Abend. Der Herold geht durch die Stadt und ruft es an jeder Ecke aus.');
  await A.sagt('gonsuke', '„Der Hauptmann der Torwache, Sōma Daigo, fordert den Deserteur Hayami Ren zum Zweikampf vor dem versammelten Hof! Morgen, zur Stunde der Schlange!“', { pos: null, narr: false, name: 'Herold Gonsuke' });
  await A.sag('Daigo. Natürlich Daigo.');
  await A.karte('Ende des zweiten Aktes', 'Der Reis geht an Tote, und eine Witwe trägt eine Laterne.\nDie Maske ist ganz. Und morgen kreuzt Ren die Klinge mit seinem Bruder.', 4500);
  await A.akt(3);
};

// ================================================================== Intime Szene (Nähe, Licht, Ausblende)
const LOOK = { kiri: { room: 'w', lamp: [70, 40] }, suzu: { room: 'q', lamp: [210, 36] }, ayame: { room: 'v', lamp: [160, 30] }, kaede: { room: 'g', lamp: [90, 44] } };
FS.drawNacht = function (who, phase) {
  return function (fb, t) {
    const L = LOOK[who] || LOOK.kiri, k = Math.min(1, t / 6);
    const Rr = R({ w: 'k0 b0 b1 b2 o1 o2', q: 'k0 q0 q1 r2 o1 o2', v: 'k0 n0 v0 v1 o1 o2', g: 'k0 b0 g0 g1 o1 o2' }[L.room]);
    const lamp = phase === 'aus' ? Math.max(0, 1 - t / 3) : 1;
    for (let y = 0; y < 144; y++) for (let x = 0; x < 320; x++) fb.px(x, y, ramp(Rr, 0.15 + lamp * Math.max(0, 0.75 - Math.hypot(x - 160, (y - 70) * 1.3) / 200), x, y));
    // Papierschiebetür im Hintergrund, Schatten darauf
    for (let x = 60; x < 260; x += 20) fb.vl(x, 10, 110, ramp(Rr, 0.35 * lamp + 0.05, x, 10));
    for (let y = 30; y < 110; y += 26) fb.hl(60, 259, y, ramp(Rr, 0.3 * lamp + 0.05, 60, y));
    // zwei Figuren, nah, im Lampenlicht – ohne Schwerter, die Stirn fast aneinander
    const lut = FS.stepLut(lamp > 0.3 ? -1 : -4), k2 = Math.min(1, t / 3);
    const rc = Object.assign({}, FS.CAST.ren, { extras: [] }), hc = FS.CAST[who];
    const lean = FS.P({ lean: 0.12 * k2, head: 0.18 * k2, aF: [0.9 + 0.5 * k2, 1.2], aB: [0.6 + 0.6 * k2, 1.4] });
    const ren = FS.drawFigure(rc, lean, 'R', 1.9, t);
    const her = FS.drawFigure(hc, FS.P({ lean: 0.1 * k2, head: 0.25 * k2, aF: [1.0 + 0.6 * k2, 1.5], aB: [0.4 + 0.5 * k2, 1.6] }), 'R', 1.9 * 56 / hc.H * (hc.H / 56), t);
    const gap = 30 - Math.min(16, t * 5);
    fb.blit(ren.img, 160 - gap - ren.ox, 140 - ren.oy, false, lut);
    fb.blit(her.img, 160 + gap - (her.img.w - her.ox), 140 - her.oy, true, lut);
    sc.warm(fb, FS.lf.circle(L.lamp[0], L.lamp[1] + 10, 200, 160, 0.5 * lamp));
    // Lampe
    fb.rect(L.lamp[0] - 4, L.lamp[1], 8, 12, lamp > 0.1 ? F.o4 : F.k2); if (lamp > 0.1) FS.glow(fb, L.lamp[0], L.lamp[1] + 6, 30 * lamp, t, 1.2 * lamp, 144);
    if (phase === 'aus' && lamp < 0.1) for (let i = 0; i < 6; i++) { const y = L.lamp[1] - (t - 3) * 8 - i * 4; fb.px(L.lamp[0] + Math.round(Math.sin(t * 3 + i) * 2), Math.round(y), F.g1); }
  };
};
FS.nacht = async function (A, who, lines) {
  A.G.night[who] = true; A.herz(who, 2);
  if (!A.intim()) { await A.blende(1, 600); await A.karte('', lines.kurz || 'Die Lampe erlischt. Was in dieser Nacht geschieht, bleibt zwischen den beiden.', 3200); await A.blende(0, 600); return; }
  await A.moment(FS.drawNacht(who), async function (B) { for (let i = 0; i < lines.nah.length; i++) { const l = lines.nah[i]; if (l[0] === '#') await B.erz(l[1]); else if (l[0] === 'ren') await B.sag(l[1], { pos: [0.4, 0.2] }); else await B.sagt(l[0], l[1], { pos: [0.6, 0.2] }); } });
  await A.moment(FS.drawNacht(who, 'aus'), async function (B) { await B.wait(3600); });
  if (lines.morgen) await A.karte('', lines.morgen, 3600);
};

// ================================================================== SCHREIBSTUBE (Bunzō, Herold)
FS.room({
  id: 'schreibstube', name: 'Schreibstube des Kanzlers', width: 320, floor: 'holz', music: 'werkstatt', amb: 'innen', start: [40, 126, 'R'], entries: { plan: [30, 128, 'R'] },
  walk: [[[16, 112], [304, 112], [304, 140], [16, 140]]], blocked: function () { return [[120, 106, 70, 10]]; }, scale: function (y) { return 0.95 + (y - 112) * 0.003; },
  paint: function (S, G) {
    const b = new Img(320, 144, F.k0);
    for (let y = 0; y < 106; y++) for (let x = 0; x < 320; x++) b.px(x, y, tex.plaster(x, y, R('w0 w1 w2 w3'), 0.52));
    sc.beam(b, 0, 320, 0, 6); [0, 110, 220, 314].forEach(function (x) { sc.pillar(b, x, 0, 106, 6); });
    // Regale voller Rollen
    for (let s = 0; s < 4; s++) { b.rect(226, 16 + s * 18, 84, 2, F.b3); for (let i = 0; i < 10; i++) { b.ellipse(232 + i * 8, 12 + s * 18, 3, 3, F.w3); b.px(232 + i * 8, 12 + s * 18, F.r3); } }
    // niedriges Pult mit Papieren, Kröte als Briefbeschwerer
    b.rect(120, 96, 70, 10, F.b2); b.hl(118, 191, 95, F.b4); b.rect(130, 90, 20, 6, F.w4); b.rect(154, 91, 16, 5, F.w3); b.rect(176, 92, 6, 4, F.k1);
    if (!G.flags['a3.verbot']) { b.ellipse(150, 90, 4, 3, F.p2); b.px(148, 88, F.y4); b.px(152, 88, F.y4); }
    if (!G.flags['a3.gedicht']) { b.rect(160, 89, 12, 4, F.w4); b.rect(160, 89, 1, 4, F.r3); b.rect(171, 89, 1, 4, F.r3); }
    // Kleiderständer mit Herolds-Überwurf
    b.vl(70, 40, 104, F.b2); b.hl(56, 84, 42, F.b3); b.poly([[56, 43], [84, 43], [88, 90], [52, 90]], function (x, y) { return ramp(R('o1 o2 o3 o4'), 0.6 - (x - 56) / 60, x, y); }); b.rect(80, 60, 6, 12, F.o2);
    // Fenster zum Hof
    b.rect(14, 20, 30, 40, F.b2); for (let y = 22; y < 58; y++) for (let x = 16; x < 42; x++) b.px(x, y, ramp(R('t4 t5 t6 w4'), 0.4 + (58 - y) / 60, x, y)); b.vl(29, 22, 57, F.b3);
    sc.boards(b, 0, 320, 106, 144, 'b1 b2 b3 b4', 160);
    FS.light(b, FS.lf.sum(FS.lf.circle(30, 50, 120, 90, 1.2), FS.lf.vignette(320, 144, 1.3)));
    return b;
  },
  anim: function (fb, v) { const k = (Math.sin(v.t * 1.3) + 1) / 2; fb.poly([[130, 89], [149, 89 - Math.round(k * 3)], [149, 93], [130, 93]], F.w4); if (Math.sin(v.t * 0.7) > 0.97) { fb.px(140, 94, F.k1); } },
  npcs: function (S, G) { const l = []; if (G.act === 3 && !G.flags['a3.duell']) { l.push({ id: 'bunzo', x: 154, y: 122, dir: 'R', pose: 'seiza' }); if (!G.flags['a3.heroldWeg']) l.push({ id: 'gonsuke', x: 250, y: 126, dir: 'L' }); } if (G.act === 3 && G.flags['a3.duell']) l.push({ id: 'bunzo', x: 154, y: 122, dir: 'R', pose: 'seiza' }); if (G.act === 3 && G.flags['a3.suzuHilft'] && !G.flags['a3.duell']) l.push({ id: 'suzu', x: 34, y: 120, dir: 'R', hot: true }); return l; },
  enter: async function (A) { if (A.G.act === 3 && A.erstmals('a3.schreib')) { await A.erz('Bunzō schreibt. Der Herold Gonsuke steht in der Ecke und macht Stimmübungen. „Ma-me-mi-mo-MU!“'); await A.sagt('gonsuke', 'Der Deserteur! Kommst du, um dir anzuhören, wie ich deinen Fall ankündige? Ich habe eine sehr tragische Stimme heute.'); } },
  hotspots: [
    FS.ZUM_PLAN(0, 60, 14, 70, [18, 128, 'L']),
    { id: 'pult', name: 'Pult', r: [118, 86, 74, 20], st: [196, 126, 'L'], schau: 'Bunzōs Pult: frische Bögen, ein Tuschstein, eine Kröte aus grüner Jade als Briefbeschwerer, ein Kassenbuch.' },
    { id: 'kassenbuch', name: 'Kassenbuch', r: [174, 88, 10, 8], st: [196, 126, 'L'], schau: async function (A) { if (!A.f('a3.duell') && !A.f('a3.heroldWeg')) return A.sagt('bunzo', 'Das Kassenbuch ist geheim! Wenigstens bis zum Mittag!'); await A.doku('Kassenbuch der Schreibstube (Auszug)', 'Gedicht für den Zweikampf, eine Fassung – „auf den Sieg des Hayami Ren“.\nBezahlt von: Sōma Daigo, Hauptmann der Torwache. Zwei Silberstücke.\n\nRede für den Herold – „auf den Sieg des Sōma“ – im Auftrag des Kanzlers. Unbezahlt.'); A.set('a3.kassenbuch'); await A.sag('Daigo hat ein Gedicht auf meinen Sieg bezahlt. Vor dem Kampf. Ein Mann, der gewinnen will, kauft keine Verse für den Gegner.'); A.notiz('Kassenbuch: Daigo hat vor dem Duell ein Siegesgedicht auf MICH bezahlt.'); if (A.f('a3.duell')) A.set('a3.absicht'); A.aufgabe(); } },
    { id: 'gedichtHot', name: 'Gedicht auf dem Pult', r: [158, 86, 16, 8], st: [196, 126, 'L'], when: function (S, G) { return !G.flags['a3.gedicht']; }, schau: 'Ein Bogen mit roten Rändern. Darauf ein Gedicht, die Tusche noch frisch. Ich lese meinen Namen.',
      nimm: async function (A) { if (!A.f('a3.heroldWeg')) { await A.sagt('bunzo', 'Nicht anfassen! Das ist für später! Für nach dem … ich meine, für einen Fall, der eintreten könnte!'); return; } await A.greif('mittel'); A.set('a3.gedicht'); A.gib('gedicht'); A.neu(); await A.sagt('bunzo', 'Das … das gehört dem Herold. Oder dem Sieger. Wer von euch auch immer … ach, nehmt es. Ich schreibe heute ohnehin alles zweimal.'); } },
    { id: 'kroete', name: 'Jadekröte', r: [144, 84, 12, 8], st: [196, 126, 'L'], when: function (S, G) { return !G.flags['a3.verbot']; }, schau: 'Eine Kröte aus Jade. Darunter ein Bogen mit dem Siegel des Kanzlers. Ich lese „Suzu“ und „untersagt“.',
      nimm: async function (A) { if (!A.f('a3.heroldWeg') && !A.f('a3.duell')) { await A.sagt('gonsuke', 'Was machst du am Pult des Kanzleramts? … Das Verbot der Schauspielerin? Nimm es ruhig. Ich fand die Parodie großartig. Sag es nicht dem Kanzler. Und sag es nicht meiner Stimme, sie ist loyal.'); } await A.greif('mittel'); A.set('a3.verbot'); A.gib('spielverbot'); A.neu(); await A.sag('Das Original des Spielverbots. Wenn es verschwindet, erlischt das Verbot. Steht drauf.'); } },
    { id: 'ueberwurf', name: 'Überwurf des Herolds', r: [52, 40, 38, 52], st: [80, 126, 'L'], schau: function (A) { return A.f('a3.getauscht') ? A.sag('Im Ärmel steckt jetzt mein Gedicht. Der Herold wird es mit seiner tragischen Stimme lesen.') : A.sag('Der orange Überwurf des Herolds. Im Ärmel steckt eine Rolle mit dem Siegel des Kanzlers: die Rede für nach dem Duell.'); },
      nimm: async function (A) { if (!A.f('a3.heroldWeg')) return A.sagt('gonsuke', 'Mein Überwurf! Den trage ich zu offiziellen Anlässen und zu sehr offiziellen Anlässen. Finger weg.'); await A.sag('Die Rolle im Ärmel ist die Rede des Kanzlers. Ich könnte sie austauschen. Mit etwas anderem, das gereimt ist.'); },
      with: { gedicht: async function (A) { if (!A.f('a3.heroldWeg')) return A.sagt('gonsuke', 'Was machst du an meinem Ärmel? Weg da!'); await A.greif('mittel'); A.weg('gedicht'); A.set('a3.getauscht'); await A.sag('Ich tausche die Rollen. Suginos Rede wandert in meinen Gürtel, mein Gedicht in Gonsukes Ärmel.'); A.notiz('Ich habe dem Herold das Siegesgedicht in den Ärmel gesteckt.'); A.aufgabe(); } } },
    { id: 'fenster', name: 'Fenster zum Hof', r: [12, 18, 34, 44], st: [40, 126, 'L'], schau: 'Draußen der Hof. Wenn jemand dort ruft, hört man es hier wie in einem Tempel.',
      benutze: async function (A) { if (!A.f('a3.suzuHilft')) return A.sag('Hinausrufen? Mit meiner Stimme kommt der Herold nicht. Mit der des Kanzlers schon.'); if (A.f('a3.heroldWeg')) return A.sag('Der Herold ist schon draußen.'); return ACT3.heroldWeg(A); } }
  ],
  talk: {
    bunzo: { rede: function (A) { return dlgBunzo3(A); } },
    gonsuke: { rede: function (A) { return dlgGonsuke3(A); } },
    suzu: { rede: async function (A) { if (A.f('a3.heroldWeg')) return A.sagt('suzu', 'Ich war großartig. Sag es.'); const k = await A.wahl([{ t: 'Jetzt. Mach den Kanzler.', k: 'jetzt' }, { t: 'Noch nicht.', k: 'nein' }]); if (k === 'jetzt') await ACT3.heroldWeg(A); } }
  }
});
ACT3.heroldWeg = async function (A) {
  await A.npcGeste('suzu', 'fanFlip', 600);
  await A.sagt('suzu', '„GONSUKE! Zu mir! Sofort! Und bring deine tragische Stimme mit!“', { color: '#a9d4a0', name: 'eine Stimme wie Sugino' });
  await A.sagt('gonsuke', 'Sugino-sama! Ich komme, Sugino-sama!');
  await A.npcGeh('gonsuke', -20, 126, true); A.npcWeg('gonsuke'); A.set('a3.heroldWeg');
  await A.sagt('suzu', 'Er wird dreimal um den Hof rennen, bevor er merkt, dass der Kanzler gar nicht da ist. Du hast Zeit für eine Tasse Tee. Oder für ein Verbrechen.');
  await A.npcGeste('bunzo', 'wipe', 600);
};
async function dlgBunzo3(A) {
  for (;;) {
    const k = await A.wahl([
      { t: 'Was schreibst du da?', k: 'was' },
      { t: 'Du schreibst Gedichte für einen Kampf, der noch nicht stattgefunden hat?', k: 'gedicht', when: !A.f('a3.duell') },
      { t: 'Wer hat das Gedicht auf mich bezahlt?', k: 'wer', when: A.f('a3.duell') && !A.f('a3.absicht') },
      { t: 'Du hast die Lieferzettel geschrieben. Ich weiß es.', k: 'zettel', when: A.f('a2.bestellung') },
      { t: 'Bis später.', k: 'ende' }
    ]);
    if (k === 'ende') return;
    if (k === 'was') await A.sagt('bunzo', 'Eine Ankündigung, eine Liste, eine Entschuldigung, ein Nachruf. Am Hof weiß man nie, was man zuerst braucht.');
    if (k === 'gedicht') { await A.sagt('bunzo', 'Das ist üblich! Bei jedem Zweikampf schreibe ich zwei. Eins für jeden. Das andere verbrenne ich hinterher.'); await A.sagt('bunzo', 'Heute habe ich nur eins geschrieben. Das macht mich nervös. Ich bin ein Mann der zwei Fassungen.'); A.notiz('Bunzō hat für das Duell nur EIN Siegesgedicht geschrieben.'); }
    if (k === 'wer') { await A.sagt('bunzo', 'Der Hauptmann. Sōma. Er kam gestern Abend, legte zwei Silberstücke hin und sagte: „Auf Hayami Ren. Und schreib es schön.“'); A.set('a3.kassenbuch'); A.set('a3.absicht'); A.notiz('Bunzō: Daigo hat das Gedicht auf meinen Sieg bezahlt („Und schreib es schön.“).'); A.aufgabe(); }
    if (k === 'zettel') { await A.sagt('bunzo', 'Ich … ich schreibe, was man mir diktiert! Ich bin eine Hand! Hände haben kein Gewissen! Sagt der Kanzler.'); await A.sag('Und was sagst du?'); await A.sagt('bunzo', '… Ich sage, meine Hand zittert seit drei Monaten. Das muss etwas bedeuten.'); A.set('a3.bunzoWackelt'); A.notiz('Bunzō gibt zu, die Zettel auf Diktat geschrieben zu haben. Sein Gewissen wackelt – ein möglicher Zeuge.'); }
  }
}
async function dlgGonsuke3(A) {
  const k = await A.wahl([{ t: 'Was wirst du nach dem Duell verkünden?', k: 'was' }, { t: 'Deine Stimme ist wirklich beeindruckend.', k: 'lob' }, { t: 'Nichts.', k: 'ende' }]);
  if (k === 'was') { await A.sagt('gonsuke', 'Was in meinem Ärmel steht. Der Kanzler hat es mir gegeben. Ich habe es nicht gelesen, ich lese nie vorher, das nimmt der Stimme die Überraschung.'); A.notiz('Gonsuke liest nach dem Duell, was in seinem Ärmel steckt – ungelesen.'); }
  if (k === 'lob') { await A.sagt('gonsuke', 'Nicht wahr? MA-ME-MI-MO-MU! Ich habe einmal einen Wasserfall übertönt. Der Wasserfall hat sich entschuldigt.'); }
}

// ================================================================== DUELLHOF
const DW = 320;
function paintDuellhof(S, G) {
  const b = new Img(DW, 144, F.k0);
  sc.sky(b, DW, 50, 'day'); sc.hills(b, DW, 44, 'p2 p3 p4 g3', 4, 10);
  // Hauptgebäude mit Veranda rechts
  for (let y = 30; y < 92; y++) for (let x = 200; x < DW; x++) b.px(x, y, tex.planksV(x, y, R('b1 b2 b3 b4'), 9, 7));
  sc.roof(b, 190, DW + 4, 14, 32, 'k1 g0 g1 g2', 3); b.rect(196, 88, 124, 8, F.b3); b.hl(196, 319, 88, F.b5);
  for (let x = 220; x < DW; x += 30) FS.shoji(b, x, 38, 26, 48, { lit: false });
  // Mauer links mit Kiefer
  for (let y = 54; y < 96; y++) for (let x = 0; x < 200; x++) b.px(x, y, tex.plaster(x, y, R('w1 w2 w3'), 0.6)); sc.roof(b, -4, 204, 46, 56, 'k1 g0 g1', 0);
  FS.pine(b, 60, 92, 70, R('p0 p1 p2 p3 p4'), F.b2);
  // weißer Kies
  for (let y = 96; y < 144; y++) for (let x = 0; x < DW; x++) b.px(x, y, ramp(R('g3 g4 g5 g6'), 0.55 + (hash(x, y) - 0.5) * 0.35 + Math.sin((x * 0.2 + y * 0.9)) * 0.05, x, y));
  for (let y = 100; y < 144; y += 4) for (let x = 0; x < 190; x++) if ((x + y) % 7 < 2) b.px(x, y + Math.round(Math.sin(x * 0.1) * 1), F.g3);
  FS.light(b, FS.lf.sum(FS.lf.band(0, 144, 0.3, 0), FS.lf.vignette(DW, 144, 0.8)));
  return b;
}
FS.paintDuellhof = paintDuellhof;
FS.room({
  id: 'duellhof', name: 'Duellhof vor dem Hof', width: DW, floor: 'stein', music: function (S, G) { return G.flags['a3.duell'] ? 'nacht' : 'duell'; }, amb: 'menge', start: [40, 128, 'R'], entries: { plan: [30, 128, 'R'] },
  walk: [[[10, 108], [300, 108], [300, 140], [10, 140]]], blocked: function () { return [[196, 96, 124, 12]]; }, scale: function (y) { return 0.92 + (y - 110) * 0.004; },
  paint: paintDuellhof,
  anim: function (fb, v) { for (let i = 0; i < 9; i++) { const x = (hash(i, 1) * 200 + v.t * (6 + hash(i, 2) * 6)) % 220, y = (hash(i, 3) * 60 + v.t * (9 + hash(i, 4) * 5)) % 120 + 20; fb.px(Math.round(x + Math.sin(v.t * 2 + i) * 3), Math.round(y), i % 2 ? F.r4 : F.o3); } },
  npcs: function (S, G) {
    const f = G.flags, l = [];
    if (G.act !== 3) return l;
    l.push({ id: 'sugino', x: 232, y: 98, dir: 'L', pose: 'seiza', z: -10 });
    l.push({ key: 'dame1', id: 'hofdame', x: 262, y: 98, dir: 'L', pose: 'seiza', hot: false, z: -10 });
    l.push({ key: 'hoef1', id: 'hoefling', x: 290, y: 98, dir: 'L', pose: 'seiza', hot: false, z: -10 });
    if (f['a3.duell']) l.push({ id: 'gonsuke', x: 210, y: 116, dir: 'L' });
    if (!f['a3.duell']) l.push({ id: 'daigo', x: 170, y: 124, dir: 'L' });
    else if (!f['a3.daigoWeg']) l.push({ id: 'daigo', x: 96, y: 128, dir: 'R', pose: 'kneelHurt' });
    return l;
  },
  enter: async function (A) {
    if (A.G.act === 3 && A.erstmals('a3.forderung')) {
      await A.erz('Der Hof sitzt auf der Veranda. Weißer Kies, gerecht für alle Füße. Daigo steht in der Mitte.');
      await A.sagt('daigo', 'Hayami Ren. Du hast deinen Posten verlassen, als dein Herr dich brauchte. Ich fordere dich vor diesem Hof. Heute, zur Stunde der Schlange.');
      await A.sagt('sugino', 'Ein tragischer Tag! Zwei Waffenbrüder! Ich weine schon im Voraus.');
      await A.npcGeste('sugino', 'dab', 900);
      await A.erz('Der Hof erhebt sich, um bis zur Stunde der Schlange zu essen. Daigo bleibt. Für einen Augenblick sind wir allein.');
      await ACT3.privat(A);
    }
  },
  hotspots: [
    FS.ZUM_PLAN(0, 70, 12, 66, [14, 128, 'L']),
    { id: 'veranda', name: 'Veranda', r: [196, 84, 124, 14], st: [200, 124, 'R'], schau: 'Der Hof auf der Veranda, in Reihen nach Rang. Wer weiter vorn sitzt, sieht mehr Blut.' },
    { id: 'kies', name: 'Weißer Kies', r: [10, 112, 180, 30], st: null, bg: true, prio: -5, schau: 'Weißer Kies. Damit jeder Tropfen zu sehen ist. Höfische Gründlichkeit.' },
    { id: 'schwert', name: 'Daigos Schwert', r: [20, 126, 20, 6], st: [44, 130, 'L'], when: function (S, G) { return G.flags['a3.duell'] && !G.flags['a3.schwertGesehen']; }, schau: async function (A) { A.set('a3.schwertGesehen'); A.neu(); await A.sag('Sein Schwert. Fast zwei Klingenlängen von seiner Hand entfernt. Mein Treffer hat ihn an der Schulter gestreift. So weit fliegt kein Schwert von einem Streifschuss.'); await A.sag('Er hat losgelassen. Er hat es von sich gestoßen.'); A.set('a3.absicht'); A.notiz('Nach dem Duell: Daigos Schwert lag viel zu weit weg. Er hat es losgelassen – mit Absicht.'); A.aufgabe(); } }
  ],
  talk: {
    daigo: { rede: function (A) { return dlgDaigo3(A); }, with: { futter: async function (A) { if (!A.f('a3.duell')) return A.sagt('daigo', 'Später, Ren.'); await A.sagt('daigo', '…'); await A.npcGeste('daigo', 'jaw', 900); await A.sagt('daigo', 'Das Futter hab ich mir an einem Nagel zerrissen.'); await A.sag('An meinem.'); A.set('a3.futterDaigo'); A.set('a3.absicht'); A.notiz('Daigos Ärmel ist zerrissen – das Futter mit dem Wachzeichen passt. Der Maskierte auf der Bühne war Daigo.'); A.aufgabe(); } } },
    sugino: { rede: async function (A) { if (!A.f('a3.duell')) { await A.sagt('sugino', 'Ah, der Deserteur. Ich freue mich auf ein Duell mit klarem Ausgang. Für die Chronik.'); return; } await A.sagt('sugino', 'Ein Sieg! Glückwunsch. Der Hof ist so leicht zu begeistern. Oder zu enttäuschen.'); } },
    gonsuke: { rede: async function (A) { if (A.f('a3.getauscht') && !A.f('a3.absicht')) { await A.sagt('gonsuke', 'Seltsam. Der Hauptmann hat gestern zu mir gesagt: „Lies laut, was du in deinem Ärmel findest. Egal was.“ Als hätte er gewusst, dass etwas anderes drin ist.'); A.set('a3.absicht'); A.notiz('Gonsuke: Daigo sagte ihm, er solle laut lesen, was er im Ärmel findet – egal was.'); A.aufgabe(); return; } await A.sagt('gonsuke', 'Habe ich gut gelesen? Ich hatte Gänsehaut. Meine Stimme auch.'); } }
  },
  check: async function (A) { }
});
ACT3.privat = async function (A) {
  await A.npcBlick('daigo', 'L'); await A.blick('R');
  await A.sagt('daigo', 'Weißt du noch, Hanazawa?');
  await A.sag('Der Ochse.');
  await A.sagt('daigo', 'Du wolltest Okiku beeindrucken.');
  await A.sag('DU wolltest Okiku beeindrucken. Ich saß nur hinter dir, weil du gesagt hast, ein Ochse trägt zwei.');
  await A.sagt('daigo', 'Und er ging mitten in den Fluss.');
  await A.sag('Mit uns beiden. Und Okiku hat –');
  await A.sagt('daigo', '– dem Ochsen applaudiert.');
  await A.film('hanazawa');   // Zwischensequenz: Ren und Daigo als Jungen – „Ich lass nicht los.“
  await A.erz('Wir lachen. Unwillkürlich, wie damals, mit vierzehn, nass bis auf die Knochen. Dann ist es still. Sehr still.');
  await A.sagt('daigo', 'Ich hab damals gesagt, ich lass nicht los. Weißt du noch?');
  await A.sag('Und du hast losgelassen. Am Ufer. Als ich längst stand.');
  await A.npcGeste('daigo', 'jaw', 1200);
  const k = await A.wahl([{ t: 'Sag es noch einmal, Daigo. Damit ich es glaube.', k: 'du' }, { t: 'Ich nehme die Forderung an. Zur Stunde der Schlange.', k: 'ich' }]);
  if (k === 'du') { await A.sagt('daigo', '…'); await A.sagt('daigo', 'Hayami Ren. Ich fordere dich.'); await A.sagt('daigo', 'Diesmal ist es kein Ochse.'); }
  else { await A.sag('Hayami Ren nimmt die Forderung an.'); await A.sagt('daigo', 'Gut. Dann ist es gesagt.'); await A.sagt('daigo', 'Diesmal ist es kein Ochse.'); }
  A.notiz('Daigo und ich haben über den Ochsen von Hanazawa gelacht. Dann wurde die Forderung wiederholt. Das Duell ist zur Stunde der Schlange.');
  A.aufgabe();
};
async function dlgDaigo3(A) {
  if (!A.f('a3.duell')) {
    const k = await A.wahl([{ t: 'Ich bin bereit. Fangen wir an.', k: 'los' }, { t: 'Warum hast du damals gelogen?', k: 'warum' }, { t: 'Später.', k: 'ende' }]);
    if (k === 'warum') { await A.sagt('daigo', 'Ich habe nicht gelogen. Ich habe nicht alles gesagt. Das ist am Hof ein Unterschied, der Leben kostet. Oder rettet.'); await A.npcGeste('daigo', 'jaw', 800); }
    if (k === 'los') await ACT3.duell(A);
    return;
  }
  if (A.f('a3.daigoWeg')) return;
  const k = await A.wahl([{ t: 'Du hast dein Schwert losgelassen.', k: 'los', when: A.f('a3.absicht') }, { t: 'Steh auf, Daigo.', k: 'auf' }, { t: 'Warum?', k: 'warum' }]);
  if (k === 'los') { await A.sagt('daigo', 'Ich bin gestolpert. Weißer Kies ist rutschig.'); await A.sag('Weißer Kies ist so rutschig wie deine Ausreden.'); await A.sagt('daigo', '…Heute Nacht. Die Galerie im Ostflügel. Komm nicht allein und komm nicht laut. Jemand, dem du vertraust, wird dich holen.'); A.set('a3.treffpunkt'); A.notiz('Daigo: „Heute Nacht. Die Galerie im Ostflügel. Jemand, dem du vertraust, wird dich holen.“'); }
  if (k === 'auf') { await A.sagt('daigo', 'Gleich. Lass mich noch einen Augenblick im Kies liegen. Es ist der bequemste Platz in dieser Burg.'); }
  if (k === 'warum') { await A.sagt('daigo', 'Weil der Hof einen Sieger brauchte. Und weil du ihn eher verdienst.'); }
}
ACT3.duell = async function (A) {
  await A.sagt('sugino', 'Beginnt!'); A.sfx('gong');
  await A.kampf('k2');
  A.set('a3.duell'); A.refresh();
  A.platz(150, 128, 'L');
  if (A.f('a3.getauscht')) {
    await A.sagt('gonsuke', '(liest aus dem Ärmel) „Am Tor, das er verließ, kehrt Ren zurück, die Klinge hell – der Fluss hat ihn gewaschen, und wer ihn Feigling nannte, verneigt sich vor dem Sieger.“');
    A.sfx('jubel'); await A.erz('Der Hof springt auf. Jemand ruft meinen Namen. Dann noch einer. Der Kanzler weint – diesmal vor Wut, glaube ich.');
    await A.sagt('sugino', 'Das … war nicht die Rede, die ich … Wie schön. Wie überaus schön.');
    A.set('a3.jubel'); A.notiz('Der Herold las mein Siegesgedicht. Der Hof jubelt mir zu – öffentlich bin ich kein Feigling mehr.');
  } else {
    await A.sagt('gonsuke', '(liest aus dem Ärmel) „Der Deserteur hat gesiegt, doch Glück ist keine Ehre. Der Hof nimmt es zur Kenntnis.“');
    A.sfx('raunen'); await A.erz('Höfliches Klatschen. Wie Regen auf einem Dach, das man nicht mag.');
  }
  await A.sag('Und Daigo liegt im Kies. Sein Schwert liegt … sehr weit weg.');
  const k = await A.wahl([{ t: '(Denken:) Das Schwert. So weit fliegt es nicht von einem Streifschuss. Er hat losgelassen.', k: 'ja' }, { t: '(Denken:) Ich war besser. Endlich.', k: 'stolz' }, { t: '(Denken:) Vorbei. Gut.', k: 'nichts' }]);
  if (k === 'ja') { A.set('a3.absicht'); A.set('a3.schwertGesehen'); A.notiz('Daigo hat sein Schwert im Fallen von sich gestoßen. Er wollte verlieren.'); }
  else if (k === 'stolz') { await A.sag('Für einen Augenblick schmeckt der Beifall süß. Zu süß.'); A.set('a3.beifall'); }
  A.aufgabe();
};
FS.act(3, { title: 'Der falsche Sieger', haiku: 'Geharkter Kies glänzt –\nwer zuerst sein Schwert loslässt,\nhat dem Freund vertraut.', room: 'duellhof', entry: 'plan',
  setup: function (G) { Object.assign(G.flags, { 'p0.geloest': true, 'p0.gereist': true, 'a1.probe1': true, 'a1.probe2': true, 'a1.kampf': true, 'a1.futter': true, 'a1.staebchen': true, 'a1.fertig': true, 'a2.mantel': true, 'a2.beweis': true, maskeRepariert: true, wasserzeichen: true, pegelGezaehlt: true, 'a2.bestellung': true, 'a2.kaedeFutter': true, 'a2.ende': true, 'a2.suzuStimme': true, 'a2.gegessen': true, 'a2.schnur': true, 'a2.faden': true, 'a2.sackGesehen': true, 'a2.vierzig': true, widerspruchPapier: true, widerspruchFluss: true, 'a2.kiriMaske': true, 'a2.kastenFrei': true, 'a2.kastenOffen': true, 'a2.pfloeckeGenommen': true, 'a2.pfloeckeDa': true, 'a2.leimDa': true, 'a2.ordnung': true }); G.inv = ['maske', 'futter', 'staebchen', 'zettel', 'knotenschnur', 'bestellung', 'sackfaden']; G.heart = { kiri: 1, ayame: 1, suzu: 2, kaede: 1 }; },
  begin: async function (A) { }
});

// ================================================================== Akt III: Szenen in bestehenden Räumen
ACT3.garderobeEnter = async function (A) {
  if (A.f('a3.duell') && A.erstmals('a3.verbeugung')) {
    await A.erz('Im Spiegel sehe ich Suzu hinter mir, bevor ich mich umdrehe. Sie lehnt am Pfosten.');
    await A.sagt('suzu', 'Der Sieger.');
    await A.erz('Sie macht meine Verbeugung nach. Genau meine – das leichte Zögern im Nacken, die Hand am Schwert. Am tiefsten Punkt hält sie inne.');
    await A.npcPose('suzu', 'bow', 1600);
    await A.sag('So lange hab ich da nie gestanden.');
    await A.sagt('suzu', 'Doch.');
    await A.sag('Hat man das gesehen?');
    await A.sagt('suzu', 'Ich schon.');
    await A.sagt('suzu', 'Für einen Augenblick hat dir der Beifall gefallen. Der ganze Hof hat einen Sieger gesehen. Ich habe einen Mann gesehen, der zum ersten Mal seit drei Jahren gemocht wird. Das war schöner.');
    A.set('a3.suzuDuell2');
    const k = await A.wahl([{ t: 'Du siehst zu viel.', k: 'zuviel' }, { t: 'Und was siehst du jetzt?', k: 'jetzt', heart: 1 }, { t: 'Es hat mir gefallen. Das macht mir Angst.', k: 'angst' }]);
    if (k === 'zuviel') await A.sagt('suzu', 'Das ist mein Beruf. Ich sehe und spiele nach. Manchmal spiele ich nicht nach, sondern bleibe einfach stehen und sehe.');
    if (k === 'jetzt') { await A.sagt('suzu', 'Einen Mann, der nicht weiß, wohin mit seinen Händen. Ich wüsste es.'); A.herz('suzu', 1); }
    if (k === 'angst') { await A.sagt('suzu', 'Gut. Wer keine Angst vor dem Beifall hat, wird zum Kanzler.'); A.herz('suzu', 1); }
    if (A.herzen('suzu') >= 4) {
      await A.sagt('suzu', 'Bleib. Die Lampe brennt noch eine Stunde. Ich kann dir zeigen, wie man sich verbeugt, ohne zu denken.');
      const k2 = await A.wahl([{ t: 'Zeig es mir.', k: 'ja', heart: 1 }, { t: 'Ich muss weiter, Suzu. Nicht, weil ich nicht will.', k: 'nein' }]);
      if (k2 === 'ja') await FS.nacht(A, 'suzu', { nah: [['suzu', 'Hände hierhin. Nein. Hierhin.'], ['ren', 'Du führst Regie.'], ['suzu', 'Immer. Aber heute darfst du improvisieren.'], ['#', 'Sie lacht leise gegen meinen Hals. Draußen ruft ein Nachtvogel, zweimal, wie ein Stichwort.'], ['suzu', 'Kein Publikum. Endlich.']], morgen: 'Am Morgen findet Ren in seinem Ärmel eine Notiz in Suzus Schrift: „Zugabe nach Vereinbarung.“', kurz: 'Suzu löscht die Lampe. Kein Publikum, endlich.' });
      else { await A.sagt('suzu', 'Ich weiß. Das macht es fast schöner.'); }
    }
  }
};
ACT3.dlgSuzu = async function (A) {
  for (;;) {
    const k = await A.wahl([
      { t: 'Ich brauche deine Stimme. Die des Kanzlers.', k: 'hilfe', when: !A.f('a3.suzuHilft') && !A.f('a3.duell') },
      { t: 'Ich habe etwas für dich: das Original deines Spielverbots.', k: 'verbot', when: A.hat('spielverbot') },
      { t: 'Kann ich mir deinen Handspiegel leihen?', k: 'spiegel', when: !A.f('spiegelGenommen') },
      { t: 'Was hast du heute vor?', k: 'vor' },
      { t: 'Bis später.', k: 'ende' }
    ]);
    if (k === 'ende') return;
    if (k === 'hilfe') {
      await A.sagt('suzu', 'Die des Kanzlers? Für dich? Was bekomme ich dafür?');
      const k2 = await A.wahl([{ t: 'Mein Herz auf einem Tablett. Mit Soße.', k: 'flirt', heart: 1, when: A.herzen('suzu') >= 2 }, { t: 'Ich besorge dir dein Auftrittsrecht zurück. Das Verbot liegt in der Schreibstube.', k: 'sach' }, { t: 'Nichts. Ich bitte dich nur.', k: 'bitte' }]);
      if (k2 === 'flirt') { await A.sagt('suzu', 'Mit Soße. Du lernst schnell. Gut. Ich komme mit in die Schreibstube und mache dir einen Kanzler, der den Herold von den Socken haut.'); A.herz('suzu', 1); A.set('a3.suzuHilft'); }
      else if (k2 === 'sach') { await A.sagt('suzu', 'Mein Verbot? Wenn das Original verschwindet, erlischt es. Bring es mir. Dann bin ich dein Kanzler. Für eine Szene.'); A.set('a3.suzuWill'); A.notiz('Suzu hilft mir, wenn ich ihr das Original des Spielverbots bringe (Schreibstube, unter der Jadekröte).'); }
      else { await A.sagt('suzu', 'Bitten ist ehrlich. Aber ehrlich ist am Hof keine Währung. Bring mir mein Spielverbot. Oder überrasch mich.'); A.set('a3.suzuWill'); }
      A.aufgabe();
    }
    if (k === 'verbot') await ACT3.spielverbotGeben(A);
    if (k === 'spiegel') { await A.sagt('suzu', 'Nimm ihn. Er lügt freundlich. Du kannst ein bisschen freundliche Lüge gebrauchen.'); A.set('spiegelGenommen'); A.gib('spiegel'); A.neu(); }
    if (k === 'vor') await A.sagt('suzu', A.f('a3.duell') ? 'Heute Abend? Proben. Ohne Verbot darf ich morgen auftreten. Wenn es ein Morgen gibt in dieser Stadt.' : 'Zusehen, wie zwei Männer sich mit Eisen beweisen, was sie sich mit Worten nicht sagen können.');
  }
};
ACT3.spielverbotGeben = async function (A) {
  A.weg('spielverbot'); A.set('a3.suzuHilft'); A.set('a3.verbotZurueck');
  await A.sagt('suzu', 'Das Original!');
  await A.erz('Suzu hält das Papier an die Lampe. Es brennt mit einer kleinen, eitlen Flamme.');
  await A.sagt('suzu', 'Erloschen. Ich darf wieder spielen! Gut, Ren. Ich komme mit. Wohin auch immer ich soll.');
  A.herz('suzu', 1); A.notiz('Suzu hat ihr Spielverbot verbrannt und hilft mir. In der Schreibstube kann sie den Herold mit Suginos Stimme weglocken.'); A.aufgabe();
};
ACT3.werkstattEnter = async function (A) {
  if (A.G.act === 3 && A.f('a3.duell') && A.erstmals('a3.kiriAbend')) {
    await A.erz('Abend. Kiri hat Lampen angezündet. Auf der Werkbank liegt eine Maske ohne Augen.');
    await A.sagt('kiri', 'Ich habe von dem Duell gehört. Du lebst. Gut. Ich hätte ungern ein Gesicht geschnitzt, das es nicht mehr gibt.');
  }
};
ACT3.dlgKiri = async function (A) {
  for (;;) {
    const k = await A.wahl([
      { t: 'Wessen Gesicht ist das?', k: 'gesicht', when: A.G.act === 3 && A.f('a3.duell') && !A.f('a3.kiriGesicht') },
      { t: 'Was weißt du über die Flussgott-Masken?', k: 'regel' },
      { t: 'Bleib in Mizuhara. Oder geh nach Kyōto. Aber schnitz weiter.', k: 'kyoto' },
      { t: 'Ich würde gern hierbleiben. Heute Nacht.', k: 'nacht', heart: 1, when: A.G.act === 3 && A.f('a3.kiriGesicht') && A.herzen('kiri') >= 3 && !A.G.night.kiri },
      { t: 'Bis bald, Kiri.', k: 'ende' }
    ]);
    if (k === 'ende') return;
    if (k === 'gesicht') { A.set('a3.kiriGesicht'); await A.sagt('kiri', 'Deins. Seit drei Tagen schon. Ich habe die Augen nicht hinbekommen. Sie sehen gleichzeitig zurück und nach vorn.'); await A.npcGeste('kiri', 'blow', 900); await A.sagt('kiri', 'Setz dich ins Licht. Ich will sie sehen.'); const k2 = await A.wahl([{ t: '(Sich ins Licht setzen und still halten.)', k: 'licht', heart: 1 }, { t: 'Ich bin kein gutes Modell. Ich zapple.', k: 'zapple' }]); if (k2 === 'licht') { await A.erz('Kiri nimmt mein Kinn zwischen zwei Finger, dreht es ein Stück zur Lampe. Ihre Hand riecht nach Zypresse.'); await A.sagt('kiri', 'Da. Jetzt hab ich sie.'); A.herz('kiri', 1); } else await A.sagt('kiri', 'Alle Männer zappeln. Masken nie. Deshalb mag ich Masken.'); }
    if (k === 'regel') await A.sagt('kiri', 'Sie wirkt nur ungesehen. Und sie bleibt zurück, wo das Gesicht war. Mein Lehrer sagte: Sie ist großzügig mit Menschen und geizig mit sich selbst.');
    if (k === 'kyoto') { await A.sagt('kiri', 'Wenn der Hof mich bezahlt. Wenn der Kanzler fällt. Wenn. Mein Leben besteht aus Wenns und Spänen.'); }
    if (k === 'nacht') await FS.nacht(A, 'kiri', { nah: [['kiri', 'Hier? Zwischen den Spänen?'], ['ren', 'Ich habe schon in schlimmeren Betten geschlafen.'], ['kiri', 'Du wirst nicht schlafen.'], ['#', 'Sie zieht den Knoten ihres Tasuki-Bandes auf. Die Ärmel fallen. Ihre Hände sind rau und warm, und sie wissen genau, was sie wollen.'], ['kiri', 'Ich lerne Gesichter mit den Fingern. Halt still.']], morgen: 'Am Morgen hat die Maske ohne Augen Augen. Sie lächeln.', kurz: 'Kiri löscht die Lampe. Die Späne rascheln die ganze Nacht.' });
  }
};
ACT3.papierEnter = async function (A) { if (A.f('a3.duell') && A.erstmals('a3.ayame')) await A.sagt('ayame', 'Der Sieger kauft Papier? Für ein Gedicht? Ich habe gehört, es gibt schon eins.'); };
ACT3.dlgAyame = async function (A) {
  const k = await A.wahl([{ t: 'Daigo sagt, heute Nacht holt mich jemand, dem ich vertraue.', k: 'nacht', when: A.f('a3.treffpunkt') }, { t: 'Wer ist deine Quelle, Ayame?', k: 'quelle' }, { t: 'Nichts. Ich wollte dich nur sehen.', k: 'sehen', heart: 1 }]);
  if (k === 'nacht') { await A.sagt('ayame', 'Dann solltest du heute Nacht nicht schlafen.'); await A.npcGeste('ayame', 'fold', 900); await A.sagt('ayame', 'Und überleg dir, ob du mir vertraust. Ich habe es bei dir schon entschieden.'); }
  if (k === 'quelle') await A.sagt('ayame', 'Jemand, der mehr verliert als ich, wenn ich seinen Namen sage. Frag nicht noch mal. Ich würde lügen, und ich lüge dich ungern an.');
  if (k === 'sehen') { await A.sagt('ayame', 'Dann sieh. Aber kauf etwas, sonst denken die Nachbarn, ich verschenke mich.'); A.herz('ayame', 1); }
};
ACT3.dlgKaede = async function (A) {
  const k = await A.wahl([{ t: 'Ich habe gewonnen.', k: 'sieg', when: A.f('a3.duell') }, { t: 'Was wird aus deinem zweiten Buch?', k: 'buch' }, { t: 'Ich gehe.', k: 'ende' }]);
  if (k === 'sieg') await A.sagt('kaede', 'Ich habe es gehört. Glückwunsch. Ein Sieg füllt keine Schale. Aber er öffnet vielleicht einen Speicher.');
  if (k === 'buch') await A.sagt('kaede', 'Es bleibt, wo es ist. In meinem Kopf und unter dem Reis. Wenn du redest, rede klug.');
};
ACT3.aktEnde3 = async function (A) {
  await A.wait(300);
  await A.erz('Die Nacht fällt über die Burg. Auf dem Dach gegenüber bewegt sich ein Schatten, der kein Vogel ist.');
  await A.sagt('ayame', '(leise, von oben) Ren. Daigo schickt mich. Komm. Und komm leise.', { name: 'Ayame' });
  await A.sag('Ayame? DU bist es, die mich holt?');
  await A.sagt('ayame', 'Ich bin nicht nur Papierhändlerin. Erklärungen später. Klettern jetzt.');
  await A.karte('Ende des dritten Aktes', 'Ein Sieger, der nicht gewinnen sollte. Ein Verlierer, der verlieren wollte.\nUnd eine Papierhändlerin auf den Dächern.', 4500);
  await A.akt(4);
};
// Auf dem Stadtplan: die Nacht abwarten (beendet Akt III, sobald Daigos Absicht klar ist)
FS.ROOMS.karte.hotspots.push({ id: 'ort_nacht', name: 'Die Nacht abwarten', r: [292, 4, 24, 26], when: function (S, G) { return G.act === 3 && G.flags['a3.duell'] && G.flags['a3.absicht']; }, schau: 'Daigo hat von heute Nacht gesprochen. Wenn ich alles erledigt habe, was ich vorher erledigen will, warte ich auf die Nacht.', benutze: async function (A) { if (A.f('a3.ende')) return; A.set('a3.ende'); await ACT3.aktEnde3(A); } });
FS.tasks([
  { act: 3, text: 'Mit Daigo reden, bevor es ernst wird.', done: function (G) { return G.flags['a3.forderung']; } },
  { act: 3, text: 'In der Schreibstube umsehen.', done: function (G) { return G.flags['a3.gedicht'] || G.flags['a3.duell']; } },
  { act: 3, text: '(Freiwillig) Dem Herold das Siegesgedicht unterschieben.', when: function (G) { return G.flags['a3.gedicht'] || G.flags['a3.schreib']; }, done: function (G) { return G.flags['a3.getauscht']; } },
  { act: 3, text: 'Sich dem Duell stellen (Daigo im Duellhof).', done: function (G) { return G.flags['a3.duell']; } },
  { act: 3, text: 'Verstehen, was Daigo im Duell wollte.', when: function (G) { return G.flags['a3.duell']; }, done: function (G) { return G.flags['a3.absicht']; } },
  { act: 3, text: '(Freiwillig) Suzu nach dem Duell besuchen.', when: function (G) { return G.flags['a3.duell']; }, done: function (G) { return G.flags['a3.suzuDuell2']; } }
]);
FS.hints([
  { act: 3, id: 'h3a', title: 'Vor dem Duell', when: function (G) { return !G.flags['a3.duell'] && !G.flags['a3.getauscht']; }, steps: ['Wer verkündet nach dem Duell, was der Hof denken soll? Und was steht auf dem Pult in der Schreibstube?', 'Gonsuke liest ungelesen, was in seinem Ärmel steckt. Um ihn loszuwerden, brauchst du eine Stimme, auf die er hört. Suzu kann den Kanzler nachmachen.', 'Bring Suzu ihr Spielverbot (Jadekröte, sobald Gonsuke weg ist – oder überzeuge sie mit einem Flirt), dann in der Schreibstube: Fenster benutzen, Gedicht nehmen, Gedicht auf den Überwurf. Oder geh einfach zu Daigo und kämpfe.'] },
  { act: 3, id: 'h3b', title: 'Das Duell', when: function (G) { return !G.flags['a3.duell']; }, steps: ['Das Duell wartet im Duellhof.', 'Sprich mit Daigo, wenn du bereit bist.', 'Daigo ansprechen → „Ich bin bereit.“'] },
  { act: 3, id: 'h3c', title: 'Daigos Absicht', when: function (G) { return G.flags['a3.duell'] && !G.flags['a3.absicht']; }, steps: ['Sieh dir das Ende des Duells genau an – im Duellhof liegt noch etwas im Kies.', 'Sein Schwert liegt viel zu weit weg. Oder: Bunzō weiß, wer das Gedicht bezahlt hat. Oder: Das Ärmelfutter passt zu jemandem.', 'Schau dir Daigos Schwert im Kies an, frag Bunzō „Wer hat das Gedicht bezahlt?“ oder gib Daigo das Ärmelfutter.'] }
]);
})(FS);
