/* kampf.js — Kampfszenen als inszenierte Animation: überblendete Posen (echte Zwischenbilder), Kamera mit Zoom und
   Schwenk, Zeitlupe, Treffer-Standbild, Hiebbögen, Nachbilder, Staub, Funken, Wasser, fliegende Dinge, Augen-Einblendungen,
   Titel und Untertitel. Keine Reflexprüfung, kein Tod, jederzeit überspringbar; danach steht derselbe Fortschritt fest.
   Choreografien: Schritte mit relativer Wartezeit „w“ (ms Spielzeit) oder absoluter Zeit „t“. */
(function (K) {
'use strict';
const Kampf = { aktiv: false }; K.Kampf = Kampf;
K.KAEMPFE = K.KAEMPFE || {};
const W = 384, H = 216;
let def, zeit, real, hg, akteure, dinge, schritte, idx, aufl, wackel, blitz, textEl, titelEl, skipEl, teile, boegen, linien;
let kam, kamVon, zeitlupe, stopp, einblendung, dunkel, dunkelZiel, lichter;

function absolut(l) { let t = 0; return l.map(function (s) { if (s.t !== undefined) t = s.t; else t += (s.w || 0); return Object.assign({}, s, { t: t }); }); }
Kampf.spielen = function (id) {
  return new Promise(function (res) {
    def = K.KAEMPFE[id];
    if (K.EINST.kampfAuto) { res('übersprungen'); return; }
    aufl = res; zeit = 0; real = 0; idx = 0; wackel = 0; blitz = 0; teile = []; boegen = []; linien = 0; stopp = 0; zeitlupe = { f: 1, bis: 0 }; einblendung = null;
    dunkel = def.dunkel || 0; dunkelZiel = dunkel; lichter = def.lichter ? def.lichter.slice() : [];
    hg = K.leinwand(def.breite || W, H); const g = K.maler(hg); K.MALEN[def.hg](g, K.GS); if (K.MALEN[def.hg + 'Vorne'] && def.vorne !== false) K.MALEN[def.hg + 'Vorne'](g, K.GS);
    if (def.licht && def.licht !== 'tag') K.toenen(hg, def.licht);
    K.veredeln(hg, {});
    if (def.nachLicht) def.nachLicht(g);
    akteure = {}; dinge = {};
    Object.keys(def.akteure).forEach(function (k) {
      const a = def.akteure[k], sp = Object.assign({}, K.BES[a.sp || k]); if (a.waffe) sp.waffe = a.waffe;
      akteure[k] = { id: k, sp: sp, x: a.x, y: a.y, h: 0, dir: a.dir || 'r', pose: a.pose || 'k_atmen', P: null, P0: null, blendT: 0, blendD: 1, von: null, sprung: null, alpha: 1, sicht: a.sicht !== false, nachbild: false, spur: [], puffer: K.leinwand(K.FIG.w, K.FIG.h), puffer2: K.leinwand(K.FIG.w, K.FIG.h) };
    });
    (def.dinge || []).forEach(function (d) { dinge[d.id] = Object.assign({ rot: 0, sicht: true, h: 0 }, d); });
    const hart = K.EINST.blut !== false;
    schritte = absolut(def.schritte.filter(function (s) { return hart ? !s.ohneBlut : !s.nurBlut; }));
    def._dauer = schritte.length ? schritte[schritte.length - 1].t + 300 : def.dauer;
    kam = { x: def.kamera || 0, y: 0, s: 1 }; kamVon = null;
    Kampf.aktiv = true; K.pause = true; K.UI && K.UI.kino && K.UI.kino(false); document.body.classList.add('imKampf'); document.getElementById('ortsname').classList.remove('da');
    const r = document.getElementById('szeneRahmen');
    textEl = document.createElement('div'); textEl.id = 'kampfText'; textEl.style.cssText = 'position:absolute;left:50%;bottom:9%;transform:translateX(-50%);max-width:86%;text-align:center;color:#ece6da;background:rgba(8,10,16,.74);padding:6px 14px;border-radius:3px;font-size:calc(var(--fs)*.92);pointer-events:none;opacity:0;transition:opacity .35s';
    titelEl = document.createElement('div'); titelEl.style.cssText = 'position:absolute;left:0;right:0;top:38%;text-align:center;color:#ece6da;font-size:calc(var(--fs)*1.9);letter-spacing:.08em;text-shadow:0 3px 0 #0b0a0d,0 0 24px #0b0a0d;pointer-events:none;opacity:0;transition:opacity .6s';
    r.appendChild(textEl); r.appendChild(titelEl);
    skipEl = document.createElement('button'); skipEl.id = 'kampfSkip'; skipEl.className = 'knopf'; skipEl.textContent = def.skipText || 'Kampf überspringen ▸▸';
    skipEl.onclick = function () { ende('übersprungen'); };
    document.body.appendChild(skipEl);
    K.Ton && K.Ton.kampfMusik(true);
  });
};
function ende(art) {
  if (!Kampf.aktiv) return;
  Kampf.aktiv = false; K.pause = false; document.body.classList.remove('imKampf');
  [textEl, titelEl, skipEl].forEach(function (e) { if (e) e.remove(); });
  K.Ton && K.Ton.kampfMusik(false);
  const r = aufl; aufl = null; if (r) r(art);
}
Kampf.takt = function (dtReal) {
  real += dtReal;
  let dt = dtReal;
  if (stopp > 0) { stopp -= dtReal; dt = 0; }
  else { if (real < zeitlupe.bis) dt *= zeitlupe.f; }
  zeit += dt;
  while (idx < schritte.length && schritte[idx].t <= zeit) { ausfuehren(schritte[idx]); idx++; }
  Object.keys(akteure).forEach(function (k) { bewegen(akteure[k], dt); });
  Object.keys(dinge).forEach(function (k) { const d = dinge[k]; if (d.folgt && akteure[d.folgt]) { const f = akteure[d.folgt]; d.x = f.x + (f.dir === 'l' ? -d.fx : d.fx); d.y = f.y + 0.5; d.h = f.h - d.fy; } if (d.flug) { const p = K.clamp((zeit - d.flug.t) / d.flug.d, 0, 1); d.x = d.flug.x0 + (d.flug.x1 - d.flug.x0) * p; d.y = d.flug.y0 + (d.flug.y1 - d.flug.y0) * p; d.h = Math.sin(p * Math.PI) * d.flug.h; d.rot = d.flug.r0 + d.flug.dreh * p; if (p >= 1) { if (d.flug.staub) staub(d.x, d.y, 10); if (d.flug.spritzer) spritzer(d.x, d.y, 18); d.flug = null; } } });
  if (kamVon) { const p = K.clamp((zeit - kamVon.t) / kamVon.d, 0, 1), e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2; kam.x = kamVon.x0 + (kamVon.x1 - kamVon.x0) * e; kam.s = kamVon.s0 + (kamVon.s1 - kamVon.s0) * e; kam.y = kamVon.y0 + (kamVon.y1 - kamVon.y0) * e; if (p >= 1) kamVon = null; }
  dunkel += (dunkelZiel - dunkel) * Math.min(1, dt / 400);
  teile.forEach(function (f) { f.x += f.vx * dt / 1000; f.y += f.vy * dt / 1000; f.vy += (f.g || 0) * dt / 1000; f.vx *= f.reib || 1; f.l -= dt; if (f.rauch) f.w = Math.min(7, f.w + dt / 220); if (f.boden !== undefined && f.y >= f.boden && f.vy > 0) { const hx = hg.getContext('2d'); hx.fillStyle = Math.random() < 0.6 ? '#50241a' : '#351812'; hx.fillRect(Math.round(f.x), Math.round(f.boden), Math.random() < 0.3 ? 2 : 1, 1); f.l = 0; } });
  teile = teile.filter(function (f) { return f.l > 0; });
  boegen.forEach(function (b) { b.l -= dt; }); boegen = boegen.filter(function (b) { return b.l > 0; });
  if (linien > 0) linien -= dt;
  if (einblendung && real > einblendung.bis) einblendung = null;
  if (def.umgebung) def.umgebung(dt, zeit, teile);
  zeichnen();
  if (zeit >= (def._dauer || def.dauer)) ende('gesehen');
};
function bewegen(a, dt) {
  if (a.von) { const p = K.clamp((zeit - a.von.t) / a.von.d, 0, 1), e = a.von.linear ? p : (p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2); const ox = a.x; a.x = a.von.x0 + (a.von.x1 - a.von.x0) * e; a.y = a.von.y0 + (a.von.y1 - a.von.y0) * e; if (a.von.staub && Math.abs(a.x - ox) > 0.2 && Math.random() < 0.5) staub(a.x - (a.x > ox ? 4 : -4), a.y, 1); if (p >= 1) a.von = null; }
  if (a.sprung) { const p = K.clamp((zeit - a.sprung.t) / a.sprung.d, 0, 1); a.h = Math.sin(p * Math.PI) * a.sprung.h; if (p >= 1) { a.h = 0; a.sprung = null; staub(a.x, a.y, 8); } }
  if (a.blendT < a.blendD) a.blendT += dt;
}
function staub(x, y, n) { const farbe = def.staubFarben || ['#7c6f62', '#615449', '#9d9183']; for (let i = 0; i < n; i++) teile.push({ x: x + (Math.random() - 0.5) * 6, y: y - Math.random() * 2, vx: (Math.random() - 0.5) * 40, vy: -10 - Math.random() * 24, g: 30, l: 400 + Math.random() * 500, c: farbe[i % farbe.length], w: Math.random() < 0.4 ? 2 : 1 }); }
function spritzer(x, y, n) { for (let i = 0; i < n; i++) teile.push({ x: x, y: y, vx: (Math.random() - 0.5) * 90, vy: -50 - Math.random() * 90, g: 260, l: 700, c: Math.random() < 0.5 ? '#b9cbc9' : '#849e9f', w: 1 }); }
function funken(x, y, n) { for (let i = 0; i < n; i++) teile.push({ x: x, y: y, vx: (Math.random() - 0.5) * 220, vy: -Math.random() * 160, g: 320, l: 250 + Math.random() * 300, c: Math.random() < 0.5 ? '#fbecc4' : '#f2c878', w: 1 }); }
function splitter(x, y, n) { for (let i = 0; i < n; i++) teile.push({ x: x, y: y, vx: (Math.random() - 0.5) * 160, vy: -40 - Math.random() * 120, g: 300, l: 800, c: Math.random() < 0.5 ? '#7c6f62' : '#392f28', w: 2 }); }
function blut(x, y, n, richtung, boden) { if (K.EINST.blut === false) return; for (let i = 0; i < n; i++) teile.push({ x: x + (Math.random() - 0.5) * 3, y: y + (Math.random() - 0.5) * 3, vx: (richtung || 0) * (40 + Math.random() * 110) + (Math.random() - 0.5) * 60, vy: -30 - Math.random() * 110, g: 340, l: 1600, c: Math.random() < 0.55 ? '#6d3224' : (Math.random() < 0.5 ? '#50241a' : '#a8402c'), w: Math.random() < 0.35 ? 2 : 1, boden: boden }); }
function rauch(x, y, n) { for (let i = 0; i < n; i++) teile.push({ x: x + (Math.random() - 0.5) * 16, y: y - Math.random() * 30, vx: (Math.random() - 0.5) * 30, vy: -8 - Math.random() * 12, l: 1800 + Math.random() * 900, c: Math.random() < 0.5 ? '#84878d' : '#a5a8ac', w: 3 + Math.random() * 3, rauch: true }); }
function blaetter(x, y, n) { const f = ['#88432f', '#a25a41', '#a8402c', '#928857']; for (let i = 0; i < n; i++) teile.push({ x: x, y: y, vx: (Math.random() - 0.5) * 120, vy: -30 - Math.random() * 80, g: 40, reib: 0.995, l: 2000, c: f[i % 4], w: 2 }); }
function ausfuehren(s) {
  const a = s.a ? akteure[s.a] : null;
  if (a) {
    if (s.waffe !== undefined) a.sp.waffe = s.waffe;
    if (s.pose) { a.P0 = a.P || null; a.pose = s.pose; a.blendT = 0; a.blendD = s.blend !== undefined ? s.blend : 130; }
    if (s.dir) a.dir = s.dir;
    if (s.x !== undefined || s.y !== undefined) { if (s.d) a.von = { t: zeit, d: s.d, x0: a.x, y0: a.y, x1: s.x !== undefined ? s.x : a.x, y1: s.y !== undefined ? s.y : a.y, staub: s.staub, linear: s.linear }; else { if (s.x !== undefined) a.x = s.x; if (s.y !== undefined) a.y = s.y; } }
    if (s.sprung) a.sprung = { t: zeit, d: s.sprung[1], h: s.sprung[0] };
    if (s.sicht !== undefined) a.sicht = s.sicht;
    if (s.alpha !== undefined) a.alpha = s.alpha;
    if (s.nachbild !== undefined) { a.nachbild = s.nachbild; a.spur = []; }
  }
  if (s.ding) { const d = dinge[s.ding]; if (s.flug) d.flug = { t: zeit, d: s.flug.d, x0: d.x, y0: d.y, x1: s.flug.x, y1: s.flug.y, h: s.flug.h || 0, r0: d.rot, dreh: s.flug.dreh || 0, staub: s.flug.staub, spritzer: s.flug.spritzer }; if (s.sicht !== undefined) d.sicht = s.sicht; if (s.dx !== undefined) d.x = s.dx; if (s.dy !== undefined) d.y = s.dy; if (s.rot !== undefined) d.rot = s.rot; if (s.art) d.art = s.art; if (s.folgt !== undefined) { d.folgt = s.folgt; if (s.fx !== undefined) d.fx = s.fx; if (s.fy !== undefined) d.fy = s.fy; if (!s.folgt) d.h = 0; } if (s.leuchtet !== undefined) d.leuchtet = s.leuchtet; }
  if (s.ton) K.Ton && K.Ton.effekt(s.ton);
  if (s.wackel) wackel = s.wackel;
  if (s.blitz) blitz = s.blitz === true ? 1 : s.blitz;
  if (s.stopp) stopp = s.stopp;
  if (s.zeitlupe) zeitlupe = { f: s.zeitlupe[0], bis: real + s.zeitlupe[1] };
  if (s.kamera) kamVon = { t: zeit, d: s.kamera.d || 1, x0: kam.x, y0: kam.y, s0: kam.s, x1: s.kamera.c !== undefined ? s.kamera.c - W / 2 : (s.kamera.x !== undefined ? s.kamera.x : kam.x), y1: s.kamera.y !== undefined ? s.kamera.y : kam.y, s1: s.kamera.s || kam.s };
  if (s.funken) funken(s.funken[0], s.funken[1], s.funken[2] || 14);
  if (s.staub) staub(s.staub[0], s.staub[1], s.staub[2] || 10);
  if (s.spritzer) spritzer(s.spritzer[0], s.spritzer[1], s.spritzer[2] || 20);
  if (s.splitter) splitter(s.splitter[0], s.splitter[1], s.splitter[2] || 12);
  if (s.blut) blut(s.blut[0], s.blut[1], s.blut[2] || 20, s.blut[3] || 0, s.blut[4]);
  if (s.rauch) rauch(s.rauch[0], s.rauch[1], s.rauch[2] || 24);
  if (s.blutig) { const z = akteure[s.blutig]; if (z) z.sp.blutig = K.EINST.blut !== false; }
  if (s.kopflos) { const z = akteure[s.kopflos]; if (z) z.sp.ohneKopf = true; }
  if (s.blaetter) blaetter(s.blaetter[0], s.blaetter[1], s.blaetter[2] || 20);
  if (s.bogen) boegen.push({ x: s.bogen[0], y: s.bogen[1], r: s.bogen[2], a0: s.bogen[3], a1: s.bogen[4], l: 220, L: 220, c: s.bogenFarbe || '#fbecc4' });
  if (s.linien) linien = s.linien;
  if (s.einblendung) einblendung = { wer: s.einblendung[0], text: s.einblendung[1] || '', von: real, bis: real + (s.einblendung[2] || 1300), seite: s.einblendung[3] || 'l' };
  if (s.dunkel !== undefined) dunkelZiel = s.dunkel;
  if (s.licht) lichter = s.licht;
  if (s.text !== undefined) { textEl.textContent = s.text; textEl.style.opacity = s.text ? 1 : 0; }
  if (s.titel !== undefined) { titelEl.textContent = s.titel; titelEl.style.opacity = s.titel ? 1 : 0; }
  if (s.f) s.f(akteure, dinge, teile);
}
// ------------------------------------------------------------ Dinge, die fliegen, fallen, liegen
function dingZeichnen(ctx, d) {
  ctx.save(); ctx.translate(Math.round(d.x), Math.round(d.y - d.h)); ctx.rotate(d.rot);
  const f = function (c, x, y, w, h) { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };
  if (d.art === 'messer') { f('#c6c8c9', 0, -1, 7, 1); f('#84878d', 0, 0, 7, 1); f('#29211c', -3, -1, 3, 2); }
  else if (d.art === 'schwert') { f('#e3e4e1', 0, -1, 22, 1); f('#84878d', 0, 0, 22, 1); f('#928857', -1, -2, 1, 4); f('#202227', -6, -1, 5, 2); }
  else if (d.art === 'stange') { f('#202227', -14, -1, 28, 2); f('#392f28', -14, -1, 28, 1); }
  else if (d.art === 'stock') { f('#615449', -12, -1, 24, 2); f('#7c6f62', -12, -1, 24, 1); }
  else if (d.art === 'eimer') { f('#4b4036', -5, -10, 10, 10); f('#726a42', -5, -8, 10, 1); f('#726a42', -5, -3, 10, 1); f('#2a434c', -4, -10, 8, 1); }
  else if (d.art === 'kasten') { f('#615449', -9, -12, 18, 12); f('#7c6f62', -9, -12, 18, 2); f('#2c3e65', -1, -12, 2, 12); f('#34363b', -9, -12, 2, 2); f('#34363b', 7, -12, 2, 2); }
  else if (d.art === 'laterne') { f('#29211c', 0, -12, 1, 4); f('#f2c878', -3, -8, 7, 9); f('#fbecc4', -1, -6, 3, 5); f('#15161a', -3, -8, 7, 1); f('#15161a', -3, 0, 7, 1); }
  else if (d.art === 'blatt') { f('#e3e4e1', -6, -4, 12, 8); f('#202227', -4, -2, 6, 1); f('#202227', -4, 0, 8, 1); }
  else if (d.art === 'balken') { f('#15161a', -26, -3, 52, 6); f('#202227', -26, -3, 52, 2); }
  else if (d.art === 'shuriken') { ctx.fillStyle = '#a5a8ac'; ctx.fillRect(-3, 0, 7, 1); ctx.fillRect(0, -3, 1, 7); ctx.fillStyle = '#4b4e54'; ctx.fillRect(-1, -1, 3, 3); }
  else if (d.art === 'tablett') { f('#e3e4e1', -14, -1, 28, 2); f('#988d80', -8, -6, 16, 5); f('#7c6f62', -8, -6, 16, 1); f('#c6c8c9', -6, -8, 12, 2); f('#202227', -3, -9, 7, 1); }
  else if (d.art === 'kopf') { if (!d.bild) d.bild = K.kopfBild(K.BES[d.sp || 'soanWeiss']); ctx.drawImage(d.bild, -6, -14); }
  else if (d.art === 'buendel') { f('#405582', -5, -6, 10, 7); f('#63779f', -5, -6, 10, 1); }
  ctx.restore();
  if (d.leuchtet) glow(ctx, d.x, d.y - d.h - 4, 30);
}
function glow(ctx, x, y, r) { const g = ctx.createRadialGradient(x, y, 2, x, y, r); g.addColorStop(0, 'rgba(255,210,122,0.55)'); g.addColorStop(1, 'rgba(255,210,122,0)'); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); }
// ------------------------------------------------------------ Zeichnen
function figurBild(a) {
  let B = K.figurPose(a.sp, a.pose, (a.pose === 'k_laufen' || a.pose === 'gehen' || a.pose === 'tragen') ? zeit / 85 : zeit / 400);
  const t = a.blendD ? K.clamp(a.blendT / a.blendD, 0, 1) : 1;
  const e = 1 - Math.pow(1 - t, 3);
  const P = (a.P0 && t < 1) ? K.posenMix(a.P0, B, e) : B;
  a.P = P;
  const cv = K.figurFrei(a.puffer, a.sp, P);
  const ton = a.hell ? null : (def.figurTon || (def.licht === 'nacht' ? 'nacht' : def.licht === 'regen' ? 'regen' : def.licht === 'abend' ? 'abend' : null));
  if (ton) { const x = a.puffer2.getContext('2d'); x.clearRect(0, 0, a.puffer2.width, a.puffer2.height); x.drawImage(cv, 0, 0); K.toenen(a.puffer2, ton === 'nacht' ? 'nachtFigur' : ton); return a.puffer2; }
  return cv;
}
function figurMalen(ctx, cv, x, y, dir, alpha) {
  if (alpha !== undefined && alpha !== 1) ctx.globalAlpha = alpha;
  if (dir === 'l') { ctx.save(); ctx.translate(Math.round(x) + 1, 0); ctx.scale(-1, 1); ctx.drawImage(cv, -K.FIG.ox, Math.round(y) - K.FIG.oy); ctx.restore(); }
  else ctx.drawImage(cv, Math.round(x) - K.FIG.ox, Math.round(y) - K.FIG.oy);
  ctx.globalAlpha = 1;
}
function zeichnen() {
  const ctx = K.ctx();
  ctx.fillStyle = '#0b0b0e'; ctx.fillRect(0, 0, W, H);
  const wx = wackel > 0 ? (Math.random() - 0.5) * wackel * 2 : 0, wy = wackel > 0 ? (Math.random() - 0.5) * wackel : 0; wackel = Math.max(0, wackel - 0.2);
  ctx.save();
  // Kamera: kam.x = linke Kante bei Zoom 1; Zoom um die Bildmitte des Ausschnitts
  const s = kam.s, cx = kam.x + W / 2, cy = (def.boden || 192) - 74 / s + kam.y * 0.3;
  ctx.translate(W / 2 + wx, H / 2 + wy); ctx.scale(s, s); ctx.translate(-cx, -cy);
  ctx.drawImage(hg, 0, 0);
  if (def.hinten) def.hinten(ctx, zeit);
  // Schatten, dann Dinge und Figuren nach Fußlinie
  const l = [];
  Object.keys(akteure).forEach(function (k) { const a = akteure[k]; if (a.sicht) l.push({ y: a.y, a: a }); });
  Object.keys(dinge).forEach(function (k) { const d = dinge[k]; if (d.sicht) l.push({ y: d.y + (d.vorn ? 50 : 0), d: d }); });
  l.sort(function (p, q) { return p.y - q.y; });
  l.forEach(function (o) {
    if (o.d) { dingZeichnen(ctx, o.d); return; }
    const a = o.a;
    K.figurSchatten(ctx, a.x, a.y, 7 - Math.min(4, a.h / 6));
    const cv = figurBild(a);
    if (a.nachbild) { a.spur.forEach(function (sp, i) { figurMalen(ctx, sp.c, sp.x, sp.y, sp.dir, 0.12 + i * 0.06); }); const kopie = K.leinwand(cv.width, cv.height); kopie.getContext('2d').drawImage(cv, 0, 0); a.spur.push({ c: kopie, x: a.x, y: a.y - a.h, dir: a.dir }); if (a.spur.length > 4) a.spur.shift(); }
    figurMalen(ctx, cv, a.x, a.y - a.h, a.dir, a.alpha);
  });
  // Teilchen
  teile.forEach(function (f) { ctx.globalAlpha = f.rauch ? Math.min(0.55, f.l / 1500) : Math.min(1, f.l / 200); ctx.fillStyle = f.c; const w = Math.round(f.w || 1); ctx.fillRect(Math.round(f.x - (f.rauch ? w / 2 : 0)), Math.round(f.y - (f.rauch ? w / 2 : 0)), w, w); });
  ctx.globalAlpha = 1;
  // Hiebbögen
  boegen.forEach(function (b) {
    const p = b.l / b.L; ctx.strokeStyle = b.c; ctx.globalAlpha = p; ctx.lineWidth = 2.2 * p + 0.6;
    ctx.beginPath(); ctx.arc(b.x, b.y, b.r, b.a0, b.a1, b.a1 < b.a0); ctx.stroke();
    ctx.lineWidth = 1; ctx.globalAlpha = p * 0.5; ctx.beginPath(); ctx.arc(b.x, b.y, b.r - 3, b.a0, b.a1, b.a1 < b.a0); ctx.stroke(); ctx.globalAlpha = 1;
  });
  if (def.vorn) def.vorn(ctx, zeit);
  ctx.restore();
  // Dunkelheit mit Lichtinseln
  if (dunkel > 0.01) {
    ctx.save(); ctx.globalAlpha = dunkel; ctx.fillStyle = '#05060c'; ctx.fillRect(0, 0, W, H); ctx.restore();
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    const quellen = lichter.map(function (q) { return typeof q === 'string' ? (akteure[q] || dinge[q]) : q; });
    quellen.forEach(function (q) { if (!q || q.sicht === false) return; const sx = (q.x - cx) * s + W / 2, sy = (q.y - (q.h || 0) - 30 - cy) * s + H / 2; const g = ctx.createRadialGradient(sx, sy, 2, sx, sy, 46 * s); g.addColorStop(0, 'rgba(120,90,40,' + (0.55 * dunkel) + ')'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(sx - 60 * s, sy - 60 * s, 120 * s, 120 * s); });
    ctx.restore();
  }
  if (def.regen) { ctx.fillStyle = '#7d8ca2'; const lupe = real < zeitlupe.bis ? zeitlupe.f : 1; for (let i = 0; i < 110; i++) { const x = (i * 53 + zeit * 0.05 * (i % 3 + 1)) % 400 - 8, y = (i * 37 + zeit * 0.42) % 230 - 10; ctx.fillRect(Math.round(x), Math.round(y), 1, lupe < 1 ? 2 : 5); } }
  // Tempolinien
  if (linien > 0) { ctx.strokeStyle = 'rgba(227,228,225,0.5)'; ctx.lineWidth = 1; for (let i = 0; i < 26; i++) { const y = 20 + ((i * 47 + Math.floor(zeit / 30) * 13) % 176); const x = (i * 71) % W; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 40 + (i % 5) * 12, y); ctx.stroke(); } }
  // Augen-Einblendung (Schnitt auf die Augen): enger Ausschnitt, abgedunkelt, mit Vignette
  if (einblendung) {
    const p = K.clamp((real - einblendung.von) / 200, 0, 1), q = K.clamp((einblendung.bis - real) / 200, 0, 1), k = Math.min(p, q);
    const bh = 58, by = 60, bw = Math.round(W * k), bx = einblendung.seite === 'l' ? 0 : W - bw;
    ctx.fillStyle = '#0b0b0e'; ctx.fillRect(bx, by - 3, bw, bh + 6);
    const b = K.bildnis(einblendung.wer, 'ernst');
    ctx.save(); ctx.beginPath(); ctx.rect(bx, by, bw, bh); ctx.clip();
    ctx.imageSmoothingEnabled = false;
    const sx = (einblendung.seite === 'l' ? bw - W : W - bw) * 0.35;
    ctx.drawImage(b, 6, 12, 28, 8, Math.round(sx + 24), by - 8, 336, 96);
    ctx.fillStyle = 'rgba(8,10,16,0.28)'; ctx.fillRect(bx, by, bw, bh);
    const gl = ctx.createLinearGradient(0, 0, W, 0); gl.addColorStop(0, 'rgba(8,10,16,1)'); gl.addColorStop(0.22, 'rgba(8,10,16,0)'); gl.addColorStop(0.78, 'rgba(8,10,16,0)'); gl.addColorStop(1, 'rgba(8,10,16,1)');
    ctx.fillStyle = gl; ctx.fillRect(bx, by, bw, bh);
    ctx.restore();
    ctx.fillStyle = '#a8402c'; ctx.fillRect(bx, by - 3, bw, 1); ctx.fillRect(bx, by + bh + 2, bw, 1);
  }
  if (blitz > 0) { ctx.globalAlpha = Math.min(1, blitz) * 0.7; ctx.fillStyle = '#fbecc4'; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; blitz = Math.max(0, blitz - 0.1); }
  ctx.fillStyle = '#0b0b0e'; ctx.fillRect(0, 0, W, 14); ctx.fillRect(0, H - 14, W, 14);
}
})(K);
