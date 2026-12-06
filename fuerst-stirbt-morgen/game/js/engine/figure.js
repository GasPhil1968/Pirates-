/* figure.js — prozedurale Figuren: Skelett aus Posen (Winkel ab „senkrecht nach unten“, vorwärts positiv),
   Gewänder je Figur (Hakama, Kimono, Hose, Robe), Frisuren, Schwert, Seiten-, Front- und Rückansicht.
   Ursprung jeder Figur: Mitte zwischen den Füßen. Seitenansicht blickt nach rechts, links wird gespiegelt. */
(function (FS) {
'use strict';
const F = FS.F, T = FS.T, Img = FS.Img, R = FS.R;
const CAST = FS.CAST = {};
FS.defCast = function (id, d) { d.id = id; d.H = d.H || 54; d.build = Object.assign({ sh: 0.13, chest: 0.11, waist: 0.095, hip: 0.11, depth: 0.075, bust: 0, belly: 0 }, d.build || {}); CAST[id] = d; ['skin', 'hair', 'top', 'inner', 'sash', 'low', 'acc'].forEach(function (k) { if (typeof d[k] === 'string') d[k] = R(d[k]); }); return d; };

// ------------------------------------------------------------------ Posen
const BASE = { lean: 0, head: 0, aF: [0.08, 0.15], aB: [-0.06, 0.12], lF: [0.02, 0], lB: [-0.02, 0], sw: 0, swA: 0.6, dx: 0, lift: 0, rot: 0, talk: 0, eyes: 1, twoHand: false, ikF: null, ikB: null, view: null, sit: 0 };
FS.POSE_BASE = BASE;
function P(o) { const p = Object.assign({}, BASE, o); p.aF = (o && o.aF) || BASE.aF.slice(); p.aB = (o && o.aB) || BASE.aB.slice(); p.lF = (o && o.lF) || BASE.lF.slice(); p.lB = (o && o.lB) || BASE.lB.slice(); return p; }
FS.P = P;
const POSES = FS.POSES = {
  stand: P({}),
  hipHand: P({ aF: [0.3, 1.6] }),
  reachMid: P({ aF: [1.35, 0.1], lean: 0.08 }),
  reachHigh: P({ aF: [2.3, 0.1], aB: [0.3, 0.3] }),
  reachLow: P({ lean: 0.65, aF: [0.9, 0.1], lF: [0.9, 1.4], lB: [0.1, 1.2] }),
  push: P({ lean: 0.35, aF: [1.45, 0.05], aB: [1.3, 0.1], lF: [0.35, 0.2], lB: [-0.45, 0.1] }),
  pull: P({ lean: -0.2, aF: [1.2, 0.1], aB: [1.1, 0.2], lF: [0.4, 0.1], lB: [-0.25, 0.25] }),
  bow: P({ lean: 0.8, head: 0.2, aF: [0.65, 0.1], aB: [0.6, 0.1] }),
  bowDeep: P({ lean: 1.15, head: 0.25, aF: [0.95, 0.05], aB: [0.9, 0.05] }),
  seiza: P({ sit: 1, lF: [1.55, 3.0], lB: [1.5, 3.0], aF: [0.5, 0.9], aB: [0.45, 0.9] }),
  seizaBow: P({ sit: 1, lean: 1.0, head: 0.2, lF: [1.55, 3.0], lB: [1.5, 3.0], aF: [1.3, 0.2], aB: [1.25, 0.2] }),
  bendReach: P({ lean: 0.6, lF: [0.55, 1.0], lB: [-0.05, 0.7], aB: [0.3, 0.4] }),   // über ein Pult oder einen Tisch greifen, Füße bleiben stehen
  seizaSchreib: P({ sit: 1, lF: [1.55, 3.0], lB: [1.5, 3.0], lean: 0.24, head: 0.12, aF: [1.05, 0.55], aB: [0.8, 0.7] }),
  seizaAbwehr: P({ sit: 1, lF: [1.55, 3.0], lB: [1.5, 3.0], lean: -0.3, head: -0.22, aF: [1.75, 1.55], aB: [1.5, 1.7] }),   // 2.5: kniend zurückgewichen, Hände abwehrend vor der Brust
  crouch: P({ lean: 0.4, lF: [1.1, 1.9], lB: [0.35, 1.7], aF: [0.8, 0.6], aB: [0.6, 0.5] }),
  peek: P({ lean: 0.25, head: 0.15, aF: [1.1, 1.2], aB: [0.2, 0.3] }),
  shrug: P({ aF: [0.5, 1.9], aB: [0.45, 1.8], head: -0.1 }),
  arms: P({ aF: [0.45, 1.7], aB: [0.4, 1.75] }),
  point: P({ aF: [1.5, 0.0] }),
  // Schwert
  hilt: P({ aF: [0.55, 1.15], sw: 0 }),
  draw: P({ aF: [1.6, -0.2], sw: 1, swA: 1.2, lF: [0.3, 0.1], lB: [-0.3, 0.1] }),
  guard: P({ lean: 0.08, aF: [0.75, 0.75], sw: 2, swA: 2.15, lF: [0.42, 0.3], lB: [-0.38, 0.05] }),
  high: P({ lean: -0.05, aF: [2.6, 0.2], sw: 2, swA: 3.6, lF: [0.4, 0.2], lB: [-0.35, 0.05] }),
  strike: P({ lean: 0.35, aF: [1.5, 0.05], sw: 2, swA: 1.75, lF: [0.75, 0.6], lB: [-0.6, 0.05] }),
  lowCut: P({ lean: 0.45, aF: [1.0, 0.1], sw: 2, swA: 1.15, lF: [0.85, 0.8], lB: [-0.55, 0.05] }),
  parry: P({ lean: -0.05, aF: [1.3, 0.9], sw: 2, swA: 2.85, lF: [0.25, 0.15], lB: [-0.45, 0.1] }),
  sideParry: P({ lean: -0.1, aF: [1.0, 1.3], sw: 2, swA: 3.0, lF: [0.15, 0.1], lB: [-0.5, 0.15] }),
  thrust: P({ lean: 0.4, aF: [1.6, 0.0], sw: 2, swA: 1.6, lF: [0.9, 0.7], lB: [-0.7, 0.0] }),
  recoil: P({ lean: -0.35, head: -0.25, aF: [0.9, 0.6], sw: 1, swA: 2.4, lF: [0.15, 0.4], lB: [-0.5, 0.2] }),
  stagger: P({ lean: -0.2, head: -0.3, aF: [1.6, 0.2], aB: [1.2, 0.4], sw: 0, lF: [0.3, 0.2], lB: [-0.2, 0.5] }),
  sheath: P({ aF: [0.5, 1.4], sw: 1, swA: 0.3 }),
  ready: P({ lean: 0.05, aF: [0.55, 0.7], sw: 1, swA: 1.3, lF: [0.3, 0.1], lB: [-0.3, 0.05] }),
  kneelHurt: P({ sit: 1, lean: 0.35, lF: [1.5, 1.6], lB: [0.4, 2.9], aF: [0.6, 0.6], aB: [1.1, 0.3] }),
  lying: P({ rot: -1.5, lF: [0.1, 0.2], lB: [-0.1, 0.1], aF: [0.3, 0.4], aB: [-0.2, 0.2], eyes: 0 }),
  lyingUp: P({ rot: 1.52, lF: [0.05, 0.1], lB: [-0.05, 0.1], aF: [0.1, 0.1], aB: [-0.1, 0.1], eyes: 0 }),
  run: P({ lean: 0.3, aF: [0.9, 1.4], aB: [-0.8, 1.2], lF: [0.85, 0.9], lB: [-0.6, 0.6] }),
  fan: P({ aF: [1.2, 1.5], aB: [0.2, 0.4] }),
  cheer: P({ aF: [2.7, 0.3], aB: [2.6, 0.3] }),
  embrace: P({ lean: 0.1, aF: [1.4, 1.6], aB: [1.3, 1.7] }),
  sitBier: P({ sit: 1, lean: -0.2, lF: [1.55, 0.05], lB: [1.5, 0.05], aF: [0.4, 0.2], aB: [-0.3, 0.2] })
};
FS.lerpPose = function (a, b, k) {
  const o = Object.assign({}, k < 0.5 ? a : b);
  ['lean', 'head', 'swA', 'dx', 'lift', 'rot', 'sit'].forEach(function (f) { o[f] = a[f] + (b[f] - a[f]) * k; });
  ['aF', 'aB', 'lF', 'lB'].forEach(function (f) { o[f] = [a[f][0] + (b[f][0] - a[f][0]) * k, a[f][1] + (b[f][1] - a[f][1]) * k]; });
  return o;
};

// ------------------------------------------------------------------ Animationen (Zeit -> Pose)
FS.animPose = function (c, name, t, a) {
  const st = c.stride || 1;
  switch (name) {
    case 'walk': return walkPose(c, a);
    case 'run': { const ph = a.walkPh * 1.4, s = Math.sin(ph); return P({ lean: 0.3, lF: [0.8 * s, s < 0 ? 1.4 : 0.3], lB: [-0.8 * s, s > 0 ? 1.4 : 0.3], aF: [-0.9 * s, 1.3], aB: [0.9 * s, 1.3] }); }
    case 'talk': {
      const p = P({}); const g = c.talkGest || 'hand';
      p.head = Math.sin(t * 6.3) * 0.06; p.talk = 1;
      if (g === 'hand') { p.aF = [0.45 + Math.sin(t * 2.1) * 0.25, 1.0 + Math.sin(t * 3.3) * 0.35]; }
      else if (g === 'fan') { p.aF = [1.0 + Math.sin(t * 2) * 0.2, 1.4]; p.fan = 1; }
      else if (g === 'firm') { p.aF = [0.2, 0.3]; p.aB = [0.15, 0.3]; p.head = Math.sin(t * 4) * 0.04; }
      else if (g === 'both') { p.aF = [0.55 + Math.sin(t * 2.3) * 0.2, 1.3]; p.aB = [0.5 + Math.cos(t * 2.1) * 0.2, 1.3]; }
      else if (g === 'jaw') { p.aF = [0.6, 2.0 + Math.sin(t * 3) * 0.15]; }
      return p;
    }
    case 'stand': default: {
      const p = Object.assign({}, POSES[name] || POSES.stand); p.aF = p.aF.slice(); p.aB = p.aB.slice();
      if (name === 'stand' || !POSES[name]) { p.breath = Math.sin(t * 1.7 + (c.H % 7)) > 0.6 ? 1 : 0; if (c.idleHand) { p.aF = c.idleHand.slice(); } }
      return p;
    }
  }
};
// ------------------------------------------------------------------ Gang (2.6)
// Früher: Beinwinkel als Sinus, Hüfthöhe aus der jeweils längsten Beinstreckung plus 1 px „bob“ – zweimal je Doppelschritt
// sackte die ganze Figur um 3 px ab (das Hüpfen), und die Füße glitten, weil Schrittweite und Wegstrecke nicht zusammenpassten.
// Jetzt: Die Hüfte steht fest in leicht gebeugter Höhe, jeder Fuß hat ein Ziel. Im Standbein ist das Ziel ein ganzzahliger
// Punkt auf dem Boden der Welt, gemerkt beim Aufsetzen – der Fuß bleibt dort, während der Körper darüber hinweggeht, bis die
// Ferse sich hebt. Im Schwungbein wandert er in einem flachen Bogen unter dem Körper nach vorn. Die Phase läuft nach
// zurückgelegter Strecke, nicht nach Zeit; die Knie folgen per Zwei-Knochen-IK.
const GA = { beta: 0.6, hip: 0.468, lift: 0.055, heel: 0.06, blendMs: 170, settleMs: 190 };
function gaitDims(Hs) {
  const L = Hs * 0.505 * 0.994, hip = Hs * GA.hip, hm = Math.max(2, Math.round(Hs * GA.heel));
  const R = Math.max(3, Math.floor(Math.sqrt(Math.max(0, L * L - hip * hip))));                   // vorn: Ferse setzt auf, Bein gestreckt
  const Rb = Math.max(R, Math.floor(Math.sqrt(Math.max(0, L * L - (hip - hm) * (hip - hm)))));     // hinten: Ferse gehoben, Ballen am Boden
  const stand = Math.round(Math.sin(0.02) * Hs * 0.505);   // Fußstellung der Standpose (lF/lB = ±0,02)
  return { R: R, Rb: Rb, L: L, hm: hm, S: (R + Rb) / GA.beta, h: Math.max(2, Math.round(Hs * GA.lift)), hip: hip, standHip: (Hs * 0.255 + Hs * 0.25) * Math.cos(0.02), stand: [stand, -stand] };
}
// Wie weit sich die Ferse heben muss, damit das Bein den Fuß bei rel noch erreicht (Abrollen über den Ballen)
function heelFor(D, rel) { const need = D.hip - Math.sqrt(Math.max(0, D.L * D.L - rel * rel)); return Math.max(0, Math.min(D.hm + 1, Math.ceil(need - 0.25))); }
FS.gaitDims = gaitDims;
function ease(k) { k = Math.max(0, Math.min(1, k)); return k * k * (3 - 2 * k); }
function frac(v) { return v - Math.floor(v); }
// Weltpunkt <-> Fußlage relativ zur Figur (vorwärts positiv). Nach links wird das Bild gespiegelt: Spalte ox+r landet bei rx-1-r.
function sgnOf(a) { return a.dir === 'L' ? -1 : 1; }
function toW(a, rel) { const rx = Math.round(a.x); return sgnOf(a) > 0 ? rx + rel : rx - 1 - rel; }
function toRel(a, w) { const rx = Math.round(a.x); return sgnOf(a) > 0 ? w - rx : rx - 1 - w; }
function legWorld(a, g, i) { const L = g.legs[i]; return [L.cx, L.cy]; }
// Beginn (oder Wiederaufnahme) eines Gangs: Das weiter vorn stehende Bein wird Standbein, das andere schwingt von dort, wo es steht.
FS.gaitStart = function (a, Hs, vx, vy) {
  const D = gaitDims(Hs), old = a.gait && a.gait.legs ? a.gait : null;
  const legs = [0, 1].map(function (i) { return old ? { cx: old.legs[i].cx, cy: old.legs[i].cy } : { cx: toW(a, D.stand[i]), cy: Math.round(a.y) }; });
  const rx = Math.round(a.x), ry = Math.round(a.y), m = Math.hypot(vx, vy * 1.6) || 1, ux = vx / m, uy = vy * 1.6 / m;
  const f = legs.map(function (L) { return (L.cx - rx) * ux + (L.cy - ry) * 1.6 * uy; });
  const s = f[0] >= f[1] ? 0 : 1, o = 1 - s;
  const phS = Math.max(0.12, Math.min(0.5, GA.beta * (D.R - f[s]) / (D.R + D.Rb)));
  const g = { u: s === 0 ? phS : phS - 0.5, wb: old ? old.wb : 0, settle: null, vx: ux, vy: vy / m, legs: legs };
  legs[s].st = 'plant'; legs[s].px = legs[s].cx; legs[s].py = legs[s].cy; legs[s].lift = 0;
  const q = (frac(phS + 0.5) - GA.beta) / (1 - GA.beta);
  legs[o].st = 'swing'; legs[o].q0 = Math.max(0, Math.min(0.9, q)); legs[o].fx = legs[o].cx; legs[o].fy = legs[o].cy; legs[o].lift0 = old ? (old.legs[o].lift || 0) : 0; legs[o].lift = legs[o].lift0;
  a.gait = g; return g;
};
// Fortbewegung um (dx, dy) Welt-Pixel; d = Strecke im Wegmaß des Pfads (dy zählt 1,6-fach). Liefert true, wenn ein Fuß aufsetzt.
FS.gaitMove = function (a, dx, dy, d, Hs, dt) {
  let g = a.gait; if (!g || g.settle || !g.legs[0].st) g = FS.gaitStart(a, Hs, dx || (sgnOf(a) * 1), dy);
  const D = gaitDims(Hs); let contact = false;
  if (d > 0) { const m = Math.hypot(dx, dy * 1.6) || 1; g.vx = dx / m; g.vy = dy / m; }
  g.wb = Math.min(1, g.wb + dt / GA.blendMs);
  g.u += d / D.S;
  const rx = Math.round(a.x), ry = Math.round(a.y);
  const tx = rx + Math.round(D.R * g.vx), ty = ry + Math.round(D.R * g.vy);
  [0, 1].forEach(function (i) {
    const L = g.legs[i], ph = frac(g.u + (i ? 0.5 : 0)), inStance = ph < GA.beta;
    if (L.st === 'swing' && inStance && ph < 0.5) {   // Aufsetzen: Ferse zuerst, der Punkt wird gemerkt
      L.st = 'plant'; L.px = L.cx; L.py = L.cy; L.lift = 0; contact = true;
    } else if (L.st === 'plant' && !inStance) {       // Abheben: von hier aus schwingt der Fuß nach vorn
      L.st = 'swing'; L.q0 = Math.max(0, (ph - GA.beta) / (1 - GA.beta)); L.fx = L.cx; L.fy = L.cy; L.lift0 = 0;
    }
    if (L.st === 'plant') { L.cx = L.px; L.cy = L.py; L.lift = 0; L.heel = -1; }   // Ferse: aus der Geometrie, siehe gaitLegs
    else {
      const q = Math.max(0, Math.min(1, (ph - GA.beta) / (1 - GA.beta))), k = L.q0 >= 1 ? 1 : Math.max(0, (q - L.q0) / (1 - L.q0)), e = ease(k);
      L.cx = Math.round(L.fx + (tx - L.fx) * e); L.cy = Math.round(L.fy + (ty - L.fy) * e);
      L.lift = Math.round(Math.max(L.lift0 * (1 - k), D.h * Math.sin(Math.PI * k) * g.wb)); L.heel = Math.round(D.hm * Math.max(0, 1 - k / 0.35));   // Zehen lösen sich zuletzt
    }
  });
  return contact;
};
// Halt: erst setzt das schwingende (oder das weiter entfernte) Bein neben das andere, dann das zweite, dann richtet sich die Hüfte auf.
FS.gaitStop = function (a, Hs) {
  const g = a.gait; if (!g) return;
  const D = gaitDims(Hs), tgt = [0, 1].map(function (i) { return [toW(a, D.stand[i]), Math.round(a.y)]; });
  const dist = function (i) { return Math.abs(g.legs[i].cx - tgt[i][0]) + Math.abs(g.legs[i].cy - tgt[i][1]); };
  let first = g.legs[1].st === 'swing' ? 1 : g.legs[0].st === 'swing' ? 0 : (dist(1) > dist(0) ? 1 : 0);
  const order = [first, 1 - first].filter(function (i) { return dist(i) > 0 || g.legs[i].lift > 0; });
  g.settle = { order: order, k: 0, i: 0, from: null, tgt: tgt };
  g.legs.forEach(function (L) { L.st = null; L.heel = 0; });
};
FS.gaitTick = function (a, dt, Hs) {
  const g = a.gait; if (!g || !g.settle) return;
  const s = g.settle, D = gaitDims(Hs);
  s.tgt = [0, 1].map(function (i) { return [toW(a, D.stand[i]), Math.round(a.y)]; });   // Blickrichtung kann sich gerade drehen
  if (s.i < s.order.length) {
    const i = s.order[s.i], L = g.legs[i];
    if (!s.from) s.from = [L.cx, L.cy, L.lift || 0];
    s.k = Math.min(1, s.k + dt / GA.settleMs);
    const e = ease(s.k), far = Math.abs(s.from[0] - s.tgt[i][0]) > 1;
    L.cx = Math.round(s.from[0] + (s.tgt[i][0] - s.from[0]) * e); L.cy = Math.round(s.from[1] + (s.tgt[i][1] - s.from[1]) * e);
    L.lift = Math.round(Math.max(s.from[2] * (1 - s.k), far ? D.h * 0.7 * Math.sin(Math.PI * s.k) : 0));
    if (s.k >= 1) { s.i++; s.k = 0; s.from = null; }
    if (s.i >= s.order.length - 1) g.wb = Math.max(0, g.wb - dt / (GA.blendMs * 1.6));
  } else { g.wb = Math.max(0, g.wb - dt / GA.blendMs); if (g.wb <= 0) a.gait = null; }
};
// Beinlagen relativ zur Figur für die gerade gezeichnete Ansicht
function gaitLegs(a, g, view, D) {
  const ry = Math.round(a.y);
  return g.legs.map(function (L) {
    const dy = L.cy - ry;
    if (view === 'F' || view === 'B') return { x: 0, y: Math.max(-9, Math.min(9, dy)), lift: L.lift || 0, heel: 0 };
    const x = toRel(a, L.cx), hip = D.standHip + (D.hip - D.standHip) * g.wb;
    const need = Math.max(0, Math.min(D.hm + 1, Math.ceil(hip - Math.sqrt(Math.max(0, D.L * D.L - x * x)) - 0.25)));
    const heel = L.heel === -1 || L.heel === undefined ? (x < 0 ? need : 0) : Math.max(L.heel, (L.lift || 0) === 0 && x < 0 ? need : 0);
    return { x: x, y: Math.max(-3, Math.min(3, dy)), lift: L.lift || 0, heel: heel };
  });
}
// Pose während des Gehens: Arme gegenläufig und verhalten, Rumpf kaum geneigt; Beine kommen aus dem Gang.
function walkPose(c, a) {
  if (!a || !a.gait) {   // Zwischensequenzen ohne Akteur: derselbe Gang, aber analytisch (kein Weltpunkt)
    const Hs = c.H, D = gaitDims(Hs), u = (a && a.walkPh || 0) / (Math.PI * 2);
    const legs = [0, 1].map(function (i) { const ph = frac(u + (i ? 0.5 : 0)); if (ph < GA.beta) { const x = Math.round(D.R - ph / GA.beta * (D.R + D.Rb)); return { x: x, y: 0, lift: 0, heel: x < 0 ? heelFor(D, x) : 0 }; } const k = (ph - GA.beta) / (1 - GA.beta); return { x: Math.round(-D.Rb + (D.R + D.Rb) * ease(k)), y: 0, lift: Math.round(D.h * Math.sin(Math.PI * k)), heel: Math.round(D.hm * Math.max(0, 1 - k / 0.35)) }; });
    const sN = legs[0].x / D.R;
    const p = P({ aF: [0.08 - 0.24 * sN, 0.27], aB: [-0.06 + 0.24 * sN, 0.22], lean: 0.035 }); p.gait = legs; p.hipH = D.hip; p.gaitRel = 1; return p;
  }
  return P({ lean: 0.035 });   // Beine und Arme setzt gaitApply
}
// Den Gang (auch das Auslaufen) auf eine beliebige stehende Pose legen; sitzende oder stark gebeugte Posen beenden ihn.
FS.gaitApply = function (a, p, Hs, view) {
  const g = a.gait; if (!g) return p;
  const free = !p.sit && !p.rot && !p.gaitRel && Math.abs(p.lF[0]) < 0.35 && Math.abs(p.lF[1]) < 0.35 && Math.abs(p.lB[0]) < 0.35 && Math.abs(p.lB[1]) < 0.35;
  if (!free) { a.gait = null; return p; }
  const D = gaitDims(Hs), o = Object.assign({}, p), wb = g.wb;
  o.gait = gaitLegs(a, g, view, D);
  if (Math.abs(o.gait[0].x) > D.R * 3 || Math.abs(o.gait[1].x) > D.R * 3) { a.gait = null; return p; }   // versetzt (Szenenwechsel o. Ä.)
  o.hipH = D.standHip + (D.hip - D.standHip) * wb;
  if (a.path) {   // Armschwung gegen das nahe Bein, gedämpft beim Anlaufen
    const sN = Math.max(-1, Math.min(1, (o.gait[0].x || 0) / D.R)) * wb;
    o.aF = [p.aF[0] - 0.24 * sN, p.aF[1] + 0.12 * wb]; o.aB = [p.aB[0] + 0.24 * sN, p.aB[1] + 0.1 * wb];
    if (view === 'F' || view === 'B') { const sY = Math.max(-1, Math.min(1, (o.gait[0].y || 0) / Math.max(1, D.R / 1.6))) * wb; o.aF = [0.08 + 0.18 * sY, 0.2]; o.aB = [0.08 - 0.18 * sY, 0.2]; }
  }
  return o;
};

// persönliche Gesten (Ablauf über 0..1)
FS.GESTURES = {
  hilt: function (k) { return k < 0.8 ? FS.lerpPose(POSES.stand, POSES.hilt, Math.min(1, k * 3)) : FS.lerpPose(POSES.hilt, POSES.stand, (k - 0.8) * 5); },
  abacus: function (k) { const p = P({ aF: [1.2, 1.0 + Math.sin(k * 40) * 0.15], aB: [1.1, 1.1], head: 0.15 }); return p; },
  fold: function (k) { return P({ aF: [0.9, 1.6 + Math.sin(k * 30) * 0.1], aB: [0.85, 1.7 - Math.sin(k * 30) * 0.1], head: 0.12 }); },
  blow: function (k) { return k < 0.5 ? P({ aF: [1.1, 1.9], head: 0.1, lean: 0.05 }) : P({ aF: [1.1, 2.0], head: -0.05, talk: 1 }); },
  fanFlip: function (k) { return P({ aF: [1.0 + Math.sin(k * 6) * 0.4, 1.4], fan: 1, lean: -0.05, head: -0.1 }); },
  jaw: function (k) { return P({ aF: [0.65, 2.15 + Math.sin(k * 20) * 0.08], head: -0.08 }); },
  pose: function (k) { return P({ aF: [1.25, 1.2], fan: 1, head: -0.18, lean: -0.08 }); },
  dab: function (k) { return P({ aF: [0.85, 2.3], head: 0.15, lean: 0.05 }); },
  bowSmall: function (k) { return FS.lerpPose(POSES.stand, POSES.bow, Math.sin(k * Math.PI)); },
  bowDeep: function (k) { return FS.lerpPose(POSES.stand, POSES.bowDeep, Math.min(1, Math.sin(k * Math.PI) * 1.3)); },
  scratch: function (k) { return P({ aF: [2.2, 2.2 + Math.sin(k * 30) * 0.1], head: 0.1 }); },
  spear: function (k) { return P({ aF: [0.9, 0.9], lean: Math.sin(k * Math.PI) * 0.1 }); },
  wipe: function (k) { return P({ aF: [0.9, 1.8 + Math.sin(k * 25) * 0.2], head: 0.2 }); }
};

// ------------------------------------------------------------------ Geometrie
function dir(a) { return [Math.sin(a), Math.cos(a)]; }
function ik(sx, sy, tx, ty, a, b, sign) {
  const dx = tx - sx, dy = ty - sy; let d = Math.hypot(dx, dy); d = Math.max(0.5, Math.min(a + b - 0.01, d));
  const th = Math.atan2(dx, dy), al = Math.acos(Math.max(-1, Math.min(1, (a * a + d * d - b * b) / (2 * a * d))));
  const up = th - sign * al, ex = sx + Math.sin(up) * a, ey = sy + Math.cos(up) * a;
  return { e: [ex, ey], h: [tx, ty], up: up, lo: Math.atan2(tx - ex, ty - ey) };
}
function skeleton(c, p) {
  const H = c.H, L1 = H * 0.255, L2 = H * 0.25, Lt = H * 0.31, La = H * 0.17, Lf = H * 0.16;
  const legs = [p.lF, p.lB].map(function (l) { const a1 = l[0], a2 = l[0] - l[1]; const k = dir(a1), s = dir(a2); return { a1: a1, a2: a2, k: [k[0] * L1, k[1] * L1], s: [s[0] * L2, s[1] * L2] }; });
  let ext = 0; legs.forEach(function (l) { ext = Math.max(ext, l.k[1] + l.s[1]); });
  if (p.sit) ext = Math.max(ext, H * 0.17 * p.sit + ext * (1 - p.sit));
  const hip = p.gait ? [p.dx * H, -Math.round(p.hipH)] : [p.dx * H, -ext - (p.lift || 0)];
  const out = { H: H, hip: hip, legs: [] };
  if (p.gait) {   // 2.6: Fußziele (ganzzahlig, relativ zum Ursprung) -> Knie per IK nach vorn, Fuß genau auf dem Ziel
    p.gait.forEach(function (g) { const ank = [g.x, g.y - g.lift - (g.heel || 0)], r = ik(hip[0], hip[1], ank[0], ank[1], L1, L2, -1); out.legs.push({ knee: r.e, ank: ank, a1: r.up, a2: r.lo, heel: g.heel, lift: g.lift, gy: g.y }); });
  } else legs.forEach(function (l) { const knee = [hip[0] + l.k[0], hip[1] + l.k[1]], ank = [knee[0] + l.s[0], knee[1] + l.s[1]]; if (p.sit) { ank[1] = Math.min(ank[1], 0); knee[1] = Math.min(knee[1], -1); } out.legs.push({ knee: knee, ank: ank, a1: l.a1, a2: l.a2 }); });
  const up = [Math.sin(p.lean), -Math.cos(p.lean)];
  const neck = [hip[0] + up[0] * Lt, hip[1] + up[1] * Lt - (p.breath ? 0.5 : 0)];
  const sh = [hip[0] + up[0] * Lt * 0.9 - up[1] * 0, hip[1] + up[1] * Lt * 0.9];
  const ha = p.lean + (p.head || 0), hr = H * 0.086;
  const head = [neck[0] + Math.sin(ha) * hr * 1.15, neck[1] - Math.cos(ha) * hr * 1.15];
  out.neck = neck; out.sh = sh; out.head = head; out.hr = hr; out.up = up; out.ha = ha; out.lean = p.lean;
  // Arme
  const arm = function (a) { const e = [sh[0] + Math.sin(a[0]) * La, sh[1] + Math.cos(a[0]) * La]; const fa = a[0] + a[1]; return { e: e, h: [e[0] + Math.sin(fa) * Lf, e[1] + Math.cos(fa) * Lf], up: a[0], lo: fa }; };
  out.armF = p.ikF ? ik(sh[0], sh[1], p.ikF[0], p.ikF[1], La, Lf, 1) : arm(p.aF);
  // Schwert
  if (p.sw) {
    const g = out.armF.h, d = dir(p.swA), L = H * 0.42;
    out.sword = { g: g, tip: [g[0] + d[0] * L, g[1] + d[1] * L], d: d };
    if (p.sw === 2) { const t = [g[0] - d[0] * H * 0.05, g[1] - d[1] * H * 0.05]; out.armB = ik(sh[0] - up[0] * 0 - 0.5, sh[1] + 0.5, t[0], t[1], La, Lf, 1); }
  }
  if (!out.armB) out.armB = p.ikB ? ik(sh[0], sh[1], p.ikB[0], p.ikB[1], La, Lf, 1) : arm(p.aB);
  return out;
}
FS.skeleton = skeleton;

// ------------------------------------------------------------------ Zeichnen
function rotPt(pt, cx, cy, a) { if (!a) return pt; const s = Math.sin(a), c = Math.cos(a), x = pt[0] - cx, y = pt[1] - cy; return [cx + x * c - y * s, cy + x * s + y * c]; }
function shade(R, k) { return R[Math.max(0, Math.min(R.length - 1, k))]; }

// Figur in einen Puffer zeichnen. Liefert {img, ox, oy}
FS.drawFigure = function (c, pose, view, scale, t) {
  scale = scale || 1;
  const cc = scale === 1 ? c : Object.assign({}, c, { H: Math.max(8, Math.round(c.H * scale)) });   // 2.6: ganzzahlige Figurenhöhe, damit Glieder nicht von Bild zu Bild um Bruchteile wachsen
  const H = cc.H, W = Math.ceil(H * 2.2), Hh = Math.ceil(H * 1.5), ox = Math.floor(W / 2), oy = Math.ceil(H * 1.3);
  const b = new Img(W, Hh);
  if (c.stoop && !pose.rot) pose = Object.assign({}, pose, { lean: (pose.lean || 0) + c.stoop, head: (pose.head || 0) - c.stoop * 0.55 });   // gebeugte Haltung (Bunzō)
  const sk = skeleton(cc, pose);
  // Rotation (Liegen, Fallen) um die Hüfte: alle Punkte umrechnen
  if (pose.rot) {
    const cx = sk.hip[0], cy = sk.hip[1], a = pose.rot, f = function (p) { return rotPt(p, cx, cy, a); };
    ['hip', 'neck', 'sh', 'head'].forEach(function (k) { sk[k] = f(sk[k]); });
    sk.legs.forEach(function (l) { l.knee = f(l.knee); l.ank = f(l.ank); l.a1 += -a; l.a2 += -a; });
    [sk.armF, sk.armB].forEach(function (ar) { ar.e = f(ar.e); ar.h = f(ar.h); });
    if (sk.sword) { sk.sword.g = f(sk.sword.g); sk.sword.tip = f(sk.sword.tip); }
    sk.ha += a; sk.lean += a;
    // auf den Boden legen
    let maxY = -1e9; [sk.hip, sk.neck, sk.head, sk.legs[0].ank, sk.legs[1].ank, sk.legs[0].knee].forEach(function (p) { maxY = Math.max(maxY, p[1]); });
    const dy = -maxY - sk.hr * 0.6 * Math.abs(Math.sin(a)); const mv = function (p) { p[1] += dy; };
    [sk.hip, sk.neck, sk.sh, sk.head].forEach(mv); sk.legs.forEach(function (l) { mv(l.knee); mv(l.ank); }); [sk.armF, sk.armB].forEach(function (ar) { mv(ar.e); mv(ar.h); }); if (sk.sword) { mv(sk.sword.g); mv(sk.sword.tip); }
  }
  const X = function (p) { return [p[0] + ox, p[1] + oy]; };
  if (view === 'F' || view === 'B') drawFront(b, cc, pose, sk, X, view === 'B', t || 0);
  else drawSide(b, cc, pose, sk, X, t || 0);
  FS.outline(b, F.k1);
  return { img: b, ox: ox, oy: oy };
};

function limb(b, p0, p1, r0, r1, C) {  // sich verjüngende Kapsel
  const n = Math.max(2, Math.ceil(Math.hypot(p1[0] - p0[0], p1[1] - p0[1])));
  for (let i = 0; i <= n; i++) { const k = i / n, x = p0[0] + (p1[0] - p0[0]) * k, y = p0[1] + (p1[1] - p0[1]) * k, r = r0 + (r1 - r0) * k; b.ellipse(x, y, r, r, C); }
}
function quad(b, a0, a1, b1, b0, C) { b.poly([a0, a1, b1, b0], C); }
function perp(p0, p1, w) { const dx = p1[0] - p0[0], dy = p1[1] - p0[1], L = Math.hypot(dx, dy) || 1; return [-dy / L * w, dx / L * w]; }

function drawSide(b, c, p, sk, X, t) {
  const H = c.H, bd = c.build, back = -1;
  const top = c.top, low = c.low || c.top, skin = c.skin, hair = c.hair;
  const hip = X(sk.hip), neck = X(sk.neck), sh = X(sk.sh), head = X(sk.head), hr = sk.hr;
  const shift = function (Rr, k) { return function (x, y) { return shade(Rr, k + (FS.bayer(x, y) < 0.15 ? -1 : 0)); }; };
  // --- hinterer Arm
  drawArm(b, c, sk.armB, X, -1, p, true);
  // --- Beine / Unterkleid
  const legF = { knee: X(sk.legs[0].knee), ank: X(sk.legs[0].ank), heel: sk.legs[0].heel }, legB = { knee: X(sk.legs[1].knee), ank: X(sk.legs[1].ank), heel: sk.legs[1].heel };
  const lowType = c.lower || 'hakama';
  const foot = function (lg, k) {   // Fuß: zwei Reihen plus Sohlenschatten; mit gehobener Ferse bleibt nur der Ballen am Boden
    const fc = c.feet === 'bare' ? shade(skin, 2 + k) : (c.feet === 'dark' ? shade(R('k2 g0 g1'), 1 + k) : shade(R('w1 w2 w3 w4'), 2 + k)), fw = Math.max(3, Math.round(H * 0.07));
    const x0 = Math.round(lg.ank[0]) - 1, y = Math.round(lg.ank[1]);
    if (lg.heel) { const hh = lg.heel, Y0 = y + hh; for (let i = 0; i < fw; i++) { const yy = Y0 - Math.round(hh * (fw - 1 - i) / (fw - 1)); b.rect(x0 + i, yy - 1, 1, 2, fc); if (yy === Y0 && c.feet !== 'bare') b.px(x0 + i, Y0 + 1, F.b2); } return; }
    b.rect(x0, y - 1, fw, 2, fc); if (c.feet !== 'bare') b.hl(x0, x0 + fw - 1, y + 1, F.b2);
  };
  if (lowType === 'hakama' || lowType === 'trousers' || lowType === 'short') {
    const wTop = H * bd.depth * 1.1, wBot = lowType === 'hakama' ? H * 0.085 : H * 0.045;
    [[legB, -1], [legF, 0]].forEach(function (q) {
      const lg = q[0], k = q[1], C = shift(low, 2 + k);
      foot(lg, k);
      const p0 = [hip[0], hip[1]]; const pp0 = perp(p0, lg.knee, wTop * 0.8), pk = perp(lg.knee, lg.ank, (wTop + wBot) * 0.5), pa = perp(lg.knee, lg.ank, wBot);
      const anky = lowType === 'short' ? lg.knee[1] + (lg.ank[1] - lg.knee[1]) * 0.45 : lg.ank[1] - 1;
      const ankx = lowType === 'short' ? lg.knee[0] + (lg.ank[0] - lg.knee[0]) * 0.45 : lg.ank[0];
      if (lowType === 'short' || lowType === 'trousers') { limb(b, lg.knee, lg.ank, H * 0.028, H * 0.024, lowType === 'short' ? shade(skin, 2 + k) : C); }
      quad(b, [p0[0] - pp0[0], p0[1] - pp0[1]], [p0[0] + pp0[0], p0[1] + pp0[1]], [lg.knee[0] + pk[0], lg.knee[1] + pk[1]], [lg.knee[0] - pk[0], lg.knee[1] - pk[1]], C);
      if (lowType === 'hakama') { quad(b, [lg.knee[0] - pk[0], lg.knee[1] - pk[1]], [lg.knee[0] + pk[0], lg.knee[1] + pk[1]], [ankx + pa[0] + 1, anky], [ankx - pa[0] - 2, anky], C); b.line(lg.knee[0], lg.knee[1] + 1, ankx - 1, anky - 1, shade(low, 1 + k)); }
      else if (lowType === 'short') { quad(b, [lg.knee[0] - pk[0], lg.knee[1] - pk[1]], [lg.knee[0] + pk[0], lg.knee[1] + pk[1]], [ankx + pa[0], anky], [ankx - pa[0], anky], C); }
    });
  } else {  // Kimono / Robe: ein Gewand bis zum Saum
    foot(legB, -1); foot(legF, 0);
    const wide = lowType === 'robe' ? H * 0.06 : H * 0.03;
    const fx = Math.max(legF.ank[0], legB.ank[0]) + wide + 1, bx = Math.min(legF.ank[0], legB.ank[0]) - wide - 1, hemY = Math.max(legF.ank[1], legB.ank[1]) - 2;
    const hw = H * bd.hip * 0.9;
    const kneeF = legF.knee[0] + H * 0.035, kneeB = Math.min(legB.knee[0], legF.knee[0]) - H * 0.04;
    const pts = [[hip[0] - hw * 0.9, hip[1] - 2], [hip[0] + hw * 0.8 + H * bd.belly * 0.4, hip[1] - 2], [Math.max(kneeF, hip[0] + hw * 0.6), (hip[1] + hemY) / 2], [fx, hemY], [bx, hemY], [Math.min(kneeB, hip[0] - hw * 0.9 - (bd.bust ? H * 0.02 : 0)), (hip[1] + hemY) / 2]];
    if (p.sit) { pts[3] = [Math.max(legF.knee[0], legB.knee[0]) + 2, Math.max(legF.knee[1], hemY)]; pts[4] = [Math.min(legF.ank[0], legB.ank[0]) - 1, hemY]; }
    b.poly(pts, shift(low, 2));
    b.line(hip[0] + hw * 0.5, hip[1], (fx + hip[0]) / 2, hemY, shade(low, 1));      // Überlappung (Okumi)
    b.hl(Math.round(bx) + 1, Math.round(fx) - 1, Math.round(hemY), shade(low, 1));
    if (c.inner) b.hl(Math.round(bx) + 2, Math.round(fx) - 2, Math.round(hemY) - 1, shade(c.inner, 2));
  }
  // --- Rumpf
  const L = Math.hypot(neck[0] - hip[0], neck[1] - hip[1]), ux = (neck[0] - hip[0]) / L, uy = (neck[1] - hip[1]) / L, fx = -uy, fy = ux; // f = vorwärts (rechts)
  const prof = []; const N = 10;
  for (let i = 0; i <= N; i++) { const u = i / N; let fr = bd.depth * 0.95, bk = bd.depth * 0.95;
    if (u > 0.82) { fr *= 1 - (u - 0.82) * 2.2; bk *= 1 - (u - 0.82) * 1.8; }
    if (bd.bust && u > 0.5 && u < 0.86) fr += bd.bust * Math.sin((u - 0.5) / 0.36 * Math.PI);
    if (bd.belly && u < 0.55) fr += bd.belly * Math.sin(u / 0.55 * Math.PI);
    if (u < 0.2 && bd.hip > 0.12) bk += (bd.hip - 0.11) * 1.2 * (1 - u / 0.2);
    prof.push([u, fr * H, bk * H]); }
  const tp = []; prof.forEach(function (q) { tp.push([hip[0] + ux * L * q[0] + fx * q[1], hip[1] + uy * L * q[0] + fy * q[1]]); });
  for (let i = prof.length - 1; i >= 0; i--) { const q = prof[i]; tp.push([hip[0] + ux * L * q[0] - fx * q[2], hip[1] + uy * L * q[0] - fy * q[2]]); }
  b.poly(tp, function (x, y) { const v = (x - hip[0]) * fx + (y - hip[1]) * fy; return shade(top, 2 + (v > H * 0.03 ? 1 : 0) + (FS.bayer(x, y) < 0.12 ? -1 : 0)); });
  // Kragen (V), Gürtel/Obi
  const at = function (u, v) { return [hip[0] + ux * L * u + fx * v * H, hip[1] + uy * L * u + fy * v * H]; };
  const cA = at(0.95, 0.0), cB = at(0.55, bd.depth * 0.9 + (bd.bust ? bd.bust * 0.4 : 0));
  b.line(cA[0], cA[1], cB[0], cB[1], c.inner ? shade(c.inner, 3) : shade(R('w2 w3 w4'), 1));
  b.line(cA[0] - fx, cA[1] - fy, cB[0] - fx * 1.5, cB[1] - fy * 1.5, c.inner ? shade(c.inner, 2) : F.w2);
  if (c.sash) { const s0 = at(0.0, -bd.depth * 1.05), s1 = at(0.0, bd.depth * 1.05 + (bd.belly || 0)), s2 = at(c.obiW || 0.2, bd.depth * 1.0 + (bd.belly || 0) * 0.6), s3 = at(c.obiW || 0.2, -bd.depth * 1.0); b.poly([s0, s1, s2, s3], shift(c.sash, 2)); if (c.obiBow) { const k = at(0.12, -bd.depth * 1.6); b.ellipse(k[0], k[1], H * 0.05, H * 0.06, shade(c.sash, 3)); } }
  if ((c.extras || []).indexOf('armor') >= 0) { const a0 = at(0.15, -bd.depth * 1.15), a1 = at(0.15, bd.depth * 1.2), a2 = at(0.78, bd.depth * 1.15), a3 = at(0.78, -bd.depth * 1.1); b.poly([a0, a1, a2, a3], shift(c.acc, 2)); for (let u = 0.25; u < 0.78; u += 0.12) { const q0 = at(u, -bd.depth * 1.1), q1 = at(u, bd.depth * 1.15); b.line(q0[0], q0[1], q1[0], q1[1], shade(c.acc, 0)); } const s = at(0.86, -0.02); b.ellipse(s[0], s[1], H * 0.06, H * 0.035, shade(c.acc, 1)); }
  if ((c.extras || []).indexOf('apron') >= 0) { const a0 = at(0.6, bd.depth * 0.9 + bd.bust * 0.9), a1 = at(-0.1, bd.depth + 0.02); b.poly([at(0.62, bd.depth * 0.6), a0, [a1[0] + H * 0.04, hip[1] + H * 0.25], [a1[0] - H * 0.01, hip[1] + H * 0.25]], shift(R('m0 m1 m2 m3 m4'), 2)); }
  if ((c.extras || []).indexOf('kataginu') >= 0) { const s0 = at(0.98, -bd.depth * 0.8), s1 = at(0.98, bd.depth * 0.8); b.poly([[s0[0], s0[1] - H * 0.03], [s1[0], s1[1] - H * 0.03], at(0.55, bd.depth * 1.1), at(0.55, -bd.depth * 1.1)], shift(c.acc, 2)); b.hl(Math.round(s0[0]) - 1, Math.round(s1[0]) + 1, Math.round(s0[1] - H * 0.035), shade(c.acc, 3)); }
  if ((c.extras || []).indexOf('tasuki') >= 0) { const a = at(0.95, -bd.depth), d = at(0.25, -bd.depth); b.line(a[0], a[1], d[0] + H * 0.03, d[1], shade(R('r1 r2 r3 r4'), 3)); }
  // Schwerter im Gürtel
  if ((c.extras || []).indexOf('swords') >= 0) {
    const g = at(0.1, bd.depth * 1.1), e = [g[0] - H * 0.42, g[1] + H * 0.13];
    if (!p.sw) { b.thick(g[0] + H * 0.09, g[1] - H * 0.035, g[0], g[1], 0.8, shade(R('k2 g0 g1 w2'), 3)); }
    b.thick(g[0], g[1], e[0], e[1], 0.9, shade(R('k1 k2 r1 r2'), 2));
    const g2 = at(0.14, bd.depth * 1.15); b.thick(g2[0] + H * 0.05, g2[1] - H * 0.02, g2[0] - H * 0.24, g2[1] + H * 0.06, 0.7, shade(R('k1 k2 r1'), 1));
  }
  if ((c.extras || []).indexOf('spear') >= 0) { const hh = X(sk.armF.h); b.line(hh[0] + 1, hh[1] + H * 0.35, hh[0] + 1, hh[1] - H * 0.75, F.b4); b.poly([[hh[0], hh[1] - H * 0.75], [hh[0] + 2, hh[1] - H * 0.75], [hh[0] + 1, hh[1] - H * 0.88]], F.g5); }
  // --- Kopf
  drawHeadSide(b, c, p, head, hr, sk.ha, t);
  // --- vorderer Arm, Schwert
  if (p.sw && sk.sword) { const g = X(sk.sword.g), tip = X(sk.sword.tip); drawSword(b, g, tip, H); }
  drawArm(b, c, sk.armF, X, 0, p, false);
  if (c.hands === 'ink' && !p.fan) { const h = X(sk.armF.h); b.px(Math.round(h[0]), Math.round(h[1]), F.k1); b.px(Math.round(h[0]) + 1, Math.round(h[1]), F.k2); }   // tintige Finger
  if (p.fan) { const h = X(sk.armF.h); b.poly([[h[0], h[1]], [h[0] + H * 0.1, h[1] - H * 0.12], [h[0] + H * 0.16, h[1] - H * 0.02]], c.fanC !== undefined ? c.fanC : F.r4); b.line(h[0], h[1], h[0] + H * 0.12, h[1] - H * 0.09, F.y4); }
}
function drawSword(b, g, tip, H) {
  const dx = tip[0] - g[0], dy = tip[1] - g[1], L = Math.hypot(dx, dy) || 1;
  b.line(g[0] - dx / L * H * 0.08, g[1] - dy / L * H * 0.08, g[0], g[1], F.k2);
  b.line(g[0], g[1], tip[0], tip[1], F.g5);
  b.line(g[0] + dy / L, g[1] - dx / L, tip[0] + dy / L * 0.5, tip[1] - dx / L * 0.5, F.g6);
  b.px(Math.round(g[0]), Math.round(g[1]), F.y3);
}
function drawArm(b, c, ar, X, k, p, isBack) {
  const H = c.H, sh = X(isBack ? [ar.e[0] - Math.sin(ar.up) * H * 0.17, ar.e[1] - Math.cos(ar.up) * H * 0.17] : [ar.e[0] - Math.sin(ar.up) * H * 0.17, ar.e[1] - Math.cos(ar.up) * H * 0.17]);
  const e = X(ar.e), h = X(ar.h), R0 = c.armTop || c.top, kk = 2 + k;
  limb(b, sh, e, H * 0.042, H * 0.038, function (x, y) { return shade(R0, kk + (FS.bayer(x, y) < 0.1 ? 1 : 0)); });
  const sleeve = c.sleeve === undefined ? 0.5 : c.sleeve;
  limb(b, e, [e[0] + (h[0] - e[0]) * 0.55, e[1] + (h[1] - e[1]) * 0.55], H * 0.04, H * 0.036, shade(R0, kk));
  if (sleeve > 0 && !c.tight) {   // hängender Ärmelsack
    const dropL = H * 0.12 * sleeve, ex = e[0] + (h[0] - e[0]) * 0.25, ey = e[1] + (h[1] - e[1]) * 0.25;
    b.poly([[ex - H * 0.035, ey], [ex + H * 0.035, ey], [ex + H * 0.03, ey + dropL], [ex - H * 0.03 - H * 0.01, ey + dropL * 0.9]], shade(R0, kk - (isBack ? 0 : 0)));
    b.hl(Math.round(ex - H * 0.03), Math.round(ex + H * 0.03), Math.round(ey + dropL), shade(R0, kk - 1));
  }
  limb(b, [e[0] + (h[0] - e[0]) * 0.55, e[1] + (h[1] - e[1]) * 0.55], h, H * 0.022, H * 0.02, shade(c.skin, 2 + k));
  b.ellipse(h[0], h[1], H * 0.03, H * 0.03, shade(c.skin, 3 + k));
}
function drawHeadSide(b, c, p, hd, r, ha, t) {
  const skin = c.skin, hair = c.hair, H = c.H, hs = c.hairStyle;
  const cx = hd[0], cy = hd[1];
  // Hals
  b.rect(Math.round(cx - r * 0.35), Math.round(cy + r * 0.6), Math.max(2, Math.round(r * 0.7)), Math.round(r * 0.7), shade(skin, 2));
  // Haare hinten (lang)
  if (hs === 'long') b.poly([[cx - r * 0.9, cy - r * 0.3], [cx - r * 0.1, cy], [cx - r * 0.2, cy + r * 4.5], [cx - r * 1.4, cy + r * 4.2]], shade(hair, 2));
  if (hs === 'pony') { b.thick(cx - r * 0.9, cy + r * 0.2, cx - r * 1.4, cy + r * 2.6, r * 0.38, shade(hair, 2)); b.px(Math.round(cx - r * 0.95), Math.round(cy + r * 0.25), F.w3); }
  // Kopf
  b.ellipse(cx, cy, r * 0.95, r, function (x, y) { return shade(skin, 3 + ((x - cx) > r * 0.2 && (y - cy) < 0 ? 1 : 0)); });
  b.px(Math.round(cx + r * 0.95), Math.round(cy + r * 0.05), shade(skin, 3));   // Nase
  b.px(Math.round(cx + r * 0.85), Math.round(cy + r * 0.62), shade(skin, 2));   // Kinn
  if (c.beard) { b.hl(Math.round(cx - r * 0.1), Math.round(cx + r * 0.7), Math.round(cy + r * 0.75), shade(hair, 2)); }
  // Augen, Mund
  const blink = ((t * 1000 + H * 97) % 3900) < 130 || !p.eyes;
  const ex = Math.round(cx + r * 0.45), ey = Math.round(cy - r * 0.08);
  if (blink) b.px(ex, ey, shade(skin, 1)); else { b.px(ex, ey, F.k1); if (r > 4) b.px(ex - 1, ey, c.female ? F.k2 : shade(skin, 2)); }
  b.px(ex - (c.female ? 0 : 0), ey - 2, shade(hair, 1));
  if (c.female) b.px(ex + 1, ey - 1, F.k2);
  const talk = p.talk && (Math.floor(t * 9) % 2);
  b.px(Math.round(cx + r * 0.6), Math.round(cy + r * 0.48), talk ? F.k1 : (c.lips ? c.lips : shade(skin, 1)));
  if (talk) b.px(Math.round(cx + r * 0.6), Math.round(cy + r * 0.62), F.r1);
  // Haare
  const HC = function (x, y) { return shade(hair, 2 + ((y - cy) < -r * 0.6 && FS.bayer(x, y) < 0.3 ? 1 : 0)); };
  const cap = function (frontCut, low) { b.poly([[cx + r * frontCut, cy - r * 1.05], [cx + r * (frontCut + 0.35), cy - r * 0.55], [cx - r * 0.2, cy - r * 0.45], [cx - r * 0.25, cy + r * (low || 0.5)], [cx - r * 1.0, cy + r * (low || 0.5)], [cx - r * 1.08, cy - r * 0.3], [cx - r * 0.6, cy - r * 1.05], [cx, cy - r * 1.15]], HC); b.px(Math.round(cx - r * 0.1), Math.round(cy - r * 0.1), shade(skin, 2)); };
  switch (hs) {
    case 'ronin': cap(0.3, 0.6); b.thick(cx - r * 0.5, cy - r * 1.0, cx - r * 1.3, cy - r * 1.55, r * 0.25, shade(hair, 2)); b.px(Math.round(cx + r * 0.7), Math.round(cy - r * 0.35), shade(hair, 2)); b.px(Math.round(cx - r * 0.55), Math.round(cy - r * 1.02), F.w2); break;
    case 'topknot': b.poly([[cx - r * 0.2, cy - r * 0.7], [cx - r * 0.25, cy + r * 0.5], [cx - r * 1.0, cy + r * 0.5], [cx - r * 1.05, cy - r * 0.4], [cx - r * 0.6, cy - r * 0.95]], HC); b.thick(cx - r * 0.6, cy - r * 1.05, cx + r * 0.4, cy - r * 1.25, r * 0.22, shade(hair, 1)); break;
    case 'pony': cap(0.35, 0.4); b.px(Math.round(cx + r * 0.6), Math.round(cy - r * 0.5), shade(hair, 3)); break;
    case 'bob': cap(0.45, 0.85); b.poly([[cx + r * 0.2, cy - r * 0.6], [cx + r * 0.9, cy - r * 0.7], [cx + r * 0.8, cy - r * 0.3], [cx + r * 0.3, cy - r * 0.3]], HC); break;
    case 'wrap': cap(0.2, 0.55); b.ellipse(cx - r * 0.2, cy - r * 0.75, r * 1.0, r * 0.45, shade(c.acc || R('i1 i2 i3 i4'), 2)); b.thick(cx - r * 0.9, cy - r * 0.6, cx - r * 1.5, cy - r * 0.2, r * 0.2, shade(c.acc || R('i1 i2 i3 i4'), 2)); b.px(Math.round(cx + r * 0.75), Math.round(cy - r * 0.2), shade(hair, 2)); break;
    case 'long': cap(0.5, 0.6); b.px(Math.round(cx - r * 0.5), Math.round(cy - r * 1.25), F.r4); b.px(Math.round(cx - r * 0.3), Math.round(cy - r * 1.35), F.y4); b.line(cx - r * 0.7, cy - r * 1.0, cx - r * 0.1, cy - r * 1.6, F.y3); break;
    case 'eboshi': cap(0.25, 0.4); b.poly([[cx - r * 0.7, cy - r * 0.8], [cx + r * 0.6, cy - r * 0.95], [cx + r * 0.1, cy - r * 2.6], [cx - r * 1.1, cy - r * 2.2]], shade(R('k0 k1 k2 g0'), 2)); break;
    case 'kid': cap(0.6, 0.45); b.ellipse(cx + r * 0.3, cy - r * 0.75, r * 0.6, r * 0.35, HC); break;
    case 'old': b.ellipse(cx - r * 0.3, cy - r * 0.5, r * 0.9, r * 0.7, shade(R('g2 g3 g4 g5'), 2)); b.ellipse(cx - r * 0.9, cy - r * 0.4, r * 0.45, r * 0.4, shade(R('g2 g3 g4 g5'), 2)); break;
    case 'modern': cap(0.4, 0.35); b.hl(Math.round(cx + r * 0.2), Math.round(cx + r * 0.95), Math.round(cy - r * 0.15), F.k2); b.px(Math.round(cx + r * 0.55), Math.round(cy - r * 0.05), F.g5); break;
    case 'bald': b.ellipse(cx - r * 0.5, cy + r * 0.1, r * 0.5, r * 0.4, shade(hair, 2)); break;
    case 'mask': cap(0.3, 0.6); b.rect(Math.round(cx - r * 0.2), Math.round(cy + r * 0.05), Math.round(r * 1.2), Math.round(r * 0.9), shade(R('k1 k2 g0 g1'), 2)); break;
    case 'headband': cap(0.3, 0.55); b.hl(Math.round(cx - r), Math.round(cx + r * 0.9), Math.round(cy - r * 0.55), F.w3); b.thick(cx - r * 0.6, cy - r * 1.05, cx + r * 0.3, cy - r * 1.25, r * 0.22, shade(hair, 1)); break;
    default: cap(0.3, 0.5);
  }
  if (c.hat === 'straw') { b.poly([[cx - r * 2.0, cy - r * 0.7], [cx + r * 2.0, cy - r * 0.7], [cx + r * 0.1, cy - r * 1.9]], function (x, y) { return FS.ramp(R('c1 c2 c3 c4'), 0.4 + (y - cy) / r * 0.2 + FS.hash(x, y) * 0.2, x, y); }); }
  if (c.extras && c.extras.indexOf('glasses') >= 0) { b.px(Math.round(cx + r * 0.45), Math.round(cy - r * 0.1), F.g5); }
  if (c.extras && c.extras.indexOf('brush') >= 0) { b.line(cx - r * 0.1, cy + r * 0.1, cx - r * 0.75, cy - r * 1.45, F.b5); b.px(Math.round(cx - r * 0.8), Math.round(cy - r * 1.55), F.k0); b.px(Math.round(cx - r * 0.85), Math.round(cy - r * 1.7), F.k0); }   // Pinsel hinter dem Ohr
}

function drawFront(b, c, p, sk, X, isBack, t) {
  const H = c.H, bd = c.build, top = c.top, low = c.low || c.top, skin = c.skin;
  const hip = X(sk.hip), neck = X(sk.neck), head = X(sk.head), hr = sk.hr, cx = hip[0];
  const shW = H * bd.sh, chW = H * bd.chest, waW = H * bd.waist, hiW = H * bd.hip;
  const lowType = c.lower || 'hakama';
  const fy = X([0, 0])[1];
  // Beine/Gewand
  const sp = (p.spread || 0) * H;
  const G = p.gait ? [0, 1].map(function (i) { const g = p.gait[i]; return { x: cx + (i ? -1 : 1) * (H * 0.04 + sp), y: fy + Math.round(g.y) - Math.round(g.lift) }; }) : null;
  if (lowType === 'hakama' && G) {   // 2.6: im Gehen von vorn folgt jede Hosenbahn ihrem Fuß
    [1, 0].forEach(function (i) { const s = i ? -1 : 1, hy = G[i].y - 1; b.poly([[cx, hip[1] - 2], [cx + s * hiW, hip[1] - 2], [cx + s * (hiW + H * 0.07 + sp), hy], [cx + s * 0.5, hy]], function (x, y) { return shade(low, 2 + (Math.abs(x - cx) < 1 ? -1 : 0) + (FS.bayer(x, y) < 0.1 ? -1 : 0)); }); });
    b.vl(Math.round(cx), Math.round(hip[1] + H * 0.15), Math.round(Math.min(G[0].y, G[1].y) - 1), shade(low, 1));
  } else if (lowType === 'hakama') { b.poly([[cx - hiW, hip[1] - 2], [cx + hiW, hip[1] - 2], [cx + hiW + H * 0.07 + sp, -2 + H * 1.3 - H * 1.3 + fy - 1], [cx - hiW - H * 0.07 - sp, fy - 1]], function (x, y) { return shade(low, 2 + (Math.abs(x - cx) < 1 ? -1 : 0) + (FS.bayer(x, y) < 0.1 ? -1 : 0)); }); b.vl(Math.round(cx), Math.round(hip[1] + H * 0.15), Math.round(fy - 1), shade(low, 1)); }
  else if (lowType === 'trousers' || lowType === 'short') { [-1, 1].forEach(function (s) { b.poly([[cx + s * 1, hip[1] - 2], [cx + s * hiW, hip[1] - 2], [cx + s * (hiW * 0.8 + sp), fy - (lowType === 'short' ? H * 0.12 : 1)], [cx + s * (H * 0.015 + sp), fy - (lowType === 'short' ? H * 0.12 : 1)]], shade(low, 2)); if (lowType === 'short') b.rect(Math.round(cx + s * (hiW * 0.45) - 1), Math.round(fy - H * 0.12), 3, Math.round(H * 0.11), shade(skin, 2)); }); }
  else { const hw = lowType === 'robe' ? hiW * 1.25 : hiW; b.poly([[cx - hiW, hip[1] - 2], [cx + hiW, hip[1] - 2], [cx + hw * 0.95, fy - 2], [cx - hw * 0.95, fy - 2]], function (x, y) { return shade(low, 2 + (FS.bayer(x, y) < 0.1 ? -1 : 0)); }); if (!isBack) b.line(cx + hiW * 0.3, hip[1], cx + hw * 0.1, fy - 2, shade(low, 1)); if (c.inner) b.hl(Math.round(cx - hw * 0.9), Math.round(cx + hw * 0.9), Math.round(fy - 3), shade(c.inner, 2)); }
  // Füße
  [-1, 1].forEach(function (s, j) { const fyy = G ? G[j ? 0 : 1].y : fy; b.rect(Math.round(cx + s * (H * 0.04 + sp) - 1), Math.round(fyy - 2), 3, 2, c.feet === 'bare' ? shade(skin, 2) : (c.feet === 'dark' ? F.k2 : F.w3)); });
  // Arme hinter dem Rumpf? Arme seitlich
  const armSide = function (s, a) {
    const shp = [cx + s * shW, neck[1] + H * 0.035], elb = [shp[0] + s * Math.sin(Math.min(a[0], 0.6) * 0.5 + 0.05) * H * 0.17, shp[1] + H * 0.165];
    const lo = a[1] * (a[0] > 0.6 ? 1 : 0.6), hnd = [elb[0] + s * H * 0.02 - s * Math.sin(lo) * H * 0.08, elb[1] + Math.cos(lo) * H * 0.15];
    limb(b, shp, elb, H * 0.045, H * 0.042, shade(c.armTop || top, 2));
    if (!c.tight) b.poly([[elb[0] - H * 0.045, elb[1] - 2], [elb[0] + H * 0.045, elb[1] - 2], [elb[0] + s * H * 0.02 + H * 0.04, elb[1] + H * 0.11 * (c.sleeve || 0.5) * 2], [elb[0] + s * H * 0.02 - H * 0.04, elb[1] + H * 0.11 * (c.sleeve || 0.5) * 2]], shade(c.armTop || top, 1));
    limb(b, elb, hnd, H * 0.024, H * 0.022, shade(skin, 2)); b.ellipse(hnd[0], hnd[1], H * 0.03, H * 0.03, shade(skin, 3));
  };
  armSide(-1, p.aB); armSide(1, p.aF);
  // Rumpf
  const sy = neck[1] + H * 0.02, chy = neck[1] + H * 0.11, way = hip[1] - H * 0.06;
  const body = [[cx - shW, sy], [cx + shW, sy], [cx + chW + bd.bust * H * 0.35, chy], [cx + waW, way], [cx + hiW, hip[1]], [cx - hiW, hip[1]], [cx - waW, way], [cx - chW - bd.bust * H * 0.35, chy]];
  b.poly(body, function (x, y) { return shade(top, 2 + (x < cx - shW * 0.5 ? -1 : 0) + (FS.bayer(x, y) < 0.08 ? 1 : 0)); });
  if (!isBack) {
    if (bd.bust) { [-1, 1].forEach(function (s) { b.ellipse(cx + s * chW * 0.5, chy + 1, chW * 0.55, H * 0.045, shade(top, 3)); b.hl(Math.round(cx + s * chW * 0.5 - chW * 0.4), Math.round(cx + s * chW * 0.5 + chW * 0.4), Math.round(chy + H * 0.045), shade(top, 1)); }); }
    b.line(cx - shW * 0.45, sy, cx + 1, sy + H * 0.13, c.inner ? shade(c.inner, 3) : F.w3); b.line(cx + shW * 0.45, sy, cx, sy + H * 0.12, c.inner ? shade(c.inner, 2) : F.w2);
    if ((c.extras || []).indexOf('armor') >= 0) { b.rect(Math.round(cx - chW), Math.round(chy - H * 0.04), Math.round(chW * 2), Math.round(way - chy + H * 0.06), shade(c.acc, 2)); for (let y = chy; y < way; y += 3) b.hl(Math.round(cx - chW), Math.round(cx + chW), Math.round(y), shade(c.acc, 0)); }
    if ((c.extras || []).indexOf('apron') >= 0) b.poly([[cx - chW * 0.8, chy + H * 0.04], [cx + chW * 0.8, chy + H * 0.04], [cx + hiW * 0.9, hip[1] + H * 0.25], [cx - hiW * 0.9, hip[1] + H * 0.25]], shade(R('m0 m1 m2 m3 m4'), 2));
  }
  if ((c.extras || []).indexOf('kataginu') >= 0) b.poly([[cx - shW - H * 0.08, sy - 1], [cx + shW + H * 0.08, sy - 1], [cx + chW * 0.7, way], [cx - chW * 0.7, way]], function (x, y) { return Math.abs(x - cx) < chW * 0.35 && !isBack ? T : shade(c.acc, 2); });
  if (c.sash) b.rect(Math.round(cx - waW - 1), Math.round(way - H * 0.02), Math.round(waW * 2 + 2), Math.max(2, Math.round(H * (c.obiW || 0.2) * 0.3)), shade(c.sash, 2));
  if (isBack && c.obiBow) b.ellipse(cx, way, H * 0.07, H * 0.045, shade(c.sash, 3));
  if ((c.extras || []).indexOf('swords') >= 0 && !p.sw) { b.thick(cx - waW - 1, way, cx - waW - H * 0.12, way + H * 0.22, 0.8, F.k2); b.thick(cx - waW, way - 1, cx - waW + H * 0.06, way - H * 0.06, 0.8, F.g1); }
  if ((c.extras || []).indexOf('spear') >= 0) { b.line(cx + shW + 3, fy - 1, cx + shW + 3, neck[1] - H * 0.6, F.b4); b.poly([[cx + shW + 2, neck[1] - H * 0.6], [cx + shW + 4, neck[1] - H * 0.6], [cx + shW + 3, neck[1] - H * 0.72]], F.g5); }
  // Kopf
  const hx = head[0], hy = head[1], r = hr, hair = c.hair, hs = c.hairStyle;
  b.rect(Math.round(hx - r * 0.35), Math.round(hy + r * 0.55), Math.max(2, Math.round(r * 0.7)), Math.round(r * 0.6), shade(skin, 2));
  if (hs === 'long') b.rect(Math.round(hx - r * 1.1), Math.round(hy - r * 0.2), Math.round(r * 2.2), Math.round(r * (isBack ? 4.5 : 2.2)), shade(hair, 2));
  if (hs === 'pony' && isBack) b.thick(hx, hy, hx, hy + r * 2.8, r * 0.35, shade(hair, 2));
  b.ellipse(hx, hy, r * 0.95, r, shade(skin, 3));
  const HC = shade(hair, 2);
  if (isBack) { b.ellipse(hx, hy - r * 0.1, r * 1.0, r * 0.95, HC); }
  else {
    const blink = ((t * 1000 + H * 97) % 3900) < 130 || !p.eyes;
    const ey = Math.round(hy - r * 0.05);
    [-1, 1].forEach(function (s) { const ex = Math.round(hx + s * r * 0.42 - (s > 0 ? 1 : 0)); b.px(ex, ey, blink ? shade(skin, 1) : F.k1); if (c.female && !blink) b.px(ex + (s > 0 ? 1 : -1), ey - 1, F.k2); b.px(ex, ey - 2, shade(hair, 1)); });
    const talk = p.talk && (Math.floor(t * 9) % 2);
    b.px(Math.round(hx - 0.5), Math.round(hy + r * 0.5), talk ? F.k1 : (c.lips || shade(skin, 1)));
    if (talk) b.px(Math.round(hx + 0.5), Math.round(hy + r * 0.5), F.k1);
    // Haare vorn
    const top0 = [[hx - r * 1.05, hy + r * 0.2], [hx - r * 1.0, hy - r * 0.6], [hx - r * 0.5, hy - r * 1.12], [hx + r * 0.5, hy - r * 1.12], [hx + r * 1.0, hy - r * 0.6], [hx + r * 1.05, hy + r * 0.2], [hx + r * 0.8, hy - r * 0.35], [hx - r * 0.8, hy - r * 0.35]];
    if (hs !== 'bald' && hs !== 'old') b.poly(top0, HC);
    if (hs === 'bob') { b.rect(Math.round(hx - r * 1.1), Math.round(hy - r * 0.4), Math.round(r * 0.4), Math.round(r * 1.2), HC); b.rect(Math.round(hx + r * 0.75), Math.round(hy - r * 0.4), Math.round(r * 0.4), Math.round(r * 1.2), HC); }
    if (hs === 'kid') b.rect(Math.round(hx - r * 0.5), Math.round(hy - r * 0.6), Math.round(r), Math.round(r * 0.35), HC);
    if (c.beard) b.hl(Math.round(hx - r * 0.5), Math.round(hx + r * 0.5), Math.round(hy + r * 0.75), shade(hair, 1));
    if (c.extras && c.extras.indexOf('glasses') >= 0) { b.hl(Math.round(hx - r * 0.7), Math.round(hx + r * 0.7), ey, F.g4); b.px(Math.round(hx - r * 0.42), ey, F.k1); b.px(Math.round(hx + r * 0.42) - 1, ey, F.k1); }
    if (hs === 'mask') b.rect(Math.round(hx - r * 0.9), Math.round(hy + r * 0.05), Math.round(r * 1.8), Math.round(r * 0.9), shade(R('k1 k2 g0 g1'), 2));
  }
  if (hs === 'ronin' || hs === 'topknot' || hs === 'headband') b.thick(hx, hy - r * 1.0, hx + r * 0.1, hy - r * 1.55, r * 0.22, shade(hair, 1));
  if (hs === 'headband') b.hl(Math.round(hx - r), Math.round(hx + r), Math.round(hy - r * 0.6), F.w3);
  if (hs === 'wrap') b.ellipse(hx, hy - r * 0.75, r * 1.1, r * 0.45, shade(c.acc || R('i1 i2 i3 i4'), 2));
  if (hs === 'old') { b.ellipse(hx, hy - r * 0.55, r * 1.0, r * 0.6, shade(R('g2 g3 g4 g5'), 2)); }
  if (hs === 'eboshi') b.poly([[hx - r * 0.8, hy - r * 0.8], [hx + r * 0.8, hy - r * 0.8], [hx + r * 0.5, hy - r * 2.6], [hx - r * 0.6, hy - r * 2.5]], shade(R('k0 k1 k2 g0'), 2));
  if (hs === 'long') { b.px(Math.round(hx + r * 0.7), Math.round(hy - r * 1.1), F.r4); b.px(Math.round(hx + r * 0.9), Math.round(hy - r * 1.25), F.y4); }
  if (c.hat === 'straw') b.poly([[hx - r * 2.0, hy - r * 0.6], [hx + r * 2.0, hy - r * 0.6], [hx, hy - r * 1.9]], function (x, y) { return FS.ramp(R('c1 c2 c3 c4'), 0.4 + FS.hash(x, y) * 0.3, x, y); });
}
})(FS);
