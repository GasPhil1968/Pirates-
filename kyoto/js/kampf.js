/* kampf.js — vier kurze, unterschiedlich inszenierte Kampfszenen als Animation. Keine Reflexprüfung, kein Tod,
   jederzeit überspringbar; danach steht derselbe Fortschritt fest. Untertitel erklären Ursache und Folge. */
(function (K) {
'use strict';
const Kampf = { aktiv: false }; K.Kampf = Kampf;
K.KAEMPFE = {};
let def = null, t0 = 0, zeit = 0, hg = null, akteure = {}, schritte = [], idx = 0, aufl = null, wackel = 0, blitz = 0, textEl = null, skipEl = null, funken = [];
Kampf.spielen = function (id) {
  return new Promise(function (res) {
    def = K.KAEMPFE[id];
    if (K.EINST.kampfAuto) { res('übersprungen'); return; }
    aufl = res; zeit = 0; idx = 0; wackel = 0; blitz = 0; funken = [];
    hg = K.leinwand(def.breite || 384, 216); const g = K.maler(hg); K.MALEN[def.hg](g, K.GS); if (K.MALEN[def.hg + 'Vorne'] && def.vorne !== false) K.MALEN[def.hg + 'Vorne'](g, K.GS);
    if (def.licht && def.licht !== 'tag') K.toenen(hg, def.licht);
    if (def.nachLicht) def.nachLicht(g);
    akteure = {};
    Object.keys(def.akteure).forEach(function (k) { const a = def.akteure[k]; akteure[k] = { sp: K.BES[a.sp || k], x: a.x, y: a.y, dir: a.dir || 'r', pose: a.pose || 'k_stand', fr: 0, von: null, alpha: 1, sicht: a.sicht !== false, hell: a.hell }; });
    schritte = def.schritte.slice().sort(function (a, b) { return a.t - b.t; });
    Kampf.aktiv = true; K.pause = true; document.getElementById('ortsname').classList.remove('da');
    textEl = document.createElement('div'); textEl.id = 'kampfText'; textEl.style.cssText = 'position:absolute;left:50%;top:6%;transform:translateX(-50%);max-width:86%;text-align:center;color:#ece6da;background:rgba(11,10,13,.72);padding:6px 14px;border-radius:3px;font-size:calc(var(--fs)*.95);pointer-events:none;opacity:0;transition:opacity .3s';
    document.getElementById('szeneRahmen').appendChild(textEl);
    skipEl = document.createElement('button'); skipEl.id = 'kampfSkip'; skipEl.className = 'knopf'; skipEl.textContent = 'Kampf überspringen ▸▸';
    skipEl.onclick = function () { ende('übersprungen'); };
    document.body.appendChild(skipEl);
    K.Ton && K.Ton.kampfMusik(true);
  });
};
function ende(art) {
  if (!Kampf.aktiv) return;
  Kampf.aktiv = false; K.pause = false;
  if (textEl) textEl.remove(); if (skipEl) skipEl.remove();
  K.Ton && K.Ton.kampfMusik(false);
  const r = aufl; aufl = null; if (r) r(art);
}
Kampf.takt = function (dt) {
  zeit += dt;
  while (idx < schritte.length && schritte[idx].t <= zeit) { ausfuehren(schritte[idx]); idx++; }
  // Bewegungen
  Object.keys(akteure).forEach(function (k) {
    const a = akteure[k];
    if (a.von) { const p = K.clamp((zeit - a.von.t) / a.von.d, 0, 1), e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2; a.x = a.von.x0 + (a.von.x1 - a.von.x0) * e; a.y = a.von.y0 + (a.von.y1 - a.von.y0) * e; if (p >= 1) a.von = null; }
    a.ft = (a.ft || 0) + dt; if (a.ft > 105) { a.ft = 0; a.fr++; }
  });
  funken.forEach(function (f) { f.x += f.vx * dt / 1000; f.y += f.vy * dt / 1000; f.vy += 300 * dt / 1000; f.l -= dt; });
  funken = funken.filter(function (f) { return f.l > 0; });
  zeichnen();
  if (zeit >= def.dauer) ende('gesehen');
};
function ausfuehren(s) {
  const a = s.a ? akteure[s.a] : null;
  if (a) {
    if (s.pose) { a.pose = s.pose; a.fr = 0; }
    if (s.dir) a.dir = s.dir;
    if (s.x !== undefined || s.y !== undefined) { if (s.d) a.von = { t: zeit, d: s.d, x0: a.x, y0: a.y, x1: s.x !== undefined ? s.x : a.x, y1: s.y !== undefined ? s.y : a.y }; else { if (s.x !== undefined) a.x = s.x; if (s.y !== undefined) a.y = s.y; } }
    if (s.sicht !== undefined) a.sicht = s.sicht;
    if (s.alpha !== undefined) a.alpha = s.alpha;
  }
  if (s.ton) K.Ton && K.Ton.effekt(s.ton);
  if (s.wackel) wackel = s.wackel;
  if (s.blitz) blitz = 1;
  if (s.funken) { for (let i = 0; i < 10; i++) funken.push({ x: s.funken[0], y: s.funken[1], vx: (Math.random() - 0.5) * 140, vy: -Math.random() * 120, l: 300 + Math.random() * 200, c: Math.random() < 0.5 ? '#fff1c2' : '#ffd27a' }); }
  if (s.text !== undefined) { textEl.textContent = s.text; textEl.style.opacity = s.text ? 1 : 0; }
  if (s.f) s.f(akteure);
}
function zeichnen() {
  const ctx = K.ctx(); const kx = def.kamera || 0;
  ctx.fillStyle = '#0b0a0d'; ctx.fillRect(0, 0, 384, 216);
  const wx = wackel > 0 ? Math.round((Math.random() - 0.5) * wackel * 2) : 0; wackel = Math.max(0, wackel - 0.25);
  ctx.save(); ctx.translate(-kx + wx, 0);
  ctx.drawImage(hg, 0, 0);
  if (def.hinten) def.hinten(ctx, zeit);
  const l = Object.keys(akteure).map(function (k) { return akteure[k]; }).filter(function (a) { return a.sicht; }).sort(function (p, q) { return p.y - q.y; });
  l.forEach(function (a) { K.figurSchatten(ctx, a.x, a.y, 7); K.figurZeichnen(ctx, a.sp, a.pose, a.pose === 'gehen' || a.pose === 'tragen' ? a.fr : 0, a.dir, a.x, a.y, a.alpha, a.hell ? null : (def.figurTon || (def.licht === 'nacht' ? 'nacht' : def.licht === 'regen' ? 'regen' : def.licht === 'abend' ? 'abend' : null))); });
  funken.forEach(function (f) { ctx.fillStyle = f.c; ctx.fillRect(Math.round(f.x), Math.round(f.y), 1, 1); });
  if (def.vorn) def.vorn(ctx, zeit);
  ctx.restore();
  if (def.regen) { ctx.fillStyle = '#8d99a6'; for (let i = 0; i < 90; i++) { const x = (i * 53 + zeit * 0.05 * (i % 3 + 1)) % 400 - 8, y = (i * 37 + zeit * 0.4) % 230 - 10; ctx.fillRect(Math.round(x), Math.round(y), 1, 4); } }
  if (blitz > 0) { ctx.globalAlpha = blitz * 0.6; ctx.fillStyle = '#fff1c2'; ctx.fillRect(0, 0, 384, 216); ctx.globalAlpha = 1; blitz = Math.max(0, blitz - 0.12); }
  // Breitbild-Balken für die Inszenierung
  ctx.fillStyle = '#0b0a0d'; ctx.fillRect(0, 0, 384, 12); ctx.fillRect(0, 204, 384, 12);
}
})(K);
