/* leben.js — Eigenleben der Szene: Figuren atmen, blinzeln, schauen sich um, arbeiten; Passanten gehen durch die
   Straßen; dazu Licht und Schatten (Lichtschächte, Abendlicht, Vignette) und bewegte Umgebung: Vögel, Rauch, Dampf,
   Wasserglitzern, fallendes Laub, Lichtstaub, flackernde Lampen, Regenringe. */
(function (K) {
'use strict';
const L = {}; K.Leben = L;
const W = 384, H = 216;
// ---------------------------------------------------------------- Arbeiten der Figuren: [Pose, Dauer ms, Ansicht?]
const ARBEIT = {
  ofumi: [['stehen', 2600], ['stehen', 1600, 'b'], ['greifen', 1400, 'b'], ['stehen', 900, 'b'], ['denken', 1500], ['stehen', 2200]],
  kihei: [['greifen', 1800], ['stehen', 1200], ['denken', 1600], ['greifen', 2200]],
  magd: [['buecken', 1800], ['greifen', 1200], ['buecken', 2000], ['stehen', 1400]],
  okiku: [['greifen', 1600], ['stehen', 1000, 'b'], ['greifen', 1400, 'b'], ['stehen', 1600]],
  sumiya: [['buecken', 2000], ['stehen', 1400], ['greifen', 1600], ['stehen', 1800, 'l']],
  yanagiya: [['denken', 1800], ['stehen', 2400], ['reden', 1200], ['stehen', 2000]],
  orin: [['greifen', 1600], ['buecken', 1200], ['greifen', 1800], ['stehen', 900]],
  torknecht: [['stehen', 2400], ['stehen', 1800, 'l'], ['stehen', 2000, 'r']],
  faechermacherin: [['reden', 1400], ['stehen', 2000], ['greifen', 1400, 'b'], ['stehen', 1600]],
  osen: [['stehen', 3200], ['denken', 1800], ['stehen', 2600, 'b']],
  sumiya2: [], kanbei: [['stehen', 4200], ['stehen', 1600, 'f'], ['stehen', 3800]],
  masuya: [['sitzen', 3000], ['reden', 1600]],
  genshichi: [['sitzen', 1400], ['reden', 2200], ['sitzen', 1800], ['reden', 1600]]
};
function idle(a, dt, jetzt, raum) {
  const s = a._i || (a._i = { t: 800 + Math.random() * 2500, schritt: 0, blink: 1500 + Math.random() * 3000, grund: a.ansicht, posen: ARBEIT[a.id] || null });
  // Blinzeln
  s.blink -= dt; if (s.blink <= 0) { a.blink = !a.blink; s.blink = a.blink ? 130 : 2200 + Math.random() * 3800; }
  if (K.inSkript() || a.weg.length || a.leben || a.redet || a._statist) return;
  if (a.anim !== 'stehen' && a.anim !== 'sitzen' && !s.aktiv) return;
  // Jūbei nah: hinschauen
  const j = K.AKT.jubei;
  if (j && j.sichtbar && Math.abs(j.x - a.x) < 46 && Math.abs(j.y - a.y) < 26 && a.anim !== 'sitzen') { a.ansicht = j.x < a.x ? 'l' : 'r'; return; }
  s.t -= dt; if (s.t > 0) return;
  if (s.posen && s.posen.length) {
    const p = s.posen[s.schritt % s.posen.length]; s.schritt++;
    s.aktiv = true; a.anim = p[0] === 'sitzen' ? 'sitzen' : p[0]; a.ansicht = p[2] || s.grund; s.t = p[1] * (0.8 + Math.random() * 0.4);
    if (a.anim === 'sitzen' || a.anim === 'stehen') s.aktiv = false;
    return;
  }
  // allgemeines Umschauen und Gesten
  const r = Math.random();
  if (r < 0.35) { a.ansicht = a.ansicht === 'l' ? 'r' : 'l'; s.t = 1400 + Math.random() * 1800; s.zurueck = true; }
  else if (r < 0.55 && a.anim !== 'sitzen') { a.anim = 'denken'; s.aktiv = true; s.t = 1300; }
  else if (r < 0.7 && a.anim !== 'sitzen') { a.ansicht = 'f'; s.t = 1100; }
  else { a.anim = a.anim === 'sitzen' ? 'sitzen' : 'stehen'; a.ansicht = s.grund; s.aktiv = false; s.t = 2200 + Math.random() * 3200; }
}
// ---------------------------------------------------------------- Passanten
const STATISTEN = {
  gasse: { sp: ['passantin', 'traeger2', 'moench', 'traeger3', 'kunde', 'magd', 'bote', 'handwerker', 'bauer'], y: [180, 210], takt: [5000, 11000] },
  kamigasse: { sp: ['gefolgsmann', 'wache', 'gast', 'moench', 'gefolgsmann', 'bote'], y: [176, 208], takt: [6000, 13000] },
  ufer: { sp: ['traeger2', 'traeger3', 'passantin', 'kunde', 'bauer', 'bote'], y: [178, 210], takt: [5000, 10000] },
  yanagiya: { sp: ['magd', 'torknecht'], y: [186, 206], takt: [12000, 20000] }
};
let statNr = 0, statTakt = 3000;
function statisten(dt, raum) {
  const c = STATISTEN[raum.id]; if (!c || K.Kampf && K.Kampf.aktiv) return;
  if (raum.id === 'ufer' && K.GS.akt === 5 && !K.GS.flags.gonrokuMit) return;
  statTakt -= dt; if (statTakt > 0) return;
  statTakt = c.takt[0] + Math.random() * (c.takt[1] - c.takt[0]);
  const vonLinks = Math.random() < 0.5, id = 'stat' + (statNr++), sp = c.sp[Math.floor(Math.random() * c.sp.length)];
  const y = c.y[0] + Math.random() * (c.y[1] - c.y[0]), x0 = vonLinks ? -20 : raum.breite + 20, x1 = vonLinks ? raum.breite + 20 : -20;
  const a = K.akteur(id, K.BES[sp], x0, y, vonLinks ? 'r' : 'l'); a._statist = true; a._gesetzt = false; a.tempo = sp === 'bote' ? 72 : 34 + Math.random() * 22;
  if (sp === 'traeger2') a.sp = K.BES.traeger2;
  a.weg = [[x1, y + (Math.random() - 0.5) * 8]]; a.anim = sp === 'traeger2' ? 'tragen' : 'gehen';
  a.fertig = function () { K.figurWeg(id); };
}
// ---------------------------------------------------------------- Licht und Stimmung je Ort
const ATMO = {
  gasse: { schattenband: [150, 22], licht: [[0, 0, 'rgba(226,232,240,0.07)'], [1, 1, 'rgba(14,22,48,0.18)']], vignette: 0.35, voegel: true, staub: [[0, 150, 640, 66]] },
  brandhof: { schattenband: [118, 14], licht: [[0, 0, 'rgba(210,216,224,0.08)'], [1, 1, 'rgba(14,20,40,0.24)']], vignette: 0.4, voegel: 'kraehen', rauch: [[150, 150], [236, 140], [330, 160], [200, 170]], asche: true },
  kontor: { licht: [[1, 0, 'rgba(230,236,244,0.09)'], [0, 1, 'rgba(8,12,28,0.38)']], vignette: 0.55, schacht: [[334, 40, 46, 120, -60]], flackern: [[233, 145, 18]] },
  studier: { licht: [[1, 0, 'rgba(232,238,246,0.11)'], [0, 1, 'rgba(8,12,28,0.32)']], vignette: 0.5, schacht: [[256, 24, 118, 100, -90]] },
  yanagiya: { schattenband: [134, 16], licht: [[0, 0, 'rgba(226,232,240,0.06)'], [1, 1, 'rgba(14,22,48,0.2)']], vignette: 0.35, rauch: [[456, 100], [484, 100]], dampf: [[456, 102]], voegel: true },
  aburaya: { licht: [[0.5, 0, 'rgba(200,210,224,0.04)'], [0, 1, 'rgba(8,10,16,0.46)']], vignette: 0.6, dampf: [[161, 138]], flackern: [[230, 68, 14], [258, 68, 14]] },
  ufer: { licht: [[0, 0, 'rgba(214,224,234,0.12)'], [1, 1, 'rgba(30,42,60,0.18)']], vignette: 0.28, glitzern: [[0, 100, 640, 46]], voegel: 'reiher' },
  ufernacht: { licht: [[0, 0, 'rgba(30,40,80,0.22)'], [1, 1, 'rgba(0,0,10,0.4)']], vignette: 0.6, glitzern: [[0, 100, 640, 46, true]], flackern: [[360, 146, 26]] },
  kamigasse: { schattenband: [146, 18], licht: [[0, 0, 'rgba(224,230,240,0.08)'], [1, 1, 'rgba(14,22,50,0.2)']], vignette: 0.32, laub: [[90, 60, 70, 40], [440, 60, 60, 30]], voegel: 'gaense' },
  vordach: { licht: [[0, 0, 'rgba(228,234,242,0.07)'], [0.5, 1, 'rgba(8,12,30,0.34)']], vignette: 0.5, schacht: [[40, 44, 70, 92, 50], [196, 70, 84, 66, 50]] },
  kueche: { licht: [[0, 0, 'rgba(220,226,234,0.06)'], [1, 1, 'rgba(10,14,32,0.28)']], vignette: 0.4, rauch: [[48, 108], [84, 108], [120, 108]], dampf: [[48, 110], [120, 110]] },
  innenhof: { licht: [[0, 0, 'rgba(120,140,170,0.14)'], [1, 1, 'rgba(8,10,20,0.34)']], vignette: 0.5, ringe: [[20, 166, 60, 6], [230, 172, 70, 6], [300, 206, 60, 6], [60, 204, 40, 6]] },
  masuyaHof: { schattenband: [142, 16], licht: [[1, 0, 'rgba(60,76,120,0.16)'], [0, 1, 'rgba(6,8,18,0.42)']], vignette: 0.42, staub: [[0, 140, 448, 76]] },
  chashitsu: { licht: [[0.4, 0, 'rgba(226,232,240,0.06)'], [0, 1, 'rgba(10,10,14,0.4)']], vignette: 0.6, dampf: [[191, 158]], schacht: [[150, 46, 54, 40, 40], [240, 56, 36, 30, 40]] },
  mizuya: { licht: [[1, 0, 'rgba(228,234,242,0.08)'], [0, 1, 'rgba(8,12,28,0.34)']], vignette: 0.5, schacht: [[260, 30, 80, 46, -50]], dampf: [[260, 82]] }
};
let teile = [], voegel = [], vogelTakt = 4000;
L.betreten = function () { teile = []; voegel = []; statTakt = 2500; vogelTakt = 2000; };
L.takt = function (dt, jetzt, raum) {
  if (!raum) return;
  Object.keys(K.AKT).forEach(function (k) { if (k !== 'jubei') idle(K.AKT[k], dt, jetzt, raum); });
  statisten(dt, raum);
  const A = ATMO[raum.id]; if (!A) return;
  const kx = K.kamera();
  if (A.rauch) A.rauch.forEach(function (p) { if (Math.random() < dt / 260) teile.push({ x: p[0] + (Math.random() - 0.5) * 4, y: p[1], vx: 3 + Math.random() * 4, vy: -8 - Math.random() * 6, l: 3200, L: 3200, r: 1.5, art: 'rauch' }); });
  if (A.dampf) A.dampf.forEach(function (p) { if (Math.random() < dt / 180) teile.push({ x: p[0] + (Math.random() - 0.5) * 6, y: p[1], vx: (Math.random() - 0.5) * 4, vy: -10 - Math.random() * 6, l: 1600, L: 1600, r: 1, art: 'dampf' }); });
  if (A.asche && Math.random() < dt / 120) teile.push({ x: kx + Math.random() * W, y: 120 + Math.random() * 70, vx: 10 + Math.random() * 8, vy: -3 + Math.random() * 4, l: 2600, L: 2600, art: 'asche' });
  if (A.laub) A.laub.forEach(function (q) { if (Math.random() < dt / 700) teile.push({ x: q[0] + Math.random() * q[2], y: q[1] + Math.random() * q[3], vx: -6 + Math.random() * 4, vy: 10 + Math.random() * 6, l: 9000, L: 9000, art: 'laub', ph: Math.random() * 6 }); });
  if (A.staub) A.staub.forEach(function (q) { if (Math.random() < dt / 260) teile.push({ x: q[0] + Math.random() * q[2], y: q[1] + Math.random() * q[3], vx: 4 + Math.random() * 4, vy: -2 + Math.random() * 3, l: 3000, L: 3000, art: 'staubkorn' }); });
  if (A.schacht) A.schacht.forEach(function (q) { if (Math.random() < dt / 300) teile.push({ x: q[0] + Math.random() * q[2], y: q[1] + Math.random() * (H - q[1] - 20), vx: (Math.random() - 0.5) * 3, vy: (Math.random() - 0.5) * 3, l: 4000, L: 4000, art: 'staubkorn' }); });
  if (A.ringe && Math.random() < dt / 90) { const q = A.ringe[Math.floor(Math.random() * A.ringe.length)]; teile.push({ x: q[0] + Math.random() * q[2], y: q[1] + 2, l: 600, L: 600, art: 'ring' }); }
  teile.forEach(function (t) { t.x += (t.vx || 0) * dt / 1000; t.y += (t.vy || 0) * dt / 1000; t.l -= dt; if (t.art === 'laub') { t.ph += dt / 400; t.x += Math.sin(t.ph) * 0.3; if (t.y > 205) { t.vy = 0; t.vx = 0; } } });
  teile = teile.filter(function (t) { return t.l > 0; });
  if (teile.length > 500) teile.splice(0, teile.length - 500);
  // Vögel
  if (A.voegel) { vogelTakt -= dt; if (vogelTakt <= 0) { vogelTakt = 9000 + Math.random() * 14000; const n = A.voegel === 'reiher' ? 1 : A.voegel === 'gaense' ? 7 : 2 + Math.floor(Math.random() * 4), vonL = Math.random() < 0.5, y = 12 + Math.random() * 40; for (let i = 0; i < n; i++) voegel.push({ x: (vonL ? kx - 20 : kx + W + 20) - (A.voegel === 'gaense' ? (vonL ? 1 : -1) * Math.abs(i - 3) * 8 : (vonL ? i * 9 : -i * 9)), y: A.voegel === 'gaense' ? y + Math.abs(i - 3) * 4 : y + (i % 2) * 5 + i * 2, vx: (vonL ? 1 : -1) * (A.voegel === 'reiher' ? 22 : 38 + Math.random() * 10), ph: Math.random() * 6, art: A.voegel }); } }
  voegel.forEach(function (v) { v.x += v.vx * dt / 1000; v.ph += dt / (v.art === 'reiher' ? 260 : 120); v.y += Math.sin(v.ph * 0.3) * 0.05; });
  voegel = voegel.filter(function (v) { return v.x > kx - 60 && v.x < kx + W + 60; });
};
// ---------------------------------------------------------------- Boden: Schatten der Häuser auf der Gasse (vor den Figuren)
L.zeichneBoden = function (ctx, raum) {
  const A = ATMO[raum.id]; if (!A || !A.schattenband) return;
  const y = A.schattenband[0], hh = A.schattenband[1], g = ctx.createLinearGradient(0, y, 0, y + hh);
  g.addColorStop(0, 'rgba(10,14,32,0.42)'); g.addColorStop(1, 'rgba(10,14,32,0)'); ctx.fillStyle = g; ctx.fillRect(0, y, raum.breite, hh);
};
// ---------------------------------------------------------------- Zeichnen in Weltkoordinaten (nach den Figuren)
L.zeichneWelt = function (ctx, jetzt, raum) {
  const A = ATMO[raum.id]; if (!A) return;
  // Lichtschächte
  if (A.schacht) A.schacht.forEach(function (q) { const g = ctx.createLinearGradient(q[0], q[1], q[0] + q[4], H); g.addColorStop(0, 'rgba(226,234,244,0.14)'); g.addColorStop(1, 'rgba(226,234,244,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(q[0], q[1]); ctx.lineTo(q[0] + q[2], q[1]); ctx.lineTo(q[0] + q[2] + q[4], q[1] + q[3] + 60); ctx.lineTo(q[0] + q[4], q[1] + q[3] + 60); ctx.closePath(); ctx.fill(); });
  // Wasserglitzern
  if (A.glitzern) A.glitzern.forEach(function (q) { const n = 40; for (let i = 0; i < n; i++) { const x = q[0] + ((i * 97 + Math.floor(jetzt / (q[4] ? 300 : 140)) * 13 * (i % 3 + 1)) % q[2]), y = q[1] + ((i * 53) % q[3]); const an = Math.sin(jetzt / 300 + i * 1.7) > 0.6; if (!an) continue; ctx.fillStyle = q[4] ? 'rgba(160,180,230,0.55)' : 'rgba(236,242,246,0.8)'; ctx.fillRect(Math.round(x), Math.round(y), 2 + (i % 2), 1); } });
  // flackernde Lampen
  if (A.flackern) A.flackern.forEach(function (q) { const f = 0.75 + Math.sin(jetzt / 90 + q[0]) * 0.1 + Math.random() * 0.12; const g = ctx.createRadialGradient(q[0], q[1], 1, q[0], q[1], q[2] * f); g.addColorStop(0, 'rgba(255,200,110,0.42)'); g.addColorStop(1, 'rgba(255,200,110,0)'); ctx.fillStyle = g; ctx.fillRect(q[0] - q[2], q[1] - q[2], q[2] * 2, q[2] * 2); });
  teile.forEach(function (t) {
    const p = t.l / t.L;
    if (t.art === 'rauch' || t.art === 'dampf') { const r = (t.r || 1) + (1 - p) * (t.art === 'rauch' ? 6 : 4); ctx.globalAlpha = (t.art === 'rauch' ? 0.22 : 0.32) * Math.min(1, p * 2) * Math.min(1, (1 - p) * 6); ctx.fillStyle = t.art === 'rauch' ? '#84878d' : '#e3e4e1'; ctx.beginPath(); ctx.arc(t.x, t.y, r, 0, 6.28); ctx.fill(); }
    else if (t.art === 'asche') { ctx.globalAlpha = Math.min(1, p * 3) * 0.8; ctx.fillStyle = '#6f6c72'; ctx.fillRect(Math.round(t.x), Math.round(t.y), 1, 1); }
    else if (t.art === 'laub') { ctx.globalAlpha = Math.min(1, p * 4); ctx.fillStyle = ['#88432f', '#a25a41', '#a8402c', '#928857'][Math.floor(t.ph) % 4]; ctx.fillRect(Math.round(t.x), Math.round(t.y), 2, 1); }
    else if (t.art === 'staubkorn') { ctx.globalAlpha = Math.sin(p * Math.PI) * 0.7; ctx.fillStyle = '#e6ebf0'; ctx.fillRect(Math.round(t.x), Math.round(t.y), 1, 1); }
    else if (t.art === 'ring') { ctx.globalAlpha = p * 0.6; ctx.strokeStyle = '#cfd8e0'; ctx.lineWidth = 0.7; ctx.beginPath(); ctx.ellipse(t.x, t.y, (1 - p) * 5 + 1, ((1 - p) * 5 + 1) * 0.35, 0, 0, 6.28); ctx.stroke(); }
  });
  ctx.globalAlpha = 1;
  voegel.forEach(function (v) { const f = Math.sin(v.ph) > 0; ctx.fillStyle = v.art === 'kraehen' ? '#17151a' : v.art === 'reiher' ? '#e3e4e1' : '#34363b'; const x = Math.round(v.x), y = Math.round(v.y); if (v.art === 'reiher') { ctx.fillRect(x - 1, y, 4, 1); ctx.fillRect(x - 4, y - (f ? 2 : -1), 3, 1); ctx.fillRect(x + 3, y - (f ? 2 : -1), 3, 1); ctx.fillRect(x + 3, y + 1, 3, 1); } else { ctx.fillRect(x, y, 1, 1); ctx.fillRect(x - 2, y - (f ? 1 : -1), 2, 1); ctx.fillRect(x + 1, y - (f ? 1 : -1), 2, 1); } });
};
// ---------------------------------------------------------------- Licht und Vignette (Bildschirmkoordinaten)
L.zeichneLicht = function (ctx, raum) {
  const A = ATMO[raum.id]; if (!A) return;
  if (A.licht) { const a = A.licht[0], b = A.licht[1]; const g = ctx.createLinearGradient(a[0] * W, a[1] * H, b[0] * W, b[1] * H); g.addColorStop(0, a[2]); g.addColorStop(1, b[2]); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
  if (A.vignette) { const g = ctx.createRadialGradient(W / 2, H * 0.55, H * 0.35, W / 2, H * 0.55, W * 0.72); g.addColorStop(0, 'rgba(6,9,22,0)'); g.addColorStop(1, 'rgba(6,9,22,' + A.vignette + ')'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
};
})(K);
