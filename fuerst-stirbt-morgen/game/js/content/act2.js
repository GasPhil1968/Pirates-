/* act2.js — AKT II „Reis für die Toten“: Stadtplan, Augenzeuge (Bühne am Morgen), Garderobe, Maskenwerkstatt,
   Papierhandlung, Speichersteg, Fährhütte, Hof im Hochwasser, Küche Yasuda, Burgtor. Zwei Ermittlungswege. */
(function (FS) {
'use strict';
const F = FS.F, T = FS.T, R = FS.R, Img = FS.Img, ramp = FS.ramp, hash = FS.hash, bayer = FS.bayer, sc = FS.sc, tex = FS.tex;
FS.ACT2 = FS.ACT2 || {};
const ZUM_PLAN = function (x, y, w, h, st) { return { id: 'plan', name: 'Zum Stadtplan', r: [x, y, w, h], st: st, exit: { to: 'karte' }, schau: 'Von hier komme ich überall in der Stadt hin.' }; };
FS.ZUM_PLAN = ZUM_PLAN;

// ================================================================== STADTPLAN
const ORTE = [
  { id: 'buehne', name: 'Bühne im Burghof', x: 150, y: 46, from: 2, entry: 'rechts' },
  { id: 'garderobe', name: 'Suzus Garderobe', x: 118, y: 62, from: 2 },
  { id: 'werkstatt', name: 'Maskenwerkstatt', x: 64, y: 92, from: 2 },
  { id: 'papier', name: 'Papierhandlung', x: 118, y: 104, from: 2 },
  { id: 'kueche', name: 'Haus Yasuda', x: 196, y: 84, from: 2 },
  { id: 'steg', name: 'Speichersteg', x: 238, y: 112, from: 2 },
  { id: 'faehre', name: 'Fährhütte', x: 284, y: 128, from: 2 },
  { id: 'tor', name: 'Altes Burgtor', x: 214, y: 54, from: 2 },
  { id: 'schreibstube', name: 'Schreibstube', x: 168, y: 64, from: 3 },
  { id: 'duellhof', name: 'Duellhof', x: 186, y: 36, from: 3, until: 3 }
];
FS.ORTE = ORTE;
let planBg = null;
FS.room({
  id: 'karte', name: 'Stadtplan von Mizuhara', noRen: true, noSave: true, camX: 0, width: 320, music: function (S, G) { return G.act >= 4 ? 'nacht' : 'stadt'; }, amb: 'strasse',
  paint: function (S, G) {
    // Tuschekarte auf Washi: Berge als Lavierung, Fluss in Indigo-Grau, Viertel als zarte Farbwäsche, Häuser als Pinseltupfer
    const b = new Img(320, 144, F.w3);
    for (let y = 0; y < 144; y++) for (let x = 0; x < 320; x++) b.px(x, y, ramp(R('w0 w1 w2 w3 w4'), 0.78 + (FS.fbm(x * 0.04, y * 0.3, 3) - 0.5) * 0.16 - Math.pow(Math.hypot((x - 160) / 170, (y - 72) / 80), 3) * 0.35, x, y));
    for (let x = 0; x < 320; x++) { const top = 6 + 14 * FS.fbm(x * 0.02 + 3, 1, 4); for (let y = Math.floor(top); y < 30; y++) { const k = (y - top) / (30 - top); if (bayer(x, y) < (1 - k) * 0.85) b.px(x, y, ramp(R('g2 g3 g4 w1'), 0.2 + k * 0.8, x, y)); } }
    const wash = function (cx, cy, rx, ry, col, d) { for (let y = Math.floor(cy - ry); y < cy + ry; y++) for (let x = Math.floor(cx - rx); x < cx + rx; x++) { const q = Math.hypot((x - cx) / rx, (y - cy) / ry) + (FS.noise(x * 0.15, y * 0.15) - 0.5) * 0.4; if (q < 1 && bayer(x, y) < (1 - q) * d) b.px(x, y, col); } };
    wash(110, 62, 26, 14, F.q4, 0.5); wash(62, 94, 30, 16, F.c4, 0.5); wash(118, 104, 30, 12, F.y4, 0.45); wash(200, 86, 32, 14, F.m4, 0.5); wash(214, 54, 18, 10, F.g4, 0.4);
    // Fluss und überschwemmte Felder
    for (let x = 0; x < 320; x++) { const yc = 118 + Math.sin(x * 0.02) * 10 + (x > 200 ? (x - 200) * 0.05 : 0); for (let y = Math.floor(yc - 9); y < yc + 9; y++) { const e = 1 - Math.abs(y - yc) / 9; b.px(x, y, ramp(R('g1 g2 n4 n5 g4'), 0.25 + (1 - e) * 0.5 + (FS.noise(x * 0.2, y * 0.6) - 0.5) * 0.3, x, y)); } if (x % 9 < 4) b.px(x, Math.round(yc + Math.sin(x * 0.7) * 3), F.g4); }
    b.ellipse(282, 96, 30, 10, function (x, y) { return bayer(x, y) < 0.35 ? F.n5 : (bayer(x, y) < 0.6 ? F.g4 : F.w1); });
    for (let x = 146; x < 156; x++) { b.px(x, 104, F.b2); b.px(x, 122, F.b2); } for (let y = 104; y < 123; y += 3) b.hl(146, 155, y, F.b3);
    // Burgberg: Höhenlinien in Tusche, darauf die Burg
    b.poly([[130, 60], [160, 26], [230, 22], [250, 60]], function (x, y) { return ramp(R('w1 w2 w3'), 0.6 + (FS.noise(x * 0.1, y * 0.1) - 0.5) * 0.3, x, y); });
    for (let i = 0; i < 5; i++) b.ring(190, 44, 44 - i * 7, 17 - i * 3, i % 2 ? F.g3 : F.g2);
    FS.sc.castle(b, 192, 30, 0.45, 'g2 g3 g4 w2');
    // Gassen als Pinselstriche
    [[40, 90, 290, 90], [90, 60, 90, 130], [150, 50, 150, 112], [200, 60, 240, 112], [60, 110, 240, 110], [118, 56, 150, 50], [214, 54, 196, 84]].forEach(function (l, i) { b.thick(l[0], l[1], l[2], l[3], i < 2 ? 0.9 : 0.6, F.g2); });
    for (let i = 0; i < 110; i++) { const x = 26 + hash(i, 1) * 250, y = 66 + hash(i, 2) * 46; if (Math.abs(y - 90) < 3 || Math.abs(y - 110) < 3 || (x > 128 && x < 250 && y < 62)) continue; const w = 3 + Math.round(hash(i, 3) * 2); b.rect(Math.round(x), Math.round(y), w, 2, F.g2); b.hl(Math.round(x), Math.round(x) + w - 1, Math.round(y) - 1, F.k2); }
    // Windrose (Pinselkreis) und Siegel des Kartenzeichners
    b.ring(22, 22, 9, 9, F.g1); b.ring(22, 22, 8, 8, F.g2); b.vl(22, 11, 33, F.g1); b.hl(11, 33, 22, F.g2); b.px(22, 10, F.r3); b.px(22, 9, F.r3);
    b.rect(292, 10, 16, 16, F.r3); b.rect(294, 12, 12, 12, F.r4); b.hl(296, 303, 15, F.w3); b.vl(299, 14, 22, F.w3); b.hl(296, 303, 20, F.w3);
    return b;
  },
  anim: function (fb, v) {
    ORTE.forEach(function (o) { if (v.G.act < o.from || (o.until && v.G.act > o.until)) return; const p = (Math.sin(v.t * 2 + o.x) + 1) / 2; fb.ring(o.x + 0.5, o.y + 0.5, 4.5, 4.5, F.k2); fb.ellipse(o.x, o.y, 2.6, 2.6, F.r3); if (p > 0.6) fb.ellipse(o.x, o.y, 1.4, 1.4, F.r5); });
    if (v.G.act >= 4) { fb.ellipse(196, 40, 3.5, 3.5, F.i2); fb.ellipse(196, 40, 2, 2, F.i4); }
  },
  hotspots: ORTE.map(function (o) { return { id: 'ort_' + o.id, name: o.name, r: [o.x - 8, o.y - 8, 16, 16], when: function (S, G) { return G.act >= o.from && (!o.until || G.act <= o.until) && !(G.act >= 4); }, exit: { to: o.id, entry: o.entry || 'plan' }, schau: o.name + '.' }; })
    .concat([{ id: 'ort_galerie', name: 'Burg bei Nacht', r: [188, 32, 16, 16], when: function (S, G) { return G.act === 4; }, exit: { to: 'galerie', entry: 'plan' } },
      { id: 'ort_hof', name: 'Hof im Hochwasser', r: [272, 88, 20, 14], when: function (S, G) { return G.act >= 2 && G.act < 4; }, schau: 'Die Höfe im Osten stehen unter Wasser. Hinkommen nur mit einem Boot. Tome hat eins.' }])
});
FS.ACT2.planEntry = 'plan';

// ================================================================== Bühne am Morgen: der ehrliche Augenzeuge
FS.ACT2.buehneEnter = async function (A) {
  await A.sag('Die Bühne am Morgen. Niemand probt. Auf den Matten im Zuschauerraum liegt noch die Nacht.');
  await A.sagt('matsuzo', 'Ich weiß, was ich gesehen hab! Der Fürst ist aufgestanden und gegangen. Ich schwör’s bei meiner Lampe. Der Kanzler hat mir sogar gedankt für meine Ehrlichkeit.');
};
const BR = FS.ROOMS.buehne;
BR.hotspots.push(
  { id: 'kissenstapel', name: 'Kissenstapel', r: [368, 104, 14, 16], st: [384, 130, 'L'], when: function (S, G) { return G.act === 2; }, schau: 'Die Sitzkissen der Zuschauer, gestapelt. Jemand hat sie weggeräumt, bevor man sich fragen konnte, wer wo saß.', nimm: async function (A) { if (A.hat('kissen')) return A.sag('Eins reicht. Ich habe nur einen Hintern.'); await A.greif('tief'); A.gib('kissen'); } },
  { id: 'abdruck1', name: 'Abdruck auf der Matte (am Lampenpfosten)', r: [386, 118, 18, 10], st: [396, 132, 'B'], when: function (S, G) { return G.act === 2; },
    schau: function (A) { return A.f('a2.kissen1') ? A.sag('Das Kissen liegt jetzt dort, wo es gestern lag. Platz eins, direkt am Lampenpfosten.') : A.sag('Im flachen Morgenlicht sieht man eine Druckstelle: ein Kissen, gestern Abend, drei Stunden lang. Gleich neben dem Lampenpfosten.'); },
    with: { kissen: async function (A) { await A.greif('tief'); A.weg('kissen'); A.set('a2.kissen1'); A.neu(); await A.sag('Genau in die Druckstelle. Platz eins.'); } },
    sitz: async function (A) { if (!A.f('a2.kissen1')) return A.sag('Auf den nackten Matten? Matsuzō saß auf einem Kissen. Die Höhe macht den Unterschied.'); if (!A.f('a2.schirm')) return A.sag('Ich könnte mich setzen, aber der Schirm liegt umgekippt herum. Gestern stand er. Erst muss alles stehen wie gestern.'); await A.pose('seiza', 0); A.platz(396, 126, 'L'); await A.nah('zeugensicht'); A.pose(null); } , sitzWhen: function () { return true; } },
  { id: 'abdruck2', name: 'Abdruck auf der Matte (Mitte)', r: [422, 118, 16, 10], st: [430, 132, 'B'], when: function (S, G) { return G.act === 2; }, schau: 'Platz zwei. Eine flache Druckstelle. Der Hofdichter, glaube ich. Er sitzt immer so, dass man ihn sieht.', with: { kissen: 'Hier saß nicht Matsuzō. Der Lampenwärter sitzt an der Lampe.' } },
  { id: 'abdruck3', name: 'Abdruck auf der Matte (rechts)', r: [444, 118, 16, 10], st: [452, 132, 'B'], when: function (S, G) { return G.act === 2; }, schau: 'Platz drei. Kotarō sagte, von hier sieht man den Kopf.', with: { kissen: async function (A) { await A.sag('Von Platz drei sähe man den Kopf des Fürsten, sagt Kotarō. Aber hier saß nicht Matsuzō. Der wollte die Lampen erreichen.'); } } },
  { id: 'schirmLiegt', name: 'Umgekippter Wandschirm', r: [140, 112, 50, 14], st: [150, 130, 'R'], when: function (S, G) { return G.act === 2 && !G.flags['a2.schirm']; }, schau: 'Der Faltschirm liegt seit dem Kampf am Boden. Im Boden davor sind Kerben, wo seine Füße standen.', schiebe: async function (A) { await A.pose('push', 600); A.sfx('holz'); A.set('a2.schirm'); A.neu(); await A.sag('Ich stelle ihn wieder auf, genau in die Kerben. Er steht wie gestern Abend.'); }, nimm: 'Er ist zu groß zum Tragen. Aber aufstellen ließe er sich.' },
  { id: 'kerben', name: 'Kerben im Boden', r: [176, 118, 20, 8], st: [186, 130, 'B'], when: function (S, G) { return G.act === 2; }, schau: 'Vier Kerben im Holz. Hier steht der Faltschirm, wenn gespielt wird. Jemand hat ihn so oft verschoben, dass sich die Spuren eingegraben haben.' }
);
BR.talk.matsuzo = { rede: function (A) { return A.G.act === 2 ? dlgMatsuzo2(A) : A.sag('Matsuzō putzt seine Lampe.'); } };
async function dlgMatsuzo2(A) {
  for (;;) {
    const k = await A.wahl([
      { t: 'Wo genau hast du gesessen?', k: 'wo' },
      { t: 'Was genau hast du gesehen?', k: 'was' },
      { t: 'Wer hatte während des Umbaus den Mantel in der Hand?', k: 'mantel', when: A.f('a2.zeugensicht') },
      { t: 'Ich glaube dir, dass du ehrlich bist.', k: 'ehrlich', when: A.f('a2.mantel') },
      { t: 'Danke, Matsuzō.', k: 'ende' }
    ]);
    if (k === 'ende') return;
    if (k === 'wo') await A.sagt('matsuzo', 'Platz eins, wie immer. Gleich an der Lampe, damit ich nachgießen kann, ohne jemanden zu stören.');
    if (k === 'was') { await A.sagt('matsuzo', 'Den Ärmel! Die Kraniche in Goldfaden, das kann sich keiner leisten außer dem Fürsten. Der Ärmel hat sich aufgerichtet, und dann ist er hinten raus.'); await A.sag('Der Ärmel ist hinten raus.'); await A.sagt('matsuzo', 'Mit dem Fürsten drin, natürlich! … Natürlich?'); }
    if (k === 'mantel') { A.set('a2.mantel'); await A.sagt('matsuzo', 'Beim Umbau? Sugino-sama selbst. Er hat ihn dem Fürsten abgenommen und gefaltet, als wär’s ein Säugling. Dann kam der Hängeschirm runter.'); await A.sagt('matsuzo', 'Und danach lag der Fürst wieder da, im Mantel. Den Ärmel hab ich ja gesehen …'); await A.sag('Den Ärmel. Nicht das Gesicht. Wer auf der Bahre lag, trug einen Mantel, den Sugino gerade noch in der Hand hatte.'); A.notiz('Augenzeuge: Von Platz 1 sieht man nur den Ärmel. Beim Umbau hielt Sugino den Prunkmantel. Wer danach auf der Bahre lag und „ging“, kann jeder im Mantel gewesen sein. Der Fürst ging nicht freiwillig.'); A.aufgabe(); }
    if (k === 'ehrlich') { await A.sagt('matsuzo', 'Ich bin ehrlich. Aber vielleicht war ich ehrlich falsch. Das ist schlimmer, oder?'); await A.sag('Nein. Das ist menschlich. Schlimm ist, wer deine Ehrlichkeit benutzt.'); }
  }
}
FS.room({ id: 'zeugensicht', name: 'Blick von Platz eins', noRen: true, noSave: true, camX: 0,
  paint: function (S, G) {
    const b = new Img(320, 144, F.k0);
    for (let y = 0; y < 144; y++) for (let x = 0; x < 320; x++) b.px(x, y, tex.planksV(x, y, R('c1 c2 c3 c4'), 14, 6));
    FS.pine(b, 160, 100, 100, R('p0 p1 p2 p3 p4'), F.b2);
    for (let y = 96; y < 144; y++) for (let x = 0; x < 320; x++) b.px(x, y, tex.planksH(x, y, R('c0 c1 c2 c3 c4'), 6, 8));
    b.rect(40, 92, 240, 16, F.b2); b.rect(40, 86, 240, 8, F.w3);
    // Der Ärmel mit Kranichen (aus der Erinnerung nachgestellt: ein Mantel liegt dort, wo der Ärmel lag)
    b.poly([[120, 86], [190, 80], [204, 92], [130, 96]], function (x, y) { return ramp(R('y1 y2 y3 y4'), 0.5 + (hash(x >> 1, y) - 0.5) * 0.3, x, y); });
    [[140, 88], [168, 85], [186, 88]].forEach(function (c) { b.line(c[0] - 4, c[1], c[0] + 4, c[1] - 2, F.w4); b.px(c[0] + 4, c[1] - 3, F.r4); b.line(c[0], c[1] - 1, c[0] + 1, c[1] + 2, F.k1); });
    // Wandschirm verdeckt Kopf- und Fußende
    for (let i = 0; i < 2; i++) { sc.screenPanel(b, i * 60, 10, 60, 130, i ? 'waves' : 'pine'); sc.screenPanel(b, 210 + i * 55, 10, 55, 130, i ? 'pine' : 'waves'); }
    FS.light(b, FS.lf.vignette(320, 144, 1.3)); sc.warm(b, function () { return 0.25; });
    return b;
  },
  enter: async function (A) {
    if (A.erstmals('a2.sicht')) {
      await A.erz('Platz eins. Das Kissen ist so hoch wie gestern. Der Schirm steht in seinen Kerben.');
      await A.sag('Von hier sieht man genau eine Sache: die Mitte der Bahre. Den Ärmel. Gesicht und Füße verdeckt der Schirm.');
      await A.sag('Matsuzō hat nicht gelogen. Er hat einen Ärmel aufstehen sehen. Die Frage ist, wer in dem Ärmel steckte.');
      A.set('a2.zeugensicht'); A.notiz('Von Platz eins sieht man nur den Ärmel des Mantels – Gesicht und Füße verdeckt der Schirm.'); A.aufgabe();
    }
  },
  hotspots: [{ id: 'aermel', name: 'Ärmel', r: [118, 78, 90, 20], schau: 'Goldfaden, Kraniche. Ein Mantel, den man von hier aus für einen Fürsten hält.' }, { id: 'schirmL', name: 'Wandschirm', r: [0, 10, 118, 130], schau: 'Er verdeckt das Kopfende. Und wer am Kopfende durch eine Klappe verschwindet.' }]
});

// ================================================================== GARDEROBE (Suzu)
FS.room({
  id: 'garderobe', name: 'Suzus Garderobe', width: 320, floor: 'holz', music: 'liebe', amb: 'innen', start: [70, 126, 'R'], entries: { plan: [40, 128, 'R'] },
  walk: [[[20, 112], [300, 112], [300, 140], [20, 140]]], scale: function (y) { return 0.95 + (y - 112) * 0.003; },
  paint: function (S, G) {
    const b = new Img(320, 144, F.k0);
    for (let y = 0; y < 106; y++) for (let x = 0; x < 320; x++) b.px(x, y, tex.plaster(x, y, R('i0 i1 i2 n3'), 0.42));
    sc.beam(b, 0, 320, 0, 6); sc.beam(b, 0, 320, 62, 3); [0, 106, 212, 314].forEach(function (x) { sc.pillar(b, x, 0, 106, 6); });
    // Schminktisch mit großem Spiegel
    b.rect(176, 40, 54, 62, F.b1); b.ellipse(203, 62, 22, 20, F.y2); b.ellipse(203, 62, 19, 17, function (x, y) { return ramp(R('g1 g2 g3 g4'), 0.6 - Math.hypot(x - 196, y - 55) / 40, x, y); });
    b.rect(170, 92, 66, 12, F.b2); b.hl(170, 235, 92, F.b4); b.ellipse(184, 90, 3, 2, F.w4); b.rect(196, 87, 4, 5, F.r3); b.rect(216, 88, 6, 4, F.q3);
    // Kostüme, Perücken, Fächer
    b.hl(20, 90, 26, F.b3); [[24, 'q'], [40, 'r'], [56, 'g'], [72, 't']].forEach(function (c, i) { const Rr = R(c[1] + '1 ' + c[1] + '2 ' + c[1] + '3'); b.poly([[c[0], 27], [c[0] + 12, 27], [c[0] + 15, 80], [c[0] - 3, 80]], function (x, y) { return ramp(Rr, 0.6 - (x - c[0]) / 20 + (((x + y) >> 2) % 3 === 0 ? 0.15 : 0), x, y); }); });
    [[120, 34], [138, 30]].forEach(function (p) { b.ellipse(p[0], p[1], 6, 7, F.k1); b.rect(p[0] - 1, p[1] + 6, 2, 10, F.b3); });
    b.poly([[248, 30], [270, 18], [292, 30]], F.r4); b.line(270, 30, 270, 18, F.b2);
    // Schultertrommel (gerissen)
    if (!G.flags['a2.trommel']) { b.ellipse(266, 92, 9, 7, F.r2); b.ellipse(266, 92, 6, 5, F.c3); b.line(262, 88, 269, 96, F.b1); b.rect(258, 92, 16, 3, F.r3); }
    if (!G.flags['spiegelGenommen']) { b.ellipse(226, 84, 4, 4, F.y3); b.ellipse(226, 84, 3, 3, F.g5); b.rect(225, 88, 2, 4, F.r2); }
    sc.boards(b, 0, 320, 106, 144, 'b1 b2 b3 b4', 160);
    FS.light(b, FS.lf.sum(FS.lf.circle(204, 60, 120, 90, 1.4), FS.lf.vignette(320, 144, 1.3))); sc.warm(b, FS.lf.circle(204, 60, 150, 120, 0.5));
    FS.lantern(b, 150, 2, 10, 12, true);
    return b;
  },
  anim: function (fb, v) {
    // Spiegel: zeigt, wer hinter Ren steht oder hereinkommt (die Tür liegt links)
    const ren = FS.ACTORS.ren, x0 = 184, x1 = 222, y0 = 46, y1 = 78;
    const vis = []; Object.keys(FS.ACTORS).forEach(function (k) { const a = FS.ACTORS[k]; if (a.visible && !a.cast.isCat) vis.push(a); });
    vis.forEach(function (a) { const mx = 203 + (a.x - 160) * -0.12, top = 52 + (140 - a.y) * 0.05; const C = a.cast.top[2], H = a.cast.hair[1]; for (let y = Math.round(top); y < y1; y++) for (let x = Math.round(mx - 3); x <= mx + 3; x++) if (Math.hypot(x - 203, (y - 62) * 1.1) < 18 && bayer(x, y) < 0.7) fb.px(x, y, y < top + 5 ? (Math.abs(x - mx) < 2 ? a.cast.skin[2] : H) : C); });
    FS.glow(fb, 155 - v.kx, 9, 14, v.t, 0.6);
  },
  npcs: function (S, G) { const l = []; if (G.act >= 2 && G.act <= 3 && !(G.act === 3 && G.flags['a3.suzuDuell'])) l.push({ id: 'suzu', x: G.act === 3 ? 150 : 210, y: 124, dir: 'L' }); return l; },
  enter: async function (A) {
    if (A.G.act === 2 && A.erstmals('a2.garderobe')) { await A.sag('Im Spiegel sehe ich die Tür hinter mir. Und mich darin. Wenigstens einer, der mir den Rücken freihält.'); await A.sagt('suzu', 'Ren, der Feigling! Du kommst, um zu lügen? Dann setz dich. Hier lügt sich’s am schönsten.'); }
    if (A.G.act === 3 && FS.ACT3 && FS.ACT3.garderobeEnter) await FS.ACT3.garderobeEnter(A);
  },
  hotspots: [
    ZUM_PLAN(0, 60, 14, 70, [20, 128, 'L']),
    { id: 'spiegel', name: 'Großer Spiegel', r: [180, 42, 46, 42], st: [200, 124, 'B'], schau: ['Ein großer Bronzespiegel. Er zeigt den Raum hinter mir, die Tür, und wer hereinkommt, bevor er da ist.', 'Suzu sagt, der Spiegel sei ihr bester Kollege: Er spielt alles nach und will nie Gage.'] },
    { id: 'handspiegel', name: 'Handspiegel', r: [220, 78, 12, 14], st: [224, 124, 'B'], when: function (S, G) { return !G.flags['spiegelGenommen']; },
      schau: 'Ein kleiner Handspiegel aus poliertem Bronze. In der Sonne wirft er einen Lichtfleck wie ein Ruf.',
      nimm: async function (A) { if (A.G.act < 3) return A.sagt('suzu', 'Finger weg! Den brauche ich, um mich zu bewundern. Frag später noch mal, wenn du mir etwas schuldest. Oder ich dir.'); await A.sagt('suzu', 'Nimm ihn. Du schuldest mir einen Auftritt. Und du siehst aus wie jemand, der Licht braucht.'); await A.greif('mittel'); A.set('spiegelGenommen'); A.gib('spiegel'); A.neu(); } },
    { id: 'trommel', name: 'Gerissene Schultertrommel', r: [254, 84, 24, 16], st: [264, 124, 'B'], when: function (S, G) { return !G.flags['a2.trommel']; },
      schau: 'Eine Kotsuzumi, die Schultertrommel. Die Hirschhaut ist gerissen. Daraus kocht man Leim, wenn man sie nicht mehr spielen kann.',
      nimm: async function (A) { if (!A.f('a2.kiriLeim')) return A.sag('Eine gerissene Trommel. Was soll ich damit? Ich bin Rōnin, kein Trommler.'); await A.sagt('suzu', 'Die Haut? Nimm sie. Zu schade zum Wegwerfen, zu kaputt zum Spielen. Wie ich nach der Parodie.'); await A.greif('mittel'); A.set('a2.trommel'); A.gib('trommelhaut'); A.neu(); } },
    { id: 'kostuem', name: 'Kostüme', r: [18, 24, 76, 58], st: [56, 124, 'B'], schau: ['Kostüme für Götter, Geister und einen Fürsten mit eingenähtem Bauch.', 'Das Fürstenkostüm hat Kraniche aufgemalt, nicht gestickt. Für die Bühne reicht Farbe. Für Matsuzōs Augen nicht.'] },
    { id: 'faecher', name: 'Fächer', r: [246, 16, 48, 18], st: [270, 124, 'B'], schau: 'Ein roter Tanzfächer an der Wand. Suzu sagt, mit einem Fächer kann man alles sagen, außer Nein. Dafür hat sie die Augenbrauen.' }
  ],
  talk: { suzu: { rede: function (A) { return A.G.act === 3 && FS.ACT3 ? FS.ACT3.dlgSuzu(A) : dlgSuzu2(A); }, with: {
    futter: async function (A) { await A.sagt('suzu', 'Mond über drei Wellen. Das trugen die Wächter des alten Fürsten innen im Ärmel. Ich habe einen gekannt, der es noch heute trägt. Er dachte, ich merke es nicht. Ich merke alles.'); await A.sag('Wer?'); await A.sagt('suzu', 'Ein Mann, der sein Kinn reibt, wenn er lügt. Mehr verrate ich nicht. Ich bin Schauspielerin, keine Verräterin. Das ist ein feiner Unterschied, aber er ernährt mich.'); A.notiz('Suzu kennt einen Mann, der das alte Abzeichen noch heute im Ärmel trägt – „einer, der sein Kinn reibt, wenn er lügt“.'); },
    maske: 'Suzu: „Die Maske steht dir. Sie hat denselben Ausdruck wie du: Ich weiß etwas, und es tut weh.“',
    spielverbot: async function (A) { if (FS.ACT3 && FS.ACT3.spielverbotGeben) return FS.ACT3.spielverbotGeben(A); } } } }
});
async function dlgSuzu2(A) {
  for (;;) {
    const k = await A.wahl([
      { t: 'Erzähl mir von deiner Parodie.', k: 'parodie' },
      { t: 'Was weißt du über den Kanzler?', k: 'sugino' },
      { t: 'Kann ich die Trommelhaut haben?', k: 'trommel', when: A.f('a2.kiriLeim') && !A.f('a2.trommel') },
      { t: 'Du hast mich gestern durchschaut. Machst du das bei allen?', k: 'durch', heart: 1, when: !A.f('a2.suzuFlirt') },
      { t: 'Ich muss weiter.', k: 'ende' }
    ]);
    if (k === 'ende') return;
    if (k === 'parodie') { await A.npcGeste('suzu', 'pose', 1400); await A.sagt('suzu', '„Der Fürst und sein Spiegel.“ Er steht vor dem Spiegel und übt, wie man würdevoll stirbt. Der ganze Hof hat gelacht. Er auch. Bis der Kanzler ihm erklärt hat, dass er nicht lachen darf.'); await A.sagt('suzu', 'Seitdem darf ich nicht auftreten. Ich bin die einzige Schauspielerin der Stadt, die für die Wahrheit Hausarrest hat.'); }
    if (k === 'sugino') { await A.sagt('suzu', 'Er weint auf Bestellung, er lacht auf Bestellung, und er bestellt sehr viel. Seine Stimme geht so –'); await A.sagt('suzu', '„Tono, ich kann nicht anders, der Schmerz –“', { color: '#a9d4a0' }); await A.sag('Das ist unheimlich gut.'); await A.sagt('suzu', 'Ich weiß. Das ist das Problem mit mir.'); A.set('a2.suzuStimme'); A.notiz('Suzu kann Suginos Stimme täuschend echt nachmachen.'); }
    if (k === 'trommel') { await A.sagt('suzu', 'Für Kiri? Leim kochen? Nimm sie. Die Nachbarn werden dir danken.'); A.set('a2.trommel'); A.gib('trommelhaut'); A.neu(); }
    if (k === 'durch') { A.set('a2.suzuFlirt'); await A.sagt('suzu', 'Bei allen, die etwas zu verbergen haben. Also bei allen.'); await A.sagt('suzu', 'Aber bei dir macht es mehr Spaß. Du versteckst dich so schlecht, dass es fast schon wieder Kunst ist.'); A.herz('suzu', 1); }
  }
}

// ================================================================== MASKENWERKSTATT (Kiri)
FS.room({
  id: 'werkstatt', name: 'Kiris Maskenwerkstatt', width: 320, floor: 'holz', music: 'werkstatt', amb: 'innen', start: [40, 126, 'R'], entries: { plan: [30, 128, 'R'] },
  walk: [[[16, 112], [304, 112], [304, 140], [16, 140]]], blocked: function () { return [[150, 104, 70, 12]]; }, scale: function (y) { return 0.95 + (y - 112) * 0.003; },
  init: function () { return { span: 0 }; },
  paint: function (S, G) {
    const b = new Img(320, 144, F.k0);
    for (let y = 0; y < 106; y++) for (let x = 0; x < 320; x++) b.px(x, y, tex.planksV(x, y, R('c0 c1 c2 c3'), 10, 9));
    sc.beam(b, 0, 320, 0, 5); [0, 160, 314].forEach(function (x) { sc.pillar(b, x, 0, 106, 6); });
    // Masken an der Wand
    const M = [[184, 24, 'w'], [206, 22, 'r'], [228, 26, 'w'], [250, 22, 'k'], [272, 26, 'w'], [190, 50, 'c'], [214, 52, 'w'], [238, 50, 'r'], [262, 52, 'c']];
    M.forEach(function (m) { const Rr = R(m[2] === 'w' ? 'w1 w2 w3 w4' : (m[2] === 'r' ? 'r2 r3 r4 r5' : (m[2] === 'k' ? 'k2 g0 g1 g2' : 'c2 c3 c4 c5'))); b.ellipse(m[0], m[1], 7, 9, function (x, y) { return ramp(Rr, 0.75 - Math.hypot(x - m[0] + 2, y - m[1] + 3) / 14, x, y); }); b.px(m[0] - 3, m[1] - 1, F.k1); b.px(m[0] + 3, m[1] - 1, F.k1); b.hl(m[0] - 2, m[0] + 2, m[1] + 5, m[2] === 'r' ? F.k1 : F.r3); });
    // Fenster mit Licht
    b.rect(40, 18, 60, 40, F.b2); for (let y = 20; y < 56; y++) for (let x = 42; x < 98; x++) b.px(x, y, ramp(R('w2 w3 w4 l0'), 0.6 + (FS.hash(x, y) - 0.5) * 0.1, x, y)); for (let x = 42; x < 98; x += 8) b.vl(x, 20, 55, F.b3); for (let y = 28; y < 56; y += 9) b.hl(42, 97, y, F.b3);
    // Werkbank mit Werkzeug und Holzblöcken
    b.rect(150, 86, 70, 20, F.b3); b.hl(148, 221, 85, F.c3); b.hl(148, 221, 86, F.c2);
    [[156, 80, 'block'], [172, 82, 'chisel'], [182, 81, 'chisel'], [196, 78, 'block2'], [210, 82, 'mallet']].forEach(function (o) { const x = o[0], y = o[1]; if (o[2] === 'block') { b.rect(x, y, 10, 6, F.c4); b.hl(x, x + 9, y, F.c5); } else if (o[2] === 'block2') { b.ellipse(x + 5, y + 4, 6, 5, F.c4); b.px(x + 3, y + 3, F.k1); b.px(x + 7, y + 3, F.k1); } else if (o[2] === 'chisel') { b.vl(x, y, y + 4, F.b5); b.px(x, y - 1, F.g5); } else { b.rect(x, y, 6, 3, F.b4); b.vl(x + 3, y + 3, y + 5, F.b2); } });
    // Leimtopf, Späne
    b.ellipse(118, 112, 7, 4, F.k2); b.ellipse(118, 110, 6, 2, F.o2);
    sc.boards(b, 0, 320, 106, 144, 'b0 b1 b2 b3', 160);
    for (let i = 0; i < 40; i++) { const x = 140 + hash(i, 1) * 100, y = 110 + hash(i, 2) * 30; b.px(Math.round(x), Math.round(y), F.c5); if (i % 3) b.px(Math.round(x) + 1, Math.round(y), F.c4); }
    FS.light(b, FS.lf.sum(FS.lf.circle(70, 60, 130, 120, 1.6), FS.lf.vignette(320, 144, 1.4)));
    return b;
  },
  anim: function (fb, v) {
    // Ein heller Span rollt über den dunklen Boden, sobald die Tür aufgeht (beim Betreten)
    const S = v.S; if (S.spanT === undefined) return; const k = (v.t - S.spanT) / 2.6; if (k < 0 || k > 1.4) return; const x = 24 + Math.min(1, k) * 110, y = 134 - Math.sin(Math.min(1, k) * Math.PI) * 2; fb.ellipse(x, y, 2.2, 1.6, F.c5); fb.px(Math.round(x + Math.cos(k * 30) * 1.5), Math.round(y + Math.sin(k * 30)), F.c3);
    for (let i = 0; i < 18; i++) { const x = 40 + ((hash(i, 7) * 60 + v.t * 3) % 60), y = 20 + ((hash(i, 8) * 80 + v.t * (4 + hash(i, 9) * 3)) % 86); if (bayer(Math.round(x), Math.round(y)) < 0.5) fb.px(Math.round(x), Math.round(y), F.w4); }
  },
  npcs: function (S, G) { const l = []; if (G.act >= 2 && G.act <= 4) l.push({ id: 'kiri', x: G.flags['maskeRepariert'] ? 200 : 186, y: 120, dir: 'L' }); return l; },
  enter: async function (A) {
    A.S.spanT = A.gt / 1000; A.sfx('schiebetuer');
    if (A.G.act === 2 && A.erstmals('a2.werkstatt')) { await A.erz('Die Tür geht auf. Ein heller Span rollt über den dunklen Boden, als wollte er mich begrüßen.'); await A.sagt('kiri', 'Schuhe aus, Schwert ab, Ausreden draußen lassen. Was willst du?'); }
    if (A.G.act >= 3 && FS.ACT3 && FS.ACT3.werkstattEnter) await FS.ACT3.werkstattEnter(A);
  },
  hotspots: [
    ZUM_PLAN(0, 60, 14, 70, [18, 128, 'L']),
    { id: 'masken', name: 'Masken an der Wand', r: [176, 12, 104, 52], st: [230, 120, 'B'], schau: ['Flussgötter, Füchse, eine Dämonin mit Zahnlücke. Kiri hat jeder ein Gesicht gegeben, das man nicht vergisst.', 'Eine Maske ist nicht fertig: Sie hat noch keine Augen. Kiri sagt, die Augen schnitzt man zuletzt, sonst sieht die Maske einem bei der Arbeit zu.'] },
    { id: 'werkbank', name: 'Werkbank', r: [148, 76, 74, 30], st: [184, 120, 'B'], schau: 'Stechbeitel in zehn Breiten, Holzblöcke aus Paulownia und Zypresse, ein Klöppel, der aussieht, als hätte er schon Köpfe gesehen.', nimm: 'Kiris Werkzeug fasst nur Kiri an. Das hat sie mir mit einem Beitel in der Hand erklärt.' },
    { id: 'leimtopf', name: 'Leimtopf', r: [110, 104, 16, 10], st: [118, 124, 'B'], schau: function (A) { return A.f('maskeRepariert') ? A.sag('Der Leimtopf. Er riecht noch nach Suzus Trommel.') : A.sag('Ein leerer Leimtopf. Riecht nach nassem Hund und Tempel. Kiri braucht neuen Leim.'); } },
    { id: 'fenster', name: 'Fenster', r: [40, 16, 62, 44], st: [70, 120, 'B'], schau: 'Papierfenster, davor tanzt Holzstaub im Licht. Wie Schnee, nur wärmer.' }
  ],
  talk: { kiri: { rede: function (A) { return A.G.act >= 3 && FS.ACT3 && FS.ACT3.dlgKiri ? FS.ACT3.dlgKiri(A) : dlgKiri2(A); }, with: {
    maske: function (A) { return kiriMaske(A); },
    leim: async function (A) { if (!A.f('a2.kiriMaske')) return A.sagt('kiri', 'Leim? Danke. Wofür?'); A.weg('leim'); A.set('a2.leimDa'); await A.sagt('kiri', 'Hirschhaut-Leim. Gut gekocht. Du hast Talent für Dinge, die stinken.'); return weiter(A); },
    pfloecke: async function (A) { await FS.RAETSEL.kiriPfloecke(A); return weiter(A); },
    trommelhaut: 'Kiri: „Roh nützt mir die Haut nichts. Die muss gekocht werden. Ich habe hier keinen Herd, ich habe hier Holz. Holz und Feuer vertragen sich schlecht.“',
    futter: async function (A) { await A.sagt('kiri', 'Mond über drei Wellen, gestickt. Ich habe das Zeichen für die Maske des alten Fürsten geschnitzt. Die Wache hat es nachgestickt. Schlecht.'); } } } }
});
async function kiriMaske(A) {
  if (A.f('maskeRepariert')) return A.sagt('kiri', 'Sie hält. Sie wird halten. Länger als wir beide, fürchte ich.');
  A.set('a2.kiriMaske');
  await A.sagt('kiri', 'Zeig her.');
  await A.npcGeste('kiri', 'blow', 1200);
  await A.sagt('kiri', 'Das ist meine Arbeit. Der Flussgott für den alten Fürsten. Paulownia aus dem Bergtempel. Den Riss hat sie im Wasser bekommen.');
  await A.sag('Und wenn ich dir sage, dass ich diese Maske repariert gesehen habe? Drei Pflöcke auf der Innenseite. Deine Handschrift.');
  await A.sagt('kiri', 'Pflöcke statt Leim allein, ja, so würde ich das machen. Aber ich habe sie nicht repariert. Daran würde ich mich erinnern. Ich erinnere mich an jeden Span, den ich je verloren habe.');
  await A.sagt('kiri', 'Du hast etwas gesehen, das ich noch nicht gemacht habe. Entweder lügst du, oder du hast seltsame Augen.');
  await A.sag('Seltsame Augen. Und eine seltsame Maske.');
  await A.sagt('kiri', 'Gut. Dann mache ich die Reparatur, die du gesehen hast. Dafür brauche ich drei Dinge.');
  await A.sagt('kiri', 'Leim. Hirschhaut-Leim, gekocht, meiner ist alle. Und die Reihenfolge der Pflöcke, die du gesehen haben willst.');
  A.set('a2.kiriLeim'); A.notiz('Kiri erkennt die Maske als ihre Arbeit. Sie will die Reparatur machen, die ich in der Gegenwart gesehen habe. Dazu braucht sie gekochten Hautleim, die Reihenfolge der Pflöcke – und Pflöcke aus dem Holz der Maske.');
  await FS.RAETSEL.kiriPfloeckeFrage(A);
}
async function weiter(A) {
  if (A.f('maskeRepariert')) return;
  if (FS.RAETSEL.kiriBereit(A)) return reparatur(A);
  const l = FS.RAETSEL.kiriFehlt(A);
  await A.sagt('kiri', 'Gut. Jetzt brauche ich noch ' + l.join(' und ') + '.');
}
async function ordnung(A) {
  await A.sagt('kiri', 'Also. Drei Pflöcke. Was stand rechts?');
  const r = await A.wahl([{ t: 'Rechts: die Welle.', k: 'w' }, { t: 'Rechts: der Mond.', k: 'm' }, { t: 'Rechts: die Kiefer.', k: 'k' }]);
  await A.sagt('kiri', 'Und in der Mitte?');
  const m = await A.wahl([{ t: 'Mitte: die Welle.', k: 'w' }, { t: 'Mitte: der Mond.', k: 'm' }, { t: 'Mitte: die Kiefer.', k: 'k' }]);
  await A.sagt('kiri', 'Und links?');
  const l = await A.wahl([{ t: 'Links: die Welle.', k: 'w' }, { t: 'Links: der Mond.', k: 'm' }, { t: 'Links: die Kiefer.', k: 'k' }]);
  if (r === 'w' && m === 'm' && l === 'k') { await A.sagt('kiri', 'Von rechts gelesen: Erst steigt die Welle, dann der Mond, die Kiefer bleibt am Ufer. So schreibt man es auf eine Rolle. So würde ich es schnitzen.'); A.set('a2.ordnung'); return true; }
  if (r === 'k' && m === 'm' && l === 'w') { await A.sagt('kiri', 'Von links gelesen? Dann läuft die Maserung gegen die Schrift. So habe ich das nie gemacht und werde es nie machen. Denk noch mal nach. Wie liest man eine Rolle?'); return false; }
  await A.sagt('kiri', 'Dann wäre der Mond unter der Welle ertrunken. Nein. Das war nicht meine Hand. Erinnere dich genauer.'); return false;
}
async function reparatur(A) {
  await A.sagt('kiri', 'Dreh dich um. Ich mag nicht, wenn man mir beim Arbeiten zusieht.');
  await A.blick('L');
  await A.blende(1, 500); A.sfx('meissel'); await A.wait(400); A.sfx('meissel'); await A.wait(500); A.sfx('holz'); await A.blende(0, 500);
  A.set('maskeRepariert'); A.notiz('Kiri hat die Maske repariert: Welle, Mond, Kiefer. Jetzt gleicht sie der Maske in Tadas Laden.'); A.aufgabe();
  FS.UI.renderInv();
  await A.blick('R');
  await A.sagt('kiri', 'Fertig. Komisch. Meine Hände wussten es, bevor ich es wusste. Als hätte ich es schon hundertmal gemacht.');
  await A.sagt('kiri', 'Weißt du, was mein Lehrer über die Flussgott-Masken gesagt hat? „Eine Maske lügt nur, wenn keiner hinsieht.“ Er meinte: Sie wirkt nur ungesehen. Wer sie trägt, wenn ihn kein Auge sieht, den nimmt der Fluss mit. Dorthin, wo er schon einmal war. Oder noch sein wird.');
  await A.sag('An denselben Ort. In die andere Zeit.');
  await A.sagt('kiri', 'Du sagst das, als hättest du es ausprobiert.');
  A.notiz('Kiris Lehrer: „Eine Maske lügt nur, wenn keiner hinsieht.“ Die Flussgott-Maske nimmt den mit, der sie ungesehen trägt – an denselben Ort, in die andere Zeit.');
}
async function dlgKiri2(A) {
  for (;;) {
    const k = await A.wahl([
      { t: 'Kannst du dir diese Maske ansehen?', k: 'maske', when: A.hat('maske') && !A.f('a2.kiriMaske') },
      { t: 'Ich weiß jetzt die Reihenfolge der Pflöcke.', k: 'ordnung', when: A.f('a2.kiriMaske') && !A.f('a2.ordnung') },
      { t: 'Woher bekomme ich Hirschhaut-Leim?', k: 'leim', when: A.f('a2.kiriLeim') && !A.f('a2.leimDa') && !A.hat('leim') },
      { t: 'Pflöcke aus demselben Holz – wo finde ich die?', k: 'pfl', when: A.f('a2.kiriMaske') && !A.f('a2.kastenFrei') && !A.f('maskeRepariert') },
      { t: 'Wie bekommt man das Kästchen deines Meisters auf?', k: 'kasten', when: A.f('a2.kastenFrei') && !A.f('a2.kastenOffen') },
      { t: 'Die Pflöcke aus dem Kästchen. Und ein Brief für dich.', k: 'pfl2', when: A.hat('pfloecke') },
      { t: 'Wer bezahlt dich eigentlich?', k: 'geld' },
      { t: 'Was schnitzt du gerade?', k: 'gerade', when: A.f('maskeRepariert') },
      { t: 'Du hast schöne Hände. Und gefährliche.', k: 'flirt', heart: 1, when: !A.f('a2.kiriFlirt') },
      { t: 'Bis später.', k: 'ende' }
    ]);
    if (k === 'ende') return;
    if (k === 'maske') await kiriMaske(A);
    if (k === 'ordnung') { if (await ordnung(A)) await weiter(A); }
    if (k === 'pfl') await FS.RAETSEL.kiriPfloeckeFrage(A);
    if (k === 'kasten') { await A.sagt('kiri', 'Wenn ich das wüsste. Mein Meister sagte nur: Das Kästchen hört auf Gedichte, nicht auf Finger.'); await A.sagt('kiri', 'Und er hat stundenlang vor dem Wandschirm da gesessen. Vier Tiere, vier Jahreszeiten. Erklärt hat er mir den auch nie.'); }
    if (k === 'pfl2') { await FS.RAETSEL.kiriPfloecke(A); await weiter(A); }
    if (k === 'leim') { await A.sagt('kiri', 'Aus einer alten Hirschhaut. Trommeln haben welche. Gerissene Trommeln hat jeder, der laut ist. Frag die Schauspielerin.'); await A.sagt('kiri', 'Kochen musst du sie selbst. Lange, in Wasser, auf einem richtigen Herd. Nicht hier, hier brennt sonst alles.'); }
    if (k === 'geld') { await A.sagt('kiri', 'Niemand. Der Hof schuldet mir seit drei Jahren das Geld für zwölf Masken. Der Kanzler sagt, in der Trauerzeit zahlt man nicht. Bei ihm ist immer Trauerzeit.'); await A.sagt('kiri', 'Ich will nach Kyōto. Ein Meister dort sucht jemanden für die großen Masken. Aber wer nicht bezahlt wird, kommt nicht weit.'); }
    if (k === 'gerade') { await A.sagt('kiri', 'Ein Gesicht ohne Augen. Ich weiß noch nicht, wessen. Vielleicht deins. Du hast ein Gesicht, das zwei Dinge gleichzeitig denkt.'); await A.npcGeste('kiri', 'blow', 900); }
    if (k === 'flirt') { A.set('a2.kiriFlirt'); await A.sagt('kiri', 'Gefährlich? Ich habe noch keinen Mann geschnitzt.'); await A.sagt('kiri', '… Aber ich habe darüber nachgedacht. Rein beruflich.'); A.herz('kiri', 1); }
  }
}

// ================================================================== PAPIERHANDLUNG (Ayame)
FS.room({
  id: 'papier', name: 'Papierhandlung Kōzo-ya', width: 320, floor: 'holz', music: 'stadt', amb: 'strasse', start: [40, 126, 'R'], entries: { plan: [30, 128, 'R'] },
  walk: [[[16, 112], [304, 112], [304, 140], [16, 140]]], blocked: function () { return [[150, 104, 100, 10]]; }, scale: function (y) { return 0.95 + (y - 112) * 0.003; },
  paint: function (S, G) {
    const b = new Img(320, 144, F.k0);
    for (let y = 0; y < 106; y++) for (let x = 0; x < 320; x++) b.px(x, y, tex.plaster(x, y, R('w0 w1 w2 w3'), 0.46));
    sc.beam(b, 0, 320, 0, 6); [0, 104, 210, 314].forEach(function (x) { sc.pillar(b, x, 0, 106, 6); });
    // Regale mit Papierbögen in Farben
    for (let s = 0; s < 4; s++) { const y = 14 + s * 18; b.rect(214, y + 12, 96, 3, F.b3); for (let i = 0; i < 12; i++) { const Rr = ['w3', 'q4', 't6', 'y4', 'w4', 'v4', 'r5', 'p5'][(i + s * 3) % 8]; b.rect(218 + i * 7, y + 2, 6, 10, F[Rr]); b.hl(218 + i * 7, 223 + i * 7, y + 2, F.l0); } }
    // Papierkraniche an Fäden
    [[60, 20], [80, 30], [100, 18], [124, 28], [140, 16]].forEach(function (c) { b.vl(c[0], 6, c[1] - 2, F.g3); b.poly([[c[0] - 5, c[1]], [c[0], c[1] - 3], [c[0] + 5, c[1]], [c[0], c[1] + 2]], F.w4); b.px(c[0] + 5, c[1] - 1, F.r4); });
    // Tresen mit Laterne und Bestellbuch
    b.rect(150, 86, 100, 20, F.b2); b.hl(148, 251, 85, F.b5); b.hl(148, 251, 86, F.b4);
    b.rect(222, 64, 14, 22, F.w3); b.rect(221, 63, 16, 2, F.k2); b.rect(221, 85, 16, 2, F.k2);
    b.rect(166, 80, 22, 6, F.r1); b.hl(166, 187, 80, F.r3); b.rect(194, 82, 14, 4, F.w4);
    // Noren an der Tür
    sc.noren(b, 4, 26, 30, 30, 'v1 v2 v3 v4', true);
    sc.boards(b, 0, 320, 106, 144, 'b1 b2 b3 b4', 160);
    FS.light(b, FS.lf.sum(FS.lf.circle(229, 72, 80, 60, 1.6), FS.lf.circle(40, 60, 90, 80, 0.8), FS.lf.vignette(320, 144, 1.2)));
    sc.warm(b, FS.lf.circle(229, 72, 100, 80, 0.5));
    return b;
  },
  anim: function (fb, v) { FS.glow(fb, 229, 74, 18, v.t, 0.7); [[60, 20], [80, 30], [100, 18], [124, 28], [140, 16]].forEach(function (c, i) { const d = Math.sin(v.t * 1.5 + i) * 1.5; fb.px(Math.round(c[0] + d), c[1] + 3, F.g4); }); },
  npcs: function (S, G) { const l = []; if (G.act >= 2 && G.act <= 3) l.push({ id: 'ayame', x: 200, y: 120, dir: 'L' }); return l; },
  enter: async function (A) {
    if (A.G.act === 2 && A.erstmals('a2.papier')) { await A.sagt('ayame', 'Willkommen. Lass mich raten: Du brauchst kein Papier. Du brauchst Antworten. Antworten sind teurer.'); }
    if (A.G.act === 3 && FS.ACT3 && FS.ACT3.papierEnter) await FS.ACT3.papierEnter(A);
  },
  hotspots: [
    ZUM_PLAN(0, 60, 14, 70, [18, 128, 'L']),
    { id: 'laterne', name: 'Papierlaterne', r: [218, 60, 22, 28], st: [228, 120, 'B'], schau: 'Eine Laterne aus Ayames bestem Papier. Das Licht ist so klar, dass man durch Papier hindurch die Fasern zählen könnte.',
      with: { zettel: async function (A) { if (A.f('wasserzeichen')) return A.sag('Das Wasserzeichen kenne ich schon: der Mondhase.'); await A.greif('hoch'); A.set('wasserzeichen'); await A.sag('Gegen das Licht gehalten, zeigt der Zettel ein Wasserzeichen: ein Hase, der in einem Mond sitzt.'); await A.sagt('ayame', 'Mondhase. Mein Papier. Meine neueste Schöpfung, und ich bin sehr stolz darauf. Woher hast du das?'); A.notiz('Der Lieferzettel trägt das Wasserzeichen „Mondhase“ – Ayames Papier.'); A.aufgabe(); },
        schriftprobe: 'Gegen das Licht: zwölfmal „Trauer“ und ein Tränenfleck. Kein Wasserzeichen. Einfaches Übungspapier.',
        bestellung: 'Die Abschrift ist auf gewöhnlichem Papier. Ayame verschwendet ihr gutes nicht an mich.' } },
    { id: 'buch', name: 'Bestellbuch', r: [164, 76, 26, 10], st: [176, 120, 'B'], schau: 'Ayames Bestellbuch. In roter Seide gebunden. Wer darin steht, steht nackt da, sagt sie.', nimm: 'Ayame legt eine Hand darauf, ohne hinzusehen. Ihre Hand ist schneller als meine Absicht.' },
    { id: 'regal', name: 'Papierregal', r: [212, 12, 100, 74], st: [262, 120, 'B'], schau: ['Washi in allen Farben. Ein Bogen in Eisvogelblau kostet so viel wie mein Mittagessen. Für eine Woche.', 'Ayame sortiert nicht nach Farbe, sondern nach Kunden. „Das hier ist der Hofdichter. Das ist die Witwe Yasuda. Das ist Liebe, die sich nicht traut.“'] },
    { id: 'kraniche', name: 'Papierkraniche', r: [50, 6, 100, 30], st: [100, 120, 'B'], schau: 'Hundert Papierkraniche an Fäden, alle gleich gefaltet. Nein: einer ist anders. Sein Schnabel zeigt zur Tür.' }
  ],
  talk: { ayame: { rede: function (A) { return A.G.act === 3 && FS.ACT3 && FS.ACT3.dlgAyame ? FS.ACT3.dlgAyame(A) : dlgAyame2(A); }, with: {
    zettel: async function (A) { if (!A.f('wasserzeichen')) return A.sagt('ayame', 'Ein Lieferzettel. Halt ihn mal gegen meine Laterne. Papier erzählt mehr als Tinte.'); return ayameBuch(A); },
    schriftprobe: async function (A) { if (!A.f('wasserzeichen')) return A.sagt('ayame', 'Eine Schriftprobe? Schön. Aber was soll ich damit vergleichen?'); if (A.f('a2.bestellung')) return A.sagt('ayame', 'Die habe ich schon gesehen. Bunzōs Hand.'); A.weg('schriftprobe'); await A.sagt('ayame', 'Bunzō. Der Schreiber des Kanzlers. Und dieselbe Hand wie auf deinem Zettel – sieh dir das „Reis“ an, er macht den Haken immer zu lang, wie einen Fischschwanz.'); await A.sagt('ayame', 'Du hast mir etwas gegeben, ich gebe dir etwas. So arbeite ich.'); return gibBestellung(A); },
    futter: async function (A) { await A.sagt('ayame', 'Seide aus Kyōto, nachgefärbt. Wer so etwas bestellt, will, dass es teuer ist und niemand es sieht. Ein Mann mit einem Geheimnis und einem Herzen dafür.'); await A.sagt('ayame', 'Mehr weiß ich nicht.'); await A.sag('Du lügst.'); await A.sagt('ayame', 'Natürlich. Aber freundlich.'); } } } }
});
async function gibBestellung(A) { A.set('a2.bestellung'); A.gib('bestellung'); await A.sagt('ayame', 'Mondhase gibt es erst seit diesem Frühling. Die erste Bütte. Und gekauft hat sie fast nur die Schreibstube des Kanzlers. Zweihundert Bogen und Zinnober, aber nie Trauerpapier – obwohl er ständig weint.'); A.notiz('Ayame: Mondhase-Papier gibt es erst seit diesem Frühling. Käufer: die Schreibstube des Kanzlers (Bunzō).'); A.aufgabe(); }
async function ayameBuch(A) {
  if (A.f('a2.bestellung')) return A.sagt('ayame', 'Ich habe dir schon alles gesagt, was ich sagen will. Und ein bisschen mehr.');
  await A.sagt('ayame', 'Mondhase. Und du willst wissen, wer so etwas kauft.');
  await A.sagt('ayame', 'Ich verrate meine Kunden nicht. Die halbe Stadt kauft bei mir und redet dabei. Wenn ich rede, redet keiner mehr.');
  const k = await A.wahl([
    { t: 'Dann rate ich: Was würde ich bei dir bestellen?', k: 'flirt', heart: 1 },
    { t: 'Ich bringe dir etwas Gleichwertiges. Was willst du?', k: 'sach' },
    { t: 'Leute verhungern, weil jemand mit deinem Papier lügt.', k: 'druck' }
  ]);
  if (k === 'flirt') {
    await A.sagt('ayame', 'Du? Einen Bogen grobes Papier, weil du dir nichts Schönes gönnst. Und heimlich einen Bogen Seidenpapier, für einen Brief, den du nie abschickst.');
    const k2 = await A.wahl([{ t: 'Und du bestellst immer einen Bogen mehr, als du brauchst. Für den Fall, dass jemand Interessantes kommt.', k: 'treffer', heart: 1 }, { t: 'Falsch geraten. Ich schreibe keine Briefe.', k: 'nein' }]);
    if (k2 === 'treffer') { await A.sagt('ayame', '…'); await A.npcGeste('ayame', 'fold', 1200); await A.sagt('ayame', 'Das hat mir noch keiner gesagt. Gut. Wer mich lesen kann, darf mein Buch lesen. Eine Seite.'); A.herz('ayame', 1); return gibBestellung(A); }
    await A.sagt('ayame', 'Schade. Dann bleibt mein Buch zu. Bring mir etwas, das ich noch nicht weiß. Eine Handschrift, zum Beispiel.'); A.set('a2.ayameWill'); return;
  }
  if (k === 'sach' || k === 'druck') {
    if (k === 'druck') await A.sagt('ayame', 'Das weiß ich besser als du. Ich verkaufe Papier, auf dem man Totenlisten schreibt. Trotzdem.');
    await A.sagt('ayame', 'Bring mir die Handschrift des Mannes, der den Zettel geschrieben hat. Eine Probe. Wenn ich sie sehe, weiß ich, ob ich ihn kenne. Dann gebe ich dir die Seite aus meinem Buch.');
    A.set('a2.ayameWill'); A.notiz('Ayame will eine Schriftprobe des Zettelschreibers sehen. Dann zeigt sie mir ihr Bestellbuch.'); A.aufgabe();
  }
}
async function dlgAyame2(A) {
  for (;;) {
    const k = await A.wahl([
      { t: 'Was verkaufst du hier eigentlich?', k: 'was' },
      { t: 'Ich habe einen Lieferzettel. Wer kauft dieses Papier?', k: 'buch', when: A.hat('zettel') && A.f('wasserzeichen') && !A.f('a2.bestellung') },
      { t: 'Kennst du die Witwe Yasuda?', k: 'kaede' },
      { t: 'Wer bist du wirklich?', k: 'wer', when: A.f('a2.bestellung') },
      { t: 'Ich komme wieder.', k: 'ende' }
    ]);
    if (k === 'ende') return;
    if (k === 'was') { await A.sagt('ayame', 'Papier. Und Zuhören. Wer Papier kauft, will etwas sagen. Ich höre es, bevor es geschrieben ist.'); await A.npcGeste('ayame', 'fold', 1200); await A.sagt('ayame', 'Der Hofdichter kauft Goldpapier, wenn er verliebt ist, und Grau, wenn er Geld braucht. Seit drei Wochen kauft er Grau.'); }
    if (k === 'buch') await ayameBuch(A);
    if (k === 'kaede') { await A.sagt('ayame', 'Sie kauft doppelt so viel Rechenpapier wie eine ehrliche Speicherverwalterin braucht. Entweder rechnet sie zweimal, oder sie führt zwei Bücher.'); A.notiz('Ayame: Kaede kauft doppelt so viel Rechenpapier wie nötig – „zwei Bücher?“'); }
    if (k === 'wer') { await A.sagt('ayame', 'Eine Papierhändlerin, die zu viel weiß und zu gut klettert.'); await A.sag('Zu gut klettert?'); await A.sagt('ayame', 'Habe ich das gesagt? Das muss das Papier gewesen sein. Es raschelt manchmal Wahrheiten.'); }
  }
}

// ================================================================== SPEICHERSTEG
const SW = 480;
FS.room({
  id: 'steg', name: 'Speichersteg', width: SW, floor: 'holz', music: 'fluss', amb: 'fluss', start: [40, 126, 'R'], entries: { plan: [30, 126, 'R'] },
  walk: [[[10, 108], [470, 108], [470, 134], [10, 134]]], blocked: function () { return [[288, 104, 40, 10]]; }, scale: function (y) { return 0.92 + (y - 110) * 0.004; },
  paint: function (S, G) {
    const b = new Img(SW, 144, F.k0); const dawn = G.act === 5;
    sc.sky(b, SW, 70, dawn ? 'dawn' : (G.act === 4 ? 'night' : 'grey')); sc.hills(b, SW, 60, 'g1 g2 g3 g4', 7, 14);
    // Speicherhäuser (Kura) mit Siegeln
    [[20, 120], [140, 110], [250, 100]].forEach(function (k, i) {
      const x = k[0], w = k[1] - 10; for (let y = 26; y < 104; y++) for (let xx = x; xx < x + w; xx++) b.px(xx, y, y > 82 ? tex.stone(xx, y, R('g0 g1 g2 g3')) : tex.plaster(xx, y, R('w1 w2 w3 w4'), 0.65));
      sc.roof(b, x - 6, x + w + 6, 16, 28, 'k1 g0 g1 g2', 3); b.rect(x + w / 2 - 12, 56, 24, 34, F.k2); b.rect(x + w / 2 - 10, 58, 20, 30, F.b1);
      b.rect(x + w / 2 - 3, 64, 6, 18, F.w4); b.vl(x + w / 2, 66, 80, F.r3); b.ellipse(x + w / 2, 74, 2, 2, F.r4);
      for (let yy = 40; yy < 52; yy += 6) b.hl(x + 6, x + w - 6, yy, F.w0);
    });
    // Steg
    for (let y = 104; y < 136; y++) for (let x = 0; x < SW; x++) b.px(x, y, tex.planksH(x, y, R('b1 b2 b3 b4'), 4, 11));
    for (let x = 6; x < SW; x += 40) { b.rect(x, 132, 4, 12, F.b1); b.hl(x, x + 3, 132, F.b3); }
    sc.water(b, 0, SW, 136, 144);
    // Reisballen und Schreibpult
    [[300, 92], [312, 96], [322, 90], [306, 84], [330, 98]].forEach(function (t) { sc.tawara(b, t[0], t[1], 16, 10); });
    b.rect(380, 94, 28, 14, F.b2); b.hl(378, 409, 93, F.b4); b.rect(382, 90, 10, 4, F.w4); b.rect(396, 108, 9, 8, F.c1); b.hl(396, 404, 108, F.c3);
    if (!G.flags['a2.korb']) { b.px(399, 107, F.w4); b.px(401, 106, F.w3); }
    FS.light(b, FS.lf.vignette(SW, 144, 0.8));
    if (G.act === 4) sc.night(b);
    return b;
  },
  anim: function (fb, v) {
    FS.water(fb, 0, 136, 320, 8, v.t, R('t1 t2 t3 t4 t5'), v.kx);
    // Ein leeres Boot schlägt gegen einen Pfosten
    const bx = 446 - v.kx, sw = Math.sin(v.t * 1.4) * 3, by = 138; if (bx > -60 && bx < 330) { fb.poly([[bx - 20 + sw, by - 3], [bx + 16 + sw, by - 5], [bx + 12 + sw, by + 2], [bx - 16 + sw, by + 3]], F.b2); fb.hl(Math.round(bx - 19 + sw), Math.round(bx + 15 + sw), by - 4, F.b4); fb.rect(Math.round(bx + 18), 128, 4, 16, F.b1); }
    if (Math.sin(v.t * 1.4) > 0.995 && v.G.act !== 4) FS.audio.sfx('boot');
  },
  npcs: function (S, G) { const l = []; if (G.act === 2 && !G.flags['a2.bunzoWeg']) l.push({ id: 'bunzo', x: 394, y: 118, dir: 'L' }); if (G.act === 2) l.push({ key: 'wache1', id: 'wache', x: 210, y: 118, dir: 'R', name: 'Speicherwache' }); return l; },
  enter: async function (A) {
    if (A.G.act === 2 && A.erstmals('a2.steg')) { await A.sag('Der Speichersteg. Drei Speicher, drei Siegel, genug Reis für einen Winter. Und am Fluss hungern die Leute.'); await A.erz('Ein leeres Boot schlägt gegen einen Pfosten. Immer wieder. Als wollte es herein.'); }
    if (A.G.act >= 5 && FS.ACT5 && FS.ACT5.stegEnter) await FS.ACT5.stegEnter(A);
  },
  hotspots: [
    ZUM_PLAN(0, 70, 12, 66, [14, 126, 'L']),
    { id: 'speicher', name: 'Versiegelte Speicher', r: [16, 20, 330, 70], st: [170, 116, 'B'], prio: -2, schau: ['Papiersiegel mit dem Zeichen des Kanzlers. „Geschlossen für die Dauer der Trauer.“ Die Trauer um einen Fürsten, der noch lebt.', 'Unter dem Siegel des mittleren Speichers ist das Holz frisch abgeschabt. Jemand öffnet und schließt hier nachts.'], oeffne: 'Das Siegel zu brechen hieße, dem Kanzler einen Grund zu geben. Er sucht schon nach einem.' },
    { id: 'ballen', name: 'Reisballen', r: [296, 80, 52, 30], st: [314, 120, 'B'], schau: 'Reisballen, verschnürt. Ein paar sind aufgerissen. Die Schnur trägt einen merkwürdigen Knoten.', nimm: async function (A) { if (A.hat('sackfaden') || A.f('a2.faden')) return A.sag('Ein Stück Schnur reicht mir.'); await A.greif('tief'); A.set('a2.faden'); A.gib('sackfaden'); await A.sag('Ich nehme ein Stück Schnur von einem aufgerissenen Ballen. Der Knoten ist kunstvoll: zweimal umschlungen, dann durch sich selbst gesteckt.'); A.notiz('An manchen Reisballen am Steg: ein besonderer Knoten, der mit einem Zug am kurzen Ende aufgeht.'); } },
    { id: 'pult', name: 'Schreibpult', r: [378, 88, 32, 20], st: [372, 122, 'R'], schau: function (A) { return A.f('a2.bunzoWeg') ? A.sag('Bunzōs Pult, verlassen. Nur der Pinsel liegt noch da, nass.') : A.sag('Bunzōs Schreibpult. Er zählt Reisballen und schreibt dabei Zahlen, die nicht zu den Ballen passen.'); } },
    { id: 'korb', name: 'Papierkorb', r: [394, 104, 14, 12], st: function (S, G) { return [410, 124, 'L']; }, when: function (S, G) { return !G.flags['a2.korb']; },
      schau: 'Ein Korb voller zerknüllter Bögen. Bunzō wirft weg wie ein Dichter: viel und mit Seufzern.',
      nimm: async function (A) { if (!A.f('a2.bunzoWeg')) { await A.sagt('bunzo', 'Finger weg! Das ist Abfall des Kanzleramts! Der ist geheim! Auch der Abfall!'); return; } return korbLeeren(A); },
      with: { staebchen: async function (A) { if (!A.f('a2.bunzoWeg')) { await A.greif('tief'); await A.sag('Mit den Totenstäbchen, ganz leise …'); await A.sagt('bunzo', 'Fischen Sie etwa mit Totenstäbchen in meinem Papierkorb?! Das ist das Pietätloseste, was ich je … das schreibe ich auf!'); await A.sag('Er schreibt es auf. Auf Papier. Das er danach in den Korb wirft.'); return; } return korbLeeren(A); } } },
    { id: 'boot', name: 'Leeres Boot', r: [420, 124, 50, 16], st: [440, 126, 'R'], schau: 'Ein leeres Boot, das gegen den Pfosten schlägt. Am Bug klebt ein Reiskorn. Nachts fährt hier jemand Reis, der nicht da sein dürfte.', benutze: 'Ohne Ruder? Der Fluss würde mich bis ans Meer bringen, und dort spricht man einen Dialekt, den ich nicht verstehe.' }
  ],
  talk: {
    bunzo: { rede: function (A) { return dlgBunzo2(A); }, with: { zettel: async function (A) { await A.sagt('bunzo', 'Ein Lieferzettel! Woher – ich meine, ja, ein ganz gewöhnlicher Lieferzettel, ich schreibe hundert davon am Tag, ich kenne keinen.'); await A.npcGeste('bunzo', 'wipe', 900); } } },
    wache1: { name: 'Speicherwache', rede: async function (A) { await A.sagt('wache1', 'Weitergehen. Hier gibt’s nichts zu sehen außer Siegel, und die gucken zurück.'); } }
  }
});
async function korbLeeren(A) { await A.greif('tief'); A.set('a2.korb'); A.gib('schriftprobe'); if (!A.hat('zettel')) { A.gib('zettel'); await A.sag('Ein Übungsblatt mit zwölfmal „Trauer“. Und ein Lieferzettel, verkleckst, aber lesbar. Ein Entwurf.'); } else await A.sag('Ein Übungsblatt: zwölfmal das Zeichen für „Trauer“. Seine Handschrift.'); A.neu(); A.aufgabe(); }
async function dlgBunzo2(A) {
  for (;;) {
    const k = await A.wahl([
      { t: 'Was zählst du da?', k: 'zaehl' },
      { t: 'Wohin geht der Reis?', k: 'wohin' },
      { t: 'Der Kanzler ruft dich. Sofort. Zur Bühne.', k: 'trick', when: A.f('a2.suzuStimme') || A.f('a2.mantel') },
      { t: 'Weiter so.', k: 'ende' }
    ]);
    if (k === 'ende') return;
    if (k === 'zaehl') { await A.sagt('bunzo', 'Ballen. Ich zähle Ballen, und dann schreibe ich auf, was der Kanzler sagt, dass ich gezählt habe. Das ist Verwaltung.'); }
    if (k === 'wohin') { await A.sagt('bunzo', 'An Bedürftige. Laut Liste. Laut Liste sind die Bedürftigen sehr zahlreich und sehr … ruhig.'); await A.sag('Weil sie tot sind.'); await A.sagt('bunzo', 'Das habe ich nicht gesagt! Das habe ich nur gedacht! Gedanken sind nicht protokollpflichtig!'); }
    if (k === 'trick') { await A.sagt('bunzo', 'Sofort? Zur Bühne? Oh nein, oh nein, er hat bestimmt den Fehler in der Liste vom Dritten gefunden –'); await A.npcGeh('bunzo', 480, 118, true); A.npcWeg('bunzo'); A.set('a2.bunzoWeg'); await A.sag('Er läuft, als würde der Fluss ihn verfolgen. Sein Papierkorb bleibt allein zurück.'); return; }
  }
}

// ================================================================== FÄHRHÜTTE (Tome)
FS.room({
  id: 'faehre', name: 'Tomes Fährhütte', width: 320, floor: 'holz', music: 'fluss', amb: 'fluss', start: [40, 126, 'R'], entries: { plan: [30, 128, 'R'], boot: [270, 126, 'L'] },
  walk: [[[14, 112], [300, 112], [300, 138], [14, 138]]], blocked: function () { return [[120, 108, 50, 14]]; }, scale: function (y) { return 0.95 + (y - 112) * 0.003; },
  paint: function (S, G) {
    const b = new Img(320, 144, F.k0);
    sc.sky(b, 320, 60, G.act === 5 ? 'dawn' : 'grey');
    for (let y = 20; y < 108; y++) for (let x = 0; x < 230; x++) b.px(x, y, tex.planksV(x, y, R('c0 c1 c2 c3'), 7, 13));
    sc.roof(b, -4, 236, 6, 22, 'c0 c1 c2 c3', 0);
    for (let y = 9; y < 22; y++) for (let x = -4; x < 236; x++) if (FS.hash(x, y) < 0.3) b.px(x, y, F.c1);
    // Fenster zum Fluss
    b.rect(240, 30, 80, 78, F.k1); sc.water(b, 240, 320, 70, 108, 't2 t3 t4 t5'); FS.mountains(b, 240, 320, 70, 16, R('g2 g3 g4'), 8, 0.03);
    sc.pillar(b, 236, 6, 108, 5);
    // Herdstelle, Topf, zwei Schalen
    b.rect(120, 100, 50, 10, F.k2); b.ellipse(145, 98, 12, 4, F.g1); b.ellipse(145, 96, 9, 3, F.g2); FS.light(b, FS.lf.circle(145, 104, 30, 14, 1.6));
    b.ellipse(130, 106, 4, 2, F.b4); b.ellipse(160, 106, 4, 2, F.b4); b.ellipse(130, 105, 3, 1, F.w3); b.ellipse(160, 105, 3, 1, F.w3);
    // Knotenschnur an der Wand
    if (!G.flags['a2.schnur']) { b.vl(70, 26, 86, F.c3); for (let i = 0; i < 18; i++) b.ellipse(70, 30 + i * 3.2, i === 13 ? 2.5 : 1.2, i === 13 ? 2 : 1, i === 13 ? F.b2 : F.c2); b.hl(67, 73, 36, F.r4); }
    // Ruder, Strohhut
    b.line(200, 40, 214, 104, F.b4); b.rect(212, 96, 6, 10, F.b3); b.poly([[30, 40], [52, 40], [41, 32]], F.c3);
    sc.boards(b, 0, 320, 108, 144, 'b0 b1 b2 b3', 160);
    FS.light(b, FS.lf.sum(FS.lf.circle(145, 100, 110, 50, 1.0), FS.lf.circle(280, 60, 80, 70, 0.8), FS.lf.vignette(320, 144, 1.5)));
    return b;
  },
  anim: function (fb, v) { FS.water(fb, 240, 92, 80, 16, v.t, R('t2 t3 t4 t5'), 0); for (let i = 0; i < 4; i++) { const y = 92 - ((v.t * 6 + i * 6) % 24), x = 145 + Math.sin(v.t + i) * 3; if (bayer(Math.round(x), Math.round(y)) < 0.6) fb.px(Math.round(x), Math.round(y), F.g4); } },
  npcs: function (S, G) { const l = []; if (G.act >= 2 && G.act <= 4) l.push({ id: 'tome', x: 180, y: 122, dir: 'L', pose: 'seiza' }); return l; },
  enter: async function (A, entry) {
    if (A.G.act === 2 && A.erstmals('a2.faehre')) {
      await A.erz('Die alte Tome kniet am Herd. Sie sieht auf, sieht mich lange an.');
      await A.erz('Dann stellt sie eine zweite Schale auf den Boden und füllt sie mit Suppe. Ohne ein Wort.');
      await A.sag('Am Tor nennt man mich Feigling. Hier stellt man mir eine Schale hin.');
      A.set('a2.schale'); A.notiz('Tome hat mir wortlos eine zweite Schale hingestellt.');
    }
  },
  hotspots: [
    ZUM_PLAN(0, 60, 12, 70, [16, 128, 'L']),
    { id: 'schale', name: 'Zweite Schale', r: [124, 102, 12, 6], st: [118, 126, 'R'], when: function (S, G) { return !G.flags['a2.gegessen']; }, schau: 'Suppe aus Rettich und Flussfisch. Dünn, aber warm. Für mich.', benutze: async function (A) { await A.pose('seiza', 0); A.set('a2.gegessen'); A.neu(); await A.wait(800); await A.sag('Sie schmeckt wie damals, als ich mit nassen Kindern auf den Armen an dieser Tür stand.'); A.pose(null); await A.sagt('tome', 'Mm.'); A.gib('reisball'); await A.erz('Tome drückt mir ein Reisbällchen in die Hand und nickt zum Fluss hin.'); } },
    { id: 'schnur', name: 'Knotenschnur', r: [64, 24, 12, 64], st: [70, 122, 'B'], when: function (S, G) { return !G.flags['a2.schnur']; }, schau: 'Eine Schnur voller Knoten, an einem roten Faden aufgehängt. Kleine Knoten, große Knoten, einer dick wie eine Faust.',
      nimm: async function (A) { if (!A.f('a2.gegessen')) { await A.sagt('tome', 'Hm!'); return A.sag('Tome schüttelt den Kopf. Erst essen, dann fragen. Das ist hier Gesetz.'); } await A.sagt('tome', 'Wasser. Jeden Tag ein Knoten. Je höher, desto dicker.'); await A.greif('hoch'); A.set('a2.schnur'); A.gib('knotenschnur'); A.neu(); await A.sagt('tome', 'Zurückbringen.'); A.notiz('Tome hat mir ihre Knotenschnur geliehen: ein Knoten pro Tag, dick = hoher Pegel. Roter Faden = Laternenfest.'); A.aufgabe(); } },
    { id: 'boot', name: 'Zum Boot (übersetzen)', r: [250, 104, 60, 30], st: [280, 126, 'R'], schau: 'Draußen liegt Tomes Boot. Sie rudert, seit sie denken kann.', benutze: async function (A) { if (!A.f('a2.gegessen')) return A.sag('Tome sieht mich an, dann die Schale. Die Reihenfolge ist klar.'); await A.sagt('tome', 'Mm. Zum Hof?'); await A.gehZu('hof', 'boot'); }, exitLike: true },
    { id: 'fenster', name: 'Fenster zum Fluss', r: [240, 28, 80, 50], st: [260, 122, 'R'], schau: 'Der Fluss, breit und braun. Im Osten stehen die Höfe im Wasser bis zu den Fenstern.' }
  ],
  talk: { tome: { rede: async function (A) {
    if (A.G.act >= 4 && FS.ACT4 && FS.ACT4.dlgTome) return FS.ACT4.dlgTome(A);
    const k = await A.wahl([{ t: 'Danke für die Suppe.', k: 'danke' }, { t: 'Fährt man im Hochwasser über den Fluss?', k: 'faehre' }, { t: 'Weißt du, wer den Reis zu den Höfen bringt?', k: 'reis' }, { t: '(Schweigend nicken.)', k: 'nick' }]);
    if (k === 'danke') await A.sagt('tome', 'Kinder.');
    if (k === 'faehre') { await A.sagt('tome', 'Nein. Nie.'); await A.sagt('tome', 'Ich nicht. Keiner.'); A.notiz('Tome: Im Hochwasser fährt keine Fähre. Nie.'); }
    if (k === 'reis') { await A.sagt('tome', 'Eine Frau. Laterne. Nachts.'); await A.erz('Tome zeigt mit zwei Fingern einen Knoten: zweimal umschlungen, durch sich selbst gesteckt.'); }
    if (k === 'nick') await A.erz('Tome nickt zurück. Das ist bei ihr ein ganzes Gespräch.');
  }, with: { zettel: async function (A) { await A.sagt('tome', 'Fähre? An dem Tag?'); await A.erz('Tome lacht. Es klingt wie ein Ruder, das über Kies schrammt.'); } } } }
});

// ================================================================== HOF IM HOCHWASSER (Familie Haruno)
FS.room({
  id: 'hof', name: 'Hof der Familie Haruno', width: 320, floor: 'wasser', music: 'fluss', amb: 'fluss', start: [60, 112, 'R'], entries: { boot: [60, 112, 'R'] },
  walk: [[[40, 104], [250, 104], [250, 118], [40, 118]]], scale: function (y) { return 0.9; },
  paint: function (S, G) {
    const b = new Img(320, 144, F.k0); sc.sky(b, 320, 70, 'grey'); FS.mountains(b, 0, 320, 64, 16, R('g2 g3 g4'), 3, 0.015);
    // Haus, halb im Wasser, erhöhter Boden
    for (let y = 30; y < 104; y++) for (let x = 30; x < 270; x++) b.px(x, y, tex.planksV(x, y, R('b0 b1 b2 b3'), 9, 21));
    sc.roof(b, 20, 280, 10, 32, 'c0 c1 c2 c3', 0);
    b.rect(30, 98, 240, 6, F.b2); for (let y = 104; y < 120; y++) for (let x = 30; x < 270; x++) b.px(x, y, tex.planksH(x, y, R('b1 b2 b3 b4'), 4, 7));
    b.rect(90, 46, 50, 40, F.k1); b.rect(180, 50, 30, 30, F.k2);
    // Wasserlinie an der Wand
    b.hl(30, 269, 70, F.t3); b.hl(30, 269, 71, F.t2);
    // ein leerer Reissack mit Witwenknoten
    sc.tawara(b, 220, 92, 14, 9); b.ellipse(227, 92, 2, 1.5, F.c4);
    sc.water(b, 0, 320, 120, 144, 't1 t2 t3 t4 t5');
    FS.light(b, FS.lf.vignette(320, 144, 1.0));
    return b;
  },
  anim: function (fb, v) { FS.water(fb, 0, 120, 320, 24, v.t, R('t1 t2 t3 t4 t5'), 0); const sw = Math.sin(v.t) * 2; fb.poly([[16 + sw, 122], [70 + sw, 120], [64 + sw, 128], [22 + sw, 130]], F.b2); fb.hl(Math.round(17 + sw), Math.round(69 + sw), 121, F.b4); },
  npcs: function (S, G) { return [{ id: 'ochika', x: 160, y: 112, dir: 'L' }, { key: 'kind1', id: 'kotaro', cast: 'kotaro', x: 196, y: 112, dir: 'L', name: 'Harunos Sohn', scale: 0.8 }]; },
  enter: async function (A) { if (A.erstmals('a2.hof')) { await A.erz('Tome rudert stumm. Das Haus der Harunos steht bis zu den Fenstern im Wasser. Auf dem erhöhten Boden lebt eine Familie auf drei Matten.'); await A.sagt('ochika', 'Tome! Und … wer ist das? Ein Samurai? Wir haben nichts mehr, was man uns nehmen kann.'); } },
  hotspots: [
    { id: 'zurueck', name: 'Zurück ins Boot', r: [10, 116, 70, 20], st: [50, 112, 'L'], schau: 'Tomes Boot, bereit zur Rückfahrt.', benutze: async function (A) { await A.gehZu('faehre', 'boot'); } },
    { id: 'sack', name: 'Leerer Reissack', r: [216, 86, 22, 14], st: [226, 114, 'R'], schau: async function (A) { await A.sag('Ein leerer Sack. Derselbe Knoten wie am Steg: zweimal umschlungen, durch sich selbst gesteckt.'); A.set('a2.sackGesehen'); A.notiz('Am Hof der Harunos: Säcke mit demselben Knoten wie an den Ballen am Steg.'); } },
    { id: 'wasserlinie', name: 'Wasserlinie an der Wand', r: [30, 66, 240, 8], st: [130, 112, 'B'], schau: 'Eine Linie an der Wand, weit über meinem Kopf, wenn ich unten stünde. So hoch war das Wasser im letzten Herbst. Keine Fähre der Welt wäre da gefahren.' }
  ],
  talk: {
    ochika: { rede: function (A) { return dlgOchika(A); }, with: { reisball: function (A) { return gibReis(A, 'ochika'); }, sackfaden: 'Ochika: „Den Knoten kenne ich. So binden die Säcke, die nachts kommen.“' } },
    kind1: { name: 'Harunos Sohn', rede: async function (A) { if (!A.f('a2.kindReis')) return A.sagt('kind1', '… (Er starrt auf meine Tasche, als könnte sie Reis enthalten.)'); await A.sagt('kind1', 'Die Frau mit der Laterne kommt immer, wenn es ganz dunkel ist. Sie hat ein Gesicht wie eine Abakusperle. Ganz glatt und ganz streng.'); }, with: { reisball: function (A) { return gibReis(A, 'kind1'); } } }
  }
});
async function gibReis(A, wem) {
  A.weg('reisball'); A.set('a2.kindReis'); await A.sagt('ochika', 'Für den Kleinen? … Danke.');
  await A.sagt('kind1', 'Die Frau mit der Laterne bringt auch so was! Aber nur einen Sack, nie mehr. Sie sagt, sonst merkt es der Abakus.');
  A.notiz('Harunos Sohn: Eine Frau mit Laterne bringt nachts Reis, „nur einen Sack, sonst merkt es der Abakus“.'); A.aufgabe();
}
async function dlgOchika(A) {
  for (;;) {
    const k = await A.wahl([
      { t: 'Bekommt ihr Reis aus den Speichern?', k: 'reis' },
      { t: 'Laut Liste bekam „die Witwe des Tōbei“ vierzig Ballen.', k: 'liste', when: A.hat('zettel') },
      { t: 'Wer bringt den Reis?', k: 'wer' },
      { t: 'Ich komme wieder. Mit mehr.', k: 'ende' }
    ]);
    if (k === 'ende') return;
    if (k === 'reis') { await A.sagt('ochika', 'Offiziell? Nichts. Die Speicher sind zu, wegen der Trauer. Aber manchmal, nachts, liegt ein Sack vor der Tür. Ein einziger.'); }
    if (k === 'liste') { await A.sagt('ochika', 'Vierzig?! Ich bin die Witwe des Tōbei. Tōbei ist in der ersten Flut ertrunken. Ich habe einen Sack bekommen. Einen. Von vierzig hätte ich die halbe Straße durch den Winter gebracht.'); A.set('a2.vierzig'); A.notiz('Ochika ist die „Witwe des Tōbei“ von der Liste: Sie bekam einen Sack, nicht vierzig Ballen.'); A.aufgabe(); }
    if (k === 'wer') { await A.sagt('ochika', 'Eine Frau aus dem Samuraiviertel. Sie redet nicht, sie zählt. Aber sie kommt.'); }
  }
}

// ================================================================== KÜCHE DES HAUSES YASUDA (Kaede)
FS.room({
  id: 'kueche', name: 'Küche des Hauses Yasuda', width: 320, floor: 'holz', music: 'stadt', amb: 'innen', start: [40, 126, 'R'], entries: { plan: [30, 128, 'R'] },
  walk: [[[16, 112], [304, 112], [304, 140], [16, 140]]], blocked: function () { return [[70, 106, 46, 10]]; }, scale: function (y) { return 0.95 + (y - 112) * 0.003; },
  paint: function (S, G) {
    const b = new Img(320, 144, F.k0), night = G.act === 4;
    for (let y = 0; y < 106; y++) for (let x = 0; x < 320; x++) b.px(x, y, y < 70 ? tex.plaster(x, y, R('w0 w1 w2'), 0.5) : tex.planksV(x, y, R('b0 b1 b2 b3'), 8, 5));
    sc.beam(b, 0, 320, 0, 6); sc.beam(b, 0, 320, 68, 3); [0, 120, 230, 314].forEach(function (x) { sc.pillar(b, x, 0, 106, 6); });
    // Kamado (Herd) aus Lehm
    b.rect(66, 84, 54, 24, F.s1); b.hl(66, 119, 84, F.s3); b.ellipse(80, 96, 6, 5, F.k1); b.ellipse(106, 96, 6, 5, F.k1); FS.light(b, FS.lf.circle(80, 98, 10, 8, 2)); b.ellipse(80, 82, 8, 3, F.k2); b.ellipse(106, 82, 7, 3, F.g1);
    // Rauchabzug, Regal mit Schalen, Reiskiste
    b.rect(84, 20, 12, 60, F.b1); for (let i = 0; i < 5; i++) b.ellipse(150 + i * 12, 44, 4, 2, F.w3); b.rect(144, 46, 66, 3, F.b3);
    b.rect(250, 86, 40, 20, F.b3); b.hl(250, 289, 86, F.b5);
    // Abakus und Bücher auf niedrigem Tisch
    b.rect(170, 98, 50, 6, F.b2); b.rect(176, 92, 18, 6, F.b1); for (let i = 0; i < 6; i++) b.vl(178 + i * 3, 92, 97, F.b4); b.hl(176, 193, 94, F.k2); b.rect(200, 92, 14, 6, F.w3); b.rect(201, 90, 12, 2, F.w4);
    // Hausaltar mit Gedenktafel des Mannes
    b.rect(264, 30, 30, 26, F.k2); b.rect(276, 34, 6, 16, F.k1); b.px(279, 38, F.y4); b.vl(270, 46, 52, F.r3); b.px(270, 45, F.o4);
    sc.boards(b, 0, 320, 106, 144, 'b0 b1 b2 b3', 160);
    FS.light(b, FS.lf.sum(FS.lf.circle(90, 92, 80, 50, 1.2), FS.lf.circle(190, 60, 120, 80, night ? 0.4 : 1.0), FS.lf.vignette(320, 144, 1.4)));
    if (night) sc.night(b, function (x, y) { return Math.hypot(x - 90, y - 96) < 30; });
    else sc.warm(b, FS.lf.circle(90, 92, 100, 60, 0.4));
    return b;
  },
  anim: function (fb, v) { FS.glow(fb, 80, 97, 9, v.t * 2, 1.2); for (let i = 0; i < 5; i++) { const y = 80 - ((v.t * 8 + i * 9) % 50), x = 80 + Math.sin(v.t * 0.7 + i) * 4; if (bayer(Math.round(x), Math.round(y)) < 0.4) fb.px(Math.round(x), Math.round(y), F.g3); } FS.glow(fb, 270, 45, 3, v.t * 4, 0.9); },
  npcs: function (S, G) { const l = []; if (G.act >= 2 && G.act <= 4) l.push({ id: 'kaede', x: 196, y: 122, dir: 'L', idle: null }); return l; },
  enter: async function (A) {
    if (A.G.act === 2 && A.erstmals('a2.kueche')) { await A.erz('Die Witwe Yasuda sitzt am Abakus. Die Perlen klicken, ohne dass sie aufsieht.'); await A.sagt('kaede', 'Hayami Ren. Der Mann, der das Tor verlassen hat. Mein Mann hat in jener Nacht das Wasser nicht überlebt. Sag, was du willst, und sag es kurz.'); }
    if (A.G.act === 4 && FS.ACT4 && FS.ACT4.kuecheEnter) await FS.ACT4.kuecheEnter(A);
  },
  hotspots: [
    ZUM_PLAN(0, 60, 14, 70, [18, 128, 'L']),
    { id: 'herd', name: 'Herd (Kamado)', r: [64, 78, 58, 30], st: [94, 120, 'B'], schau: 'Ein Lehmherd mit zwei Feuerstellen. Auf der einen köchelt Reis, so wenig, dass er sich schämt. Die andere ist frei.',
      with: { trommelhaut: async function (A) { if (!A.f('a2.herdErlaubt')) { await A.sagt('kaede', 'Was soll das werden? Das ist mein Herd, kein Gerberei.'); const k = await A.wahl([{ t: 'Hautleim für Kiri. Sie repariert die Maske des alten Fürsten.', k: 'sach' }, { t: 'Darf ein Mann für dich kochen, wenn es auch stinkt?', k: 'flirt', heart: 1 }]); if (k === 'sach') await A.sagt('kaede', 'Die Maske des alten Fürsten. … Gut. Aber du kratzt den Topf hinterher aus.'); else { await A.sagt('kaede', 'Für mich kocht niemand. Und wenn, dann nicht das.'); await A.sagt('kaede', '… Nimm die linke Stelle. Die rechte zieht schlecht.'); A.herz('kaede', 1); } A.set('a2.herdErlaubt'); } await A.greif('mittel'); A.weg('trommelhaut'); A.sfx('feuer'); await A.blende(1, 400); await A.wait(500); await A.blende(0, 400); A.gib('leim'); await A.sag('Eine Stunde später: eine Schale Hautleim. Die Küche riecht wie ein nasser Hund, der in einem Tempel gebetet hat.'); await A.sagt('kaede', 'Das lüfte ich drei Tage.'); A.aufgabe(); } } },
    { id: 'abakus', name: 'Abakus und Bücher', r: [168, 88, 50, 16], st: [180, 124, 'B'], schau: function (A) { return A.f('a2.beweis') ? A.sag('Zwei Bücher. Das offizielle, und das, in dem steht, wer wirklich gegessen hat.') : A.sag('Ein Abakus, ein Rechnungsbuch. Kaedes Finger sind schneller als jeder Schreiber.'); } },
    { id: 'altar', name: 'Hausaltar', r: [262, 28, 34, 30], st: [278, 124, 'B'], schau: 'Eine Gedenktafel: Yasuda Hyōe, Hauptmann der Torwache. Mein Hauptmann. Ertrunken in der Flutnacht, sagt man. Kiri hat die Tafel geschnitzt.' },
    { id: 'reiskiste', name: 'Reiskiste', r: [248, 82, 44, 24], st: [270, 124, 'B'], schau: 'Eine Reiskiste. Halbleer. Die Speicherverwalterin der Burg isst weniger als ihr Herd.', oeffne: 'Kaede sieht mich an. Ich schließe die Kiste wieder, bevor ich sie geöffnet habe.' }
  ],
  talk: { kaede: { rede: function (A) { return A.G.act === 4 && FS.ACT4 && FS.ACT4.dlgKaede ? FS.ACT4.dlgKaede(A) : (A.G.act === 3 && FS.ACT3 && FS.ACT3.dlgKaede ? FS.ACT3.dlgKaede(A) : dlgKaede2(A)); }, with: {
    futter: async function (A) { if (A.f('a2.kaedeFutter')) return A.sagt('kaede', 'Das hast du mir schon gezeigt.'); A.set('a2.kaedeFutter'); await A.sagt('kaede', '…'); await A.npcGeste('kaede', 'abacus', 900); await A.sagt('kaede', 'Das Zeichen der Wache. Hyōe trug es innen am Ärmel. Ich habe es ihm selbst eingenäht. Woher hast du das?'); await A.sag('Von einem Mann, der einen Jungen vor Suginos Leuten retten wollte. Glaube ich.'); await A.sagt('kaede', 'Dann gibt es noch einen, der es trägt.'); await A.sagt('kaede', 'Gut. Ich gebe dir eine Abschrift des Lieferzettels, über den ich seit Wochen nicht schlafe. Sieh selbst, was nicht stimmt.'); if (!A.hat('zettel')) A.gib('zettel'); A.notiz('Kaede gab mir eine Abschrift des Lieferzettels.'); A.aufgabe(); },
    zettel: function (A) { return beweis(A); }, knotenschnur: function (A) { return beweis(A); }, bestellung: function (A) { return beweis(A); },
    sackfaden: async function (A) { await A.sagt('kaede', 'Ein Knoten. Viele Leute binden Knoten.'); await A.sag('Diesen nicht. Er geht mit einem Zug auf. Wer will, dass ein Sack schnell aufgeht?'); await A.sagt('kaede', 'Jemand, der im Dunkeln nicht lange an einer Tür stehen will.'); } } } }
});
async function beweis(A) {
  if (A.f('a2.beweis')) return A.sagt('kaede', 'Du hast mich überzeugt. Mehr Überzeugung halte ich vor dem Abendessen nicht aus.');
  if (!(A.f('widerspruchPapier') || A.f('wasserzeichen') && A.hat('bestellung')) || !(A.f('widerspruchFluss') || A.f('pegelGezaehlt'))) {
    await A.sagt('kaede', 'Ein Zettel, eine Schnur, ein Buch. Und? Ich brauche keine Dinge. Ich brauche einen Fehler, den du beweisen kannst.');
    const fehlt = []; if (!A.f('wasserzeichen') || !A.hat('bestellung')) fehlt.push('wann der Zettel geschrieben wurde'); if (!A.f('pegelGezaehlt')) fehlt.push('ob die Fähre an dem Tag fahren konnte');
    return A.sag('Mir fehlt noch: ' + fehlt.join(' und ') + '.');
  }
  await A.sagt('kaede', 'Gut. Ich lese dir vor, was im Buch steht. Satz für Satz. Wo es lügt, zeigst du es mir – mit etwas, das ich anfassen kann.');
  if (!(await FS.RAETSEL.kaede(A))) return;
  A.set('a2.beweis');
  await A.sagt('kaede', '…');
  await A.npcGeste('kaede', 'abacus', 1200);
  await A.sagt('kaede', 'Ein Zettel aus dem Frühling, datiert auf den Herbst. Eine Fähre im Hochwasser. Vierzig Ballen an eine Witwe, die einen Sack bekam. Jemand hat nachträglich Lieferungen erfunden, um Reis verschwinden zu lassen.');
  await A.sagt('kaede', 'Und er hat die Toten benutzt, die ich zuerst benutzt habe.');
  await A.sag('Du?');
  await A.sagt('kaede', 'Seit zwei Jahren gebe ich heimlich aus. Einen Sack hier, einen dort. Ich verbuche ihn auf Ertrunkene, weil Tote keine Fragen stellen und Lebende sonst verhungern. Mein Knoten. Meine Laterne.');
  if (A.f('a2.vhSack')) await A.sagt('kaede', 'Den Knoten hast du ja schon erkannt. Natürlich hast du.');
  await A.film('kaede');
  await A.sagt('kaede', 'Sugino hat es entdeckt. Er hat nichts gesagt. Er hat einfach weitergemacht. Mit vierzig Ballen statt einem Sack. Und wenn du das öffentlich machst, hängen sie mich zuerst. Und dann holen sie sich die Familien, die ich gefüttert habe.');
  await A.doku('Kaedes zweites Buch (Auszug)', 'Haruno, Ochika – 1 Sack (Knoten)\nKinder Matsumoto – ½ Sack\nTome, Fähre – 1 Sack, zurückgewiesen, wieder hingestellt\n…\nVerbucht auf: Kumazō, Tōbei, Ryōhei – ertrunken.');
  A.notiz('Kaede hat gestanden: Sie gibt seit zwei Jahren heimlich Reis aus und verbucht ihn auf Tote. Sugino hat ihre Methode im großen Stil übernommen. Eine volle Aufklärung gefährdet sie und die Familien.');
  A.herz('kaede', 1); A.aufgabe();
  await A.sagt('kaede', 'Du hast mir keinen Vortrag über Tapferkeit gehalten. Das rechne ich dir an.');
}
async function dlgKaede2(A) {
  for (;;) {
    const k = await A.wahl([
      { t: 'Ich will wissen, wohin der Reis verschwindet.', k: 'reis' },
      { t: 'Ich kann beweisen, dass der Lieferzettel gefälscht ist.', k: 'beweis', when: A.hat('zettel') && !A.f('a2.beweis') },
      { t: 'Was ist mit deinem Mann passiert?', k: 'mann' },
      { t: 'Du zählst schneller, als andere denken.', k: 'lob', heart: 1, when: A.f('a2.beweis') && !A.f('a2.kaedeLob') },
      { t: 'Ich störe nicht länger.', k: 'ende' }
    ]);
    if (k === 'ende') return;
    if (k === 'reis') { if (!A.f('a2.kaedeFutter')) { await A.sagt('kaede', 'Das wollen viele. Die meisten sind Diebe, die wissen wollen, wo sie anfangen sollen. Warum sollte ich dir trauen?'); await A.sag('Weil ich etwas habe, das du kennst.'); } else await A.sagt('kaede', 'Du hast den Zettel. Finde den Fehler.'); }
    if (k === 'beweis') await beweis(A);
    if (k === 'mann') { await A.sagt('kaede', 'Er ging in der Flutnacht zum Tor. Er sagte, der Fürst habe ihn gerufen. Am Morgen zog man ihn aus dem Wasser. Mit einer Wunde, die kein Wasser schlägt.'); await A.sagt('kaede', 'Der Kanzler hat gesagt: Treibholz. Ich habe Treibholz gesehen. Treibholz hat keine Klinge.'); A.notiz('Kaedes Mann Yasuda Hyōe, Hauptmann der Torwache, ging in der Flutnacht zum Tor und starb an einer Klingenwunde. Sugino nannte es Treibholz.'); }
    if (k === 'lob') { A.set('a2.kaedeLob'); await A.sagt('kaede', 'Schmeichelei kostet mich Zeit. Zeit ist Reis.'); await A.sagt('kaede', '… Aber du hast recht. Ich zähle schneller als die meisten. Ich habe nur niemanden, mit dem ich es teilen kann.'); A.herz('kaede', 1); }
  }
}

// ================================================================== ALTES BURGTOR (Akt II: verwehrt)
const TW = 480;
FS.room({
  id: 'tor', name: function (S, G) { return G.act === 5 ? 'Das alte Burgtor – Morgengrauen' : 'Das alte Burgtor'; }, width: TW, floor: 'stein', music: function (S, G) { return G.act === 5 ? 'finale' : 'stadt'; }, amb: function (S, G) { return G.act === 5 ? 'menge' : 'wind'; },
  start: [40, 128, 'R'], entries: { plan: [30, 128, 'R'] },
  walk: function (S, G) { return [[[8, 112], [G.act === 5 && G.flags['a5.durch'] ? 470 : 300, 112], [G.act === 5 && G.flags['a5.durch'] ? 470 : 300, 140], [8, 140]]]; },
  scale: function (y) { return 0.9 + (y - 112) * 0.004; },
  paint: function (S, G) { return FS.paintTor(S, G); },
  anim: function (fb, v) { if (FS.animTor) FS.animTor(fb, v); },
  front: function (fb, v) { if (FS.frontTor) FS.frontTor(fb, v); },
  npcs: function (S, G) { if (G.act === 5 && FS.ACT5) return FS.ACT5.torNpcs(S, G); const l = [{ id: 'shinkichi', x: 300, y: 126, dir: 'L' }]; if (G.act === 2 && G.flags['a2.daigoTor']) l.push({ id: 'daigo', x: 350, y: 124, dir: 'L' }); return l; },
  enter: async function (A) {
    if (A.G.act === 2 && A.erstmals('a2.tor')) {
      await A.sag('Das Flusstor. Hier habe ich gestanden, bis mein Herr mich wegschickte.');
      await A.sagt('shinkichi', 'Halt! Du bist Hayami Ren. Ich kenne dich. Du darfst hier nicht durch.');
      await A.sagt('shinkichi', 'Mein Vater sagt: Wer ein Tor einmal verlässt, kommt nicht durch dasselbe Tor zurück.');
      await A.sag('Shinkichi. Als ich hier stand, hast du mir Steine an die Füße geworfen, um zu sehen, ob ich zucke. Damals warst du so groß wie dein Speer kurz ist.');
      A.set('a2.daigoTor'); A.refresh();
      await A.sagt('daigo', 'Ren.');
      await A.erz('Daigo. Mein Waffenbruder. Er reibt sich das Kinn, wie immer, wenn er etwas nicht sagt.');
      await A.sagt('daigo', 'Du hättest wegbleiben sollen. Für dich war das hier nie sicher.');
      await A.sag('Du hast vor Gericht gesagt, ich hätte meinen Posten verlassen. Du wusstest, warum.');
      await A.sagt('daigo', 'Ich habe gesagt, was ich gesehen habe.');
      await A.npcGeste('daigo', 'jaw', 1000);
      await A.sagt('daigo', 'Geh, Ren. Bevor jemand anders dich zum Gehen bringt.');
      await A.npcGeh('daigo', 500, 124); A.set('a2.daigoTor', false); A.refresh();
      A.notiz('Am Tor: Shinkichi verweigert mir den Durchgang („Wer ein Tor einmal verlässt …“). Daigo rieb sich das Kinn und warnte mich.');
    }
    if (A.G.act === 5 && FS.ACT5 && FS.ACT5.torEnter) await FS.ACT5.torEnter(A);
  },
  hotspots: [
    ZUM_PLAN(0, 70, 12, 66, [14, 128, 'L']),
    { id: 'torbau', name: 'Torbau', r: [300, 10, 150, 100], st: [280, 126, 'R'], prio: -3, when: function (S, G) { return G.act !== 5; }, schau: ['Das Flusstor. Ein Holzdach auf Steinwänden, zwei Flügel mit Eisenbeschlägen. Am rechten Pfosten ist ein Fleck, den niemand wegscheuert.', 'Der Fleck am Pfosten. Ich weiß, was er ist. Ich habe ihn in jener Nacht gesehen, im Fackellicht.'] },
    { id: 'pfosten', name: 'Torpfosten', r: [430, 40, 14, 70], st: [290, 126, 'R'], when: function (S, G) { return G.act !== 5; }, schau: 'Ein dunkler Fleck, verwittert, eingezogen ins Holz. Blut ist geduldig.' }
  ].concat(FS.TOR_HOTS || []),
  talk: { shinkichi: { rede: function (A) { return A.G.act === 5 && FS.ACT5 ? FS.ACT5.dlgShinkichi(A) : dlgShinkichi2(A); }, with: { futter: 'Shinkichi: „Das Zeichen der alten Wache. Mein Vater hat es ausgetrennt, als der neue Fürst kam. Er sagt, alte Treue ist ein Splitter.“' } } }
});
async function dlgShinkichi2(A) {
  const k = await A.wahl([{ t: 'Dein Vater irrt sich.', k: 'irrt' }, { t: 'Wie geht es deinem Vater?', k: 'vater' }, { t: 'Schon gut. Ich gehe.', k: 'ende' }]);
  if (k === 'irrt') { await A.sagt('shinkichi', 'Mein Vater irrt sich nie. Das sagt meine Mutter. Allerdings sagt sie es nur, wenn er dabei ist.'); }
  if (k === 'vater') { await A.sagt('shinkichi', 'Er hat in der Flutnacht am anderen Tor gestanden und nichts gesehen. Seitdem erzählt er jeden Abend, was er gesehen hätte.'); }
}

// ================================================================== Akt II: Definition, Aufgaben, Tipps
FS.act(2, { title: 'Reis für die Toten', haiku: 'Ein Sack für die Nacht,\nauf den Namen der Toten –\nein Kind schläft heut satt.', room: 'buehne', entry: 'rechts',
  setup: function (G) { Object.assign(G.flags, { 'p0.geloest': true, 'p0.gereist': true, 'a1.probe1': true, 'a1.probe2': true, 'a1.kampf': true, 'a1.futterImSpalt': true, 'a1.futter': true, 'a1.staebchen': true, 'a1.fertig': true, 'a1.sicht': true, 'a1.sahKlappe': true }); G.inv = ['maske', 'futter', 'staebchen']; G.heart.suzu = 1; },
  begin: async function (A) { await A.erz('Am nächsten Morgen. Die Stadt redet von nichts anderem: Der Fürst hat sich zurückgezogen, um sich auf seinen Tod vorzubereiten. Der Kanzler regiert. Die Speicher bleiben zu.'); await A.sag('Zwei Fragen: Wohin ist der Fürst verschwunden? Und wohin verschwindet der Reis?'); A.aufgabe(); }
});
FS.ACT2.fertig = function (G) { return G.flags['a2.beweis'] && G.flags['maskeRepariert'] && G.flags['a2.mantel']; };
FS.tasks([
  { act: 2, text: 'Den Augenzeugen Matsuzō prüfen: Was konnte er von seinem Platz aus sehen?', done: function (G) { return G.flags['a2.mantel']; } },
  { act: 2, text: 'Die Herkunft des Lieferzettels klären (Papier).', when: function (G) { return G.inv.indexOf('zettel') >= 0 || G.flags['wasserzeichen']; }, done: function (G) { return G.flags['a2.bestellung']; } },
  { act: 2, text: 'Am Fluss nachfragen: Fährleute, Reissäcke, die Familien.', done: function (G) { return G.flags['pegelGezaehlt'] && (G.flags['a2.vierzig'] || G.flags['a2.kindReis']); } },
  { act: 2, text: 'Kaede die Unstimmigkeit nachweisen.', when: function (G) { return G.flags['a2.kaedeFutter'] || G.inv.indexOf('zettel') >= 0; }, done: function (G) { return G.flags['a2.beweis']; } },
  { act: 2, text: 'Die Maske von Kiri reparieren lassen.', when: function (G) { return G.flags['a2.kiriMaske'] || G.flags['a2.werkstatt']; }, done: function (G) { return G.flags['maskeRepariert']; } }
]);
FS.hints([
  { act: 2, id: 'h2a', title: 'Der Augenzeuge', when: function (G) { return !G.flags['a2.mantel']; }, steps: ['Matsuzō hat nicht gelogen. Aber was kann man von seinem Platz aus überhaupt sehen? Auf der Bühne im Burghof findest du Spuren von gestern.', 'Im Morgenlicht siehst du Abdrücke von Kissen auf den Matten. Matsuzō saß am Lampenpfosten. Der Schirm lag umgekippt – er stand gestern in seinen Kerben.', 'Stell den Schirm auf (Schieben), nimm ein Kissen vom Stapel, leg es auf den Abdruck am Lampenpfosten und setz dich darauf. Dann frag Matsuzō, wer den Mantel hatte.'] },
  { act: 2, id: 'h2b', title: 'Ein Lieferzettel', when: function (G) { return G.inv.indexOf('zettel') < 0 && !G.flags['a2.korb'] && !G.flags['a2.kaedeFutter']; }, steps: ['Wer in den Speichern zählt, hat Zettel. Zwei Menschen kommen infrage: die Speicherverwalterin und der Schreiber am Steg.', 'Kaede vertraut dir, wenn du ihr etwas zeigst, das ihr Mann trug. Oder: Bunzōs Papierkorb am Steg – wenn Bunzō nicht hinsieht.', 'Zeig Kaede das Ärmelfutter. Oder schick Bunzō mit einem Trick weg (Gespräch) und durchsuch seinen Papierkorb.'] },
  { act: 2, id: 'h2c', title: 'Das Papier', when: function (G) { return G.inv.indexOf('zettel') >= 0 && !G.flags['a2.bestellung']; }, steps: ['Papier erzählt mehr als Tinte. Wo gibt es helles Licht und jemanden, der Papier kennt?', 'Halt den Zettel gegen Ayames Laterne. Dann frag sie, wer dieses Papier kauft.', 'Flirte mit Ayame, indem du sie „liest“ (ein Bogen mehr) – oder bring ihr Bunzōs Schriftprobe aus seinem Papierkorb am Steg.'] },
  { act: 2, id: 'h2d', title: 'Der Fluss', when: function (G) { return !G.flags['pegelGezaehlt']; }, steps: ['Der Zettel nennt eine Fährfahrt. Wer weiß, wann eine Fähre fahren konnte?', 'Tome führt ein Pegeltagebuch aus Knoten. Iss erst ihre Suppe.', 'Nimm Tomes Knotenschnur und benutze sie (zählen). Der dickste Knoten liegt am 9. Tag des 10. Monats.'] },
  { act: 2, id: 'h2e', title: 'Der Nachweis', when: function (G) { return !G.flags['a2.beweis'] && G.flags['pegelGezaehlt'] && G.flags['a2.bestellung']; }, steps: ['Du hast zwei Widersprüche. Wer muss sie hören?', 'Kaede verwaltet die Speicher. Sag ihr, dass du den Zettel widerlegen kannst.', 'Im Kreuzverhör: Beim Datum legst du Ayames Bestellbuch vor (Mondhase gibt es erst seit dem Frühling), bei der Fähre Tomes Knotenschnur (Hochwasser).'] },
  { act: 2, id: 'h2f', title: 'Die Maske', when: function (G) { return !G.flags['maskeRepariert']; }, steps: ['Die Maske ist gerissen. Wer hat sie geschnitzt?', 'Kiri braucht gekochten Hirschhaut-Leim, die Reihenfolge der Pflöcke, die du im Laden gesehen hast, und Pflöcke aus dem Holz der Maske. Eine gerissene Trommel hat Suzu, einen Herd hat Kaede, die Pflöcke liegen im Kästchen ihres Meisters.', 'Trommelhaut bei Suzu holen, an Kaedes Herd kochen, Leim zu Kiri. Reihenfolge: rechts Welle, Mitte Mond, links Kiefer. Das Kästchen öffnen und Kiri die Pflöcke geben.'] }
]);
})(FS);
/* Das alte Burgtor: Malfunktion (Akt II verwehrt, Akt V Morgengrauen mit Konvoi und Trauerzug) */
(function (FS) {
'use strict';
const F = FS.F, R = FS.R, Img = FS.Img, ramp = FS.ramp, hash = FS.hash, bayer = FS.bayer, sc = FS.sc, tex = FS.tex;
FS.paintTor = function (S, G) {
  const W = 480, b = new Img(W, 144, F.k0), five = G.act >= 5;
  sc.sky(b, W, 80, five ? 'dawn' : 'grey'); sc.hills(b, W, 70, five ? 'v1 q1 q2 r3' : 'g1 g2 g3 g4', 6, 20);
  if (five) FS.moon(b, 60, 22, 5, 0);
  // Häuser links
  for (let i = 0; i < 4; i++) { const x = i * 66; for (let y = 46; y < 108; y++) for (let xx = x + 4; xx < x + 60; xx++) b.px(xx, y, tex.planksV(xx, y, R('b0 b1 b2 b3'), 7, i)); sc.roof(b, x, x + 64, 36, 48, 'k1 g0 g1 g2', 2); sc.noren(b, x + 18, 62, 22, 16, ['i1 i2 i3', 'r1 r2 r3', 'p1 p2 p3', 'v1 v2 v3'][i]); }
  // Mauern und Torbau
  for (let y = 40; y < 112; y++) for (let x = 270; x < W; x++) if (x < 312 || x > 440) b.px(x, y, tex.stone(x, y, R('g0 g1 g2 g3 g4')));
  for (let y = 20; y < 112; y++) for (let x = 312; x < 440; x++) b.px(x, y, y < 54 ? tex.plaster(x, y, R('w1 w2 w3'), 0.6) : tex.planksV(x, y, R('b0 b1 b2 b3'), 8, 3));
  sc.roof(b, 300, 452, 6, 22, 'k1 g0 g1 g2', 4); sc.beam(b, 312, 440, 52, 4);
  b.rect(336, 30, 14, 10, F.k1); b.rect(400, 30, 14, 10, F.k1);
  // Torflügel: Akt V offen
  if (five && G.flags['a5.torOffen']) { b.rect(340, 58, 72, 54, F.k0); for (let y = 58; y < 112; y++) for (let x = 342; x < 410; x++) b.px(x, y, ramp(R('v1 q1 q2 r4 o4'), 0.2 + (112 - y) / 80, x, y)); b.rect(326, 58, 14, 54, F.b2); b.rect(412, 58, 14, 54, F.b2); }
  else { for (let y = 58; y < 112; y++) for (let x = 340; x < 412; x++) b.px(x, y, tex.planksV(x, y, R('b1 b2 b3 b4'), 9, 4)); b.vl(376, 58, 111, F.k1); for (let y = 66; y < 110; y += 14) { b.hl(340, 411, y, F.g1); for (let x = 346; x < 410; x += 10) b.px(x, y, F.g3); } }
  // Pfosten mit Fleck
  b.rect(430, 40, 12, 72, F.b2); b.ellipse(436, 74, 3, 5, F.r1); b.px(435, 72, F.r0);
  // Gong im Torbau (Akt V wichtig)
  b.rect(452, 70, 2, 20, F.b1); b.hl(446, 466, 70, F.b2); b.ellipse(458, 82, 7, 7, F.y2); b.ellipse(458, 82, 5, 5, F.y3); b.px(456, 80, F.y5);
  // Straße
  for (let y = 108; y < 144; y++) for (let x = 0; x < W; x++) b.px(x, y, tex.stone(x * 1.3, y * 2, R('g1 g2 g3 g4')));
  sc.water(b, 444, W, 112, 144, 't1 t2 t3 t4'); for (let y = 112; y < 144; y++) b.px(444, y, F.k1);
  FS.light(b, FS.lf.vignette(W, 144, 0.8));
  if (five) sc.warm(b, FS.lf.hband(200, 480, 0.1, 0.45));
  return b;
};
})(FS);
