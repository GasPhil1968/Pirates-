/* fights.js — die vier Kämpfe als animierte Abfolgen. Jede Szene hat Hintergrund, Akteure mit Schlüsselposen,
   Effekte (Funken, Hiebbögen, Staub, Wackeln) und eine ende()-Funktion, die beim Ansehen wie beim Überspringen
   denselben Endzustand herstellt. Ohne Ton verständlich: Reaktionen von Gegnern, Zuschauern und Umgebung. */
(function (FS) {
'use strict';
const F = FS.F, T = FS.T, R = FS.R, Img = FS.Img, ramp = FS.ramp, hash = FS.hash, bayer = FS.bayer, sc = FS.sc, tex = FS.tex;
function K(t, p, x, d, o) { return Object.assign({ t: t, p: p, x: x, d: d }, o || {}); }

// ================================================================== K1: Schattenspiel auf dem Wandschirm
let k1bg = null;
const SHADOW = FS.toneLut('k0 b0', 0.2, 0);
FS.fight('k1', {
  dur: 10.5, music: 'kampf',
  bg: function (fb, t, f) {
    if (!k1bg) { k1bg = new Img(320, 144, F.k0); for (let i = 0; i < 6; i++) sc.screenPanel(k1bg, 12 + i * 50, 6, 50, 118, ['pine', 'waves', 'both', 'pine', 'waves', 'crane'][i]); for (let y = 124; y < 144; y++) for (let x = 0; x < 320; x++) k1bg.px(x, y, tex.planksH(x, y, R('b0 b1 b2 b3'), 4, 3)); }
    fb.copyFrom(k1bg, 0, 0);
    const fl = 1.2 + Math.sin(t * 13) * 0.15 + Math.sin(t * 31) * 0.1;
    FS.light(fb, FS.lf.circle(170, 50, 230, 150, fl * 0.6), null, 12, 6, 312, 124);
    // Zuschauerköpfe als Silhouetten am unteren Rand (Reaktion: ducken, aufspringen)
    for (let i = 0; i < 9; i++) { const x = 20 + i * 36, up = (t > 2.4 && t < 3) || (t > 5.6 && t < 6.6) ? -4 : 0, duck = t > 6.8 && t < 7.4 && i % 2 ? 3 : 0; fb.ellipse(x, 138 + up + duck, 9, 8, F.k0); fb.ellipse(x, 128 + up + duck, 5, 6, F.k0); }
  },
  mask: function (x, y) { return x >= 13 && x < 311 && y >= 7 && y < 123; },
  lut: function () { return SHADOW; },
  actors: {
    m: { cast: 'maskiert', x: 120, y: 118, d: 'R', scale: 1.6, keys: [K(0, 'arms', 120, 'R'), K(0.6, 'push', 128, 'R'), K(1.2, 'stand', 122, 'R'), K(1.7, 'draw', 122, 'R'), K(2.1, 'guard', 124, 'R'), K(2.5, 'strike', 168, 'R', { ease: 'in' }), K(2.8, 'guard', 160, 'R'), K(3.3, 'sideParry', 152, 'R'), K(3.6, 'guard', 150, 'R'), K(4.0, 'high', 152, 'R'), K(4.3, 'strike', 178, 'R', { ease: 'in' }), K(4.6, 'recoil', 160, 'R'), K(5.1, 'guard', 162, 'R'), K(5.4, 'thrust', 196, 'R', { ease: 'in' }), K(5.8, 'stagger', 178, 'R'), K(6.4, 'stagger', 170, 'R'), K(6.9, 'stand', 160, 'L'), K(8.2, 'run', -60, 'L', { run: true })] },
    k: { cast: 'kotaro', x: 140, y: 120, d: 'L', scale: 1.6, keys: [K(0, 'stagger', 140, 'L'), K(0.6, 'stagger', 150, 'L'), K(1.1, 'run', 340, 'R', { run: true }), K(9, 'stand', 340, 'L')] },
    r: { cast: 'ren', x: 250, y: 118, d: 'L', scale: 1.6, keys: [K(0, 'stand', 260, 'L'), K(0.8, 'hilt', 252, 'L'), K(1.4, 'draw', 248, 'L'), K(1.9, 'guard', 246, 'L'), K(2.5, 'parry', 236, 'L'), K(2.9, 'guard', 238, 'L'), K(3.1, 'high', 232, 'L'), K(3.35, 'strike', 210, 'L', { ease: 'in' }), K(3.7, 'guard', 222, 'L'), K(4.3, 'parry', 226, 'L'), K(4.6, 'strike', 208, 'L', { ease: 'in' }), K(5.0, 'guard', 222, 'L'), K(5.45, 'sideParry', 236, 'L'), K(5.7, 'lowCut', 214, 'L', { ease: 'in' }), K(6.4, 'ready', 218, 'L'), K(7.6, 'guard', 214, 'L'), K(8.6, 'sheath', 216, 'L'), K(9.6, 'stand', 216, 'L')] }
  },
  fx: [[1.4, 'sfx', 'zieh'], [1.7, 'sfx', 'zieh'], [2.5, 'spark', { x: 205, y: 70 }], [3.35, 'spark', { x: 186, y: 64 }], [3.35, 'shake'], [4.3, 'spark', { x: 200, y: 66 }], [4.6, 'spark', { x: 188, y: 70 }], [5.45, 'spark', { x: 226, y: 78 }], [5.7, 'slash', { x: 200, y: 80, a0: -2.6, a1: -0.4, r: 26 }, 0.4], [5.8, 'sfx', 'treffer'], [5.8, 'shake'], [8.6, 'sfx', 'klick']],
  front: function (fb, t) {
    // das abgerissene Ärmelfutter fällt, sichtbar golden im Lampenlicht, und verschwindet zwischen den Dielen
    if (t > 5.75) { const k = Math.min(1, (t - 5.75) / 1.6), x = 190 + Math.sin(k * 9) * 6 - k * 10, y = 76 + k * 54; if (k < 1) { fb.rect(Math.round(x), Math.round(y), 4, 3, F.n3); fb.px(Math.round(x + 1), Math.round(y + 1), F.y4); } else { fb.px(180, 131, F.y4); fb.px(181, 131, F.n3); } }
    // Rahmen der Schirmblätter vor allem
    for (let i = 0; i <= 6; i++) fb.vl(12 + i * 50, 6, 123, F.b1);
    if (t > 7 && t < 8) { fb.rect(116, 40, 2, 5, F.l0); fb.rect(116, 47, 2, 2, F.l0); }
  },
  end: function (G) { G.flags['a1.kampf'] = true; G.flags['a1.futterImSpalt'] = true; }
});

// ================================================================== K2: Das Duell vor dem Hof (Akt III) und K4: am offenen Tor (Akt V) – gleiche Komposition
FS.POSES.lyingSword = FS.P({ rot: -1.5, lF: [0.1, 0.2], lB: [-0.1, 0.1], aF: [0.9, 0.2], aB: [-0.2, 0.2], sw: 1, swA: 3.0, eyes: 1 });
FS.POSES.lyingOpen = FS.P({ rot: -1.5, lF: [0.1, 0.2], lB: [-0.1, 0.1], aF: [1.6, 0.1], aB: [-0.2, 0.2], sw: 0, eyes: 1 });
let k2bg = null;
function courtKeys(base, cheerT, standT) { return [K(0, 'seiza', base, 'L'), K(cheerT - 0.1, 'seiza', base, 'L'), K(cheerT, 'seizaBow', base, 'L'), K(cheerT + 1, 'seiza', base, 'L'), K(standT, 'seiza', base, 'L'), K(standT + 0.6, 'cheer', base, 'L')]; }
const DUEL = function (holdOn) {
  return {
    d: { cast: 'daigo', x: 110, y: 128, d: 'R', keys: [K(0, 'stand', 110, 'R'), K(0.7, 'bow', 110, 'R'), K(1.4, 'stand', 110, 'R'), K(1.9, 'draw', 112, 'R'), K(2.4, 'guard', 114, 'R'), K(2.9, 'high', 120, 'R'), K(3.2, 'strike', 150, 'R', { ease: 'in' }), K(3.6, 'guard', 150, 'R'), K(4.0, 'strike', 168, 'R', { ease: 'in' }), K(4.4, 'guard', 166, 'R'), K(4.8, 'thrust', 186, 'R', { ease: 'in' }), K(5.3, 'guard', 178, 'R'), K(6.0, 'guard', 180, 'R'), K(6.5, 'high', 184, 'R'), K(7.0, 'strike', 196, 'R', { ease: 'in' }), K(7.25, 'recoil', 184, 'R'), K(7.8, 'parry', 168, 'R'), K(8.5, 'sideParry', 150, 'R'), K(9.1, 'guard', 152, 'R'), K(10.0, 'guard', 156, 'R'), K(10.4, 'guard', 140, 'R'), K(10.9, 'high', 142, 'R'), K(11.4, 'strike', 150, 'R', { ease: 'in' }), K(11.7, 'stagger', 128, 'R'), K(12.4, holdOn ? 'lyingSword' : 'lyingOpen', 100, 'R'), K(16, holdOn ? 'lyingSword' : 'lyingOpen', 100, 'R')] },
    r: { cast: 'ren', x: 210, y: 128, d: 'L', keys: [K(0, 'stand', 210, 'L'), K(0.7, 'bow', 210, 'L'), K(1.4, 'stand', 210, 'L'), K(1.9, 'draw', 208, 'L'), K(2.4, 'guard', 206, 'L'), K(3.2, 'parry', 214, 'L'), K(3.6, 'guard', 220, 'L'), K(4.0, 'sideParry', 230, 'L'), K(4.4, 'guard', 234, 'L'), K(4.8, 'recoil', 246, 'L'), K(5.4, 'stagger', 252, 'L'), K(5.9, 'kneelHurt', 250, 'L'), K(6.6, 'kneelHurt', 248, 'L'), K(7.0, 'parry', 230, 'L', { ease: 'in' }), K(7.3, 'guard', 222, 'L'), K(7.7, 'strike', 196, 'L', { ease: 'in' }), K(8.0, 'guard', 200, 'L'), K(8.5, 'lowCut', 182, 'L', { ease: 'in' }), K(9.1, 'guard', 176, 'L'), K(10.0, 'guard', 172, 'L'), K(10.4, 'guard', 186, 'L'), K(11.2, 'guard', 180, 'L'), K(11.45, 'lowCut', 166, 'L', { ease: 'in' }), K(12.2, 'ready', 168, 'L'), K(13.5, 'ready', 168, 'L'), K(15, 'guard', 168, 'L')] }
  };
};
const DUEL_FX = [[1.9, 'sfx', 'zieh'], [2.0, 'sfx', 'zieh'], [3.25, 'spark', { x: 200, y: 82 }], [4.05, 'spark', { x: 214, y: 86 }], [4.85, 'spark', { x: 224, y: 92 }], [4.9, 'shake'], [5.4, 'mark', { x: 252, y: 70 }, 0.8], [7.05, 'spark', { x: 212, y: 76 }], [7.05, 'shake'], [7.05, 'flash'], [7.75, 'spark', { x: 176, y: 84 }], [8.55, 'spark', { x: 162, y: 96 }], [9.3, 'spark', { x: 166, y: 86 }, 0.2], [9.6, 'spark', { x: 166, y: 86 }, 0.2], [11.5, 'slash', { x: 150, y: 86, a0: -3.4, a1: -1.2, r: 22 }, 0.4], [11.55, 'sfx', 'treffer'], [11.6, 'shake'], [12.3, 'dust', { x: 104, y: 128, c: FS.F.g4 }, 0.6], [12.3, 'sfx', 'fall']];
FS.fight('k2', {
  dur: 16, music: 'duell',
  bg: function (fb, t, f) { if (!k2bg) k2bg = FS.paintDuellhof({}, { flags: {} }); fb.copyFrom(k2bg, 0, 0); },
  actors: Object.assign(DUEL(false), {
    s: { cast: 'sugino', x: 232, y: 98, d: 'L', keys: [K(0, 'seiza', 232, 'L'), K(4.8, 'seiza', 232, 'L'), K(5.2, FS.P({ sit: 1, lF: [1.55, 3.0], lB: [1.5, 3.0], aF: [0.85, 2.3], head: 0.15 }), 232, 'L'), K(6.8, 'seiza', 232, 'L'), K(12.4, 'seiza', 232, 'L'), K(13, FS.P({ sit: 1, lF: [1.55, 3.0], lB: [1.5, 3.0], aF: [0.4, 1.6], head: -0.1 }), 232, 'L')] },
    h1: { cast: 'hofdame', x: 262, y: 98, d: 'L', keys: courtKeys(262, 7.1, 12.6) },
    h2: { cast: 'hoefling', x: 290, y: 98, d: 'L', keys: courtKeys(290, 7.2, 12.8) }
  }),
  fx: DUEL_FX.concat([[13.0, 'sfx', 'jubel']]),
  front: function (fb, t) {
    // Daigos Schwert gleitet über den Kies – viel weiter, als der Treffer erklärt
    if (t > 11.7) { const k = Math.min(1, (t - 11.7) / 1.2), e = 1 - Math.pow(1 - k, 3); const x = 118 - e * 92, y = 128 + Math.sin(e * 3.14) * -6; fb.line(x, y, x + 24, y - 1, FS.F.g5); fb.line(x, y - 1, x + 24, y - 2, FS.F.g6); fb.line(x - 5, y, x, y, FS.F.k2); if (k < 1) for (let i = 0; i < 4; i++) fb.px(Math.round(x + 26 + i * 3), Math.round(y + (i % 2)), FS.F.g4); }
  },
  end: function (G) { G.flags['a3.duell'] = true; }
});
let k4bg = null;
FS.fight('k4', {
  dur: 16, music: 'duell',
  bg: function (fb, t, f) { if (!k4bg) { const full = FS.paintTor({}, { act: 5, flags: { 'a5.torOffen': true } }); k4bg = new Img(320, 144); k4bg.copyFrom(full, 160, 0); } fb.copyFrom(k4bg, 0, 0); FS.light(fb, FS.lf.circle(220, 90, 140, 80, 0.4 + Math.min(1, t / 16) * 0.6)); },
  actors: Object.assign(DUEL(true), {
    s: { cast: 'shinkichi', x: 268, y: 120, d: 'L', keys: [K(0, 'stand', 268, 'L'), K(7, 'stand', 268, 'L'), K(7.3, 'arms', 268, 'L'), K(12.5, 'stand', 270, 'L')] },
    k: { cast: 'kaede', x: 292, y: 122, d: 'L', keys: [K(0, 'stand', 292, 'L'), K(5.4, 'hipHand', 292, 'L'), K(12.6, 'stand', 292, 'L')] }
  }),
  fx: DUEL_FX.concat([[13.5, 'mark', { x: 104, y: 112 }, 1.2]]),
  front: function (fb, t) { if (t > 12.4) { const k = Math.min(1, (t - 12.4) / 1.0); FS.glow(fb, 120, 118, 6 + k * 4, t, 0.8 * k, 144); } },
  end: function (G) { G.flags['a5.duell'] = true; }
});

// ================================================================== K3: Rückzug aus dem Archiv – zwei Fassungen, geteiltes Bild (links Archiv, rechts Gang)
let k3bg = null;
function k3paint(fb, t) {
  if (!k3bg) {
    k3bg = new Img(320, 144, FS.F.k0);
    for (let y = 0; y < 144; y++) for (let x = 0; x < 158; x++) k3bg.px(x, y, y < 110 ? tex.planksV(x, y, R('k1 b0 b1 b2'), 8, 2) : tex.planksH(x, y, R('b0 b1 b2'), 4, 2));
    for (let s = 0; s < 3; s++) { k3bg.rect(14, 24 + s * 26, 120, 3, FS.F.b2); for (let i = 0; i < 12; i++) { k3bg.rect(18 + i * 10, 14 + s * 26, 6, 10, FS.F.w1); k3bg.px(21 + i * 10, 18 + s * 26, FS.F.r3); } }
    for (let y = 0; y < 144; y++) for (let x = 162; x < 320; x++) k3bg.px(x, y, y < 110 ? FS.F.k1 : tex.planksH(x, y, R('b0 b1 b2 b3'), 4, 5));
    for (let x = 166; x < 320; x += 30) FS.shoji(k3bg, x, 20, 28, 88, { lit: true, v: 0.5 });
    FS.sc.night(k3bg, function (x) { return x < 160; });
    k3bg.rect(158, 0, 4, 144, FS.F.k0);
  }
  fb.copyFrom(k3bg, 0, 0);
  // Feuer links, flackernd
  const fl = Math.min(1, t / 3);
  for (let i = 0; i < 40; i++) { const x = 10 + FS.hash(i, 1) * 140, h = (10 + FS.hash(i, 2) * 30) * fl, ph = t * 6 + i; const y = 110 - ((t * 30 + FS.hash(i, 3) * 60) % h); if (y < 110 - h) continue; fb.px(Math.round(x + Math.sin(ph) * 2), Math.round(y), y > 100 ? FS.F.o5 : (y > 90 ? FS.F.o3 : FS.F.r4)); }
  FS.glow(fb, 80, 100, 70, t, 0.9 * fl, 144);
  for (let i = 0; i < 30; i++) { const x = (FS.hash(i, 5) * 160 + t * 4) % 158, y = 60 - ((t * 10 + FS.hash(i, 6) * 60) % 60); if (bayer(Math.round(x), Math.round(y)) < 0.5) fb.px(Math.round(x), Math.round(y), FS.F.g1); }
}
const NIGHTL = function (e) { return e.x > 160 ? FS.LUT.moon : FS.toneLut('k0 r0 r1 r2 o1 o2 o3 o4 o5', 1, 6); };
const maskSplit = function (x) { return x < 158 || x > 161; };
FS.fight('k3a', {
  dur: 14, music: 'kampf', bg: k3paint, mask: maskSplit, lut: NIGHTL,
  actors: {
    r: { cast: 'ren', x: 236, y: 128, d: 'L', scale: 1.0, keys: [K(0, 'guard', 236, 'L'), K(1.4, 'guard', 232, 'L'), K(1.8, 'parry', 228, 'L'), K(2.4, 'strike', 214, 'L', { ease: 'in' }), K(3.0, 'guard', 226, 'L'), K(4.0, 'sideParry', 232, 'L'), K(4.5, 'lowCut', 212, 'L', { ease: 'in' }), K(5.4, 'guard', 224, 'L'), K(6.6, 'parry', 230, 'L'), K(7.2, 'thrust', 206, 'L', { ease: 'in' }), K(8.0, 'guard', 222, 'L'), K(10, 'ready', 226, 'L'), K(12, 'stand', 228, 'L')] },
    w1: { cast: 'wache', x: 168, y: 128, d: 'R', keys: [K(0, 'run', 168, 'R'), K(1.4, 'guard', 196, 'R', { run: true }), K(1.8, 'strike', 210, 'R'), K(2.5, 'stagger', 196, 'R'), K(3.2, 'lyingOpen', 186, 'R'), K(14, 'lyingOpen', 186, 'R')] },
    w2: { cast: 'wache', x: 162, y: 132, d: 'R', keys: [K(0, 'stand', 150, 'R'), K(2.5, 'run', 170, 'R'), K(3.6, 'guard', 200, 'R', { run: true }), K(4.0, 'strike', 214, 'R'), K(4.6, 'stagger', 196, 'R'), K(5.5, 'kneelHurt', 190, 'R'), K(14, 'kneelHurt', 190, 'R')] },
    w3: { cast: 'wache', x: 162, y: 124, d: 'R', keys: [K(0, 'stand', 150, 'R'), K(5.0, 'run', 168, 'R'), K(6.2, 'guard', 196, 'R', { run: true }), K(6.6, 'strike', 214, 'R'), K(7.3, 'recoil', 200, 'R'), K(8.2, 'run', 330, 'L', { run: true }), K(9.5, 'run', 340, 'L')] },
    k: { cast: 'kotaro', x: 286, y: 130, d: 'L', keys: [K(0, 'crouch', 286, 'L'), K(8.5, 'crouch', 286, 'L'), K(9.5, 'stand', 280, 'L')] },
    b: { cast: 'bunzo', x: 304, y: 126, d: 'L', keys: [K(0, 'arms', 304, 'L'), K(2, 'crouch', 304, 'L'), K(9.6, 'stand', 300, 'L')] },
    a: { cast: 'ayame', x: 120, y: 126, d: 'L', keys: [K(0, 'run', 140, 'L'), K(1.2, 'reachHigh', 70, 'L', { run: true }), K(3.2, 'reachHigh', 70, 'L'), K(4.0, 'crouch', 60, 'L'), K(6.0, 'reachLow', 50, 'L'), K(7.0, 'stagger', 56, 'R'), K(8.0, 'run', 120, 'R', { run: true }), K(9.2, 'stand', 150, 'R'), K(10.5, FS.P({ aF: [1.0, 1.4], aB: [0.9, 1.6], head: 0.2 }), 150, 'R'), K(14, FS.P({ aF: [1.0, 1.4], aB: [0.9, 1.6], head: 0.2 }), 150, 'R')] }
  },
  fx: [[1.8, 'spark', { x: 216, y: 88 }], [2.4, 'slash', { x: 205, y: 94, a0: -2.8, a1: -0.8, r: 16 }], [2.5, 'sfx', 'treffer'], [4.0, 'spark', { x: 220, y: 92 }], [4.5, 'slash', { x: 200, y: 100, a0: -2.4, a1: -0.4, r: 16 }], [6.6, 'spark', { x: 218, y: 90 }], [7.2, 'spark', { x: 206, y: 94 }], [6.9, 'mark', { x: 56, y: 80 }, 0.8], [3.0, 'sfx', 'feuer'], [7.0, 'shake']],
  front: function (fb, t) { if (t > 6.2 && t < 9.2) { const x = t < 7 ? 52 : 52 + (t - 7) * 45; fb.rect(Math.round(x), 96, 6, 4, FS.F.w3); fb.px(Math.round(x) + 5, 96, FS.F.o4); } if (t > 10.5) { fb.rect(150, 96, 6, 4, FS.F.w3); fb.rect(150, 99, 3, 1, FS.F.k2); } },
  end: function (G) { G.flags['a4.kampf'] = true; G.wahl4 = 'zeugen'; }
});
FS.fight('k3b', {
  dur: 14, music: 'kampf', bg: k3paint, mask: maskSplit, lut: NIGHTL,
  actors: {
    r: { cast: 'ren', x: 150, y: 128, d: 'L', keys: [K(0, 'run', 150, 'L'), K(1.4, 'reachHigh', 70, 'L', { run: true }), K(2.6, 'reachHigh', 70, 'L'), K(3.0, 'guard', 74, 'R'), K(3.6, 'parry', 80, 'R'), K(4.2, 'strike', 100, 'R', { ease: 'in' }), K(5.0, 'guard', 92, 'R'), K(6.0, 'sideParry', 90, 'R'), K(6.6, 'lowCut', 110, 'R', { ease: 'in' }), K(7.4, 'run', 150, 'R', { run: true }), K(8.4, 'stand', 152, 'R'), K(14, 'stand', 152, 'R')] },
    w1: { cast: 'wache', x: 140, y: 128, d: 'L', keys: [K(0, 'stand', 160, 'L'), K(2.4, 'run', 120, 'L', { run: true }), K(3.6, 'strike', 100, 'L'), K(4.4, 'stagger', 116, 'L'), K(5.6, 'guard', 114, 'L'), K(6.0, 'strike', 104, 'L'), K(6.8, 'lyingOpen', 128, 'L'), K(14, 'lyingOpen', 128, 'L')] },
    a: { cast: 'ayame', x: 236, y: 128, d: 'L', keys: [K(0, 'guard', 236, 'L'), K(1.5, 'parry', 228, 'L'), K(2.2, 'strike', 210, 'L', { ease: 'in' }), K(3.0, 'guard', 222, 'L'), K(4.6, 'sideParry', 232, 'L'), K(5.2, 'stagger', 244, 'L'), K(5.8, 'kneelHurt', 246, 'L'), K(8.0, 'kneelHurt', 246, 'L'), K(9.0, 'stand', 240, 'L'), K(14, FS.P({ aF: [0.9, 1.9], aB: [0.2, 0.2], head: 0.2 }), 240, 'L')] },
    w2: { cast: 'wache', x: 168, y: 128, d: 'R', keys: [K(0, 'run', 168, 'R'), K(1.5, 'strike', 214, 'R', { run: true }), K(2.3, 'stagger', 198, 'R'), K(3.0, 'lyingOpen', 190, 'R'), K(14, 'lyingOpen', 190, 'R')] },
    w3: { cast: 'wache', x: 164, y: 124, d: 'R', keys: [K(0, 'stand', 150, 'R'), K(3.6, 'run', 180, 'R'), K(4.5, 'strike', 226, 'R', { run: true }), K(5.4, 'guard', 232, 'R'), K(6.6, 'run', 300, 'R', { run: true }), K(7.4, 'push', 304, 'L'), K(8.6, 'run', 340, 'R', { run: true }), K(14, 'run', 360, 'R')] },
    b: { cast: 'bunzo', x: 304, y: 126, d: 'L', keys: [K(0, 'arms', 304, 'L'), K(7.2, 'arms', 304, 'L'), K(7.6, 'stagger', 310, 'R'), K(8.6, 'run', 350, 'R', { run: true }), K(14, 'run', 370, 'R')] },
    k: { cast: 'kotaro', x: 286, y: 130, d: 'L', keys: [K(0, 'crouch', 286, 'L'), K(7.4, 'run', 270, 'L'), K(8.4, 'crouch', 262, 'L'), K(14, 'crouch', 262, 'L')] }
  },
  fx: [[1.5, 'spark', { x: 212, y: 90 }], [2.2, 'slash', { x: 205, y: 96, a0: -2.8, a1: -0.8, r: 16 }], [3.6, 'spark', { x: 92, y: 90 }], [4.2, 'slash', { x: 104, y: 92, a0: -0.4, a1: 1.2, r: 16 }], [4.6, 'spark', { x: 230, y: 90 }], [5.2, 'blood', { x: 236, y: 94, dx: 1 }, 0.4], [5.2, 'mark', { x: 246, y: 78 }, 0.8], [6.0, 'spark', { x: 98, y: 90 }], [6.6, 'slash', { x: 110, y: 100, a0: -0.6, a1: 1.0, r: 16 }], [7.6, 'mark', { x: 306, y: 78 }, 1.0], [3.0, 'sfx', 'feuer']],
  front: function (fb, t) { if (t > 2.6) { const x = t < 7.4 ? 74 : Math.min(150, 74 + (t - 7.4) * 76); fb.rect(Math.round(x), 92, 7, 4, FS.F.w3); fb.px(Math.round(x) + 2, 94, FS.F.r3); } },
  end: function (G) { G.flags['a4.kampf'] = true; G.wahl4 = 'urkunde'; }
});
})(FS);
