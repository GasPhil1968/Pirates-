/* raetsel.js — Zwei Rätselarten aus Fassung 2.0.
   1) Das Kreuzverhör (A.verhoer): Ein Gegenüber trägt Aussagen vor. Ren kann nachhaken oder ein Beweisstück vorlegen –
      aus dem Beutel oder eine Spur aus dem Notizbuch. Trifft es den Widerspruch, ist die Aussage widerlegt.
      Falsche Beweise kosten Geduld. Ist sie aufgebraucht, bricht das Gegenüber ab; Widerlegtes bleibt widerlegt.
      Eingesetzt bei Kaede (Akt II, der Lieferzettel) und bei Sugino vor dem Hof (Akt V).
   2) Das Rätselkästchen (Himitsu-bako) von Meister Jōun in Kiris Werkstatt. Es hat kein Schloss und keine Fuge;
      es hört auf das Gedicht auf seinem Deckel und auf den Wandschirm der vier Himmelswächter. */
(function (FS) {
'use strict';
const F = FS.F, R = FS.R, Img = FS.Img, ramp = FS.ramp, hash = FS.hash, bayer = FS.bayer, sc = FS.sc;
const RT = FS.RAETSEL = {};

// ================================================================== Kreuzverhör
function evidence(G) {
  const l = [];
  G.inv.forEach(function (id) { const it = FS.ITEMS[id]; if (!it) return; l.push({ id: 'i:' + id, kind: 'i', name: FS.G.itemName(id), desc: (FS.ITEM_KURZ && FS.ITEM_KURZ[id]) || (typeof it.look === 'string' ? it.look : ''), img: FS.UI.icon(id) }); });
  ((FS.NOTEBOOK && FS.NOTEBOOK.clues) || []).forEach(function (c) { if (c.when(G)) l.push({ id: 'c:' + c.id, kind: 'c', name: c.t, desc: c.d, k: c.k }); });
  return l;
}
function pick(l, n) { return l[Math.abs(n) % l.length]; }
// def: { id, wer (Sprecher), name?, geduld (3), gedLabel, aussagen: [{ t, beweis: [ids], optional, nach(A), ok(A, ev), wink, falsch: { id|'*': Text } }],
//        abwehr: [Texte bei falschem Beweis], abbruch(A) }
FS.API.verhoer = async function (def) {
  const A = FS.API, G = A.G, key = 'vh.' + def.id, S = def.aussagen, max = def.geduld || 3;
  const st = (G.flags[key] && typeof G.flags[key] === 'object') ? G.flags[key] : { w: {}, p: {} };
  let ged = max, i = 0, miss = 0;
  const offen = function () { return S.some(function (s, k) { return s.beweis && !s.optional && !st.w[k]; }); };
  while (i < S.length - 1 && st.w[i]) i++;
  if (A.erstmals('vh.erklaert')) await A.erz('Kreuzverhör. Mit „Nachhaken“ fragt Ren nach. Mit „Beweis vorlegen“ hält er einer Aussage etwas aus dem Beutel oder eine Spur aus dem Notizbuch entgegen. Raten kostet Geduld.');
  const shown = {};
  while (offen()) {
    const s = S[i];
    const a = await FS.UI.aussage({ id: def.wer, name: def.name || (FS.CAST[def.wer] && FS.CAST[def.wer].name) || def.wer, text: s.t, idx: i, n: S.length, done: !!st.w[i], geduld: ged, max: max, gedLabel: def.gedLabel || 'Geduld', first: !shown[i] });
    shown[i] = 1;
    if (a === 'next') { i = (i + 1) % S.length; continue; }
    if (a === 'prev') { i = (i + S.length - 1) % S.length; continue; }
    if (a === 'press') { st.p[i] = 1; A.set(key, st); if (s.nach) await s.nach(A); else await A.sagt(def.wer, 'Das habe ich gesagt. Mehr gibt es dazu nicht.'); continue; }
    if (a !== 'present') continue;
    const ev = await FS.UI.beweisWahl({ title: 'Beweis vorlegen', text: s.t, list: evidence(G) });
    if (!ev) continue;
    if (s.beweis && s.beweis.indexOf(ev) >= 0 && !st.w[i]) {
      st.w[i] = 1; A.set(key, st);
      A.sfx('hyoshigi'); A.wackel(220);
      await FS.UI.stempel('矛盾', 'Widerspruch');
      if (s.ok) await s.ok(A, ev);
      for (let k = 1; k <= S.length; k++) { const j = (i + k) % S.length; if (S[j].beweis && !st.w[j]) { i = j; break; } }
      continue;
    }
    // falsch: Geduld sinkt; passt der Beweis zu einer anderen Aussage, merkt Ren es wenigstens
    A.sfx('fehl'); ged--; miss++;
    const sonst = S.some(function (o, k) { return k !== i && o.beweis && !st.w[k] && o.beweis.indexOf(ev) >= 0; });
    await A.sagt(def.wer, (s.falsch && (s.falsch[ev] || s.falsch['*'])) || pick(def.abwehr || ['Und? Was soll das beweisen?'], miss));
    if (ged <= 0) { if (def.abbruch) await def.abbruch(A); return false; }
    if (sonst) await A.sag('Das widerlegt etwas. Aber nicht diesen Satz.');
    else if (s.wink) await A.sag(s.wink);
  }
  return true;
};

// ---- Akt II: Kaede liest den Lieferzettel vor
RT.kaede = function (A) {
  return A.verhoer({ id: 'kaede', wer: 'kaede', gedLabel: 'Kaedes Geduld',
    abwehr: ['Und? Das beweist, dass du Dinge sammelst.', 'Das hat mit diesem Satz nichts zu tun. Zähl noch einmal.', 'Ich habe nach einem Fehler gefragt. Nicht nach einem Andenken.'],
    abbruch: async function (A) { A.sfx('abakus'); await A.erz('Kaede schiebt alle Perlen ihres Abakus auf einmal zurück.'); await A.sagt('kaede', 'Genug. Du rätst, und ich verliere Zeit. Komm wieder, wenn du weißt, was du sagst.'); },
    aussagen: [
      { t: 'Lieferzettel der Schreibstube, ausgestellt am 9. Tag des 10. Monats im vorigen Jahr. Gesiegelt vom Kanzler.', beweis: ['i:bestellung', 'c:bestellbuch'],
        wink: 'Siegel und Datum. Aber seit wann gibt es dieses Papier überhaupt?',
        nach: async function (A) { await A.sagt('kaede', 'Das Siegel ist echt. Ich sehe es jeden Tag, auf hundert Zetteln.'); await A.sag('Und das Papier? Siehst du das auch jeden Tag?'); await A.sagt('kaede', 'Gutes Papier. Zu gut für einen Speicherzettel. Aber gutes Papier ist kein Verbrechen.'); },
        ok: async function (A) { await A.sag('Dieses Papier heißt Mondhase. Ayame schöpft es erst seit diesem Frühling – hier steht es, in ihrem Bestellbuch. Ein Zettel aus dem Frühling kann nicht im Herbst davor geschrieben sein.'); await A.npcGeste('kaede', 'abacus', 900); await A.sagt('kaede', '… Dann hat ihn jemand später geschrieben. Und zurückdatiert.'); A.set('widerspruchPapier'); } },
      { t: 'Vierzig Ballen Reis, am selben Tag per Fähre ans Ostufer gebracht.', beweis: ['i:knotenschnur', 'c:pegel'],
        wink: '„Am selben Tag.“ Was war an diesem Tag mit dem Fluss?',
        nach: async function (A) { await A.sagt('kaede', 'Die Fähre fährt jeden Tag. Tome fährt sogar, wenn der Fluss es ihr verbietet.'); await A.sag('Jeden Tag?'); await A.sagt('kaede', '… Fast jeden.'); },
        ok: async function (A) { await A.sag('Tomes Knotenschnur. Ein Knoten für jeden Tag, je dicker, desto höher das Wasser. Der dickste Knoten des Jahres: der 9. Tag des 10. Monats. An diesem Tag fuhr keine Fähre. Nicht einmal Tome.'); await A.sagt('kaede', 'Hochwasser. Ich erinnere mich. Die Speicher standen bis zum Knöchel im Wasser.'); A.set('widerspruchFluss'); } },
      { t: 'Empfangen von der Witwe des Tōbei. Für sie und ihre ganze Straße.', beweis: ['c:vierzig', 'i:sackfaden', 'c:knoten'], optional: true,
        nach: async function (A) { await A.sagt('kaede', 'Eine Witwe, eine Straße. Vierzig Ballen bringen eine Straße durch zwei Winter.'); await A.sag('Wenn sie ankommen.'); },
        ok: async function (A, ev) {
          if (ev === 'c:vierzig') await A.sag('Die Witwe des Tōbei heißt Ochika Haruno. Sie hat einen Sack bekommen. Einen. Nachts, vor der Tür.');
          else await A.sag('Dieser Knoten. An den Säcken, die nachts vor den Türen am Fluss liegen. Einer pro Haus. Nicht vierzig.');
          await A.sagt('kaede', '… Einen Sack. Ja.'); A.set('a2.vhSack'); } }
    ] });
};

// ---- Akt V: Sugino vor dem Hof
RT.sugino = function (A) {
  const daigo = !A.f('daigoTot');
  return A.verhoer({ id: 'sugino', wer: 'sugino', gedLabel: 'Geduld des Fürsten', geduld: 3,
    abwehr: ['Das? Damit wollt Ihr einen Kanzler stürzen?', 'Tono, er wedelt mit Plunder.', 'Ein hübsches Stück. Es beweist nichts.'],
    abbruch: async function (A) { A.sfx('raunen'); await A.sagt('tadamasa', 'Ren. Ich höre Behauptungen, keine Beweise. Sammle dich. Noch einmal, von vorn.'); },
    aussagen: [
      { t: 'Der Scheintod war eine List, um die Verschwörer aus der Deckung zu locken. Tono selbst hat zugestimmt.', beweis: ['c:plan'],
        wink: 'Eine List endet, wenn der Fürst wieder aufsteht. Was hatte Sugino für diesen Morgen vorbereitet?',
        nach: async function (A) { await A.sagt('tadamasa', 'Das habe ich. Ein Tag in der Bahre, sagte er. Dann stehe ich auf, und wir greifen zu.'); await A.sag('Ein Tag. Und dann?'); await A.sagt('sugino', 'Dann wäre der Fürst auferstanden, und die Verräter hätten gezittert.'); },
        ok: async function (A) { await A.sag('Euer eigener Plan, Kanzler. Bahre und Reiswagen durchs Tor, bei Sonnenaufgang. Den Schlüssel trägt nur Ihr. Und jenseits des Tors wartet ein Holzstoß.'); await A.sag('Eine List braucht keinen Holzstoß. Und keine Pflöcke im Deckel.'); await A.sagt('tadamasa', '… Pflöcke. Ich habe sie von innen gehört.'); } },
      { t: 'Die Speicher sind leer, weil die Flut die Ernte nahm. Kein Korn hat diese Stadt verlassen.', beweis: ['c:knoten', 'i:sackfaden', 'c:zettel', 'i:zettel'],
        wink: '„Kein Korn.“ Und doch habe ich Ballen gesehen, die so verschnürt waren, dass sie im Dunkeln mit einem Zug aufgehen.',
        nach: async function (A) { await A.sagt('sugino', 'Die Wagen dort? Opfergaben für die Ahnen. Ein Fürst reist nicht hungrig ins Jenseits.'); await A.sagt('kaede', '(leise) Für einen Toten isst er viel.'); },
        ok: async function (A, ev) {
          if (ev === 'c:zettel' || ev === 'i:zettel') await A.sag('Eure Lieferzettel: vierzig Ballen für eine Witwe, die einen einzigen Sack bekam. Datiert auf einen Tag, an dem keine Fähre fuhr. Der Reis ging nicht an die Witwen. Er ging auf Boote.');
          else await A.sag('Dieser Knoten geht mit einem einzigen Zug auf. Er sitzt an den Ballen am Speichersteg – und an Euren Opfergaben dort auf dem Wagen. Wer seine Ahnen beschenkt, bindet keinen Diebesknoten.');
          A.sfx('raunen'); } },
      { t: 'Wenn Reis fehlt, fragt die Verwalterin. Yasuda Kaede bucht seit Jahren Reis auf Ertrunkene. Ich habe es selbst gesehen.', beweis: ['i:bestellung', 'c:bestellbuch'],
        wink: 'Ein Sack ist nicht vierzig Ballen. Und die vierzig stehen auf besonderem Papier. Wer hat es gekauft?',
        nach: async function (A) { await A.sagt('sugino', 'Fragt sie! Fragt sie, auf wessen Namen sie ihre Säcke verbucht!'); await A.erz('Kaede steht ganz still. Nur ihre Finger zählen am Ärmel.'); await A.sag('Er weiß es. Und er benutzt es. Aber wer hat die vierzig Ballen geschrieben?'); },
        ok: async function (A) { await A.sag('Die Zettel über vierzig Ballen stehen auf Mondhase-Papier. Ayames Bestellbuch sagt, wer es kauft: in ganz Mizuhara nur eine Stelle. Eure Schreibstube.'); await A.sag('Wer einen Sack für Hungernde verbucht, schreibt keine vierzig Ballen für Boote.'); await A.erz('Kaede sieht mich an. Zum ersten Mal sieht sie nicht weg.'); } },
      { t: 'In der Flutnacht war ich im Haupthaus, über den Speicherbüchern. Am Tor war ich nie.', beweis: ['c:erlass', 'i:urkunde', 'i:halburkunde'],
        wink: 'Daigo hat drei Jahre geschwiegen. Ich brauche etwas aus der Flutnacht, das nicht schweigen kann – von der Hand des alten Fürsten.',
        nach: async function (A) { await A.sagt('sugino', 'Fragt die Wache! Fragt Sōma Daigo, wen er am Tor gesehen hat!'); if (daigo) await A.erz('Daigo sieht zu Boden.'); await A.sag('Daigo hat es gesehen. Aber Worte kann man drei Jahre lang verschweigen.'); },
        ok: async function (A, ev) {
          if (ev === 'i:urkunde') await A.sag('Der Erlass des alten Fürsten, aus Eurer eigenen Truhe. Sein Befehl an mich, die Boote zu verbrennen. Und darunter, mit seinem Siegel, Euer Name: Sugino Ukon, der Verräter.');
          else if (ev === 'i:halburkunde') await A.sag('Was vom Erlass des alten Fürsten übrig ist. Das Siegel ist verbrannt, Euer Name nicht: Sugino Ukon. Und Kotarō und Bunzō werden sagen, was sie gesehen und geschrieben haben.');
          else await A.sag('Der Erlass der Flutnacht. Der alte Fürst schrieb ihn in der Nacht, in der er starb: mein Befehl, Euer Verrat, sein Siegel.');
          if (daigo) await A.sagt('daigo', 'Und ich habe Euch gesehen, Ukon. Vom Turm, in der Flutnacht. Drei Jahre habe ich geschwiegen. Heute nicht.');
          A.sfx('raunen'); } }
    ] });
};

// ================================================================== Meister Jōuns Rätselkästchen (Himitsu-bako)
const WAECHTER = {
  tiger: { name: 'Tiger', lang: 'ein weißer Tiger mit gespreizten Krallen' },
  drache: { name: 'Drache', lang: 'ein blaugrüner Drache, der sich um sich selbst windet' },
  schild: { name: 'Schildkröte', lang: 'eine schwarze Schildkröte, um die sich eine Schlange legt' },
  vogel: { name: 'Vogel', lang: 'ein zinnoberroter Vogel mit ausgebreiteten Schwingen' }
};
const FELD = ['tiger', 'drache', 'schild', 'vogel'];          // Reihenfolge auf der Vorderseite, von links
const LOESUNG = ['schild', 'vogel', 'tiger', 'drache'];        // Winter, Sommer, Herbst, Frühling – wie das Gedicht
const TANKA = 'Schnee deckt das Dach zu,\nZikaden singen im Holz,\nrotes Ahornlaub,\ndie Pflaumen blühen zuletzt –\ndann hebt sich der Himmel auf.';
RT.TANKA = TANKA; RT.LOESUNG = LOESUNG; RT.FELD = FELD;

// Wächterzeichen als Einlegearbeit. Gezeichnet auf ein 20er-Raster, mit dunkler Kontur, damit sie auf jedem Grund lesbar bleiben.
const EMB = {};
function emblemRaw(t, kind, s, dim) {
  const k = s / 20, o = 2, P = function (dx, dy) { return [Math.round(o + dx * k), Math.round(o + dy * k)]; };
  const E = function (dx, dy, rx, ry, c) { const p = P(dx, dy); t.ellipse(p[0], p[1], Math.max(0.6, rx * k), Math.max(0.6, ry * k), c); };
  const L = function (a, b2, c, d, col, w) { const p = P(a, b2), q = P(c, d); if (w && w * k > 1.1) t.thick(p[0], p[1], q[0], q[1], w * k, col); else t.line(p[0], p[1], q[0], q[1], col); };
  if (kind === 'schild') {
    // Schildkröte im Profil, nach rechts; eine Schlange windet sich eng um den Panzer
    const sk = dim ? F.g1 : F.g2;
    E(5, 14.4, 1.9, 1.5, sk); E(13.2, 14.4, 1.9, 1.5, sk); L(2.6, 12.4, 0.8, 13.6, sk, 1.2);
    L(15.4, 11.6, 17.4, 10.6, sk, 1.8); E(18, 10.2, 2, 1.6, sk); const ey = P(18.6, 9.8); t.px(ey[0], ey[1], F.k0);
    for (let x = 2; x <= 16.6; x += 0.5) { const u = (x - 9.3) / 7.3, top = 12.6 - Math.sqrt(Math.max(0, 1 - u * u)) * 7.2; L(x, top, x, 12.6, dim ? F.k2 : F.k1); }
    [[6, 9.6, 1.9, 1.3], [9.3, 7.4, 2.2, 1.5], [12.6, 9.6, 1.9, 1.3], [7.6, 11.6, 1.5, 0.9], [11, 11.6, 1.5, 0.9]].forEach(function (q) { E(q[0], q[1], q[2], q[3], dim ? F.g0 : F.g1); });
    L(2, 12.8, 16.6, 12.8, dim ? F.g1 : F.g3);
    const sn = dim ? F.t2 : F.t4; let prev = null;
    for (let i = 0; i <= 28; i++) { const a = Math.PI * (1.04 - i / 28 * 0.66), x = 9.3 + Math.cos(a) * 8.6, y = 12.6 - Math.sin(a) * 8.4; if (prev) L(prev[0], prev[1], x, y, sn); prev = [x, y]; }
    E(prev[0] + 0.9, prev[1] - 0.4, 1.3, 1, sn); const tg = P(prev[0] + 2.2, prev[1] - 0.2); t.px(tg[0], tg[1], F.r4);
  } else if (kind === 'vogel') {
    const red = R(dim ? 'r1 r2 r3' : 'r2 r3 r4 r5');
    t.poly([P(10, 7), P(1, 2.5), P(3.5, 7), P(2, 9), P(10, 11)], function (x, y) { return ramp(red, 0.75 - (y - o) / (20 * k), x, y); });
    t.poly([P(10, 7), P(19, 2.5), P(16.5, 7), P(18, 9), P(10, 11)], function (x, y) { return ramp(red, 0.65 - (y - o) / (20 * k), x, y); });
    E(10, 9, 2, 3, red[1]);
    L(10, 11, 7, 18.5, red[2], 1.4); L(10, 11, 10, 19, red[3], 1.4); L(10, 11, 13, 18.5, red[2], 1.4);
    E(10, 5, 1.7, 1.7, red[3]); L(10, 3.5, 9, 1, red[3]); L(10.5, 3.5, 11.8, 1.2, red[3]);
    const e = P(10.6, 4.8); t.px(e[0], e[1], F.k1);
  } else if (kind === 'tiger') {
    // weißer Tiger, schreitend, nach rechts; schwarze Streifen über den ganzen Leib
    const fur = R(dim ? 'w1 w2 w3' : 'w2 w3 w4'), st = dim ? F.g2 : F.k1;
    L(3.4, 9.4, 1.4, 6.4, fur[1], 1.3); L(1.4, 6.4, 2.2, 3.4, fur[1], 1.3); L(2.2, 3.4, 3.8, 2.4, fur[1], 1.3);
    [[5.6, 12, 4.8, 17.2], [8.2, 12.6, 8.4, 17.4], [12.6, 12.6, 13, 17.4], [15.2, 12, 16, 17.2]].forEach(function (q) { L(q[0], q[1], q[2], q[3], fur[0], 1.9); });
    E(10, 10.3, 7.2, 3.5, function (x, y) { return ramp(fur, 0.85 - (y - o) / (24 * k), x, y); });
    E(17.2, 8, 3, 2.7, fur[2]); E(15.8, 5.4, 1, 1.1, fur[1]); E(18.4, 5.4, 1, 1.1, fur[1]); E(19.6, 9, 1.4, 1.1, fur[2]);
    for (let i = 0; i < 6; i++) L(4.6 + i * 2.2, 7.2, 4 + i * 2.2, 12.8, st);
    L(16.4, 6.4, 16.8, 7.4, st); L(17.8, 6.2, 17.6, 7.2, st);
    const ey = P(18.2, 7.9); t.px(ey[0], ey[1], F.k0); const no = P(20.4, 8.7); t.px(no[0], no[1], F.k1);
  } else {
    // Drache: gewundener Leib mit Rückenzacken, Kopf mit Hörnern und Barteln, Klauen
    const col = R(dim ? 't1 t2 t3' : 't2 t3 t4 t5'), N = 50, at = function (u) { return [4.6 + u * 14.4, 10.4 + Math.sin(u * Math.PI * 2 + 0.6) * 4.6, 2.8 - u * 1.8]; };
    for (let i = N; i >= 0; i--) { const q = at(i / N); E(q[0], q[1], q[2], q[2], ramp(col, 0.78 - i / N * 0.45, q[0], q[1])); }
    for (let i = 3; i < N; i += 5) { const q = at(i / N), p = P(q[0], q[1] - q[2] - 0.6); t.px(p[0], p[1], dim ? F.t2 : F.t1); const p2 = P(q[0], q[1] - q[2] * 0.4); t.px(p2[0], p2[1], dim ? F.t3 : F.t6); }
    [0.3, 0.66].forEach(function (u) { const q = at(u), y = q[1] + q[2]; L(q[0], y, q[0] - 1.3, y + 2.2, col[3]); L(q[0], y, q[0] + 0.2, y + 2.6, col[3]); L(q[0], y, q[0] + 1.5, y + 2, col[3]); });
    E(3.2, 9.8, 3.2, 2.5, col[3]); E(0.9, 10.7, 1.7, 1.2, col[3]); L(-0.2, 11.8, 2.8, 11.6, F.k1);
    const hc = dim ? F.w0 : F.w2; L(2.4, 7.6, 1, 4.2, hc); L(1.6, 5.8, 0.4, 5.4, hc); L(4, 7.6, 4.6, 4.2, hc); L(4.3, 5.8, 5.4, 5.2, hc);
    L(0.2, 10, -1.6, 8.2, dim ? F.w1 : F.w3); L(0.4, 12, -1.2, 14.4, dim ? F.w1 : F.w3);
    const e = P(3.6, 9); t.px(e[0], e[1], F.k0); t.px(e[0] + 1, e[1], dim ? F.t3 : F.w4);
  }
}
function emblem(b, kind, x, y, s, dim) {
  const key = kind + s + (dim ? 'd' : '');
  if (!EMB[key]) { const t = new Img(Math.ceil(s) + 6, Math.ceil(s) + 6); emblemRaw(t, kind, s, dim); FS.outline(t, dim ? F.k2 : F.k1); EMB[key] = t; }
  b.blit(EMB[key], x - 2, y - 2);
}
// Holzmosaik (Yosegi): kleine, diagonal geteilte Felder in drei Holztönen, dazu feine Streifenbänder
const WL = R('b5 b6 c4'), WM = R('b3 b4 b5'), WD = R('b1 b2 b3');
function yosegi(b, x0, y0, w, h, shade, band) {
  for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) {
    const u = x - x0, v = y - y0, cx = u % 6, cy = v % 6, tri = (cx + cy) < 6, alt = ((u / 6 | 0) + (v / 6 | 0)) & 1;
    let Rr = alt ? (tri ? WL : WM) : (tri ? WM : WD);
    if (band && (v < 3 || v >= h - 3)) Rr = (u & 1) ? WL : WD;
    b.px(x, y, ramp(Rr, 0.5 + shade + (hash(x, y) - 0.5) * 0.14, x, y));
  }
}
function drawBox(b, G, S, cx, base, sc2) {
  // Kästchen in Schrägansicht: Vorderseite, Deckel, rechte Seite. sc2 = Maßstab (1 = Nahansicht)
  const k = sc2, W0 = Math.round(132 * k), H0 = Math.round(50 * k), dx = Math.round(18 * k), dy = Math.round(22 * k);
  const x0 = Math.round(cx - W0 / 2), y0 = Math.round(base - H0);
  const offen = G.flags['a2.kastenOffen'];
  const lidAt = function (a, bb) { return [x0 + a * W0 + bb * dx, y0 - bb * dy]; };
  // Schatten auf dem Tuch
  b.ellipse(cx + dx / 2, base + 2, W0 / 2 + 12 * k, 8 * k, function (x, y) { return FS.DOWN[FS.DOWN[b.get(x, y)]]; });
  // rechte Seite: dunkleres Mosaik
  const side = new Img(dx + 1, H0 + dy + 1); yosegi(side, 0, 0, dx + 1, H0 + dy + 1, -0.32, true);
  for (let y = 0; y <= H0 + dy; y++) for (let x = 0; x <= dx; x++) { const yy = y0 - dy + y, xx = x0 + W0 + x, top = y0 - (x / dx) * dy, bot = base - (x / dx) * dy; if (yy >= top && yy <= bot) b.px(xx, yy, side.get(x, y)); }
  // Vorderseite
  yosegi(b, x0, y0, W0, H0, 0, true);
  b.hl(x0, x0 + W0 - 1, y0, F.b6); b.hl(x0, x0 + W0 - 1, base - 1, F.k1); b.vl(x0, y0, base - 1, F.b2); b.vl(x0 + W0 - 1, y0, base - 1, F.b1);
  // vier eingelegte Felder
  const ts = Math.round(22 * k), gap = Math.round(8 * k), tw = 4 * ts + 3 * gap, tx0 = Math.round(cx - tw / 2), ty = y0 + Math.round((H0 - ts) / 2) + Math.round(1 * k);
  const seq = (S && S.seq) || [];
  FELD.forEach(function (kind, i) {
    const x = tx0 + i * (ts + gap), pressed = offen || seq.indexOf(kind) >= 0, d = pressed ? Math.max(1, Math.round(2 * k)) : 0, py = ty + d;
    b.rect(x - 1, ty - 1, ts + 2, ts + 2 + d, F.k0);
    for (let y = 0; y < ts; y++) for (let x2 = 0; x2 < ts; x2++) b.px(x + x2, py + y, ramp(R('c2 c3 c4 c5'), 0.62 - y / (ts * 2.6) + (hash(x + x2, y) - 0.5) * 0.08 - (pressed ? 0.22 : 0), x + x2, py + y));
    b.hl(x, x + ts - 1, py, pressed ? F.c2 : F.c5);
    emblem(b, kind, x + 1, py + 1, ts - 2, pressed);
  });
  if (offen) {
    // Innenraum: drei Pflöcke und ein gefalteter Brief (solange nicht genommen)
    b.poly([lidAt(0.02, 0.06), lidAt(0.02, 0.94), lidAt(0.98, 0.94), lidAt(0.98, 0.06)].map(function (p) { return [Math.round(p[0]), Math.round(p[1])]; }), function (x, y) { return ramp(R('k0 k1 b0 b1'), 0.25 + (y0 - y) / (dy * 2.5), x, y); });
    if (!G.flags['a2.pfloeckeGenommen']) {
      for (let i = 0; i < 3; i++) { const p = lidAt(0.24 + i * 0.09, 0.3); b.thick(Math.round(p[0]), Math.round(p[1]), Math.round(p[0] + 9 * k), Math.round(p[1] - 7 * k), Math.max(1, 1.8 * k), F.w3); b.px(Math.round(p[0]), Math.round(p[1]), F.w1); }
      const a = lidAt(0.6, 0.18), c = lidAt(0.86, 0.18), d2 = lidAt(0.9, 0.62), e = lidAt(0.64, 0.62);
      b.poly([a, c, d2, e].map(function (p) { return [Math.round(p[0]), Math.round(p[1])]; }), ramp(R('w2 w3 w4'), 0.65, cx, base)); b.line(Math.round((a[0] + e[0]) / 2), Math.round((a[1] + e[1]) / 2), Math.round((c[0] + d2[0]) / 2), Math.round((c[1] + d2[1]) / 2), F.w1);
    }
    // Deckel lehnt hinten am Kästchen
    const lh = Math.round(30 * k);
    b.poly([[x0 + dx, y0 - dy], [x0 + W0 + dx, y0 - dy], [x0 + W0 + dx + 4, y0 - dy - lh], [x0 + dx + 4, y0 - dy - lh]], function (x, y) { return ramp(R('b2 b3 b4'), 0.45 + (hash(x >> 1, y) - 0.5) * 0.12, x, y); });
    b.hl(x0 + dx + 4, x0 + W0 + dx + 4, y0 - dy - lh, F.b5);
    if (k >= 0.6) { const p = [x0 + dx + W0 / 2, y0 - dy - lh / 2]; b.thick(Math.round(p[0]) - 3, Math.round(p[1]) - 4, Math.round(p[0]) + 3, Math.round(p[1]) + 3, 1.2, F.k1); b.line(Math.round(p[0]) - 4, Math.round(p[1]), Math.round(p[0]) + 4, Math.round(p[1]) - 1, F.k1); }   // 待 – nur als Pinselzug
  } else {
    // Deckel aus hellerem Holz mit Maserung
    b.poly([[x0, y0], [x0 + dx, y0 - dy], [x0 + W0 + dx, y0 - dy], [x0 + W0, y0]], function (x, y) { return ramp(R('b3 b4 b5 b6'), 0.52 - (y0 - y) / (dy * 5) + Math.sin(x * 0.09 + Math.sin(y * 0.4) * 2) * 0.07 + (hash(x >> 1, y) - 0.5) * 0.06, x, y); });
    b.line(x0, y0, x0 + dx, y0 - dy, F.b6); b.line(x0 + dx, y0 - dy, x0 + W0 + dx, y0 - dy, F.b5); b.hl(x0, x0 + W0 - 1, y0, F.b2);
    // eingeschnittenes Gedicht: fünf senkrechte Zeilen, von rechts nach links, von hinten nach vorn gelesen
    if (k >= 0.6) for (let c = 0; c < 5; c++) for (let j = 0; j < 7 - (c === 2 ? 2 : 0); j++) {
      const p = lidAt(0.8 - c * 0.13, 0.86 - j * 0.115), x = Math.round(p[0]), y = Math.round(p[1]);
      for (let q = 0; q < 6; q++) if (hash(c * 31 + j * 7 + q, 9) > 0.3) { const qx = x + (q % 3) - 1, qy = y + (q / 3 | 0); b.px(qx, qy, F.k1); if (b.get(qx, qy + 1) !== F.k1) b.px(qx, qy + 1, F.b6); }
    }
  }
  return { x0: x0, y0: y0, W0: W0, H0: H0, dx: dx, dy: dy, ts: ts, gap: gap, tx0: tx0, ty: ty };
}
// kleines Kästchen (Wandbrett, Zwischensequenz): x, y = linke obere Ecke der Vorderseite
function mini(b, x, y, offen) {
  yosegi(b, x, y, 20, 10, 0); b.hl(x, x + 19, y, F.b6); b.hl(x, x + 19, y + 9, F.b1);
  b.poly([[x, y], [x + 4, y - 4], [x + 24, y - 4], [x + 20, y]], ramp(R('b4 b5'), 0.5, x + 2, y - 2));
  b.poly([[x + 20, y], [x + 24, y - 4], [x + 24, y + 6], [x + 20, y + 10]], F.b2);
  if (offen) { b.rect(x + 4, y - 11, 20, 7, F.b3); b.hl(x + 4, x + 23, y - 11, F.b5); }
  [0, 1, 2, 3].forEach(function (i) { const tx = x + 2 + i * 4 + (i > 1 ? 1 : 0); b.rect(tx, y + 3, 3, 4, F.c4); b.px(tx + 1, y + 4, [F.w4, F.t4, F.k1, F.r3][i]); b.px(tx + 1, y + 5, [F.k1, F.t3, F.m3, F.r4][i]); });
}
RT.drawBox = drawBox; RT.emblem = emblem; RT.mini = mini; RT.yosegi = yosegi;

FS.room({
  id: 'kasten', name: 'Meister Jōuns Kästchen', noRen: true, noSave: true, width: 320, camX: 0, music: 'werkstatt',
  init: function () { return { seq: [] }; },
  paint: function (S, G) {
    const b = new Img(320, 144, F.k0);
    // Tuch aus Indigo, gewebt, mit Licht von links oben (Fenster der Werkstatt)
    for (let y = 0; y < 144; y++) for (let x = 0; x < 320; x++) b.px(x, y, ramp(R('k0 n0 n1 n2 n3'), 0.62 - Math.hypot(x - 110, y - 30) / 300 + (((x + y) & 3) === 0 ? -0.06 : 0) + (((x - y) & 3) === 0 ? 0.03 : 0), x, y));
    for (let i = 0; i < 26; i++) { const x = Math.round(hash(i, 3) * 320), y = Math.round(hash(i, 4) * 144); b.px(x, y, F.c5); }   // Holzstaub
    drawBox(b, G, S, 152, 122, 1);
    FS.light(b, FS.lf.sum(FS.lf.circle(110, 40, 190, 140, 1.4), FS.lf.vignette(320, 144, 1.5)));
    return b;
  },
  hotspots: FELD.map(function (kind, i) {
    return { id: 'feld' + i, name: 'Feld: ' + WAECHTER[kind].name, r: [95 + i * 30, 86, 24, 26],
      schau: function (A) { return A.sag('Ein eingelegtes Feld: ' + WAECHTER[kind].lang + '. Es gibt ein wenig nach, wenn man darauf drückt.'); },
      benutze: async function (A) {
        if (A.f('a2.kastenOffen')) return A.sag('Die Felder sitzen jetzt fest. Das Kästchen ist offen.');
        const S = A.S; if (S.seq.indexOf(kind) >= 0) return A.sag('Dieses Feld ist schon eingedrückt.');
        S.seq.push(kind); A.sfx('klick'); A.neu();
        const n = S.seq.length;
        if (S.seq[n - 1] !== LOESUNG[n - 1]) { await A.wait(320); S.seq = []; A.sfx('holz'); A.neu(); A.set('a2.kastenVersuch', (A.f('a2.kastenVersuch') || 0) + 1); await A.sag(n === 1 ? 'Klack. Das Feld springt zurück.' : 'Klack. Alle Felder springen zurück. Die Reihenfolge stimmt nicht.'); if (A.f('a2.kastenVersuch') === 3) await A.sag('Raten bringt nichts. Das Gedicht auf dem Deckel muss etwas bedeuten. Und vielleicht der Wandschirm in der Werkstatt.'); return; }
        if (n === LOESUNG.length) { A.set('a2.kastenGeloest'); await A.wait(300); A.sfx('hinweis'); await A.sag('Klick. Tief im Holz gibt ein Riegel nach. Der Deckel hat sich um ein Haar gehoben.'); }
      } };
  }).concat([
    { id: 'deckel', name: 'Deckel mit Gedicht', r: [92, 48, 146, 24],
      schau: async function (A) { if (A.f('a2.kastenOffen')) return A.sag('Der Deckel lehnt hinten am Kästchen. Auf der Unterseite: ein einziges Zeichen. 待 – „warten“.'); await A.doku('Gedicht auf dem Deckel', TANKA, { sub: 'Eingeschnitten, fünf Zeilen, von rechts nach links' }); A.set('a2.tankaGelesen'); if (A.erstmals('a2.tankaGedanke')) await A.sag('Schnee, Zikaden, Ahorn, Pflaumen. Vier Jahreszeiten – aber nicht in ihrer Reihenfolge. Und vier Felder.'); },
      benutze: async function (A) {
        if (A.f('a2.kastenOffen')) return A.sag('Offen ist offen.');
        if (!A.f('a2.kastenGeloest')) return A.sag('Der Deckel rührt sich nicht. Kein Schloss, keine Fuge. Irgendwo im Holz sitzt ein Riegel.');
        A.set('a2.kastenOffen'); A.sfx('holz'); A.neu(); await A.wait(400);
        await A.sag('„Dann hebt sich der Himmel auf.“ Der Deckel gleitet nach hinten. Es riecht nach Zypresse.');
        A.aufgabe();
      } },
    { id: 'innen', name: 'Inhalt', r: [118, 52, 104, 22], prio: 2, when: function (S, G) { return G.flags['a2.kastenOffen'] && !G.flags['a2.pfloeckeGenommen']; },
      schau: 'Drei helle Holzpflöcke, sorgfältig gedrechselt. Daneben ein gefalteter Brief.',
      nimm: async function (A) {
        A.set('a2.pfloeckeGenommen'); A.gib('pfloecke'); A.neu();
        await A.doku('Ein gefalteter Brief', 'Für Kiri.\n\nWenn du das liest, hast du gelernt zu warten. Ich konnte es dir nicht beibringen. Das Holz kann es.\n\nDie Pflöcke sind aus dem Herzholz der Flussgott-Maske. Für den Tag, an dem sie bricht. Alles Holz bricht einmal.\n\nFlick sie so, dass man es sieht. Ein Riss, den man versteckt, bricht wieder.\n\n– Jōun', { sub: 'In Meister Jōuns Handschrift' });
        await A.sag('Der Brief gehört Kiri. Die Pflöcke auch.');
        A.notiz('Meister Jōuns Kästchen ist offen: drei Pflöcke aus dem Herzholz der Maske und ein Brief an Kiri – „Flick sie so, dass man es sieht.“');
        A.aufgabe();
      } }
  ])
});

// ---- Wandschirm der vier Himmelswächter (Nahansicht)
const SCHIRM = [
  { w: 'schild', jz: 'Winter', hr: 'Norden', motiv: 'Schnee auf einem Kiefernzweig', farbe: 'schwarz' },
  { w: 'tiger', jz: 'Herbst', hr: 'Westen', motiv: 'rotes Ahornlaub', farbe: 'weiß' },
  { w: 'vogel', jz: 'Sommer', hr: 'Süden', motiv: 'Zikaden im hohen Gras', farbe: 'zinnoberrot' },
  { w: 'drache', jz: 'Frühling', hr: 'Osten', motiv: 'Pflaumenblüten an einem Zweig', farbe: 'blaugrün' }
];
function panelArt(b, i, x0, y0, w, h) {
  const P = SCHIRM[i];
  // Silbergrund (Gin-byōbu): kühle Blattquadrate, leicht versetzt
  for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) { const q = (((x - x0) / 9 | 0) + ((y - y0) / 9 | 0)) & 1; b.px(x, y, ramp(R('g4 g5 w1 w2 w3'), 0.5 + (q ? 0.05 : -0.03) - (y - y0) / (h * 5) + (hash(x >> 2, y >> 2) - 0.5) * 0.06, x, y)); }
  for (let x = x0; x < x0 + w; x += 9) b.vl(x, y0, y0 + h - 1, F.g5); for (let y = y0; y < y0 + h; y += 9) b.hl(x0, x0 + w - 1, y, F.g5);
  const cx = x0 + w / 2, by = y0 + h;
  if (P.w === 'schild') {
    b.thick(x0 + 4, y0 + 22, x0 + w - 8, y0 + 34, 2.2, F.k1); b.thick(x0 + 20, y0 + 27, x0 + 30, y0 + 16, 1.4, F.k1);
    for (let k = 0; k < 14; k++) { const x = x0 + 6 + k * 4, y = y0 + 20 + Math.round(k * 0.85); b.ellipse(x, y - 2, 3, 1.6, F.l0); }
    for (let k = 0; k < 30; k++) b.px(Math.round(x0 + 3 + hash(k, 21) * (w - 6)), Math.round(y0 + 4 + hash(k, 22) * (h - 10)), F.l0);
    b.ellipse(cx, by - 18, 22, 6, F.w4);
    emblem(b, 'schild', cx - 22, by - 54, 44, false);
  } else if (P.w === 'tiger') {
    for (let k = 0; k < 9; k++) { const x = x0 + 8 + hash(k, 31) * (w - 16), y = y0 + 8 + hash(k, 32) * 40; b.ellipse(x, y, 4, 3, ramp(R('r2 r3 r4'), hash(k, 33), x, y)); b.px(Math.round(x), Math.round(y) + 3, F.b1); }
    b.thick(x0 + w - 4, y0 + 6, x0 + 20, y0 + 30, 1.6, F.k1);
    emblem(b, 'tiger', cx - 24, by - 54, 48, false);
  } else if (P.w === 'vogel') {
    for (let k = 0; k < 26; k++) { const x = x0 + 2 + k * 2.6; b.line(Math.round(x), by - 4, Math.round(x + Math.sin(k) * 4), by - 24 - Math.round(hash(k, 41) * 18), F.m2); }
    [[x0 + 12, by - 30], [x0 + w - 16, by - 36]].forEach(function (p) { b.ellipse(p[0], p[1], 2, 1.4, F.k1); b.px(p[0] + 2, p[1] - 1, F.w4); });
    emblem(b, 'vogel', cx - 24, y0 + 8, 48, false);
  } else {
    b.thick(x0 + 4, y0 + 40, x0 + w - 14, y0 + 14, 1.8, F.k1); b.thick(x0 + 28, y0 + 30, x0 + 36, y0 + 46, 1.2, F.k1);
    for (let k = 0; k < 10; k++) { const t = hash(k, 51), x = x0 + 6 + t * (w - 22), y = y0 + 40 - t * 26 + (hash(k, 52) - 0.5) * 8; b.ellipse(x, y, 2.2, 2.2, F.q4); b.px(Math.round(x), Math.round(y), F.q2); }
    for (let k = 0; k < 3; k++) { const y = by - 30 + k * 6; b.hl(x0 + 6 + k * 4, x0 + w - 8 - k * 6, y, F.w4); }
    emblem(b, 'drache', cx - 26, by - 56, 52, false);
  }
}
FS.room({
  id: 'byobu', name: 'Wandschirm der vier Wächter', noRen: true, noSave: true, width: 320, camX: 0, music: 'werkstatt',
  paint: function (S, G) {
    const b = new Img(320, 144, F.k0);
    for (let y = 0; y < 144; y++) for (let x = 0; x < 320; x++) b.px(x, y, FS.tex ? FS.tex.planksV(x, y, R('c0 c1 c2 c3'), 10, 9) : F.c1);
    for (let y = 124; y < 144; y++) for (let x = 0; x < 320; x++) b.px(x, y, ramp(R('b0 b1 b2'), 0.4 + (y - 124) / 60, x, y));
    const pw = 70, x0 = 20, y0 = 14, h = 108;
    for (let i = 0; i < 4; i++) {
      const x = x0 + i * pw;
      b.rect(x, y0 - 3, pw, h + 6, F.k1); b.hl(x, x + pw - 1, y0 - 3, F.b2);
      panelArt(b, i, x + 3, y0, pw - 6, h);
      // Faltung: rechte Kante dunkler, linke heller
      for (let y = y0; y < y0 + h; y++) { b.px(x + pw - 4, y, FS.DOWN[b.get(x + pw - 4, y)]); b.px(x + 3, y, FS.UP[b.get(x + 3, y)]); }
    }
    b.ellipse(160, 126, 150, 4, F.k0);
    FS.light(b, FS.lf.sum(FS.lf.circle(90, 30, 260, 140, 1.3), FS.lf.vignette(320, 144, 1.4)));
    return b;
  },
  hotspots: SCHIRM.map(function (P, i) {
    return { id: 'tafel' + i, name: P.jz + ' · ' + WAECHTER[P.w].name, r: [22 + i * 70, 12, 66, 112],
      schau: function (A) { A.set('a2.schirmGesehen'); return A.sag((['Ganz links', 'Zweites Feld von links', 'Zweites Feld von rechts', 'Ganz rechts'][i]) + ': ' + WAECHTER[P.w].lang + ', dazu ' + P.motiv + '. Klein darunter geschrieben: ' + P.jz + ', ' + P.hr + '.'); } };
  })
});

// ---- Die Werkstatt bekommt Regal, Kästchen und Wandschirm
(function () {
  const Rm = FS.ROOMS.werkstatt; if (!Rm) return;
  // gezeichnet nach der Raumausstattung (world.js), damit Regal und Schirm vor der Wand stehen
  const extras = function (b, S, G) {
    // Wandbrett unter dem Werkzeugbrett, darauf das Kästchen
    b.rect(110, 74, 44, 3, F.b3); b.hl(110, 153, 73, F.b5); b.hl(110, 153, 77, F.k1); b.vl(114, 77, 82, F.b2); b.vl(149, 77, 82, F.b2);
    for (let x = 110; x < 154; x++) b.px(x, 78, FS.DOWN[b.get(x, 78)]);
    if (G.act <= 4) mini(b, 121, 64, G.flags['a2.kastenOffen']);
    // Wandschirm, vier Felder, auf dem Boden an der Wand
    const x0 = 226, y0 = 62, pw = 19, h = 44;
    for (let i = 0; i < 4; i++) {
      const x = x0 + i * pw; b.rect(x, y0, pw, h, F.k1);
      for (let y = y0 + 1; y < y0 + h - 1; y++) for (let x2 = x + 1; x2 < x + pw - 1; x2++) b.px(x2, y, ramp(R('g4 g5 w1 w2'), 0.5 + (i % 2 ? -0.08 : 0.05) - (y - y0) / 160 + (hash(x2 >> 1, y >> 1) - 0.5) * 0.08, x2, y));
      b.vl(x + pw - 1, y0, y0 + h - 1, F.k0);
    }
    [['schild', 1], ['tiger', 0], ['vogel', 0], ['drache', 0]].forEach(function (q, i) { emblem(b, q[0], x0 + i * pw + 3, y0 + 18, 13, false); });
    for (let k = 0; k < 4; k++) b.hl(x0 + 2, x0 + 16, y0 + 10 + (k % 2), F.l0);
    [[x0 + 23, y0 + 7], [x0 + 30, y0 + 11], [x0 + 26, y0 + 13]].forEach(function (p) { b.ellipse(p[0], p[1], 1.6, 1.3, F.r3); });
    for (let k = 0; k < 6; k++) b.vl(x0 + 41 + k * 2, y0 + 34, y0 + h - 2, F.m2);
    b.line(x0 + 60, y0 + 12, x0 + 72, y0 + 5, F.k1); [[x0 + 63, y0 + 9], [x0 + 68, y0 + 7]].forEach(function (p) { b.px(p[0], p[1], F.q4); b.px(p[0] + 1, p[1], F.q3); });
    b.hl(x0, x0 + 4 * pw - 1, y0, F.b3); b.hl(x0, x0 + 4 * pw - 1, y0 + h, F.k0);
    // die Holzblöcke der Ausstattung stehen davor
    for (let k = 0; k < 3; k++) b.rect(250 + k * 14, 100 - (k === 1 ? 8 : 0), 12, 10 + (k === 1 ? 8 : 0), function (x, y) { return ramp(R('c1 c2 c3 c4'), 0.5 + ((x + y) % 5 === 0 ? -0.2 : 0) - (x - 250 - k * 14) / 30, x, y); });
  };
  if (FS.WORLD && FS.WORLD.dress) {
    const baseDress = FS.WORLD.dress;
    FS.WORLD.dress = function (bg, id, S, G) {
      const b = baseDress(bg, id, S, G); if (id !== 'werkstatt') return b;
      const c = b === bg ? bg.clone() : b; try { extras(c, S, G); } catch (e) { FS.report && FS.report(e); } return c;
    };
  }
  Rm.hotspots.push(
    { id: 'kaestchen', name: 'Holzkästchen', r: [116, 54, 32, 24], st: [132, 120, 'B'], when: function (S, G) { return G.act <= 4; },
      schau: function (A) {
        if (A.f('a2.kastenOffen')) return A.sag('Meister Jōuns Kästchen, offen. Innen riecht es nach Zypresse und nach sechs Jahren Geduld.');
        return A.sag('Ein Kästchen aus Holzmosaik, kaum größer als zwei Hände. Vier eingelegte Felder auf der Vorderseite, ein Gedicht auf dem Deckel. Kein Schloss, keine Fuge.');
      },
      benutze: function (A) { return oeffneKasten(A); }, nimm: function (A) { return oeffneKasten(A); }, oeffne: function (A) { return oeffneKasten(A); } },
    { id: 'byobu', name: 'Wandschirm', r: [224, 60, 80, 48], st: [262, 120, 'B'],
      schau: async function (A) { await A.sag('Ein kleiner Wandschirm mit Silbergrund. Vier Felder, vier Tiere, vier Jahreszeiten.'); return A.nah('byobu'); },
      benutze: function (A) { return A.nah('byobu'); } }
  );
  async function oeffneKasten(A) {
    if (A.G.act >= 3 && !A.f('a2.kastenFrei')) return A.sag('Kiris Kästchen. Sie hat es mir nie erlaubt.');
    if (!A.f('a2.kastenFrei')) { await A.sagt('kiri', 'Finger weg. Das ist das Kästchen meines Meisters. Es geht nicht auf, und keiner rüttelt daran.'); return; }
    if (A.f('a2.kastenOffen') && A.f('a2.pfloeckeGenommen')) return A.sag('Das Kästchen ist leer, bis auf den Duft.');
    return A.nah('kasten');
  }
})();

// ---- Kiri: Pflöcke aus demselben Holz, der Brief, die Erinnerung
RT.kiriPfloeckeFrage = async function (A) {
  await A.sagt('kiri', 'Pflöcke aus demselben Holz. Paulownia aus dem Bergtempel. Den Tempel gibt es nicht mehr.');
  await A.sag('Und das Holz?');
  await A.npcBlick('kiri', 'L');
  await A.sagt('kiri', 'Mein Meister hat Reste aufgehoben. Glaube ich. In dem Kästchen da, auf dem Brett. Es hat kein Schloss und keine Fuge, und ich habe es in sechs Jahren nicht aufbekommen.');
  await A.npcBlick('kiri', 'R');
  await A.sagt('kiri', 'Versuch es ruhig. Wenn du es kaputt machst, schnitze ich dein Gesicht auf eine Dämonenmaske.');
  A.set('a2.kastenFrei');
  A.notiz('Für die Reparatur braucht Kiri Pflöcke aus dem Holz der Maske. Ihr Meister Jōun hat sie vielleicht in seinem Rätselkästchen aufbewahrt – kein Schloss, keine Fuge, ein Gedicht auf dem Deckel.');
  A.aufgabe();
};
RT.kiriPfloecke = async function (A) {
  A.weg('pfloecke'); A.set('a2.pfloeckeDa');
  await A.sagt('kiri', 'Du hast es aufbekommen. Wie?');
  await A.sag('Mit einem Gedicht. Und einem Wandschirm.');
  await A.sagt('kiri', 'Mit einem Gedicht. Natürlich. Er hat immer gesagt, ich lese zu schnell.');
  await A.npcGeste('kiri', 'blow', 800);
  await A.erz('Kiri faltet den Brief auf. Sie liest ihn zweimal. Beim zweiten Mal bewegen sich ihre Lippen.');
  await A.film('lehrer');
  await A.sagt('kiri', 'Sechs Jahre habe ich das Kästchen jeden Morgen angesehen und gedacht: Er hat mir nicht genug zugetraut.');
  await A.sagt('kiri', 'Dabei hat er mir das Schwerste zugetraut. Warten.');
  await A.sag('Und jetzt?');
  await A.sagt('kiri', 'Jetzt flicke ich sie so, dass man es sieht. Wie er es wollte. Drei Pflöcke über dem Riss, für jeden sichtbar.');
  A.herz('kiri', 1);
  A.notiz('Kiri hat Jōuns Brief gelesen: „Flick sie so, dass man es sieht. Ein Riss, den man versteckt, bricht wieder.“ Deshalb sieht man die Pflöcke in der Maske bis heute.');
  A.aufgabe();
};
// Was fehlt Kiri noch? (Leim, Reihenfolge, Pflöcke)
RT.kiriFehlt = function (A) {
  const l = []; if (!A.f('a2.leimDa')) l.push('den Leim'); if (!A.f('a2.ordnung')) l.push('die Reihenfolge der Pflöcke'); if (!A.f('a2.pfloeckeDa')) l.push('Pflöcke aus dem Holz der Maske');
  return l;
};
RT.kiriBereit = function (A) { return RT.kiriFehlt(A).length === 0; };

// ---- Gegenstand, Spuren, Aufgaben, Hilfen
FS.items({ pfloecke: { name: 'Drei Pflöcke', look: 'Drei helle Pflöcke aus Paulownia, aus dem Herzholz der Flussgott-Maske gedrechselt. Meister Jōun hat sie für den Tag aufgehoben, an dem die Maske bricht.' } });
if (FS.ICONDRAW) FS.ICONDRAW.pfloecke = function (b) { for (let i = 0; i < 3; i++) { const x = 5 + i * 5, y = 18 - i; b.thick(x, y, x + 6, y - 11, 1.8, i === 1 ? F.w4 : F.w3); b.ellipse(x + 6, y - 11, 1.6, 1.6, F.w4); b.px(x, y, F.c4); } };
if (FS.ITEM_KURZ) FS.ITEM_KURZ.pfloecke = 'Drei Pflöcke aus dem Herzholz der Maske, aus Meister Jōuns Kästchen.';
if (FS.NOTEBOOK) {
  const NB = FS.NOTEBOOK, f = function (k) { return function (G) { return !!G.flags[k]; }; };
  const at = function (id) { for (let i = 0; i < NB.clues.length; i++) if (NB.clues[i].id === id) return i + 1; return NB.clues.length; };
  NB.clues.splice(at('zettel'), 0, { id: 'bestellbuch', t: 'Ayames Bestellbuch', d: 'Mondhase-Papier gibt es erst seit diesem Frühling. Gekauft hat es nur die Schreibstube des Kanzlers.', when: f('a2.bestellung'), k: '注' });
  NB.clues.splice(at('knoten'), 0, { id: 'vierzig', t: 'Ein Sack, nicht vierzig', d: 'Ochika Haruno, die „Witwe des Tōbei“, bekam einen einzigen Sack – nachts, vor der Tür.', when: f('a2.vierzig'), k: '米' });
  NB.clues.push({ id: 'brief', t: 'Jōuns Brief', d: '„Flick sie so, dass man es sieht. Ein Riss, den man versteckt, bricht wieder.“', when: f('a2.pfloeckeGenommen'), k: '待' });
  const kiri = NB.people.filter(function (p) { return p.id === 'kiri'; })[0];
  if (kiri) { kiri.lines[1] = { t: 'Braucht gekochten Hautleim, die Reihenfolge der Pflöcke und Pflöcke aus dem Holz der Maske.', when: f('a2.kiriMaske') }; kiri.lines.splice(2, 0, { t: 'Konnte das Rätselkästchen ihres Meisters Jōun sechs Jahre lang nicht öffnen.', when: f('a2.kastenFrei') }, { t: 'Las Jōuns Brief – und flickt seitdem so, dass man den Riss sieht.', when: f('a2.pfloeckeDa') }); }
  const kaede = NB.people.filter(function (p) { return p.id === 'kaede'; })[0];
  if (kaede) kaede.lines.push({ t: '„Fällst du siebenmal, steh achtmal auf.“ – das sagte ihr Mann.', when: f('a2.beweis') });
  const sug = NB.people.filter(function (p) { return p.id === 'sugino'; })[0];
  if (sug) sug.lines.push({ t: 'Zählte als Kind Reis in Körnern, vor vollen Speichern mit verschlossenen Toren.', when: f('a5.verhoer') });
}
FS.tasks([
  { act: 2, text: 'Meister Jōuns Kästchen öffnen.', when: function (G) { return G.flags['a2.kastenFrei']; }, done: function (G) { return G.flags['a2.kastenOffen']; } }
]);
FS.hints([
  { act: 2, id: 'h2g', title: 'Das Kästchen', when: function (G) { return G.flags['a2.kastenFrei'] && !G.flags['a2.kastenOffen']; }, steps: ['Das Kästchen hat kein Schloss. Es hört auf das Gedicht auf seinem Deckel.', 'Jede Zeile des Gedichts nennt eine Jahreszeit. Der Wandschirm in Kiris Werkstatt zeigt, welcher Wächter zu welcher Jahreszeit gehört.', 'Drücke die Felder in dieser Reihenfolge: Schildkröte (Schnee, Winter), Vogel (Zikaden, Sommer), Tiger (Ahorn, Herbst), Drache (Pflaumen, Frühling). Dann den Deckel öffnen.'] },
  { act: 2, id: 'h2h', title: 'Kiris Pflöcke', when: function (G) { return G.flags['a2.kastenOffen'] && !G.flags['a2.pfloeckeDa']; }, steps: ['Im Kästchen lag etwas, das Kiri gehört.', 'Nimm die Pflöcke und den Brief aus dem Kästchen und gib die Pflöcke Kiri.'] },
  { act: 5, id: 'h5v', title: 'Vor dem Hof', when: function (G) { return G.flags['a5.bahreOffen'] && !G.flags['a5.verhoer']; }, steps: ['Jede Aussage Suginos hat eine Spur im Notizbuch, die ihr widerspricht.', 'List: Suginos Plan (Holzstoß). Speicher: der Ziehknoten oder der Lieferzettel. Kaede: Ayames Bestellbuch. Flutnacht: der Erlass oder die halbe Urkunde.'] }
]);
})(FS);
