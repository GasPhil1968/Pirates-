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
})(FS);
