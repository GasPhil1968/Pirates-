/* raetsel.js — die Nahansichten und Kartenrätsel. Jede entscheidende Spur ist groß genug zum Antippen. */
(function (K) {
'use strict';
const N = K.NAH, B = K.BAU;
const FUSSTEXT = { 1: 'eine spiralig geschnittene Mitte', 2: 'drei Kerben im Standring', 3: 'einen kantigen Fuß und grauen Scherben', 4: 'einen doppelten Standring', 5: 'einen breiten, rötlichen Fuß mit Glasurtropfen', 6: 'eine Ritzlinie in der Mitte', 7: 'ein angebackenes Brennkorn am Ring', 8: 'einen halbmondförmigen Ausbruch bei vier Uhr' };
K.FUSSTEXT = FUSSTEXT;
function papier(g, w, h) { g.rect(0, 0, w, h, 'g6'); g.korn(0, 0, w, h, ['k5', 'g5'], 0.05, 3); }
function knopfAus(t, f, an) { return { t: t, f: f, an: an }; }

// ---------------------------------------------------------------- Kehricht (Akt I)
N.kehricht = {
  titel: 'Der Kehrichthaufen', w: 288, h: 162,
  text: 'Asche, Holzkohle, Nägel. Irgendwo darin muss liegen, was nicht verbrannt ist.',
  start: function () { return { r: K.zufall(5) }; },
  malen: function (g, st, S) {
    g.rect(0, 0, 288, 162, 'c2'); B.gasse(g, 0, 0, 288, 162, 9);
    g.ell(144, 96, 130, 56, 'g0'); g.ell(140, 92, 116, 48, 'g1');
    g.korn(20, 40, 248, 110, ['i1', 'g0', 'g2', 'c0', 'i2', 'g1'], 0.45, 13);
    // Holzkohlestücke und Nägel (Ablenkung)
    [[60, 80], [210, 70], [120, 120], [240, 110]].forEach(function (p, i) { g.rect(p[0], p[1], 10, 6, 'i0'); g.rect(p[0] + 1, p[1], 8, 1, 'g1'); g.line(p[0] + 2, p[1] + 2, p[0] + 7, p[1] + 3, 'i2'); });
    g.line(176, 126, 188, 122, 'g2', 2); g.line(90, 60, 98, 66, 'g2', 2);
    if (!K.hat('krugfuss')) { g.ell(78, 108, 13, 6, 'c3'); g.ell(78, 106, 12, 5, 'c4'); g.korn(68, 102, 22, 8, ['c2', 'c5'], 0.2, 3); g.hl(66, 90, 110, 'c1'); }
    if (!K.hat('oelscherbe')) { g.poly([[168, 86], [196, 80], [194, 88], [172, 92]], 'c4'); g.line(168, 86, 196, 80, 'i1'); g.korn(172, 84, 20, 6, ['c3', 'c5'], 0.15, 9); }
    if (!K.hat('beschlag')) { g.line(214, 128, 228, 134, 'g2', 3); g.line(228, 134, 236, 146, 'g2', 3); g.line(214, 127, 228, 133, 'g4'); g.px(220, 130, 'r2'); }
  },
  punkte: function (st) {
    const p = [];
    if (!K.hat('krugfuss')) p.push({ id: 'krug', name: 'heller Ton', r: [62, 98, 32, 18], tippen: async function (st, api) { K.gib('krugfuss'); K.beweis('krugfuss'); api.text('Ein Krugfuß. Flacher Boden, kein Standring. Billigste Ware.'); fertig(api); } });
    if (!K.hat('oelscherbe')) p.push({ id: 'oel', name: 'dünne Scherbe', r: [164, 76, 36, 20], tippen: async function (st, api) { K.gib('oelscherbe'); K.beweis('oelscherbe'); api.text('Die Scherbe einer Lampenschale, am Rand verrußt.'); fertig(api); } });
    if (!K.hat('beschlag')) p.push({ id: 'besch', name: 'Eisen', r: [208, 122, 34, 28], tippen: async function (st, api) { K.gib('beschlag'); K.beweis('beschlag'); api.text('Ein verbogener Eckbeschlag. Innen heller Rost.'); fertig(api); } });
    p.push({ id: 'kohle', name: 'Holzkohle', r: [56, 74, 18, 14], tippen: function (st, api) { api.text('Holzkohle. Davon hat der Hof genug.'); } });
    p.push({ id: 'kohle2', name: 'Holzkohle', r: [206, 64, 18, 14], tippen: function (st, api) { api.text('Verkohltes Regalbrett.'); } });
    p.push({ id: 'nagel', name: 'Nagel', r: [172, 116, 20, 14], tippen: function (st, api) { api.text('Ein Nagel aus dem Dach.'); } });
    return p;
  }
};
function fertig(api) { if (K.hat('krugfuss') && K.hat('oelscherbe') && K.hat('beschlag')) { K.setF('kehrichtGesucht'); setTimeout(function () { api.text('Ein Krug, eine Lampenschale, ein Beschlag. Von acht Mino-Schalen: nichts. Kein Splitter mit schwarzer Glasur.'); }, 10); } }

// ---------------------------------------------------------------- Fundstücke ansehen
N.fundstueck = {
  titel: 'Fundstücke aus dem Kehricht', w: 288, h: 120,
  text: 'Was nicht verbrannt ist, erzählt am meisten.',
  malen: function (g) {
    g.rect(0, 0, 288, 120, 'c5'); g.dith(0, 0, 288, 120, null, 'c4', 'q');
    if (K.hat('krugfuss')) { g.ell(60, 70, 34, 14, 'c3'); g.rect(26, 54, 69, 16, 'c3'); g.ell(60, 54, 34, 12, 'c4'); g.korn(30, 46, 60, 30, ['c2', 'c5'], 0.15, 3); g.line(28, 54, 44, 40, 'c2'); }
    if (K.hat('oelscherbe')) { g.poly([[116, 74], [180, 60], [176, 78], [124, 88]], 'c4'); g.line(116, 74, 180, 60, 'i1', 2); g.korn(124, 66, 50, 16, ['c3', 'c5'], 0.15, 9); }
    if (K.hat('beschlag')) { g.line(210, 40, 240, 56, 'g2', 6); g.line(240, 56, 262, 90, 'g2', 6); g.line(210, 38, 240, 54, 'g4', 2); g.rect(218, 44, 3, 3, 'i1'); g.rect(250, 72, 3, 3, 'i1'); g.line(214, 44, 238, 58, 'r2'); }
  },
  punkte: function () {
    const p = [];
    if (K.hat('krugfuss')) p.push({ id: 'k', name: 'Krugfuß', r: [24, 40, 74, 46], tippen: function (s, api) { api.text('Kein Standring. Flacher, grober Boden, auf der Scheibe abgeschnitten.'); } });
    if (K.hat('oelscherbe')) p.push({ id: 'o', name: 'Ölscherbe', r: [114, 56, 70, 34], tippen: function (s, api) { api.text('Ruß am Rand, Öl in den Poren. Eine Lampenschale, wie es sie zu Hunderten gibt.'); } });
    if (K.hat('beschlag')) p.push({ id: 'b', name: 'Beschlag', r: [206, 34, 62, 60], tippen: function (s, api) { api.text('Innen hell: Hier lag Holz an, als es brannte – das Holz einer Kiste, die auf dem Kopf stand. Das Deckelband sitzt unten.'); } });
    return p;
  }
};

// ---------------------------------------------------------------- Platz des Arbeitstischs (Akt I)
N.tischplatz = {
  titel: 'Der Platz des Arbeitstischs', w: 288, h: 162,
  text: 'Die Tischplatte ist nach hinten gekippt. Darunter: der verkohlte Boden.',
  start: function (S) { return { mark: {}, angelegt: false }; },
  malen: function (g, st) {
    g.rect(0, 0, 288, 162, 'i1'); g.korn(0, 0, 288, 162, ['i0', 'g0', 'i2', 'c0'], 0.35, 21);
    g.poly([[20, 10], [268, 4], [272, 30], [24, 38]], 'i0'); g.line(20, 10, 268, 4, 'g1');
    g.rect(0, 0, 288, 6, 'g2');
    // drei helle Rechtecke
    [[50, 70], [118, 74], [186, 68]].forEach(function (p, i) {
      g.rect(p[0], p[1], 52, 36, 'g1'); g.dith(p[0], p[1], 52, 36, null, 'g2', 'h'); g.rect(p[0] + 3, p[1] + 3, 46, 30, 'g2'); g.dith(p[0] + 3, p[1] + 3, 46, 30, null, 'g1', 'q');
      // Beschläge an den Ecken, Deckelband unten
      [[0, 0], [48, 0], [0, 32], [48, 32]].forEach(function (c) { g.rect(p[0] + c[0], p[1] + c[1], 4, 4, 'g3'); });
      g.rect(p[0] + 22, p[1] + 32, 8, 3, 'g3');
      if (st.mark[i]) { g.rect(p[0] - 2, p[1] - 2, 56, 1, 'v2'); g.rect(p[0] - 2, p[1] + 37, 56, 1, 'v2'); g.vl(p[0] - 2, p[1] - 2, p[1] + 37, 'v2'); g.vl(p[0] + 53, p[1] - 2, p[1] + 37, 'v2'); }
    });
    // Tischbeine (verkohlt), eines kürzer – wacklig
    g.rect(40, 40, 6, 26, 'i0'); g.rect(244, 36, 6, 18, 'i0');
    if (st.angelegt) { g.line(186, 100, 198, 106, 'g4', 3); g.line(198, 106, 204, 116, 'g4', 3); }
  },
  punkte: function (st) {
    const p = [];
    [[50, 70], [118, 74], [186, 68]].forEach(function (r, i) {
      p.push({ id: 'r' + i, name: 'helles Rechteck', markiert: st.mark[i], r: [r[0], r[1], 52, 36], tippen: async function (st, api) {
        if (st.wahlBeschlag) { st.wahlBeschlag = false; st.angelegt = true; api.richtig(); K.weg_('beschlag'); K.beweis('kistenUnterTisch'); K.setF('tischGeprueft'); api.text('Der Beschlag passt in die Ecke, der helle Rost dahin, wo das Holz geschützt war. Die Kiste stand auf dem Kopf. Drei leere Schalenkisten als Unterlagen – vor dem Brand.'); return; }
        st.mark[i] = !st.mark[i]; const n = Object.keys(st.mark).filter(function (k) { return st.mark[k]; }).length;
        api.text(n === 3 ? 'Drei helle Flächen, gleich groß, mit Eisenresten an den Ecken – Kisten haben hier den Boden vor dem Feuer geschützt. Wie standen sie?' : 'Hier ist der Boden heller. Etwas Rechteckiges stand darauf, während es brannte.');
      } });
    });
    p.push({ id: 'bein', name: 'Tischbein', r: [36, 36, 14, 34], tippen: function (st, api) { api.text('Ein Tischbein, kürzer als das andere – schon vor dem Feuer abgesplittert. Der Tisch hat gewackelt.'); } });
    p.push({ id: 'platte', name: 'Tischplatte', r: [20, 4, 250, 34], tippen: function (st, api) { api.text('Die Platte ist verkohlt. Was auf ihr stand, Lampe oder Papier, kann niemand mehr erkennen.'); } });
    return p;
  },
  knoepfe: function (st) {
    const all = [0, 1, 2].every(function (i) { return st.mark[i]; });
    return [{ t: 'Beschlag an eine Ecke legen', wenn: function () { return all && K.hat('beschlag') && !st.angelegt; }, an: st.wahlBeschlag, f: function (st, api) { st.wahlBeschlag = true; api.text('An welches Rechteck lege ich den Beschlag?'); } }];
  },
  zu: function (S, st) { if (!st.angelegt && [0, 1, 2].every(function (i) { return st.mark[i]; }) && !K.hat('beschlag')) { /* nichts */ } }
};

// ---------------------------------------------------------------- Fundstücke gegen Zeichnungen (Akt I, mit Nui)
N.sortieren = {
  titel: 'Fundstücke und Nuis Zeichnungen', cls: 'sort', w: 320, h: 92,
  text: 'Wähle ein Fundstück, dann die Zeichnung, zu der sein Fuß passt – oder „keine der acht“.',
  start: function () { return { wahl: null, zu: {} }; },
  malen: function (g) {
    papier(g, 320, 92);
    for (let i = 1; i <= 8; i++) { const x = 4 + (i - 1) * 39; K.schaleZeichnung(g, x, 4, 37, 70, i, 'beide'); g.rect(x, 76, 37, 12, 'g6'); }
  },
  punkte: function (st) {
    const p = [];
    for (let i = 1; i <= 8; i++) p.push({ id: 'z' + i, name: 'Nr. ' + i, r: [4 + (i - 1) * 39, 4, 37, 84], tippen: function (st, api) { zuordnen(st, api, i); } });
    return p;
  },
  dom: function (d, st, api) {
    const k = K.UI.el('div', 'karten');
    [['krugfuss', 'Krugfuß'], ['oelscherbe', 'Ölscherbe'], ['beschlag', 'Kistenbeschlag']].forEach(function (f) {
      if (!K.hat(f[0]) && !(f[0] === 'beschlag' && K.F('tischGeprueft'))) return;
      const b = K.UI.el('button', 'karte' + (st.wahl === f[0] ? ' gewaehlt' : '') + (st.zu[f[0]] ? ' gelegt' : ''));
      b.appendChild(K.dingIcon(f[0])); b.appendChild(K.UI.el('span', null, f[1] + (st.zu[f[0]] ? ' → ' + st.zu[f[0]] : '')));
      b.onclick = function () { st.wahl = f[0]; api.neu(); api.text('Wohin gehört „' + f[1] + '“?'); };
      k.appendChild(b);
    });
    const kn = K.UI.el('button', 'karte', '— keine der acht —'); kn.onclick = function () { zuordnen(st, api, 0); }; k.appendChild(kn);
    d.appendChild(k);
  }
};
function zuordnen(st, api, nr) {
  if (!st.wahl) { api.text('Erst ein Fundstück wählen.'); return; }
  const f = st.wahl, name = { krugfuss: 'Der Krugfuß', oelscherbe: 'Die Ölscherbe', beschlag: 'Der Beschlag' }[f];
  if (nr) {
    api.falsch();
    const why = f === 'krugfuss' ? 'hat gar keinen Standring' : f === 'oelscherbe' ? 'ist dünn und unglasiert, ohne Fuß' : 'ist Eisen, keine Keramik';
    api.text(name + ' ' + why + ' – Nr. ' + nr + ' hat ' + FUSSTEXT[nr] + '. Das passt nicht.');
    return;
  }
  st.zu[f] = 'keine'; st.wahl = null; api.richtig(); api.neu();
  const alle = ['krugfuss', 'oelscherbe'].every(function (x) { return st.zu[x]; }) && (st.zu.beschlag || !K.hat('beschlag'));
  if (alle) { K.beweis('keinMinoFuss'); K.setF('sortiert'); api.text('Nichts davon stammt von einer der acht Schalen. Kein Splitter, kein Ring, keine schwarze Glasur.'); }
  else api.text(name + ' gehört zu keiner der acht Zeichnungen.');
}

// ---------------------------------------------------------------- Schadensliste
N.schadensliste = {
  titel: 'Abschrift der Schadensliste', w: 240, h: 150,
  malen: function (g) { papier(g, 240, 150); g.rect(0, 0, 240, 3, 'w3'); g.rect(206, 128, 18, 14, 'v2'); g.rect(208, 130, 14, 10, 'v1'); },
  dom: function (d) {
    d.innerHTML = '<div style="color:#17151a;line-height:1.5;margin-top:6px">' +
      '<b>Lager des Hauses Izutsuya, Nacht vom 14. auf den 15. Tag, 9. Monat.</b> Diktiert vom Verwalter Sōan, geschrieben von Kihei.<br>' +
      '1.–8. Acht schwarze Teeschalen aus Mino, Eigentum des Hauses Fuyuno, jede im eigenen Kasten, auf dem Wandregal: <i>verbrannt</i>.<br>' +
      'Der Schätzer Tsuji Ryōsai, am Vorabend zur Prüfung im Lager: <i>tot aufgefunden</i>.<br>' +
      '<span style="background:#fff3c8">„Die Lampe stand auf dem Arbeitstisch. Das Öl muss übergelaufen sein.“</span><br>' +
      'Gebäude und Regale: verbrannt. Gesehen und bestätigt von den Ältesten der Nachbarschaft.</div>';
  },
  text: 'Kiheis Schrift, Sōans Worte.'
};
// ---------------------------------------------------------------- Nuis Zeichnungen durchblättern
N.zeichnungen = {
  titel: function (st) { return 'Nuis Zeichnung Nr. ' + st.nr; }, w: 240, h: 135,
  start: function () { return { nr: 1 }; },
  malen: function (g, st) { K.schaleZeichnung(g, 0, 0, 240, 135, st.nr, 'beide'); },
  text: function (st) { return 'Nr. 1 hat ' + FUSSTEXT[1] + '.'; },
  knoepfe: function (st) {
    const l = []; for (let i = 1; i <= 8; i++) l.push({ t: 'Nr. ' + i, an: st.nr === i, f: function (st, api) { st.nr = i; api.text('Nr. ' + i + ' hat ' + FUSSTEXT[i] + (K.SCHALEN[i].fenster ? ' und auf der Schauseite eine helle Stelle ohne Glasur' : '') + '.'); api.fenster.f.querySelector('h2').textContent = 'Nuis Zeichnung Nr. ' + i; } });
    return l;
  }
};

// ---------------------------------------------------------------- O-Fumis Probe (Akt II)
N.ofumiProbe = {
  titel: 'O-Fumis Probe: Welche ist keine Seto-Ware?', w: 288, h: 140,
  start: function () { return { wahl: 0, umgedreht: {} }; },
  text: 'Drei schwarze Schalen. Eine davon hat jemand für Mino ausgegeben, der es besser wusste.',
  malen: function (g, st) {
    g.rect(0, 0, 288, 140, 'w2'); g.rect(0, 100, 288, 40, 'w4'); g.hl(0, 287, 100, 'w5');
    for (let i = 0; i < 3; i++) {
      const cx = 52 + i * 92;
      if (st.umgedreht[i]) {
        K.schaleFuss(g, cx, 66, 34, i === 0 ? 4 : i === 1 ? 6 : 1);
        if (i === 2) { g.ell(cx, 66, 15, 15, 'i1'); g.ell(cx - 2, 64, 6, 6, 'i3'); g.px(cx - 4, 62, 'g2'); } // glasiert im Fußring
      } else K.schaleSeite(g, cx, 100, 1.4, i === 0 ? 4 : i === 1 ? 6 : 1);
      if (st.wahl === i) { g.rect(cx - 40, 132, 80, 2, 'v2'); }
    }
  },
  punkte: function (st) { return [0, 1, 2].map(function (i) { return { id: 's' + i, name: 'Schale ' + 'ABC'[i], r: [52 + i * 92 - 38, 24, 76, 100], tippen: function (st, api) { st.wahl = i; api.text('Schale ' + 'ABC'[i] + (st.umgedreht[i] ? ', von unten.' : '. Die Schauseite sagt wenig. Umdrehen?')); } }; }); },
  knoepfe: function (st) {
    return [
      { t: 'Umdrehen', f: function (st, api) { st.umgedreht[st.wahl] = !st.umgedreht[st.wahl]; api.text(st.umgedreht[st.wahl] ? (st.wahl === 2 ? 'Im Fußring glänzt Glasur. Bei Mino-Schwarz bleibt der Fuß unglasiert – man sieht den hellen Ton.' : 'Unglasierter Fuß, heller Ton, mit dem Messer nachgeschnitten.') : 'Wieder auf dem Fuß.'); } },
      { t: 'Diese ist keine Seto-Ware', f: async function (st, api) {
        if (st.wahl !== 2) { api.falsch(); api.text(st.umgedreht[st.wahl] ? 'Der Fuß ist unglasiert und nachgeschnitten. Die ist echt.' : 'Ohne den Fuß zu sehen, rate ich nur. O-Fumi wartet auf Gründe.'); return; }
        if (!st.umgedreht[2]) { api.text('Ich muss es ihr am Fuß zeigen können, nicht am Gefühl.'); return; }
        api.richtig(); api.ende(true);
      } }
    ];
  }
};

// ---------------------------------------------------------------- Schalen eines Gläubigers bestimmen (Akt II)
N.vergleich = {
  titel: function (st) { return st.param.titel || 'Schalen vergleichen'; }, w: 300, h: 140,
  start: function (S, p) { return { i: 0, zeichnung: 1, richtig: {} }; },
  text: 'Links die Schale von unten, rechts eine von Nuis Zeichnungen. Wähle die passende Nummer.',
  malen: function (g, st) {
    g.rect(0, 0, 300, 140, 'w2'); g.rect(0, 0, 150, 140, 'w1');
    const nr = st.param.schalen[st.i];
    K.schaleFuss(g, 75, 70, 52, nr, { geschliffen: true });
    K.schaleZeichnung(g, 158, 8, 136, 124, st.zeichnung, 'fuss');
    g.rect(150, 0, 2, 140, 'w0');
  },
  dom: function (d, st, api) {
    const p = K.UI.el('div', 'klein', 'Schale ' + (st.i + 1) + ' von ' + st.param.schalen.length + (Object.keys(st.richtig).length ? ' · bestimmt: ' + Object.keys(st.richtig).map(function (k) { return 'Nr. ' + st.richtig[k]; }).join(', ') : ''));
    d.appendChild(p);
  },
  knoepfe: function (st) {
    const l = [];
    for (let i = 1; i <= 8; i++) l.push({ t: 'Nr. ' + i, an: st.zeichnung === i, hell: st.zeichnung !== i, f: function (st, api) { st.zeichnung = i; api.text('Zeichnung Nr. ' + i + ' zeigt ' + FUSSTEXT[i] + '.'); } });
    l.push({ t: 'Diese passt', f: function (st, api) {
      const nr = st.param.schalen[st.i];
      if (st.zeichnung !== nr) { api.falsch(); api.text('Nein: Die Zeichnung zeigt ' + FUSSTEXT[st.zeichnung] + ', die Schale hat ' + FUSSTEXT[nr] + '.'); return; }
      api.richtig(); st.richtig[st.i] = nr; st.i++;
      if (st.i >= st.param.schalen.length) { api.ende(true); return; }
      api.text('Nr. ' + nr + '. Die nächste.'); st.zeichnung = 1;
    } });
    return l;
  }
};

// ---------------------------------------------------------------- Kerbholz der Träger (Akt II, Sumiya)
N.kerbholz = {
  titel: 'Sumiyas Kerbholz', w: 288, h: 100,
  start: function () { return { mark: {} }; },
  text: 'Vierzehn Kerben für vierzehn Ballen, sagt der eine Träger. Zwölf, sagt der andere.',
  malen: function (g, st) {
    g.rect(0, 0, 288, 100, 'g3'); B.kies(g, 0, 0, 288, 100, ['g3', 'g4', 'g2'], 4);
    g.rect(14, 40, 260, 20, 'w4'); g.hl(14, 273, 40, 'w5'); g.hl(14, 273, 59, 'w2');
    for (let i = 0; i < 14; i++) { const x = 26 + i * 17, frisch = (i === 6 || i === 11); g.poly([[x, 40], [x + 6, 40], [x + 3, 50]], frisch ? 'w6' : 'w1'); if (frisch) { g.line(x, 40, x + 3, 50, 'w5'); } else g.line(x + 1, 41, x + 3, 48, 'w0'); if (st.mark[i]) { g.rect(x - 2, 62, 10, 2, 'v2'); } }
  },
  punkte: function (st) { const l = []; for (let i = 0; i < 14; i++) l.push({ id: 'k' + i, name: 'Kerbe ' + (i + 1), r: [24 + i * 17, 36, 12, 26], markiert: st.mark[i], tippen: function (st, api) { st.mark[i] = !st.mark[i]; api.text(i === 6 || i === 11 ? 'Diese Kerbe ist hell, das Holz darin frisch. Mit einem anderen Messer geschnitten.' : 'Dunkel, abgegriffen. Eine alte Kerbe.'); } }); return l; },
  knoepfe: function (st) {
    return [{ t: 'Die markierten Kerben sind nachträglich', f: function (st, api) {
      const m = Object.keys(st.mark).filter(function (k) { return st.mark[k]; }).map(Number).sort(function (a, b) { return a - b; });
      if (m.length === 2 && m[0] === 6 && m[1] === 11) { api.richtig(); api.ende(true); return; }
      api.falsch(); api.text(m.length ? 'Unter den markierten sind alte Kerben. Ich muss genau die frischen finden.' : 'Erst markieren, welche Kerben nicht passen.');
    } }];
  }
};

// ---------------------------------------------------------------- Matsus Lohn (Akt II)
N.lohn = {
  titel: 'Matsus Lohnzettel', w: 240, h: 120,
  text: 'Drei Mon für jeden Tag. Jeder Strich ein Tag, ein Kreuz heißt: nicht gekommen. Bezahlt: dreißig Mon.',
  malen: function (g) {
    papier(g, 240, 120);
    for (let i = 0; i < 22; i++) { const x = 20 + (i % 11) * 18, y = 24 + Math.floor(i / 11) * 34; g.vl(x, y, y + 20, 'i2'); g.vl(x + 1, y, y + 20, 'i3'); if (i === 4 || i === 15) { g.line(x - 5, y + 3, x + 6, y + 17, 'v1'); g.line(x + 6, y + 3, x - 5, y + 17, 'v1'); } }
    g.rect(180, 96, 44, 14, 'y2'); g.rect(184, 100, 36, 6, 'y3');
  },
  knoepfe: function () {
    return [30, 36, 60].map(function (n) { return { t: 'Es fehlen ' + n + ' Mon', f: function (st, api) {
      if (n === 30) { api.richtig(); api.ende(true); return; }
      api.falsch(); api.text(n === 36 ? 'Zweiundzwanzig Striche – aber zwei sind durchgekreuzt. Zwanzig Tage.' : 'Zwanzig Tage zu drei Mon sind sechzig. Dreißig hat er schon.');
    } }; });
  }
};

// ---------------------------------------------------------------- Der zerrissene Widerruf (Akt II)
const FETZEN = ['Ich, Tsuji Ryōsai, ziehe', 'mein Siegel unter der', 'Bestandsliste des Hauses Fuyuno zurück.', 'Ich habe die Stücke im achten', 'Monat nicht gesehen und bestätigt,', 'was ich nicht geprüft habe. Ich bitte …'];
N.widerruf = {
  titel: 'Fetzen aus dem Papierkorb', w: 300, h: 120,
  start: function (S) { return { ord: S.flags.widerrufOrd || [4, 0, 5, 2, 3, 1], wahl: null }; },
  text: 'Sechs Fetzen. Tippe zwei an, um sie zu tauschen. Die Risskanten müssen aneinanderpassen.',
  malen: function (g, st) {
    g.rect(0, 0, 300, 120, 'w3');
    st.ord.forEach(function (f, pos) {
      const x = 6 + (pos % 3) * 98, y = 6 + Math.floor(pos / 3) * 56;
      g.rect(x, y, 92, 50, 'g6'); g.korn(x, y, 92, 50, ['k5', 'g5'], 0.05, f + 2);
      // Risskanten: Muster je Fetzen; passende Kanten haben dasselbe Zickzack
      const kante = function (seed, xx, top) { const r = K.zufall(seed); for (let j = 0; j < 50; j += 2) { const d = Math.round(r() * 3); g.rect(xx - (top ? 0 : d), y + j, d, 2, 'w3'); } };
      if (f % 3 !== 0) kante(10 + f, x, false);
      if (f % 3 !== 2) kante(11 + f, x + 92, true);
      for (let k = 0; k < 3; k++) g.hl(x + 6, x + 80 - k * 7, y + 14 + k * 11, 'g4');
      if (st.wahl === pos) { g.rect(x - 2, y - 2, 96, 2, 'v2'); g.rect(x - 2, y + 50, 96, 2, 'v2'); }
    });
  },
  dom: function (d, st) {
    const t = K.UI.el('div', null); t.style.cssText = 'display:grid;grid-template-columns:repeat(3,1fr);gap:4px;color:#17151a;font-family:Georgia,serif;font-style:italic;margin-top:4px';
    st.ord.forEach(function (f) { t.appendChild(K.UI.el('div', null, K.esc(FETZEN[f]))); });
    d.appendChild(t);
  },
  punkte: function (st) {
    return st.ord.map(function (f, pos) { return { id: 'p' + pos, name: 'Fetzen', r: [6 + (pos % 3) * 98, 6 + Math.floor(pos / 3) * 56, 92, 50], markiert: st.wahl === pos, tippen: function (st, api) {
      if (st.wahl === null) { st.wahl = pos; api.text('Mit welchem Fetzen tauschen?'); return; }
      const a = st.wahl; st.wahl = null; const t = st.ord[a]; st.ord[a] = st.ord[pos]; st.ord[pos] = t; K.GS.flags.widerrufOrd = st.ord.slice();
      if (st.ord.every(function (v, i) { return v === i; })) { api.richtig(); K.weg_('fetzen'); K.gib('widerruf'); K.beweis('widerrufEntwurf'); K.setF('widerrufGelesen'); api.text('Die Kanten passen. Ein Widerruf. In Vaters Hand – in Ryōsais Hand.'); setTimeout(function () { api.ende(true); }, 50); }
      else api.text('Getauscht.');
    } }; });
  }
};
N.widerrufFertig = {
  titel: 'Ryōsais Widerruf (Entwurf)', w: 240, h: 110,
  malen: function (g) { papier(g, 240, 110); g.line(0, 55, 240, 57, 'g4'); g.line(80, 0, 81, 110, 'g4'); g.line(160, 0, 158, 110, 'g4'); },
  dom: function (d) { d.innerHTML = '<p style="color:#17151a;font-family:Georgia,serif;font-style:italic;line-height:1.5">' + K.esc(FETZEN.join(' ')) + '</p>'; },
  text: 'Er wollte sein eigenes Siegel zurücknehmen. Vor der Zusammenkunft.'
};

// ---------------------------------------------------------------- Zuordnungstafel der Schalen (Akt II)
const HALTER = [['yanagiya', 'Yanagiya'], ['osen', 'O-Sen (Aburaya)'], ['sumiya', 'Sumiya'], ['kihei', 'Kihei']];
const RICHTIG = { 1: 'yanagiya', 2: 'osen', 3: 'sumiya', 4: 'yanagiya', 5: 'sumiya', 6: 'sumiya', 7: 'kihei' };
N.tafel = {
  titel: 'Acht Schalen – wer hat welche?', w: 320, h: 70,
  start: function (S) { return { zu: Object.assign({}, S.flags.tafelZu || {}), wahl: 1 }; },
  text: 'Wähle eine Schale, dann ihren Verwahrer. Nr. 8 bleibt offen, bis sie gefunden ist.',
  malen: function (g, st) { papier(g, 320, 70); for (let i = 1; i <= 8; i++) { const x = 4 + (i - 1) * 39; K.schaleZeichnung(g, x, 2, 37, 54, i, 'fuss'); if (st.wahl === i) g.rect(x, 58, 37, 3, 'v2'); } },
  punkte: function (st) { const l = []; for (let i = 1; i <= 8; i++) l.push({ id: 's' + i, name: 'Nr. ' + i, r: [4 + (i - 1) * 39, 2, 37, 60], tippen: function (st, api) { st.wahl = i; api.text('Nr. ' + i + ' hat ' + FUSSTEXT[i] + (st.zu[i] ? ' – eingetragen bei ' + HALTER.find(function (h) { return h[0] === st.zu[i]; })[1] : '') + '.'); } }); return l; },
  dom: function (d, st, api) {
    const s = K.UI.el('div', 'slots');
    for (let i = 1; i <= 8; i++) { const h = st.zu[i] ? HALTER.find(function (x) { return x[0] === st.zu[i]; })[1] : (i === 8 ? (K.hatB('achteBeiMasuya') ? 'Masuya' : 'offen') : '—'); const e = K.UI.el('div', 'slot' + (st.zu[i] ? ' voll' : '') + (st.falsch && st.falsch[i] ? ' falsch' : ''), '<b>Nr. ' + i + '</b>' + K.esc(h)); s.appendChild(e); }
    d.appendChild(s);
  },
  knoepfe: function (st) {
    const l = HALTER.map(function (h) { return { t: h[1], hell: true, f: function (st, api) { if (st.wahl === 8) { api.text('Nr. 8 ist bei keinem der vier.'); return; } st.zu[st.wahl] = h[0]; K.GS.flags.tafelZu = Object.assign({}, st.zu); st.falsch = null; api.text('Nr. ' + st.wahl + ' → ' + h[1] + '.'); if (st.wahl < 7) st.wahl++; } }; });
    l.push({ t: 'Tafel prüfen', f: function (st, api) {
      const fehl = {}; let n = 0;
      for (let i = 1; i <= 7; i++) if (st.zu[i] !== RICHTIG[i]) { fehl[i] = 1; n++; }
      if (!n) { api.richtig(); K.beweis('siebenBeiGlaeubigern'); K.setF('tafelFertig'); api.text('Sieben Schalen, vier Verwahrer. Keine davon hat je ein Feuer gesehen.'); return; }
      st.falsch = fehl; api.falsch();
      const i = Object.keys(fehl)[0];
      const wo = { yanagiya: 'in Yanagiyas Speicher', osen: 'bei der Witwe O-Sen', sumiya: 'in Sumiyas Hütte am Fluss', kihei: 'in Kiheis Truhe' }[RICHTIG[i]];
      const kennt = { yanagiya: K.hatB('schalenYanagiya'), osen: K.hatB('schaleOSen'), sumiya: K.hatB('schalenSumiya'), kihei: K.hatB('schaleKihei') }[RICHTIG[i]];
      api.text(kennt ? 'Nr. ' + i + ' habe ich ' + wo + ' gesehen – nicht dort, wo sie jetzt eingetragen ist.' : 'Nr. ' + i + ' habe ich noch nirgends mit eigenen Augen gesehen. Raten trägt nicht.');
    } });
    return l;
  }
};

// ---------------------------------------------------------------- Die Tagesuhr (Akt III)
const UHRKARTEN = {
  reis: { t: 'Reis wartet im Topf', z: 'r', quelle: 'kikuAbend' },
  geht: { t: 'Sōan geht durchs Küchentor', z: 'r', quelle: 'kikuAbend' },
  lampen: { t: 'Lampen in der Galerie angezündet', z: 'r', quelle: 'kikuAbend' },
  essen: { t: 'Das verschobene Essen wird aufgetragen', z: 'r', quelle: 'kikuAbend' },
  bestellt: { t: 'Der Gast bestellt die Strophe', z: 'y', quelle: 'magdAbend' },
  lied: { t: 'Genshichi beginnt zu spielen', z: 'y', quelle: 'magdAbend' },
  zurueck: { t: 'Ein Herr kommt von der Hintergasse – das Lied bricht ab', z: 'y', quelle: 'torknechtHerr', quelle2: 'genshichiStimme' },
  brei: { t: 'Die Dienerschaft isst ihren Brei', z: 'y', quelle: 'magdAbend' },
  glocke: { t: 'Beim Spülen: die Feuerglocke', z: 'y', quelle: 'magdAbend' }
};
const REIHE_R = ['reis', 'geht', 'lampen', 'essen'], REIHE_Y = ['bestellt', 'lied', 'zurueck', 'brei', 'glocke'];
function karteDa(k) { const c = UHRKARTEN[k]; return K.hatB(c.quelle) || (c.quelle2 && K.hatB(c.quelle2)); }
N.tagesuhr = {
  titel: 'Die Tagesuhr', cls: 'uhr', w: 320, h: 40,
  start: function (S) { return { r: (S.flags.uhrR || [null, null, null, null]).slice(), y: (S.flags.uhrY || [null, null, null, null, null]).slice(), wahl: null, phase: S.flags.uhrPhase || 0 }; },
  text: function (st) { return st.phase ? '' : 'Niemand nennt eine Stunde. Leg die Handlungen in die Reihenfolge, in der sie geschahen: oben die Residenz in Kamigyō, unten Yanagiyas Haus.'; },
  malen: function (g) { papier(g, 320, 40); g.hl(10, 310, 20, 'i2'); for (let i = 0; i < 9; i++) { g.vl(20 + i * 35, 14, 26, 'i2'); } g.rect(150, 4, 20, 8, 'y3'); },
  dom: function (d, st, api) {
    if (st.phase === 0) {
      const k = K.UI.el('div', 'karten');
      Object.keys(UHRKARTEN).forEach(function (id) {
        if (!karteDa(id)) return;
        const gelegt = st.r.indexOf(id) >= 0 || st.y.indexOf(id) >= 0;
        const b = K.UI.el('button', 'karte' + (st.wahl === id ? ' gewaehlt' : '') + (gelegt ? ' gelegt' : ''), K.esc(UHRKARTEN[id].t));
        b.onclick = function () { st.wahl = id; api.neu(); api.text('Wohin? ' + (UHRKARTEN[id].z === 'r' ? 'Diese Handlung geschah in der Residenz.' : 'Diese Handlung geschah bei Yanagiya.')); };
        k.appendChild(b);
      });
      d.appendChild(k);
    }
    const zeile = function (titel, arr, key) {
      d.appendChild(K.UI.el('div', 'klein', '<b>' + titel + '</b> – früher → später'));
      const s = K.UI.el('div', 'slots');
      arr.forEach(function (v, i) {
        const e = K.UI.el('button', 'slot' + (v ? ' voll' : '') + (st.markiert === v && v ? ' falsch' : ''), '<b>' + (i + 1) + '.</b>' + (v ? K.esc(UHRKARTEN[v].t) : ''));
        e.onclick = function () {
          if (st.phase === 1) { if (v) widerspruch(st, api, v); return; }
          if (!st.wahl) { if (v) { arr[i] = null; speichern(st); api.neu(); } return; }
          if (UHRKARTEN[st.wahl].z !== key) { api.falsch(); api.text('Das geschah nicht in diesem Haus.'); return; }
          const alt = arr.indexOf(st.wahl); if (alt >= 0) arr[alt] = null;
          arr[i] = st.wahl; st.wahl = null; speichern(st); api.neu();
        };
        s.appendChild(e);
      });
      d.appendChild(s);
    };
    zeile('Residenz Fuyuno (Kamigyō)', st.r, 'r');
    zeile('Haus Yanagiya (Shimogyō)', st.y, 'y');
    if (st.phase === 1) d.appendChild(K.UI.el('div', 'bHinweis', K.esc(FRAGEN[st.frage].t)));
  },
  knoepfe: function (st) {
    if (st.phase === 1) return [];
    return [{ t: 'Reihenfolge prüfen', f: function (st, api) {
      const fehltKarte = Object.keys(UHRKARTEN).some(function (k) { return !karteDa(k); });
      if (st.r.indexOf(null) >= 0 || st.y.indexOf(null) >= 0) { api.text(fehltKarte ? 'Mir fehlen noch Handlungen. Wer war an jenem Abend in beiden Häusern dabei?' : 'Es sind noch Felder frei.'); return; }
      const okR = st.r.every(function (v, i) { return v === REIHE_R[i]; }), okY = st.y.every(function (v, i) { return v === REIHE_Y[i]; });
      if (!okR || !okY) { api.falsch(); api.text(!okR ? 'In der Residenz stimmt die Reihe nicht. O-Kiku sagte: Erst wartete der Reis, da ging er, danach erst die Lampen, ganz zuletzt das Essen.' : 'Bei Yanagiya stimmt die Reihe nicht. Die Magd: bestellt, gespielt, abgebrochen, Brei, dann beim Spülen die Glocke.'); return; }
      api.richtig(); st.phase = 1; st.frage = 0; K.GS.flags.uhrPhase = 1; api.text('Die Reihen stehen. Jetzt lege ich Sōans Worte daneben.');
    } }];
  }
};
const FRAGEN = [
  { t: 'Sōan: „Ich ging nach dem Abendessen.“ – Tippe die Handlung, die das widerlegt.', ok: ['geht', 'essen'], nein: 'Das widerspricht ihm nicht. Wann ging er, und wann wurde gegessen?' },
  { t: 'Sōan: „Die Feuerglocke brach das Lied ab.“ – Tippe die Handlung, die das widerlegt.', ok: ['brei', 'glocke'], nein: 'Was lag zwischen dem Abbruch des Liedes und der Glocke?' },
  { t: 'Sōan: „Ich saß die ganze Strophe im Gastzimmer.“ – Tippe die Handlung, die das widerlegt.', ok: ['zurueck'], nein: 'Wer kam mitten im Lied herein – und woher?' }
];
function widerspruch(st, api, v) {
  const f = FRAGEN[st.frage];
  if (f.ok.indexOf(v) < 0) { api.falsch(); st.markiert = v; api.text(f.nein); return; }
  api.richtig(); st.markiert = null; st.frage++;
  if (st.frage >= FRAGEN.length) { K.beweis('alibiFalsch'); K.setF('uhrFertig'); api.text('Drei Fehler. Zwischen der Bestellung und seiner Rückkehr war Sōan nicht im Gastzimmer.'); setTimeout(function () { api.ende(true); }, 30); return; }
  api.text('Richtig. Weiter.');
}
function speichern(st) { K.GS.flags.uhrR = st.r.slice(); K.GS.flags.uhrY = st.y.slice(); }

// ---------------------------------------------------------------- Genshichis Lied (Akt III) – mit Untertiteln und Bild
const LIED = ['Am Strand von Ichi-no-tani hält ein junger Reiter an,', 'die Flöte trägt er noch im Gürtel, die er am Abend spielte –', 'da ruft ihn Kumagai zurück: „Kehrt um, Ihr flieht vor einem Feind!“', 'Er wendet sein Pferd im Wellensaum, und —'];
N.lied = {
  titel: 'Die Strophe vom Abschied des Atsumori', w: 288, h: 120,
  start: function () { return { z: 0 }; },
  text: 'Genshichi spielt die Strophe so weit, wie er sie an jenem Abend spielte.',
  malen: function (g, st) {
    g.rect(0, 0, 288, 120, 'q2'); g.dith(0, 0, 288, 120, null, 'q1', 'h');
    g.ell(144, 70, 30, 42, 'c1'); g.ell(144, 70, 26, 38, 'c2'); g.line(144, 30, 150, 2, 'w1', 4); g.ell(144, 80, 7, 7, 'i1');
    for (let i = 0; i < 4; i++) { const zittern = st.z > i && st.z < 4 ? ((i + st.z) % 2) : 0; g.line(139 + i * 3 + zittern, 32, 139 + i * 3, 108, st.z >= 4 ? 'g2' : 'y4'); }
    if (st.z >= 4) { g.rect(40, 50, 40, 3, 'g4'); g.rect(44, 58, 30, 3, 'g4'); g.rect(212, 52, 30, 10, 'g5'); }
  },
  dom: function (d, st) {
    const t = K.UI.el('div', null); t.style.cssText = 'color:#17151a;font-family:Georgia,serif;font-style:italic;line-height:1.5';
    for (let i = 0; i < Math.min(st.z, 4); i++) t.appendChild(K.UI.el('div', null, '♪ ' + K.esc(LIED[i])));
    if (st.z >= 4) t.appendChild(K.UI.el('div', null, '<span style="font-style:normal;color:#86361d">(Die Saiten verstummen mitten im Vers. Holzsohlen auf Stein. Der Knecht: „Habt Ihr Euch verlaufen?“ Eine Stimme: „Ich habe nur nach meinem Träger gesehen.“)</span>'));
    d.appendChild(t);
  },
  knoepfe: function (st) {
    return [{ t: st.z === 0 ? 'Zuhören' : st.z < 4 ? 'Weiter zuhören' : 'Fertig', f: function (st, api) {
      if (st.z >= 4) { api.ende(true); return; }
      st.z++; K.Ton && K.Ton.biwa(st.z === 4 ? 'abbruch' : ['a', 'b', 'c'][st.z - 1]);
      api.text(st.z === 4 ? 'Hier brach er ab. Nicht wegen einer Glocke – wegen einer Stimme an der Tür.' : '');
    } }];
  }
};

// ---------------------------------------------------------------- Die Schale im Teeraum (Akt IV)
N.teeschale = {
  titel: 'Die Schale in deinen Händen', w: 288, h: 150,
  start: function () { return { seite: 0, fussBlick: false }; },
  text: 'Man dreht die Schale, betrachtet sie, lobt sie. Man starrt nicht auf ihren Boden.',
  malen: function (g, st) {
    g.rect(0, 0, 288, 150, 'c4'); g.korn(0, 0, 288, 150, ['c3', 'c5'], 0.06, 4); g.rect(0, 120, 288, 30, 'y2');
    if (st.fussBlick) {
      K.schaleFuss(g, 144, 70, 46, 8, { geschliffen: true });
      // Finger verdecken die entscheidende Stelle
      g.ell(176, 92, 22, 16, 's3'); g.ell(160, 106, 14, 10, 's2'); g.ell(190, 78, 12, 9, 's2');
      return;
    }
    const tmp = K.leinwand(288, 150), tg = K.maler(tmp); K.schaleSeite(tg, 144, 118, 3, st.seite === 0 ? 8 : 6);
    g.bild(tmp, 0, 0);
    if (st.seite !== 0) g.dith(150, 40, 20, 50, null, 'i1', 'h');
    // Hände
    g.ell(70, 100, 16, 22, 's3'); g.ell(218, 100, 16, 22, 's3'); g.line(60, 120, 50, 150, 'n3', 8); g.line(228, 120, 238, 150, 'n3', 8);
  },
  punkte: function (st) {
    if (st.fussBlick) return [{ id: 'finger', name: 'Finger', r: [150, 70, 60, 50], tippen: function (st, api) { api.text('Meine eigenen Finger liegen genau dort. Ich sehe etwas Mattes – und Masuyas Blick.'); } }];
    if (st.seite === 0) return [{ id: 'fenster', name: 'helle Stelle', r: [140, 50, 30, 26], tippen: function (st, api) { K.beweis('schale8Seite'); K.setF('fensterGesehen'); api.text('Eine Stelle ohne Glasur, wie ein kleines Fenster. Das haben Nr. 3 und Nr. 8. Die Schauseite allein entscheidet es nicht.'); } }];
    return [];
  },
  knoepfe: function (st) {
    return [
      { t: 'Drehen', f: function (st, api) { st.fussBlick = false; st.seite = (st.seite + 1) % 4; api.text(['Die Schauseite.', 'Die Seite: ein Glasurlauf.', 'Die Rückseite: tiefes Schwarz.', 'Die andere Seite.'][st.seite]); } },
      { t: 'Kurz auf den Boden sehen', f: async function (st, api) { st.fussBlick = true; K.setF('fussKurz'); api.text('Ein runder Fuß, heller Ton – mehr nicht. Masuya räuspert sich: „Ein Gast betrachtet die Schauseite, Herr Mizuno.“'); } },
      { t: 'Zurückgeben', f: function (st, api) { api.ende(true); } }
    ];
  }
};
// ---------------------------------------------------------------- Der Fuß der achten Schale in Jūbeis Hand (Akt IV)
N.fussAchte = {
  titel: 'Der Fuß der Schale – im Licht am Fenster', w: 288, h: 162,
  start: function () { return { markiert: false, ueber: 0 }; },
  text: 'O-Rin hält das Tuch bereit. Ich habe Zeit, solange ich ihr Trocknen lobe.',
  malen: function (g, st) {
    // Shōji-Fenster mit weichem Licht, rechts O-Rins Trockentuch
    g.rect(0, 0, 288, 162, 'g6'); for (let i = 0; i < 288; i += 18) g.vl(i, 0, 161, 'w5'); for (let j = 0; j < 162; j += 24) g.hl(0, 287, j, 'w5');
    g.dith(0, 110, 288, 52, null, 'c5', 'q'); g.rect(0, 140, 288, 22, 'w3'); g.hl(0, 287, 140, 'w5');
    g.poly([[236, 100], [272, 96], [280, 150], [240, 154]], 'g5'); g.line(236, 100, 272, 96, 'g6'); for (let j = 104; j < 150; j += 6) g.line(238, j, 274, j - 3, 'k4');
    K.handMitSchale(g, 140, 74, 52, 8, { geschliffen: true });
    if (st.ueber) {
      const tmp = K.leinwand(130, 130), tg = K.maler(tmp); tg.x.globalAlpha = 1; K.schaleZeichnung(tg, 0, 0, 130, 130, st.ueber, 'fuss');
      g.x.globalAlpha = 0.55; g.x.drawImage(tmp, 140 - 65, 74 - 65); g.x.globalAlpha = 1;
    }
    if (st.markiert) { for (let a = 0.35; a < 1.1; a += 0.03) g.px(Math.round(140 + Math.cos(a) * 32), Math.round(74 + Math.sin(a) * 32), 'v2'); }
  },
  punkte: function (st) {
    return [
      { id: 'bogen', name: 'matte Stelle am Ring', markiert: st.markiert, r: [154, 82, 22, 22], tippen: function (st, api) { st.markiert = true; api.text('Hier: Der Ring ist auf einem Bogen matt und heller, die Kante zu glatt. Frisch geschliffen. Etwas ist hier ausgebrochen und weggeschliffen worden.'); } },
      { id: 'ring', name: 'Standring', r: [100, 38, 30, 20], tippen: function (st, api) { api.text('Ein runder Ring. Heller Scherben. Nr. 3 hätte einen kantigen Fuß und grauen Ton.'); } },
      { id: 'mitte', name: 'Mitte', r: [128, 62, 24, 24], tippen: function (st, api) { api.text('Feine Drehspuren, keine Spirale, keine Ritzlinie.'); } }
    ];
  },
  knoepfe: function (st) {
    return [
      { t: 'Zeichnung Nr. 8 darüberlegen', an: st.ueber === 8, f: function (st, api) { st.ueber = st.ueber === 8 ? 0 : 8; if (st.ueber && st.markiert) { api.richtig(); K.beweis('schale8Erkannt'); K.setF('achteErkannt'); api.text('Lage, Länge, Krümmung: Der Ausbruch auf Nuis Blatt liegt genau auf der geschliffenen Stelle. Das ist Nr. 8.'); } else api.text(st.ueber ? 'Nuis Blatt über dem Fuß. Wo genau ist die Stelle, die nicht stimmt?' : ''); } },
      { t: 'Zeichnung Nr. 3 darüberlegen', an: st.ueber === 3, f: function (st, api) { st.ueber = st.ueber === 3 ? 0 : 3; api.text(st.ueber ? 'Nr. 3 ist kantig. Dieser Fuß ist rund. Nr. 3 steht ohnehin bei Sumiya am Fluss.' : ''); } },
      { t: 'Zurückgeben', f: function (st, api) { api.ende(K.F('achteErkannt')); } }
    ];
  }
};
N.fussAchteAnsicht = { titel: 'Schale Nr. 8, von unten', w: 288, h: 162, malen: function (g) { g.rect(0, 0, 288, 162, 'c5'); K.handMitSchale(g, 150, 76, 52, 8, { geschliffen: true }); }, text: 'Die geschliffene Stelle bei vier Uhr. Wer weiß, wo er hinsehen muss, sieht sie sofort.' };

// ---------------------------------------------------------------- Sichtprüfung an der Ladeluke (Akt V)
N.sichtlinie = {
  titel: 'Kniend an der Ladeluke', w: 288, h: 162,
  start: function () { return { gesehen: {} }; },
  text: 'Ich knie, wo Gonroku gekniet haben muss. Was sieht man von hier – und was nicht?',
  malen: function (g, st) {
    g.rect(0, 0, 288, 162, 'g2');
    g.rect(40, 20, 208, 120, 'k4'); g.verlauf(40, 20, 208, 50, ['k4', 'k3']);
    g.rect(40, 70, 208, 70, 'i1'); g.korn(40, 70, 208, 70, ['i0', 'g0', 'g1'], 0.3, 4);
    // Rekonstruktion (Jūbeis Vorstellung, in Tusche angedeutet)
    g.rect(100, 76, 96, 6, 'g4'); g.vl(102, 82, 104, 'g4'); g.vl(192, 82, 104, 'g4');
    [110, 136, 162].forEach(function (x) { g.rect(x, 92, 20, 12, 'g3'); g.rect(x, 92, 20, 1, 'g5'); });
    g.rect(146, 68, 6, 8, 'l1'); g.px(148, 66, 'l2');
    g.dith(196, 100, 26, 10, null, 'g5', 'q');
    // links: Regal und Pfosten verdecken das Haupttor
    g.rect(44, 40, 30, 96, 'i0'); g.rect(74, 30, 8, 108, 'i0'); g.rect(48, 60, 26, 3, 'g1'); g.rect(48, 84, 26, 3, 'g1');
    // Steinrahmen der Luke
    g.rect(0, 0, 288, 20, 'g3'); g.rect(0, 140, 288, 22, 'g3'); g.rect(0, 0, 40, 162, 'g3'); g.rect(248, 0, 40, 162, 'g3');
    g.korn(0, 0, 288, 20, ['g2', 'g4'], 0.2, 1); g.korn(0, 140, 288, 22, ['g2', 'g4'], 0.2, 2);
    Object.keys(st.gesehen).forEach(function (k) { const p = SICHT[k]; g.rect(p.r[0], p.r[1] + p.r[3] + 1, p.r[2], 2, p.sichtbar ? 'm4' : 'v2'); });
  },
  punkte: function (st) { return Object.keys(SICHT).map(function (k) { const p = SICHT[k]; return { id: k, name: p.name, r: p.r, markiert: !!st.gesehen[k], tippen: function (st, api) { st.gesehen[k] = 1; api.text(p.t); if (Object.keys(SICHT).every(function (x) { return st.gesehen[x]; })) { K.beweis('sichtLuke'); K.setF('sichtGeprueft'); setTimeout(function () { api.text('Tisch, Kisten, Lampe, der Platz des Toten: alles im Blick. Das Tor nicht. Gonroku konnte sehen, was er beschrieb – und er konnte nur das sehen.'); }, 20); } } }; }); }
};
const SICHT = {
  tisch: { name: 'Tischplatz', r: [100, 74, 96, 10], sichtbar: true, t: 'Der Tisch stand direkt vor mir, die Platte in Augenhöhe.' },
  kisten: { name: 'unter dem Tisch', r: [108, 90, 76, 16], sichtbar: true, t: 'Unter dem Tisch hindurch sieht man genau dorthin, wo die Kisten standen. Von vorn hing ein Tuch davor.' },
  lampe: { name: 'Lampenplatz', r: [139, 52, 20, 16], sichtbar: true, t: 'Eine Lampe auf dem Tisch hätte die Gesichter von unten beleuchtet. Man sähe sie von hier deutlich.' },
  fundort: { name: 'Fundort', r: [196, 96, 28, 16], sichtbar: true, t: 'Der Platz, wo Ryōsai lag. Gut im Blick.' },
  tor: { name: 'Haupttor', r: [44, 40, 40, 96], sichtbar: false, t: 'Das Haupttor sieht man nicht: Regal und Pfosten verdecken es. Wer hier kniete, konnte nicht sehen, wer vorne hereinkam – nur, wer am Tisch stand.' }
};
})(K);
