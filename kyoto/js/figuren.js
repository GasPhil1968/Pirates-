/* figuren.js — Figuren aus Maßen und Posen. Köpfe als Pixelvorlagen (Gesicht + Haartracht), Körper aus Polygonen,
   Arme und Beine per Zwei-Knochen-IK. Seitenansicht schaut nach rechts (links wird gespiegelt), dazu Front und Rücken.
   Ursprung jedes Bildes: die Füße bei (OX, OY). Ergebnis wird gecacht. */
(function (K) {
'use strict';
const BW = 64, BH = 92, OX = 32, OY = 88;
K.FIG = { w: BW, h: BH, ox: OX, oy: OY };

// ------------------------------------------------------------ Gesichter (11 breit, Zeile 0 = Stirn, Zeile 9 = Hals)
const GESICHT = {
  f: ['...sssss...', '..sssssss..', '..sssssss..', '..sbbsbbs..', '..sessses..', '..sssnsss..', '..SsssssS..', '...SsmsS...', '....SSS....', '....sSs....'],
  s: ['...ssss....', '..ssssss...', '..sssssss..', '..sssssbs..', '..ssSsses..', '..ssSsssss.', '..Ssssssn..', '...Ssssm...', '....SSSS...', '....sSs....'],
  b: ['...sssss...', '..sssssss..', '..sssssss..', '..sssssss..', '.SsssssssS.', '..sssssss..', '..SsssssS..', '...SsssS...', '....SSS....', '....sSs....']
};
// Haartrachten: [Startzeile relativ zur Stirn, Zeilen...] je Ansicht
const HAAR = {
  chasen: {
    f: [-4, '....hh.....', '...hHhh....', '..hhhhhhh..', '.hhhHhhhhh.', '.hhhhhhhhh.', '.hh.....hh.', '.h.......h.', '.h.......h.'],
    s: [-4, '.hh........', 'hhHh.......', '.hhhhhh....', '.hhhhhhh...', '.hhhhhhhh..', '.hhhh......', '.hhhh......', '.hhh.......', '..hh.......', '..h........'],
    b: [-4, '....hh.....', '...hHhh....', '..hhhhhhh..', '.hhhhhhhhh.', '.hhhhHhhhh.', '.hhhhhhhhh.', '.hhhhhhhhh.', '.hhhhhhhhh.', '.hhhhhhhhh.', '..hhhhhhh..', '...hhhhh...']
  },
  sakayaki: {
    f: [-3, '.....h.....', '...pphpp...', '..ppphppp..', '.hppppppph.', '.hh.....hh.', '.h.......h.', '.h.......h.'],
    s: [-3, '....hhhh...', '..hpppppp..', '.hhppppppp.', '.hhhh......', '.hhhh......', '.hhh.......', '..hh.......'],
    b: [-3, '....hhh....', '...phhhp...', '..pphhhpp..', '.hhhhhhhhh.', '.hhhhhhhhh.', '.hhhhhhhhh.', '.hhhhhhhhh.', '..hhhhhhh..', '...hhhhh...']
  },
  eboshi: {
    f: [-8, '....kk.....', '...kkkk....', '...kKkk....', '...kKkkk...', '..kkKkkk...', '..kkkkkkk..', '..kkkkkkk..', '.hkkkkkkkh.', '.hhkkkkkhh.', '.h.......h.', '.h.......h.'],
    s: [-8, '..kk.......', '..kkk......', '..kKkk.....', '...kKkk....', '...kkKkk...', '..kkkkkkk..', '..kkkkkkkk.', '.hkkkkkkk..', '.hhh.......', '.hhh.......', '.hh........'],
    b: [-8, '....kk.....', '...kkkk....', '...kkkk....', '...kkkkk...', '..kkkkkk...', '..kkkkkkk..', '..kkkkkkk..', '.hkkkkkkkh.', '.hhhhhhhhh.', '.hhhhhhhhh.', '.hhhhhhhhh.', '..hhhhhhh..', '...hhhhh...']
  },
  kahl: {
    f: [-2, '...ppppp...', '..ppppppp..', '.ppppppppp.', '...........', '...........', '...........', '.S.......S.'],
    s: [-2, '..pppp.....', '.pppppp....', '.ppppp.....', '.pp........', '.pp........', '.pp........', '..p........'],
    b: [-2, '...ppppp...', '..ppppppp..', '.ppppppppp.', '.ppppppppp.', '.ppppppppp.', '.ppppppppp.', '.ppppppppp.', '.ppppppppp.', '..ppppppp..']
  },
  frau: {
    f: [-3, '...hhhhh...', '..hhhhhhh..', '.hhhhHhhhh.', '.hhh...hhh.', '.hh.....hh.', '.h.......h.', '.h.......h.', '.h.......h.', '.h.......h.', '.hh.....hh.', '..h.....h..'],
    s: [-3, '..hhhh.....', '.hhhhhh....', '.hhhhHhh...', '.hhhhhhh...', '.hhhhh.....', '.hhhh......', '.hhh.......', '.hhh.......', '.hhh.......', '.hh........', '.hh........', '.hh........'],
    b: [-3, '...hhhhh...', '..hhhhhhh..', '.hhhhHhhhh.', '.hhhhhhhhh.', '.hhhhhhhhh.', '.hhhhhhhhh.', '.hhhhhhhhh.', '.hhhhhhhhh.', '.hhhhhhhhh.', '..hhhhhhh..', '...hhhhh...', '....hhh....']
  },
  tuch: {
    f: [-3, '...kkkkk...', '..kkkkkkk..', '.kkKkkkkkk.', '.kkkkkkkkk.', '.kh.....hk.', '.h.......h.', '..h.....h..'],
    s: [-3, '..kkkk.....', '.kkkkkkk...', '.kkKkkkkk..', '.kkkkkkkk..', 'kkhhh......', '.hhh.......', '.hh........'],
    b: [-3, '...kkkkk...', '..kkkkkkk..', '.kkkkkkkkk.', '.kkkkkkkkk.', '.kkkKKkkkk.', '.hhhKKhhhh.', '.hhhhhhhhh.', '..hhhhhhh..', '...hhhhh...']
  },
  chiyo: {
    f: [-3, '...hhhhh...', '..hhhhhhh..', '.kkkkkkkkk.', '.hhh...hhh.', '.hh.....hh.', '.h.......h.'],
    s: [-3, '..hhhh.....', '.hhhhhhh...', 'kkkkkkkkk..', 'hhhhhhhh...', 'hhhhh......', 'hhhh.......', '.hhh.......', '..hh.......'],
    b: [-3, '...hhhhh...', '..hhhhhhh..', '.kkkkkkkkk.', '.hhhhhhhhh.', '.hhhhhhhhh.', '.hhhhhhhhh.', '..hhhhhhh..', '...hhhhh...', '....hhh....']
  },
  witwe: {
    f: [-3, '...hhhhh...', '..hhhhhhh..', '.hhhhhhhhh.', '.hhh...hhh.', '.hh.....hh.', '.h.......h.', '.h.......h.', '.h.......h.', '.hh.....hh.'],
    s: [-3, '..hhhh.....', '.hhhhhh....', '.hhhhhhh...', '.hhhhhhh...', '.hhhhh.....', '.hhhh......', '.hhh.......', '.hhh.......', '.hhh.......'],
    b: [-3, '...hhhhh...', '..hhhhhhh..', '.hhhhhhhhh.', '.hhhhhhhhh.', '.hhhhhhhhh.', '.hhhhhhhhh.', '.hhhhhhhhh.', '.hhhhhhhhh.', '.hhhhhhhhh.']
  },
  junge: {
    f: [-3, '.....h.....', '...ppHpp...', '..hhhhhhh..', '.hhhhhhhhh.', '.h..hhh..h.', '.h.......h.'],
    s: [-3, '....h......', '..ppppp....', '.hhhhhhhh..', '.hhhhhhhhh.', '.hhh...hh..', '.hh........', '.hh........'],
    b: [-3, '.....h.....', '...ppHpp...', '..hhhhhhh..', '.hhhhhhhhh.', '.hhhhhhhhh.', '.hhhhhhhhh.', '..hhhhhhh..', '...hhhhh...']
  },
  zottel: {
    f: [-4, '..h.h.hh...', '.hhhhhhhh..', 'hhhhHhhhhh.', 'hhhhhhhhhhh', '.hhhhhhhhh.', 'hh.......hh', '.h.......h.', 'h.........h'],
    s: [-4, '.h.h.h.....', 'hhhhhhh....', 'hhhhHhhh...', 'hhhhhhhhh..', 'hhhhhhhhhh.', 'hhhhh......', 'hhhh.......', 'hhh........', '.hh........'],
    b: [-4, '..h.h.hh...', '.hhhhhhhh..', 'hhhhhhhhhh.', 'hhhhhhhhhhh', 'hhhhhhhhhhh', 'hhhhhhhhhhh', '.hhhhhhhhh.', '.hhhhhhhhh.', '..hhhhhhh..', '...hh.hh...']
  },
  traeger: {
    f: [-3, '...hhhhh...', '..hhhhhhh..', '.hhhhhhhhh.', '.kkkkkkkkk.', '.h.......h.'],
    s: [-3, '..hhhh.....', '.hhhhhhh...', '.hhhhhhhh..', 'kkkkkkkkk..', 'khhhh......', '.hhh.......'],
    b: [-3, '...hhhhh...', '..hhhhhhh..', '.hhhhhhhhh.', '.kkkkkkkkk.', '.hhhhKhhhh.', '.hhhhhhhhh.', '..hhhhhhh..', '...hhhhh...']
  },
  vermummt: {
    f: [-3, '...kkkkk...', '..kkkkkkk..', '.kkkkkkkkk.', '.kkkkkkkkk.', '.kkkkkkkkk.', '.kkkkkkkkk.', '.kk.....kk.', '.kk.....kk.', '.kkkkkkkkk.', '.kkkkkkkkk.', '..kkkkkkk..', '...kkkkk...', '....kkk....'],
    s: [-3, '..kkkk.....', '.kkkkkkk...', '.kkkkkkkk..', '.kkkkkkkkk.', 'kkkkkkkkk..', '.kkkkkkkkk.', '.kkkkkk....', '.kkkkkk....', '.kkkkkkkkkk', '.kkkkkkkkk.', '..kkkkkkk..', '...kkkkk...', '....kkkk...'],
    b: [-3, '...kkkkk...', '..kkkkkkk..', '.kkkkkkkkk.', '.kkkkkkkkk.', '.kkkkKkkkk.', '.kkkkKkkkk.', '.kkkkkkkkk.', '.kkkkkkkkk.', '.kkkkkkkkk.', '.kkkkkkkkk.', '..kkkkkkk..', '...kkkkk...', '....kkk....']
  },
  kasa: {
    f: [-6, '.....k.....', '....kkk....', '...kkKkk...', '..kkkkkkk..', '.kkkkKkkkk.', 'kkkkkkkkkkk', 'KKKKKKKKKKK', '.h.......h.'],
    s: [-6, '....k......', '...kkk.....', '..kkKkk....', '.kkkkkkk...', 'kkkkkKkkkk.', 'kkkkkkkkkkk', 'KKKKKKKKKKK', '.hhh.......'],
    b: [-6, '.....k.....', '....kkk....', '...kkkkk...', '..kkkkkkk..', '.kkkkkkkkk.', 'kkkkkkkkkkk', 'KKKKKKKKKKK', '.hhhhhhhhh.', '..hhhhhhh..']
  }
};
K.HAAR = HAAR;

function kopf(g, sp, ansicht, x, y, mund, augenZu) {
  // x,y: linke obere Ecke der Stirnzeile
  const v = ansicht === 'r' ? 's' : ansicht;
  const haut = sp.haut || 's3', schatten = K.stufe(haut, -1), dunkel = K.stufe(haut, -2);
  const haar = sp.haar || 'i1', hh = K.stufe(haar, 2), kap = sp.kappe || 'i1', kapH = K.stufe(kap, 2);
  const pate = sp.glatze || K.stufe(haut, 1);
  const G = GESICHT[v];
  for (let j = 0; j < G.length; j++) for (let i = 0; i < 11; i++) {
    const ch = G[j][i]; if (ch === '.') continue;
    let c = haut;
    if (ch === 'S') c = schatten; else if (ch === 'e') c = augenZu ? schatten : 'i0'; else if (ch === 'b') c = sp.braue || K.stufe(haar, 0);
    else if (ch === 'n') c = schatten; else if (ch === 'm') c = mund ? 'r1' : dunkel;
    g.px(x + i, y + j, c);
  }
  if (sp.alt && v !== 'b') { g.px(x + (v === 'f' ? 2 : 5), y + 6, schatten); if (v === 'f') g.px(x + 8, y + 6, schatten); }
  if (sp.bart && v !== 'b') { const bc = K.stufe(haut, -2); if (v === 'f') { [[2, 6], [8, 6], [3, 7], [7, 7], [4, 8], [6, 8]].forEach(function (p) { g.px(x + p[0], y + p[1], bc); }); } else { [[4, 6], [5, 7], [6, 8], [5, 8]].forEach(function (p) { g.px(x + p[0], y + p[1], bc); }); } }
  const stile = [sp.frisur || 'chasen'];
  if (sp.hut) stile.push(sp.hut);
  stile.forEach(function (st) {
    const H = HAAR[st]; if (!H) return; const T = H[v]; const top = T[0];
    for (let j = 1; j < T.length; j++) for (let i = 0; i < 11; i++) {
      const ch = T[j][i]; if (ch === '.') continue;
      let c = null;
      if (ch === 'h') c = haar; else if (ch === 'H') c = hh; else if (ch === 'p') c = pate; else if (ch === 'S') c = schatten;
      else if (ch === 'k') c = (st === 'kasa' ? (sp.kasaFarbe || 'c4') : kap); else if (ch === 'K') c = (st === 'kasa' ? K.stufe(sp.kasaFarbe || 'c4', -1) : kapH);
      g.px(x + i, y + top + j - 1, c);
    }
  });
}

// ------------------------------------------------------------ Zwei-Knochen-IK
function ik(ax, ay, bx, by, l1, l2, beuge) {
  let dx = bx - ax, dy = by - ay, d = Math.hypot(dx, dy); const max = l1 + l2 - 0.01;
  if (d > max) { bx = ax + dx / d * max; by = ay + dy / d * max; dx = bx - ax; dy = by - ay; d = max; }
  const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
  const mx = ax + dx * a / d, my = ay + dy * a / d;
  return [mx - dy / d * h * beuge, my + dx / d * h * beuge, bx, by];
}

// ------------------------------------------------------------ Posen (Seitenansicht, nach rechts)
// Ergebnis: Hüfte, Füße (nah/fern), Hände (nah/fern), Neigung, Absenkung, Waffe
function pose(sp, name, fr) {
  const H = 56 * (sp.gross || 1);
  const P = { H: H, lean: (sp.alt ? 1.5 : 0), drop: 0, kopfX: 0, mund: 0, waffe: null, augenZu: !!sp.blind,
    fn: [2, 0], ff: [-2, 0], hn: null, hf: null, armBeuge: 1 };
  const L = H * 0.48;
  const shY = -H * 0.79;
  P.shY = shY;
  // Standard: Hände locker; „stehen“ atmet (Bildfolge 0–3), „_zu“ = Augen zu (Blinzeln)
  if (name.slice(-3) === '_zu') { name = name.slice(0, -3); P.augenZu = true; }
  if (name === 'stehen' && fr % 4 === 2) P.drop = 1;
  if (name === 'stehen' && fr % 8 === 5) P.kopfX = 1;
  P.hn = [3, shY + 17]; P.hf = [-1, shY + 16];
  if (name === 'gehen') {
    const ph = (fr % 8) / 8 * Math.PI * 2, s = Math.sin(ph), c = Math.cos(ph);
    P.fn = [s * 6, c > 0 ? -Math.round(c * 2.5) : 0];
    P.ff = [-s * 6, c < 0 ? -Math.round(-c * 2.5) : 0];
    P.drop = Math.abs(s) > 0.7 ? 0 : 1;
    P.hn = [2 - s * 4, shY + 16]; P.hf = [s * 4 - 1, shY + 16];
  } else if (name === 'reden') {
    P.mund = fr % 2; P.hn = [5 + (fr % 4 === 1 ? 1 : 0), shY + 12 - (fr % 4 === 1 ? 1 : 0)];
  } else if (name === 'zeigen') {
    P.hn = [13, shY + 4]; P.mund = fr % 2;
  } else if (name === 'greifen') {
    P.hn = [12, shY + 14 + (fr % 2)]; P.lean += 2;
  } else if (name === 'buecken') {
    P.drop = 9; P.lean = 7; P.fn = [5, 0]; P.ff = [-4, 0]; P.hn = [13, -10]; P.hf = [9, -11];
  } else if (name === 'knien') {
    P.drop = 15; P.lean = 3; P.fn = [5, 0]; P.ff = [-7, 0]; P.knieBoden = true; P.hn = [9, shY + 30]; P.hf = [6, shY + 30];
  } else if (name === 'sitzen') { // Fersensitz
    P.drop = 20; P.lean = 1; P.fn = [3, 0]; P.ff = [-4, 0]; P.seiza = true; P.hn = [6, shY + 34]; P.hf = [3, shY + 34]; P.mund = fr % 2;
  } else if (name === 'verbeugen') {
    P.lean = 9; P.drop = 1; P.hn = [6, shY + 20]; P.hf = [4, shY + 20];
  } else if (name === 'staunen') {
    P.lean = -1; P.hn = [6, shY + 6]; P.hf = [3, shY + 8];
  } else if (name === 'denken') {
    P.hn = [6, shY + 3]; P.hf = [2, shY + 12]; P.lean = 1;
  } else if (name === 'tragen') { // Stange auf der Schulter
    const ph = (fr % 8) / 8 * Math.PI * 2, s = Math.sin(ph), c = Math.cos(ph);
    P.fn = [s * 5, c > 0 ? -Math.round(c * 2) : 0]; P.ff = [-s * 5, c < 0 ? -Math.round(-c * 2) : 0];
    P.hn = [6, shY - 1]; P.hf = [-4, shY - 1]; P.lean = 2;
  }
  // Kampfposen
  else if (name === 'k_stand') { P.fn = [7, 0]; P.ff = [-6, 0]; P.drop = 3; P.hn = [8, shY + 11]; P.hf = [6, shY + 12]; P.waffe = sp.waffe || 'saya'; P.wWinkel = -0.9; }
  else if (name === 'k_hoch') { P.fn = [8, 0]; P.ff = [-6, 0]; P.drop = 3; P.hn = [3, shY - 6]; P.hf = [1, shY - 5]; P.waffe = sp.waffe || 'saya'; P.wWinkel = -2.3; P.lean = -1; }
  else if (name === 'k_schlag') { P.fn = [11, 0]; P.ff = [-7, 0]; P.drop = 5; P.hn = [13, shY + 9]; P.hf = [11, shY + 10]; P.waffe = sp.waffe || 'saya'; P.wWinkel = 0.25; P.lean = 5; }
  else if (name === 'k_stoss') { P.fn = [12, 0]; P.ff = [-8, 0]; P.drop = 6; P.hn = [15, shY + 12]; P.hf = [12, shY + 13]; P.waffe = sp.waffe || 'tanto'; P.wWinkel = 0.05; P.lean = 6; }
  else if (name === 'k_parade') { P.fn = [5, 0]; P.ff = [-8, 0]; P.drop = 4; P.hn = [7, shY + 2]; P.hf = [4, shY + 4]; P.waffe = sp.waffe || 'saya'; P.wWinkel = -1.75; P.lean = -2; }
  else if (name === 'k_taumel') { P.fn = [-3, 0]; P.ff = [-10, -1]; P.drop = 2; P.hn = [-4, shY + 6]; P.hf = [6, shY + 4]; P.lean = -6; P.mund = 1; }
  else if (name === 'k_fall') { P.fn = [6, 0]; P.ff = [-6, 0]; P.drop = 16; P.lean = -4; P.knieBoden = true; P.hn = [-6, shY + 34]; P.hf = [8, shY + 30]; }
  else if (name === 'k_ziehen') { P.fn = [6, 0]; P.ff = [-5, 0]; P.drop = 2; P.hn = [6, shY + 20]; P.hf = [4, shY + 22]; P.lean = 2; P.waffe = 'griff'; }
  else if (name === 'k_abwehr') { P.fn = [3, 0]; P.ff = [-7, 0]; P.drop = 2; P.hn = [10, shY + 6]; P.hf = [8, shY + 3]; P.lean = -3; }
  else if (name === 'k_fangen') { P.fn = [8, 0]; P.ff = [-6, 0]; P.drop = 6; P.hn = [12, shY + 14]; P.hf = [10, shY + 15]; P.lean = 4; }
  // erweiterte Kampfposen (werden in den Kampfszenen ineinander überblendet)
  else if (name === 'k_bereit') { P.fn = [8, 0]; P.ff = [-8, 0]; P.drop = 6; P.lean = 3; P.hn = [5, shY + 19]; P.hf = [2, shY + 19]; P.waffe = 'griff'; }
  else if (name === 'k_iai') { P.fn = [14, 0]; P.ff = [-10, 0]; P.drop = 8; P.lean = 6; P.hn = [17, shY + 11]; P.hf = [5, shY + 19]; P.waffe = sp.waffe || 'saya'; P.wWinkel = -0.08; }
  else if (name === 'k_ausfall') { P.fn = [17, 0]; P.ff = [-11, 0]; P.drop = 10; P.lean = 9; P.hn = [19, shY + 14]; P.hf = [16, shY + 15]; P.waffe = sp.waffe || 'saya'; P.wWinkel = 0.02; }
  else if (name === 'k_schlagTief') { P.fn = [11, 0]; P.ff = [-8, 0]; P.drop = 8; P.lean = 7; P.hn = [12, shY + 17]; P.hf = [10, shY + 18]; P.waffe = sp.waffe || 'saya'; P.wWinkel = 0.95; }
  else if (name === 'k_rueckhand') { P.fn = [4, 0]; P.ff = [-9, 0]; P.drop = 3; P.lean = -2; P.hn = [-5, shY + 7]; P.hf = [-3, shY + 9]; P.waffe = sp.waffe || 'saya'; P.wWinkel = -2.7; }
  else if (name === 'k_ducken') { P.fn = [8, 0]; P.ff = [-7, 0]; P.drop = 15; P.lean = 10; P.hn = [9, shY + 27]; P.hf = [5, shY + 25]; P.waffe = sp.waffe || 'saya'; P.wWinkel = -0.35; }
  else if (name === 'k_sprung') { P.fn = [6, -8]; P.ff = [-5, -11]; P.drop = 7; P.lean = 3; P.hn = [7, shY + 5]; P.hf = [2, shY + 3]; P.waffe = sp.waffe || null; P.wWinkel = -1.3; }
  else if (name === 'k_tritt') { P.fn = [15, -15]; P.ff = [-3, 0]; P.drop = 1; P.lean = -5; P.hn = [-3, shY + 9]; P.hf = [5, shY + 5]; }
  else if (name === 'k_fegen') { P.fn = [17, -1]; P.ff = [-4, 0]; P.drop = 15; P.lean = -3; P.hn = [-7, shY + 24]; P.hf = [4, shY + 22]; }
  else if (name === 'k_blockHoch') { P.fn = [6, 0]; P.ff = [-7, 0]; P.drop = 5; P.lean = -1; P.hn = [5, shY - 5]; P.hf = [9, shY - 6]; P.waffe = sp.waffe || 'saya'; P.wWinkel = -0.12; }
  else if (name === 'k_getroffen') { P.fn = [2, 0]; P.ff = [-6, 0]; P.drop = 5; P.lean = 11; P.hn = [6, shY + 22]; P.hf = [3, shY + 20]; P.mund = 1; }
  else if (name === 'k_knie') { P.fn = [6, 0]; P.ff = [-6, 0]; P.drop = 16; P.lean = 6; P.knieBoden = true; P.hn = [12, -2]; P.hf = [8, -2]; P.mund = 1; }
  else if (name === 'k_fertig') { P.fn = [5, 0]; P.ff = [-6, 0]; P.drop = 2; P.lean = 0; P.hn = [8, shY + 18]; P.hf = [6, shY + 18]; P.waffe = sp.waffe || 'saya'; P.wWinkel = 2.5; }
  else if (name === 'k_laufen') {
    const ph = (fr % 8) / 8 * Math.PI * 2, s = Math.sin(ph), c = Math.cos(ph);
    P.fn = [s * 10, c > 0 ? -Math.round(c * 5) : 0]; P.ff = [-s * 10, c < 0 ? -Math.round(-c * 5) : 0];
    P.drop = 2 + Math.round(Math.abs(c) * 1.5); P.lean = 5; P.hn = [4 - s * 7, shY + 13]; P.hf = [s * 7 + 1, shY + 13];
  }
  else if (name === 'k_seppuku') { P.drop = 20; P.lean = 6; P.fn = [3, 0]; P.ff = [-4, 0]; P.seiza = true; P.hn = [5, shY + 30]; P.hf = [3, shY + 31]; P.waffe = 'tanto'; P.wWinkel = 2.9; P.augenZu = true; }
  else if (name === 'k_tot') { P.drop = 22; P.lean = 15; P.fn = [3, 0]; P.ff = [-4, 0]; P.seiza = true; P.hn = [14, -2]; P.hf = [10, -2]; P.augenZu = true; }
  else if (name === 'k_chiburi') { P.fn = [6, 0]; P.ff = [-7, 0]; P.drop = 4; P.lean = 2; P.hn = [12, shY + 14]; P.hf = [4, shY + 18]; P.waffe = sp.waffe || 'katana'; P.wWinkel = 0.75; }
  else if (name === 'k_werfen') { P.fn = [9, 0]; P.ff = [-7, 0]; P.drop = 4; P.lean = 5; P.hn = [15, shY + 6]; P.hf = [-4, shY + 12]; }
  else if (name === 'k_atmen') { const b = Math.sin(fr * 0.8); P.fn = [7, 0]; P.ff = [-6, 0]; P.drop = 3 + b * 0.6; P.hn = [8, shY + 11 + b * 0.5]; P.hf = [6, shY + 12 + b * 0.5]; P.waffe = sp.waffe || 'saya'; P.wWinkel = -0.9; }
  return P;
}

// ------------------------------------------------------------ Zeichnen: Seitenansicht
function dick(g, pts, d, c) { for (let i = 0; i + 1 < pts.length; i++) g.line(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], c, d); }

function seite(g, sp, P) {
  const H = P.H, b = sp.breite || 1, drop = P.drop, lean = P.lean;
  const hipY = -H * 0.48 + drop, waistY = -H * 0.55 + drop, shY = P.shY + drop, neckY = shY - 1;
  const legL = H * 0.48, armL = H * 0.15;
  const robe = sp.kleid || 'lang', rc = sp.farbe || 'n3', rs = K.stufe(rc, -1), rh = K.stufe(rc, 1);
  const haut = sp.haut || 's3';
  const bein = sp.bein || haut, beinS = K.stufe(bein, -1);
  const kragen = sp.kragen || 'g6';
  const sx = lean * 0.9 + 0.5, sy = shY + 2;
  // Füße / Beine
  function beinZeichnen(fuss, c, hip) {
    let pts;
    if (P.seiza) { pts = [[hip[0], hip[1]], [hip[0] + 7, hip[1] + 1], [hip[0] + 6, -1], [hip[0] - 3, -1]]; dick(g, pts, 3, c); return; }
    if (P.knieBoden) { const kx = fuss[0] + 1; pts = [[hip[0], hip[1]], [kx + 6, -2], [fuss[0] - 6, -1]]; dick(g, pts, 3, c); return; }
    const k = ik(hip[0], hip[1], fuss[0], fuss[1] - 1, legL / 2, legL / 2, -1);
    dick(g, [[hip[0], hip[1]], [k[0], k[1]], [k[2], k[3]]], 3, c);
    // Fuß mit Sandale
    const fx = Math.round(k[2]), fy = Math.round(k[3]) + 1;
    const schuh = sp.schuh || 'waraji';
    g.rect(fx - 1, fy - 1, 4, 2, schuh === 'tabi' ? 'g5' : haut);
    if (schuh !== 'barfuss') g.rect(fx - 2, fy + 1, 6, 1, schuh === 'geta' ? 'w3' : 'c4');
    if (schuh === 'geta') g.rect(fx - 1, fy + 2, 4, 1, 'w2');
  }
  const hipN = [1 + lean * 0.3, hipY], hipF = [-1 + lean * 0.3, hipY];
  // ferner Arm
  function arm(hand, c, cs, nah) {
    const e = ik(sx, sy, hand[0], hand[1], armL, armL, 1);
    const ex = e[0], ey = e[1], wx = e[2], wy = e[3];
    const sleeve = sp.aermel || (robe === 'koromo' ? 7 : 4);
    // Ärmeltasche
    if (sleeve > 3) g.poly([[ex - 1, ey], [wx - 1, wy - 1], [wx, wy + sleeve - 2], [ex - 2, ey + sleeve]], cs);
    dick(g, [[sx, sy], [ex, ey], [wx, wy]], 4, c);
    if (nah) g.line(sx + 1, sy - 1, ex + 1, ey - 1, rh);
    g.rect(Math.round(wx) + (wx >= ex ? 1 : -2), Math.round(wy) - 1, 2, 3, haut);
    return [wx, wy, ex, ey];
  }
  // Waffe in der Hand
  function waffe(hand) {
    if (!P.waffe || P.waffe === 'griff') return;
    const a = P.wWinkel || 0, x0 = hand[0] + 1, y0 = hand[1];
    const len = P.waffe === 'tanto' ? 9 : P.waffe === 'stock' ? 22 : 20;
    const x1 = x0 + Math.cos(a) * len, y1 = y0 + Math.sin(a) * len;
    const xg = x0 - Math.cos(a) * 4, yg = y0 - Math.sin(a) * 4;
    g.line(xg, yg, x0, y0, P.waffe === 'stock' ? 'w4' : 'i2', 2);
    if (P.waffe === 'katana' || P.waffe === 'tanto') { g.line(x0, y0, x1, y1, 'g5'); g.line(x0 + 1, y0, x1 + 1, y1, 'g3'); g.rect(x0 - 1, y0 - 1, 2, 2, 'y2'); if (sp.blutig) { for (let k = 0.45; k < 1; k += 0.18) g.px(x0 + (x1 - x0) * k, y0 + (y1 - y0) * k, 'v1'); g.px(x1, y1, 'v0'); } }
    else if (P.waffe === 'saya') { g.line(x0, y0, x1, y1, 'i2', 2); g.px(x1, y1, 'y1'); g.rect(x0 - 1, y0 - 1, 2, 2, 'y2'); }
    else if (P.waffe === 'stock') g.line(x0, y0, x1, y1, 'w5', 2);
  }
  const far = arm.bind(null, P.hf, rs, K.stufe(rc, -2), false);
  // Rückenzopf (lange Frauenhaare)
  if (sp.frisur === 'frau') { g.rect(Math.round(lean * 0.7) - 4, neckY - 2, 2, Math.round(-neckY + waistY + 2), sp.haar || 'i1'); g.rect(Math.round(lean * 0.7) - 4, neckY + 3, 2, 1, 'g5'); }
  // Biwa auf dem Rücken
  if (sp.traegt === 'biwa' && !P.seiza) { g.ell(Math.round(lean) - 6, shY + 12, 4, 7, 'c2'); g.ell(Math.round(lean) - 6, shY + 12, 3, 6, 'c3'); g.line(lean - 4, shY + 5, lean - 1, shY - 6, 'w2', 2); }
  if (sp.traegt === 'buendel') { g.rect(Math.round(lean) - 8, shY + 2, 6, 8, sp.buendelFarbe || 'n4'); g.rect(Math.round(lean) - 8, shY + 2, 6, 1, K.stufe(sp.buendelFarbe || 'n4', 1)); g.line(lean - 3, shY + 1, lean + 2, shY + 9, K.stufe(sp.buendelFarbe || 'n4', -1)); }
  const fa = far();
  beinZeichnen(P.ff, beinS, hipF);
  // Rock / Hakama / Kleid
  const fminX = Math.min(P.fn[0], P.ff[0]), fmaxX = Math.max(P.fn[0], P.ff[0]);
  const chestBulge = (sp.bueste || 0);
  if (robe === 'hakama') {
    const hc = sp.hakama || 'g1', hs = K.stufe(hc, -1);
    function hakBein(f, c, hip) {
      let fx = f[0], fy = f[1];
      if (P.knieBoden) { g.poly([[hip[0] - 4 * b, waistY], [hip[0] + 4 * b, waistY], [fx + 8, -1], [fx - 7, -1]], c); return; }
      if (P.seiza) { g.poly([[hip[0] - 4 * b, waistY], [hip[0] + 4 * b, waistY], [hip[0] + 9, -1], [hip[0] - 5, -1]], c); return; }
      g.poly([[hip[0] - 3.8 * b, waistY], [hip[0] + 3.5 * b, waistY], [fx + 4.5, fy - 1], [fx - 4.5, fy - 1]], c);
    }
    hakBein(P.ff, hs, hipF);
    beinZeichnen(P.fn, bein, hipN);
    hakBein(P.fn, hc, hipN);
    g.line(P.fn[0] + 0.5, waistY + 3, P.fn[0] + 1, P.fn[1] - 3, hs);
    g.line(lean * 0.5 + 1.5 * b, waistY + 2, P.fn[0] + 3, P.fn[1] - 3, hs);
  } else {
    beinZeichnen(P.fn, bein, hipN);
  }
  // Oberkörper und Gewand
  const hemY = robe === 'kurz' ? -H * 0.27 + drop * 0.5 : (robe === 'hakama' ? waistY + 2 : -2);
  let hemF = 3.6 * b, hemB = -3.9 * b;
  if (robe === 'lang' || robe === 'koromo') { hemF = Math.max(3.8 * b, fmaxX + 2.5); hemB = Math.min(-4 * b, fminX - 1.5); if (P.seiza) { hemF = 10; hemB = -6; } if (P.knieBoden) { hemF = Math.max(hemF, 10); hemB = Math.min(hemB, -8); } }
  else if (robe === 'kurz') { hemF = Math.max(4.4 * b, fmaxX * 0.5 + 3.5); hemB = Math.min(-4.6 * b, fminX * 0.5 - 3); if (P.knieBoden || P.seiza) { hemF = 9; hemB = -6; } }
  const body = [
    [-3.3 * b + lean, shY], [2.8 * b + lean, shY], [3.4 * b + lean + chestBulge, shY + 5], [3.0 * b + lean * 0.6 + chestBulge * 0.4, shY + 9],
    [3.1 * b + lean * 0.45, waistY], [hemF, hemY], [hemB, hemY], [-3.9 * b + lean * 0.2, waistY], [-3.8 * b + lean * 0.7, shY + 6]
  ];
  g.poly(body, rc);
  // Schatten hinten, Licht vorn
  g.line(-3.6 * b + lean * 0.7, shY + 3, -3.9 * b + lean * 0.2, waistY, rs);
  g.line(hemB, hemY - 1, -3.9 * b + lean * 0.2, waistY + 1, rs);
  g.line(2.9 * b + lean, shY + 1, 3.3 * b + lean + chestBulge, shY + 5, rh);
  // Muster
  if (sp.muster === 'streifen') { for (let x = Math.ceil(hemB); x < hemF; x += 3) g.line(x, Math.max(waistY + 2, hemY - 30), x + (lean * 0.2), hemY - 1, sp.musterFarbe || rs); }
  if (sp.muster === 'punkte') { for (let y = Math.round(shY + 3); y < hemY - 2; y += 4) for (let x = Math.round(hemB + 1); x < hemF - 1; x += 4) g.px(x + ((y >> 2) & 1) * 2, y, sp.musterFarbe || rh); }
  if (sp.muster === 'karo') { for (let y = Math.round(shY + 2); y < hemY - 1; y += 5) g.hl(Math.round(-3 * b), Math.round(2.5 * b + lean * 0.4), y, sp.musterFarbe || rs); }
  if (sp.schuerze) { g.poly([[2 * b + lean * 0.5, waistY + 1], [3.2 * b + lean * 0.45, waistY + 1], [hemF + 0.5, hemY - (robe === 'lang' ? 6 : 1)], [hemF - 5, hemY - (robe === 'lang' ? 6 : 1)]], sp.schuerze); }
  // Kragen
  g.line(lean - 0.5, neckY + 1, 2.6 * b + lean, shY + 7, kragen, 2);
  g.line(lean + 0.5, neckY + 2, 3 * b + lean, shY + 9, rs);
  // Gürtel
  const ob = sp.obi || 'w2';
  g.poly([[-4 * b + lean * 0.25, waistY - 2], [3.2 * b + lean * 0.5 + chestBulge * 0.3, waistY - 2], [3.2 * b + lean * 0.45, waistY + 1], [-4 * b + lean * 0.2, waistY + 1]], ob);
  g.hl(Math.round(-3.6 * b + lean * 0.25), Math.round(3 * b + lean * 0.5), Math.round(waistY - 2), K.stufe(ob, 1));
  // Kataginu / Dōbuku
  if (sp.ueber === 'kataginu') {
    const kc = sp.ueberFarbe || 'n2';
    g.poly([[-6 * b + lean, shY - 1], [4 * b + lean, shY - 1], [3 * b + lean, waistY - 2], [-3.5 * b + lean * 0.3, waistY - 2]], kc);
    g.hl(Math.round(-6 * b + lean), Math.round(4 * b + lean), Math.round(shY - 1), K.stufe(kc, 1));
    if (sp.mon) g.rect(Math.round(-1 * b + lean * 0.7), Math.round(shY + 3), 2, 2, sp.mon);
  } else if (sp.ueber === 'dobuku') {
    const dc = sp.ueberFarbe || 't1';
    g.poly([[-4.2 * b + lean, shY - 0.5], [2.4 * b + lean, shY - 0.5], [2.6 * b + lean * 0.5, waistY], [3.2 * b + lean * 0.3, -H * 0.3 + drop], [-5 * b, -H * 0.28 + drop], [-4.8 * b + lean * 0.4, waistY]], dc);
    g.line(2.4 * b + lean, shY, 3.2 * b + lean * 0.3, -H * 0.3 + drop, K.stufe(dc, 1));
    g.line(-4.6 * b + lean * 0.6, shY + 4, -5 * b, -H * 0.29 + drop, K.stufe(dc, -1));
    g.line(lean + 1, neckY + 1, 2.4 * b + lean, waistY - 4, K.stufe(dc, 1));
  }
  // Schwerter
  const sw = sp.schwerter || 0;
  if (sw > 0 && P.waffe !== 'katana') {
    const wx = 2.2 * b + lean * 0.45, wy = waistY - 1;
    g.line(wx - 13, wy + 6, wx - 1, wy + 0.5, 'i1'); g.line(wx - 13, wy + 7, wx - 1, wy + 1.5, 'i3'); g.px(wx - 13, wy + 7, 'y1');
    if (P.waffe !== 'griff') { g.line(wx, wy, wx + 4, wy - 2, 'g1'); g.line(wx, wy + 1, wx + 4, wy - 1, 'i2'); g.px(wx, wy, 'y2'); g.px(wx, wy + 1, 'y1'); }
    if (sw > 1) { g.line(wx - 8, wy + 2, wx - 1, wy - 1.5, 'i2'); g.line(wx, wy - 2, wx + 3, wy - 3.5, 'g1'); }
  }
  if (sp.messer) g.line(2.2 * b + lean * 0.45, waistY - 1, 5 * b + lean * 0.45, waistY - 3, 'w1', 2);
  // Kopf
  if (!sp.ohneKopf) kopf(g, sp, 's', Math.round(lean + P.kopfX) - 5, Math.round(neckY - 9), P.mund, P.augenZu);
  else { g.rect(Math.round(lean) - 2, Math.round(neckY) - 1, 4, 2, 'v0'); g.rect(Math.round(lean) - 1, Math.round(neckY) - 2, 2, 1, 'v1'); }
  // naher Arm + Dinge in der Hand
  const hand = arm(P.hn, rc, rs, true);
  if (P.waffe === 'griff') { g.line(hand[0], hand[1], hand[0] + 5, hand[1] - 3, 'g1', 2); }
  waffe(hand);
  stueck(g, sp, P, hand, fa);
}

// Dinge in der Hand
function stueck(g, sp, P, hand, fa) {
  const t = sp.haelt; if (!t || P.waffe) return;
  const x = hand[0], y = hand[1];
  if (t === 'besen') { g.line(x - 2, y - 14, x + 4, y + 14, 'w4'); g.poly([[x + 2, y + 12], [x + 7, y + 12], [x + 10, y + 19], [x + 1, y + 19]], 'y2'); g.line(x + 3, y + 14, x + 4, y + 19, 'y1'); g.line(x + 6, y + 14, x + 8, y + 19, 'y1'); }
  else if (t === 'stab') { g.line(x + 1, y - 6, x + 3, -1, 'w5'); }
  else if (t === 'rolle') { g.rect(x, y - 1, 6, 3, 'g6'); g.rect(x + 5, y - 1, 1, 3, 'c3'); }
  else if (t === 'buch') { g.rect(x - 1, y - 3, 6, 5, 'g5'); g.rect(x - 1, y - 3, 6, 1, 'n2'); }
  else if (t === 'stange') { g.line(x - 20, y - 2, x + 18, y - 4, 'w4', 2); g.rect(x - 24, y, 7, 8, 'c3'); g.rect(x + 15, y - 2, 7, 8, 'c3'); g.line(x - 21, y - 2, x - 21, y, 'w2'); g.line(x + 18, y - 4, x + 18, y - 2, 'w2'); }
  else if (t === 'schale') { g.rect(x, y - 3, 4, 4, 'i1'); g.rect(x + 1, y + 1, 2, 1, 'c5'); }
  else if (t === 'faecher') { g.poly([[x, y], [x + 5, y - 5], [x + 7, y - 2]], 'g6'); }
  else if (t === 'laterne') { g.line(x, y, x + 1, y + 3, 'w2'); g.rect(x - 1, y + 3, 5, 6, 'l1'); g.rect(x - 1, y + 3, 5, 1, 'i1'); g.rect(x - 1, y + 8, 5, 1, 'i1'); }
  else if (t === 'tablett') { g.rect(x - 4, y - 1, 10, 2, 'i2'); g.rect(x - 2, y - 4, 4, 3, 'i1'); }
  else if (t === 'kiste') { g.rect(x - 8, y - 6, 12, 8, 'w4'); g.rect(x - 8, y - 6, 12, 1, 'w5'); g.rect(x - 3, y - 6, 2, 8, 'n3'); }
}

// ------------------------------------------------------------ Front- und Rückansicht
function front(g, sp, P, rueck) {
  const H = P.H, b = sp.breite || 1, drop = P.drop;
  const waistY = -H * 0.55 + drop, shY = P.shY + drop, neckY = shY - 1;
  const robe = sp.kleid || 'lang', rc = sp.farbe || 'n3', rs = K.stufe(rc, -1), rh = K.stufe(rc, 1);
  const haut = sp.haut || 's3', bein = sp.bein || haut;
  const step = P.schritt || 0;
  // Füße
  const fyL = step === 1 ? -1 : 0, fyR = step === 3 ? -1 : 0;
  const schuh = sp.schuh || 'waraji';
  [[-3, fyL], [2, fyR]].forEach(function (f) {
    if (robe !== 'lang' && robe !== 'koromo') g.rect(f[0], -H * 0.27 + drop, 2, H * 0.27 + f[1] - 1, robe === 'hakama' ? null : bein);
    g.rect(f[0], f[1] - 2, 2, 2, schuh === 'tabi' ? 'g5' : haut);
    if (schuh !== 'barfuss') g.rect(f[0] - 0.5, f[1], 3, 1, 'c4');
  });
  if (rueck && sp.frisur === 'frau') g.rect(-1, neckY, 3, waistY - neckY + 3, sp.haar || 'i1');
  if (sp.traegt === 'biwa') { if (rueck) { g.ell(0, shY + 13, 5, 8, 'c2'); g.ell(0, shY + 13, 4, 7, 'c3'); g.line(0, shY + 5, 0, shY - 5, 'w2', 2); } else g.line(4, shY - 2, -4, shY + 18, 'c2', 2); }
  // Gewand
  let hemY = robe === 'kurz' ? -H * 0.27 + drop : (robe === 'hakama' ? -1 : -2);
  const hemW = robe === 'kurz' ? 5 * b : 5.2 * b + (step % 2 ? 0.5 : 0);
  if (robe === 'hakama') {
    const hc = sp.hakama || 'g1';
    g.poly([[-4.5 * b, waistY], [4.5 * b, waistY], [6.5 * b, -1 + (step === 3 ? -1 : 0)], [-6.5 * b, -1 + (step === 1 ? -1 : 0)]], hc);
    g.vl(0, Math.round(waistY + 2), -2, K.stufe(hc, -1)); g.vl(-3, Math.round(waistY + 4), -2, K.stufe(hc, -1)); g.vl(3, Math.round(waistY + 4), -2, K.stufe(hc, -1));
  }
  const bottom = robe === 'hakama' ? waistY + 2 : hemY;
  g.poly([[-5 * b, shY], [5 * b, shY], [4.5 * b + (sp.bueste || 0) * 0.3, shY + 7], [4.2 * b, waistY], [hemW, bottom], [-hemW, bottom], [-4.2 * b, waistY], [-4.5 * b - (sp.bueste || 0) * 0.3, shY + 7]], rc);
  g.vl(Math.round(-4.6 * b), Math.round(shY + 2), Math.round(bottom - 1), rs);
  if (sp.muster === 'streifen') for (let x = Math.round(-4 * b); x < 4 * b; x += 3) g.vl(x, Math.round(waistY + 2), Math.round(bottom - 1), sp.musterFarbe || rs);
  if (sp.muster === 'punkte') for (let y = Math.round(shY + 3); y < bottom - 2; y += 4) for (let x = Math.round(-4 * b); x < 4 * b; x += 4) g.px(x + ((y >> 2) & 1) * 2, y, sp.musterFarbe || rh);
  if (sp.muster === 'karo') for (let y = Math.round(shY + 2); y < bottom - 1; y += 5) g.hl(Math.round(-4 * b), Math.round(4 * b), y, sp.musterFarbe || rs);
  if (!rueck) {
    if (sp.bueste) { g.hl(Math.round(-3 * b), -1, Math.round(shY + 7), rs); g.hl(1, Math.round(3 * b), Math.round(shY + 7), rs); }
    if (sp.schuerze) g.poly([[-3.5 * b, waistY + 1], [3.5 * b, waistY + 1], [4 * b, bottom - (robe === 'lang' ? 6 : 1)], [-4 * b, bottom - (robe === 'lang' ? 6 : 1)]], sp.schuerze);
    // Kragen „y“
    g.line(2, neckY + 1, -3.5 * b, waistY - 1, sp.kragen || 'g6', 2);
    g.line(-2, neckY + 1, 0, shY + 5, sp.kragen || 'g6');
    g.line(3, neckY + 2, -3 * b, waistY - 1, rs);
  }
  const ob = sp.obi || 'w2';
  g.rect(Math.round(-4.4 * b), Math.round(waistY - 2), Math.round(8.8 * b) + 1, 3, ob);
  g.hl(Math.round(-4.4 * b), Math.round(4.4 * b), Math.round(waistY - 2), K.stufe(ob, 1));
  if (rueck && (sp.frau || sp.bueste !== undefined) && sp.kleid === 'lang') g.rect(-2, Math.round(waistY - 3), 5, 4, K.stufe(ob, 1));
  if (sp.ueber === 'kataginu') { const kc = sp.ueberFarbe || 'n2'; g.poly([[-7.5 * b, shY - 1], [7.5 * b, shY - 1], [3.5 * b, waistY - 2], [-3.5 * b, waistY - 2]], kc); if (!rueck) { g.line(1, shY, -1.5 * b, waistY - 2, K.stufe(kc, -1)); g.line(-1, shY, 1.5 * b, waistY - 2, K.stufe(kc, -1)); } g.hl(Math.round(-7.5 * b), Math.round(7.5 * b), Math.round(shY - 1), K.stufe(kc, 1)); if (sp.mon) { g.rect(Math.round(-5 * b), Math.round(shY + 2), 2, 2, sp.mon); g.rect(Math.round(4 * b), Math.round(shY + 2), 2, 2, sp.mon); } }
  else if (sp.ueber === 'dobuku') { const dc = sp.ueberFarbe || 't1'; g.poly([[-5.5 * b, shY - 0.5], [5.5 * b, shY - 0.5], [6 * b, -H * 0.28 + drop], [-6 * b, -H * 0.28 + drop]], dc); if (!rueck) { g.poly([[-1.5, shY], [1.5, shY], [2.5 * b, -H * 0.28 + drop], [-2.5 * b, -H * 0.28 + drop]], rc); g.vl(Math.round(-2.5 * b), Math.round(shY + 6), Math.round(-H * 0.28 + drop), K.stufe(dc, 1)); g.vl(Math.round(2.5 * b), Math.round(shY + 6), Math.round(-H * 0.28 + drop), K.stufe(dc, 1)); g.rect(Math.round(-4.2 * b), Math.round(waistY - 2), Math.round(8.4 * b), 3, ob); } }
  // Arme
  const armTief = waistY + 4;
  [-1, 1].forEach(function (s) {
    const x0 = s * 5.2 * b;
    g.poly([[x0 - 1.5, shY], [x0 + 1.5 * s + s * 0.5, shY], [x0 + s * 2.5, armTief + (robe === 'koromo' ? 4 : 2)], [x0 - s * 1.5, armTief + (robe === 'koromo' ? 4 : 2)]], s < 0 ? rs : rc);
    if (!rueck) g.rect(Math.round(x0 + s * 0.5) - 1, Math.round(armTief) + 1, 2, 2, haut);
  });
  // Schwerter (linke Hüfte = vom Betrachter rechts)
  const sw = sp.schwerter || 0;
  if (sw > 0) { const sx = rueck ? -4.6 * b : 4.4 * b; g.line(sx, waistY - 1, sx + (rueck ? -4 : 4), waistY - 3, 'g1'); if (rueck) g.line(sx, waistY, sx + 9, waistY + 6, 'i2'); if (sw > 1) g.line(sx - (rueck ? -1 : 1), waistY - 3, sx + (rueck ? -3 : 3), waistY - 5, 'g1'); }
  if (sp.haelt === 'stab' && !rueck) g.line(6 * b + 1, armTief - 4, 7 * b + 1, -1, 'w5');
  if (sp.haelt === 'besen' && !rueck) { g.line(6 * b, armTief - 10, 8 * b, -4, 'w4'); g.rect(Math.round(7 * b) - 2, -6, 6, 5, 'y2'); }
  if (sp.haelt === 'stange') { g.line(-16, shY - 2, 16, shY - 2, 'w4', 2); g.rect(-19, shY, 6, 8, 'c3'); g.rect(13, shY, 6, 8, 'c3'); }
  // Kopf
  kopf(g, sp, rueck ? 'b' : 'f', -5, Math.round(neckY - 9), P.mund, P.augenZu);
}

// ------------------------------------------------------------ Freie Posen (Kampfszenen): überblendet, ungecacht
K.figurPose = function (sp, name, fr) { return pose(sp, name, fr); };
K.kopfBild = function (sp) { const c = K.leinwand(13, 16), g = K.maler(c); kopf(g, sp, 's', 1, 4, 0, true); K.kontur(c, 'i0'); return c; };
function mix(a, b, t) { if (typeof a === 'number' && typeof b === 'number') return a + (b - a) * t; if (Array.isArray(a) && Array.isArray(b)) return a.map(function (v, i) { return v + (b[i] - v) * t; }); return t < 0.5 ? a : b; }
K.posenMix = function (A, B, t) {
  if (!A) return B; if (t >= 1) return B; const P = {};
  Object.keys(B).forEach(function (k) { P[k] = (k in A) ? mix(A[k], B[k], t) : B[k]; });
  if (A.waffe && B.waffe && A.waffe === B.waffe && typeof A.wWinkel === 'number' && typeof B.wWinkel === 'number') P.wWinkel = A.wWinkel + (B.wWinkel - A.wWinkel) * t;
  P.knieBoden = t < 0.5 ? A.knieBoden : B.knieBoden; P.seiza = t < 0.5 ? A.seiza : B.seiza;
  return P;
};
K.figurFrei = function (puffer, sp, P) {
  const cv = puffer || K.leinwand(BW, BH); const x = cv.getContext('2d'); x.clearRect(0, 0, BW, BH);
  const g = K.maler(cv); g.ox = OX; g.oy = OY; seite(g, sp, P); K.figurShader(cv);
  return cv;
};
// ------------------------------------------------------------ Bild erzeugen (gecacht)
const CACHE = new Map();
K.figurBild = function (sp, name, fr, ansicht, ton) {
  if (ansicht === 'l') ansicht = 'r';
  if (name === 'gehen' || name === 'tragen') fr = fr % 8; else fr = fr % 4;
  const key = sp.id + '|' + name + '|' + fr + '|' + ansicht + '|' + (ton || '');
  let cv = CACHE.get(key); if (cv) return cv;
  if (ton) { const roh = K.figurBild(sp, name, fr, ansicht); cv = K.leinwand(BW, BH); cv.getContext('2d').drawImage(roh, 0, 0); K.toenen(cv, ton === 'nacht' ? 'nachtFigur' : ton); CACHE.set(key, cv); return cv; }
  cv = K.leinwand(BW, BH);
  const g = K.maler(cv); g.ox = OX; g.oy = OY;
  if (ansicht === 'r') {
    seite(g, sp, pose(sp, name, fr));
  } else {
    const P = pose(sp, name === 'gehen' ? 'stehen' : name, fr);
    if (name === 'gehen') { P.schritt = fr % 4; P.drop = (fr % 2) ? 1 : 0; }
    if (name === 'reden') P.mund = fr % 2;
    front(g, sp, P, ansicht === 'b');
  }
  K.figurShader(cv);
  CACHE.set(key, cv);
  return cv;
};
K.figurCacheLeeren = function () { CACHE.clear(); };
// Zeichnen auf eine Szene: x,y = Fußpunkt
K.figurZeichnen = function (ctx, sp, name, fr, ansicht, x, y, alpha, ton) {
  const cv = K.figurBild(sp, name, fr, ansicht, ton);
  if (alpha != null) ctx.globalAlpha = alpha;
  if (ansicht === 'l') { ctx.save(); ctx.translate(Math.round(x) + 1, 0); ctx.scale(-1, 1); ctx.drawImage(cv, -OX, Math.round(y) - OY); ctx.restore(); }
  else ctx.drawImage(cv, Math.round(x) - OX, Math.round(y) - OY);
  if (alpha != null) ctx.globalAlpha = 1;
};
// Schatten unter der Figur: dunkler Kontaktkern an den Füßen und ein weicher Schlagschatten, der dem Licht des Raums folgt
// (draußen bei Tag von links oben – also nach rechts fallend, drinnen kurz und weich, nachts und im Regen kaum).
K.schattenLicht = { dx: 1, len: 1.3, a: 0.24 };
K.figurSchatten = function (ctx, x, y, w) {
  const L = K.schattenLicht, b = (w || 6) + 1, X = Math.round(x), Y = Math.round(y) + 0.5;
  ctx.save();
  // Schlagschatten
  if (L.len > 0.25) {
    const cx = X + L.dx * b * L.len * 0.55, rx = b * (0.9 + L.len * 0.55), ry = 2.2;
    ctx.translate(cx, Y); ctx.scale(1, ry / rx);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx); g.addColorStop(0, 'rgba(10,14,30,' + L.a + ')'); g.addColorStop(0.7, 'rgba(10,14,30,' + (L.a * 0.45) + ')'); g.addColorStop(1, 'rgba(10,14,30,0)');
    ctx.fillStyle = g; ctx.fillRect(-rx, -rx, rx * 2, rx * 2);
    ctx.restore(); ctx.save();
  }
  // Kontaktkern
  const k = ctx.createRadialGradient(0, 0, 0, 0, 0, b * 0.85);
  ctx.translate(X, Y); ctx.scale(1, 0.24);
  k.addColorStop(0, 'rgba(8,9,14,' + Math.min(0.55, L.a + 0.22) + ')'); k.addColorStop(1, 'rgba(8,9,14,0)');
  ctx.fillStyle = k; ctx.fillRect(-b, -b, b * 2, b * 2);
  ctx.restore();
};
})(K);
