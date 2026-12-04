/* fights2.js — die Kämpfe in langer, filmischer Fassung (Choreografie-Baukasten aus choreo.js).
   Hintergründe, Masken und Schatten-LUTs stammen aus fights.js; hier werden Ablauf, Kamera, Zeitlupe,
   Schlieren, Augen-Einblendungen und Blut neu festgelegt. Endzustände (ende()) bleiben unverändert. */
(function (FS) {
'use strict';
const F = FS.F, P = FS.P, R = FS.R;
const OLD = {}; ['k1', 'k2', 'k3a', 'k3b', 'k4', 'k5'].forEach(function (k) { OLD[k] = FS.FIGHTS[k]; });
function react(out, k, list) { const a = out.actors[k]; list.forEach(function (q) { a.keys.push({ t: q[0], p: q[1], x: a.x, y: a.y, d: a.d }); }); a.keys.sort(function (p, q) { return p.t - q.t; }); }
function leaves(fb, t, n, col) { for (let i = 0; i < n; i++) { const x = (FS.hash(i, 81) * 360 + t * (14 + FS.hash(i, 82) * 18)) % 340 - 10, y = (FS.hash(i, 83) * 150 + t * (10 + FS.hash(i, 84) * 8)) % 150; fb.px(Math.round(x + Math.sin(t * 2 + i) * 3), Math.round(y), i % 2 ? col : F.o3); } }

// ================================================================== K1: Schattenspiel auf dem Wandschirm (ca. 26 s)
(function () {
  const S = 1.6, c = FS.Choreo({ m: { cast: 'maskiert', x: 120, y: 118, d: 'R', scale: S, p: 'arms' }, k: { cast: 'kotaro', x: 142, y: 120, d: 'L', scale: S, p: 'stagger' }, r: { cast: 'ren', x: 262, y: 118, d: 'L', scale: S } });
  c.camTo(0, 140, 72, 1.25).wait(0.6);
  c.key('m', 0.5, 'push', 128).key('k', 0.5, 'stagger', 152).wait(0.5);
  c.free('k', [[0.4, 'run', 350, { run: true, d: 'R' }]]).wide(0.6);
  c.key('r', 0.4, 'hilt').wait(0.4).mark('zieh').draw(['r', 'm']);
  c.standoff('m', 'r', 2.2, { zoom: 1.5 });
  c.wide(0.3).approach('m', 'r', 60, 1.0);
  c.cut('m', 'r', 'high', { shake: true }).cut('r', 'm', 'low').cut('m', 'r', 'thrust');
  c.camOn(0.3, 'm', 'r', 1.3).flurry('m', 'r', 5);
  c.wide(0.3).bind('m', 'r', 1.6);
  c.circle('m', 'r', -12, 1.0);
  c.dash('r', 'm', 24, 0.45).dodge('r', 'm');
  c.camOn(0.2, 'm', 'r', 1.35).flurry('r', 'm', 4, { kinds: ['low', 'high', 'side', 'high'] });
  c.kick('m', 'r');
  c.wide(0.2).leap('m', 'r', { arc: 30 });
  c.standoff('m', 'r', 0.8);
  c.mark('cut').camOn(0, 'm', 'r', 1.6).slowFor(1.4, 0.3).hit('r', 'm', { atk: 'lowCut', react: 'stagger', knock: 14, dy: -6, after: 'stagger' });
  c.wide(0.4).wait(0.6);
  c.key('m', 0.5, 'stand', undefined, { d: 'L' }).wait(0.9).mark('flee');
  c.key('m', 1.4, 'run', -70, { run: true, d: 'L' }).key('r', 0.6, 'ready').key('r', 1.4, 'guard').wait(1.4);
  c.key('r', 0.6, 'sheath').key('r', 1.4, 'stand').wait(1.6);
  const out = c.build();
  const tc = out.marks.cut + 0.42, tf = out.marks.flee;
  // Einschnitte: Rens Hand am Griff; das Ärmelfutter mit dem Zeichen der alten Wache reißt ab
  out.inserts = [{ t: out.marks.zieh, id: 'griff', sfx: 'zieh' }, { t: tc + 0.05, id: 'futter' }];
  out.fx.push([tc, 'sfx', 'treffer'], [tf - 0.6, 'mark', { x: 120, y: 40 }, 0.8]);
  FS.fight('k1', Object.assign({}, OLD.k1, out, {
    front: function (fb, t) {
      if (t > tc) { const k = Math.min(1, (t - tc) / 1.6), x = c.A.m.def.x + 70 + Math.sin(k * 9) * 6 - k * 10, y = 76 + k * 54; if (k < 1) { fb.rect(Math.round(x), Math.round(y), 4, 3, F.n3); fb.px(Math.round(x + 1), Math.round(y + 1), F.y4); } else { fb.px(180, 131, F.y4); fb.px(181, 131, F.n3); } }
      for (let i = 0; i <= 6; i++) fb.vl(12 + i * 50, 6, 123, F.b1);
    }
  }));
})();

// ================================================================== K2 und K4: Duell vor dem Hof / am offenen Tor (ca. 45 s), gleiche Endkomposition
function duel(o) {
  const c = FS.Choreo(Object.assign({ d: { cast: 'daigo', x: 110, y: 128, d: 'R' }, r: { cast: 'ren', x: 210, y: 128, d: 'L' } }, o.extra || {}));
  c.camOn(0, 'd', 'r', 1.15).wait(0.4);
  c.key('d', 0.7, 'bow').key('r', 0.7, 'bow').wait(0.8).key('d', 0.6, 'stand').key('r', 0.6, 'stand').wait(0.6);
  c.mark('zieh').draw(['d', 'r']);
  c.standoff('d', 'r', 2.4, { zoom: 1.7 });
  c.eyes('ren', 'daigo', 2.2);
  c.wide(0.3).wait(0.5);
  c.approach('d', 'r', 58, 1.4);
  // Daigo dominiert
  c.cut('d', 'r', 'high', { shake: true, adv: 16, ret: 12 }).cut('d', 'r', 'thrust', { adv: 14, ret: 12 });
  c.camOn(0.2, 'd', 'r', 1.35).flurry('d', 'r', 6);
  if (o.k4) c.hit('d', 'r', { atk: 'thrust', react: 'recoil', knock: 12, dy: -18, ms: 120 }); else c.hit('d', 'r', { atk: 'strike', react: 'recoil', knock: 12, dy: -6, ms: 120 });
  c.mark('renWund').wide(0.3).key('r', 0.4, 'kneelHurt').key('d', 0.4, 'guard').wait(0.9);
  c.camOn(0.2, 'd', 'r', 1.5).leap('d', 'r', { arc: 30, dodge: 26 });
  c.wide(0.3).bind('d', 'r', 2.4);
  c.circle('d', 'r', o.k4 ? 10 : -10, 1.2);
  // Wendepunkt: Ren kontert
  c.dash('r', 'd', 26, 0.4).cut('r', 'd', 'low', { shake: true }).camOn(0.2, 'd', 'r', 1.4).flurry('r', 'd', 5, { kinds: ['high', 'side', 'low', 'thrust', 'high'] });
  if (o.k4) { c.kick('d', 'r'); c.hit('r', 'd', { atk: 'lowCut', react: 'stagger', knock: 12, dy: 10, ms: 110 }); }
  else { c.dodge('d', 'r'); c.hit('r', 'd', { atk: 'strike', react: 'stagger', knock: 12, dy: -10, ms: 110 }); }
  c.wide(0.3).bind('r', 'd', 1.6);
  // Überspringen: die Seiten wechseln
  c.camTo(0, 160, 72, 1).vault('r', 'd');
  // Ausrichten für den Durchgang: Daigo rechts, Ren links
  c.key('d', 1.0, 'guard', 232, { walk: true }).key('r', 1.0, 'guard', 88, { walk: true }).wait(1.0);
  c.key('d', 0.1, 'guard', 232, { d: 'L' }).key('r', 0.1, 'guard', 88, { d: 'R' }).wait(0.1);
  c.standoff('d', 'r', 2.0, { zoom: 1.6, pa: 'high', pb: 'guard' });
  c.eyes('ren', 'daigo', 1.4);
  c.wide(0.2).wait(0.3);
  c.mark('pass').slowFor(2.2, 0.28).pass('r', 'd', { overA: -64, overB: -16 });
  c.mark('fall').camOn(0.1, 'd', 'r', 1.3);
  c.fxAt(0.05, 'spray', { x: 108, y: 96, a: -2.8 }, 0.9).fxAt(0.05, 'hit', { ms: 260 });
  c.key('d', 0.5, 'stagger', 104).key('d', 1.2, o.k4 ? 'lyingSword' : 'lyingOpen', 100).key('r', 1.2, 'ready', 168).wait(1.25);
  c.fxAt(0, 'dust', { x: 104, y: 128 }, 0.7).fxAt(0, 'sfx', 'fall');
  c.key('r', 0.2, 'ready', 168, { d: 'L' }).wait(0.4).wide(1.5).wait(3.0);
  c.key('r', 1.5, 'guard', 168).wait(2.2);
  return c.build();
}
(function () {
  const out = duel({ extra: { s: { cast: 'sugino', x: 232, y: 98, d: 'L', p: 'seiza' }, h1: { cast: 'hofdame', x: 262, y: 98, d: 'L', p: 'seiza' }, h2: { cast: 'hoefling', x: 290, y: 98, d: 'L', p: 'seiza' } } });
  const m = out.marks, sit = 'seiza', dab = P({ sit: 1, lF: [1.55, 3.0], lB: [1.5, 3.0], aF: [0.85, 2.3], head: 0.15 }), clap = P({ sit: 1, lF: [1.55, 3.0], lB: [1.5, 3.0], aF: [0.4, 1.6], head: -0.1 });
  react(out, 's', [[m.renWund, dab], [m.renWund + 2, sit], [m.fall + 1, sit], [m.fall + 1.6, clap]]);
  react(out, 'h1', [[m.renWund - 0.2, sit], [m.renWund, 'seizaBow'], [m.renWund + 1.2, sit], [m.fall + 1.6, sit], [m.fall + 2.2, 'cheer']]);
  react(out, 'h2', [[m.renWund - 0.2, sit], [m.renWund + 0.1, 'seizaBow'], [m.renWund + 1.3, sit], [m.fall + 1.8, sit], [m.fall + 2.4, 'cheer']]);
  out.fx.push([m.fall + 2.4, 'sfx', 'jubel'], [m.renWund + 0.1, 'sfx', 'raunen']);
  const tf = m.fall;
  // Einschnitte: Griff, gezogene Klinge, ein Tropfen im Kies, das zerteilte Ahornblatt – und Daigos Hand, die das Schwert loslässt
  out.inserts = [{ t: m.zieh, id: 'griff', sfx: 'zieh' }, { t: m.zieh + 0.02, id: 'klinge', sfx: 'klinge' }, { t: m.renWund + 0.08, id: 'tropfen' }, { t: m.pass - 0.02, id: 'blatt', sfx: 'hieb' }, { t: m.fall + 0.15, id: 'loslassen' }];
  FS.fight('k2', Object.assign({}, OLD.k2, out, {
    front: function (fb, t) {
      leaves(fb, t, 10, F.r4);
      if (t > tf + 0.3) for (let i = 0; i < 16; i++) fb.px(Math.round(112 + FS.hash(i, 21) * 40), Math.round(124 + FS.hash(i, 22) * 10), i % 3 ? F.r3 : F.r1);
      if (t > m.renWund) for (let i = 0; i < 5; i++) fb.px(Math.round(200 + FS.hash(i, 31) * 30), Math.round(128 + FS.hash(i, 32) * 6), F.r2);
      if (t > tf + 0.05) { const k = Math.min(1, (t - tf - 0.05) / 1.4), e = 1 - Math.pow(1 - k, 3); const x = 116 - e * 90, y = 128 + Math.sin(e * 3.14) * -6; fb.line(x, y, x + 24, y - 1, F.g5); fb.line(x, y - 1, x + 24, y - 2, F.g6); fb.line(x - 5, y, x, y, F.k2); }
    }
  }));
})();
(function () {
  const out = duel({ k4: true, extra: { s: { cast: 'shinkichi', x: 268, y: 120, d: 'L' }, k: { cast: 'kaede', x: 292, y: 122, d: 'L' } } });
  const m = out.marks;
  react(out, 's', [[m.renWund, 'arms'], [m.renWund + 2, 'stand'], [m.fall + 1, 'stand'], [m.fall + 1.4, 'arms']]);
  react(out, 'k', [[m.renWund - 0.1, 'stand'], [m.renWund + 0.1, 'hipHand'], [m.fall + 0.8, 'hipHand'], [m.fall + 1.4, 'stand']]);
  out.fx.push([m.fall + 3.2, 'mark', { x: 104, y: 112 }, 1.2]);
  const tf = m.fall;
  // Einschnitte: Griff, Klinge, Tropfen – und diesmal hält Daigos Hand das Schwert fest
  out.inserts = [{ t: m.zieh, id: 'griff', sfx: 'zieh' }, { t: m.zieh + 0.02, id: 'klinge', sfx: 'klinge' }, { t: m.renWund + 0.08, id: 'tropfen' }, { t: m.fall + 0.15, id: 'festhalten' }];
  FS.fight('k4', Object.assign({}, OLD.k4, out, {
    front: function (fb, t) {
      leaves(fb, t, 6, F.q3);
      if (t > tf + 1.2) { const k = Math.min(1, (t - tf - 1.2) / 1.0); FS.glow(fb, 120, 118, 6 + k * 4, t, 0.8 * k, 144); }
      if (t > tf + 0.3) for (let i = 0; i < 14; i++) fb.px(Math.round(108 + FS.hash(i, 41) * 34), Math.round(126 + FS.hash(i, 42) * 8), i % 3 ? F.r2 : F.r1);
      if (t > m.renWund) for (let i = 0; i < 5; i++) fb.px(Math.round(196 + FS.hash(i, 43) * 30), Math.round(128 + FS.hash(i, 44) * 6), F.r2);
    }
  }));
})();

// ================================================================== K3a / K3b: Rückzug, geteiltes Bild (ca. 26 s)
function ninjasDrop(c, list) { list.forEach(function (q) { c.free(q[0], [[q[1], 'crouch', q[2], { y: 128, arc: 0 }], [q[1] + 0.25, 'guard', q[2]]]); c.fxAt(q[1], 'dust', { x: q[2], y: 128 }, 0.5); }); }
(function () {
  const c = FS.Choreo({
    r: { cast: 'ren', x: 236, y: 128, d: 'L' }, k: { cast: 'kotaro', x: 286, y: 130, d: 'L', p: 'crouch' }, b: { cast: 'bunzo', x: 304, y: 126, d: 'L', p: 'arms' },
    n1: { cast: 'ninja', x: 196, y: 30, d: 'R', p: 'crouch' }, n2: { cast: 'ninja', x: 180, y: 30, d: 'R', p: 'crouch' }, n3: { cast: 'ninja', x: 170, y: 30, d: 'R', p: 'crouch' },
    a: { cast: 'ayameN', x: 140, y: 126, d: 'L' }
  });
  // Ayame drüben im brennenden Archiv: hinein, Urkunde, Balken stürzt, Hand verbrannt, zurück
  c.free('a', [[0.2, 'run', 72, { run: true, d: 'L' }], [1.6, 'reachHigh', 70], [3.4, 'reachHigh', 70], [4.4, 'crouch', 60], [7.6, 'reachLow', 52], [9.0, 'stagger', 58, { d: 'R' }], [10.0, 'crouch', 60], [12.5, 'reachLow', 54], [14.0, 'run', 120, { run: true, d: 'R' }], [15.6, 'stand', 150], [16.4, P({ aF: [1.0, 1.4], aB: [0.9, 1.6], head: 0.2 }), 150], [40, P({ aF: [1.0, 1.4], aB: [0.9, 1.6], head: 0.2 }), 150]]);
  c.free('k', [[40, 'crouch', 286]]); c.free('b', [[2, 'crouch', 304], [40, 'crouch', 304]]);
  c.camTo(0, 240, 72, 1.6).wide(1.4).wait(0.3);
  ninjasDrop(c, [['n1', 0.5, 196], ['n2', 1.0, 178], ['n3', 1.5, 166]]); c.wait(1.8);
  c.key('r', 0.5, 'hilt').wait(0.5).draw(['r']);
  c.standoff('n1', 'r', 1.2);
  c.dash('n1', 'r', 22, 0.35).cut('n1', 'r', 'high', { shake: true }).cut('r', 'n1', 'low').flurry('n1', 'r', 3);
  c.slowFor(0.9, 0.35).hit('r', 'n1', { atk: 'strike', react: 'stagger', knock: 18, dy: -6 });
  c.key('n1', 0.6, 'lyingOpen', c.A.n1.x).wait(0.2);
  c.dash('n2', 'r', 24, 0.35).cut('n2', 'r', 'low', { shake: true });
  c.dodge('n3', 'r').bind('n2', 'r', 1.2);
  c.kick('r', 'n2');
  c.fxAt(0.1, 'shuriken', { x0: c.A.n3.x + 4, y0: 84, x1: c.A.r.x - 4, y1: 86 }, 0.3).fxAt(0.4, 'spark', { x: c.A.r.x - 4, y: 86 });
  c.key('n3', 0.15, 'throwS').key('r', 0.38, 'sideParry').wait(0.6);
  c.camOn(0.2, 'n2', 'r', 1.4).slowFor(1.0, 0.3).hit('r', 'n2', { atk: 'lowCut', react: 'kneelHurt', knock: 12, dy: 8, after: 'kneelHurt' });
  c.wide(0.3).dash('r', 'n3', 26, 0.3).cut('r', 'n3', 'high', { shake: true });
  c.key('n3', 0.25, 'recoil').fxAt(0.25, 'smoke', { x: c.A.n3.x, y: 100, r: 30 }, 1.6).fxAt(0.25, 'sfx', 'platsch').key('n3', 0.9, 'run', 340, { run: true, d: 'R', y: 124 }).wait(1.2);
  c.key('r', 0.5, 'ready').wait(1.0).key('r', 0.8, 'stand').wait(1.4);
  if (c.t < 17) c.wait(17 - c.t);
  const out = c.build();
  out.fx.push([9.0, 'mark', { x: 58, y: 80 }, 0.8], [3.0, 'sfx', 'feuer'], [8.8, 'sfx', 'fall'], [8.8, 'shake']);
  out.inserts = [{ t: 0.3, id: 'oel', sfx: 'feuer' }];
  FS.fight('k3a', Object.assign({}, OLD.k3a, out, {
    front: function (fb, t) {
      if (t > 8.2) { const k = Math.min(1, (t - 8.2) / 0.6); fb.thick(40, 30 + k * 70, 96, 40 + k * 64, 2, F.b2); if (k > 0.9) for (let i = 0; i < 12; i++) fb.px(Math.round(46 + FS.hash(i, 91) * 50), Math.round(98 - FS.hash(i, 92) * 14 * Math.random()), F.o4); }
      if (t > 12.5 && t < 15.6) { const x = 52 + Math.max(0, t - 14) * 60; fb.rect(Math.round(x), 96, 6, 4, F.w3); fb.px(Math.round(x) + 5, 96, F.o4); }
      if (t > 15.6) { fb.rect(150, 96, 6, 4, F.w3); fb.rect(150, 99, 3, 1, F.k2); }
    }
  }));
})();
(function () {
  const c = FS.Choreo({
    r: { cast: 'ren', x: 150, y: 128, d: 'L' }, n1: { cast: 'ninja', x: 120, y: 30, d: 'R', p: 'crouch' },
    a: { cast: 'ayameN', x: 236, y: 128, d: 'L', p: 'guard' }, n2: { cast: 'ninja', x: 190, y: 30, d: 'R', p: 'crouch' }, n3: { cast: 'ninja', x: 176, y: 30, d: 'R', p: 'crouch' },
    b: { cast: 'bunzo', x: 304, y: 126, d: 'L', p: 'arms' }, k: { cast: 'kotaro', x: 286, y: 130, d: 'L', p: 'crouch' }
  });
  // drüben im Gang: Ayame gegen zwei Schattenkrieger, ein dritter schleppt Bunzō weg
  c.free('n2', [[0.6, 'crouch', 196, { y: 128 }], [0.9, 'guard', 196], [2.4, 'run', 222, { run: true }], [2.7, 'strike', 226], [3.1, 'stagger', 212], [4.6, 'guard', 214], [5.2, 'strike', 228], [5.6, 'guard', 222], [7.2, 'thrust', 230], [7.7, 'guard', 222], [9.6, 'stagger', 206], [10.4, 'lyingOpen', 198], [40, 'lyingOpen', 198]]);
  c.free('a', [[1.0, 'guard', 238], [2.7, 'parry', 234], [3.0, 'strike', 222], [3.4, 'guard', 230], [5.2, 'sideParry', 236], [5.6, 'guard', 236], [7.2, 'sideParry', 240], [7.5, 'stagger', 246], [8.2, 'kneelHurt', 248], [9.3, 'throwS', 246], [10.2, 'guard', 244], [12, 'stand', 242], [13, P({ aF: [0.9, 1.9], aB: [0.2, 0.2], head: 0.2 }), 242], [40, P({ aF: [0.9, 1.9], aB: [0.2, 0.2], head: 0.2 }), 242]]);
  c.free('n3', [[1.2, 'crouch', 180, { y: 124 }], [1.5, 'guard', 180], [6.0, 'run', 296, { run: true }], [6.8, 'push', 300, { d: 'L' }], [8.0, 'run', 350, { run: true, d: 'R' }], [40, 'run', 370]]);
  c.free('b', [[6.8, 'arms', 304], [7.1, 'stagger', 310, { d: 'R' }], [8.0, 'run', 360, { run: true }], [40, 'run', 380]]);
  c.free('k', [[7.0, 'crouch', 286], [7.6, 'run', 262, { run: true, d: 'L' }], [8.5, 'crouch', 258], [40, 'crouch', 258]]);
  // hier: Ren im brennenden Archiv
  c.camTo(0, 100, 72, 1.5).wide(1.6);
  c.key('r', 1.2, 'run', 72, { run: true }).wait(1.2).key('r', 0.4, 'reachHigh').wait(1.1).mark('urk');
  c.free('n1', [[-1.6, 'crouch', 120, { y: 128 }], [-1.3, 'guard', 120]]); c.fxAt(-1.6, 'dust', { x: 120, y: 128 }, 0.5);
  c.turn('r', 'n1').key('r', 0.3, 'hilt').wait(0.3).draw(['r']);
  c.cut('n1', 'r', 'high', { shake: true }).cut('r', 'n1', 'low').flurry('n1', 'r', 4);
  c.fxAt(0.1, 'smoke', { x: 96, y: 96, r: 26 }, 1.2).bind('r', 'n1', 1.2);
  c.camOn(0.1, 'r', 'n1', 1.4).slowFor(1.0, 0.3).hit('r', 'n1', { atk: 'lowCut', react: 'stagger', knock: 16, dy: 6 });
  c.key('n1', 0.7, 'lyingOpen').wait(0.4);
  c.wide(0.6).wait(0.6);
  c.key('r', 1.2, 'run', 152, { run: true, d: 'R' }).wait(1.4).key('r', 0.4, 'stand').wait(2.0);
  if (c.t < 16) c.wait(16 - c.t);
  const out = c.build(), tu = out.marks.urk;
  out.fx.push([2.7, 'spark', { x: 230, y: 92 }], [3.0, 'spray', { x: 214, y: 92, a: -2.6 }, 0.6], [5.2, 'spark', { x: 232, y: 90 }], [7.4, 'spray', { x: 240, y: 92, a: -0.3 }, 0.6], [7.45, 'hit', { ms: 90 }], [7.5, 'mark', { x: 246, y: 78 }, 0.8], [6.8, 'mark', { x: 306, y: 78 }, 1.0], [9.3, 'shuriken', { x0: 244, y0: 88, x1: 210, y1: 90 }, 0.3], [9.6, 'spray', { x: 208, y: 92, a: -2.5 }, 0.6], [3.0, 'sfx', 'feuer']);
  out.inserts = [{ t: 0.3, id: 'oel', sfx: 'feuer' }];
  FS.fight('k3b', Object.assign({}, OLD.k3b, out, {
    front: function (fb, t) { if (t > tu) { const p = FS.G.fightPos(); const rp = p && p.r; if (rp) { fb.rect(Math.round(rp[0] - 4), 92, 7, 4, F.w3); fb.px(Math.round(rp[0] - 2), 94, F.r3); } } }
  }));
})();

// ================================================================== K5: Schatten vom Dach (ca. 15 s)
(function () {
  const c = FS.Choreo({
    s: { cast: 'sugino', x: 266, y: 126, d: 'L', p: 'kneelHurt' }, n: { cast: 'ninja', x: 232, y: 26, d: 'R', p: 'crouch' },
    a: { cast: 'ayameN', x: 70, y: 126, d: 'R' }, r: { cast: 'ren', x: 40, y: 128, d: 'R' }, k: { cast: 'shinkichi', x: 296, y: 124, d: 'L' }
  });
  c.camTo(0, 232, 50, 2.0).wait(1.2).fxAt(0, 'mark', { x: 232, y: 6 }, 0.9);
  c.wide(0.3).key('n', 0.6, 'leap', 250, { y: 118, ease: 'in' }).fxAt(0.2, 'rush', { dir: 1 }, 0.5).key('a', 0.4, 'run', 150, { run: true }).wait(0.6);
  c.mark('wurf').key('a', 0.2, 'throwS').fxAt(0.2, 'shuriken', { x0: 150, y0: 94, x1: 248, y1: 92 }, 0.25).fxAt(0.45, 'spark', { x: 248, y: 92 });
  c.key('n', 0.3, 'strike', 252, { y: 126 }).key('n', 0.5, 'stagger', 244).key('s', 0.4, P({ sit: 1, lean: -0.4, lF: [1.5, 1.6], lB: [0.4, 2.9], aF: [1.8, 0.4], aB: [1.6, 0.4], head: -0.3 }), 272).key('k', 0.4, 'arms').wait(0.6);
  c.free('r', [[1.0, 'run', 140, { run: true }], [1.25, 'guard', 140]]).dash('a', 'n', 24, 0.4);
  c.camOn(0.2, 'a', 'n', 1.5).cut('n', 'a', 'high', { shake: true }).flurry('a', 'n', 4, { kinds: ['high', 'low', 'thrust', 'side'] });
  c.kick('n', 'a').wide(0.3).cut('n', 'a', 'thrust');
  c.slowFor(0.9, 0.3).hit('a', 'n', { atk: 'strike', react: 'kneelHurt', knock: 10, dy: -4, after: 'kneelHurt' });
  c.key('n', 0.3, 'throwS').fxAt(0.3, 'smoke', { x: c.A.n.x, y: 110, r: 36 }, 1.6).fxAt(0.3, 'sfx', 'platsch').key('n', 1.2, 'run', 360, { run: true, d: 'R' }).wait(1.6);
  c.key('a', 0.4, P({ aF: [0.9, 1.6], aB: [0.85, 1.7], head: 0.12 })).key('r', 0.4, 'ready').wait(1.6);
  const out = c.build();
  out.inserts = [{ t: out.marks.wurf + 0.2, id: 'shuriken' }];
  FS.fight('k5', Object.assign({}, OLD.k5, out, { front: function (fb, t) { if (t > 6) for (let i = 0; i < 8; i++) fb.px(Math.round(222 + FS.hash(i, 51) * 22), Math.round(124 + FS.hash(i, 52) * 6), F.r2); } }));
})();
})(FS);
