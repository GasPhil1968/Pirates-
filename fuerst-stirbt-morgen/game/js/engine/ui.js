/* ui.js — Oberfläche im Gestaltungssystem „Sumi & Washi“.
   Die Welt ist die Hauptsache: Sie füllt den Schirm (Seitenverhältnis 320:144). Bedienelemente liegen zurückhaltend
   darüber oder – wenn unter der Welt Platz ist (Tablet, Desktop) – auf einem Holzbrett darunter.
   Dialogstreifen: feste Höhe (Handy ≤ 22 % der Bildschirmhöhe), Text scrollt innen, Verlauf auf Abruf. */
(function (FS) {
'use strict';
const G = FS.G, $ = function (id) { return document.getElementById(id); };
const UI = FS.UI = {};
UI.canvas = $('world');
const wrap = $('wrap'), stage = $('stage'), layer = $('layer'), modal = $('modal'), dbox = $('dbox'), dtext = $('dtext'), tray = $('tray'), lower = $('lower');
const A = 320 / 144;
let L = { mode: 'overlay', rot: false, W: 0, H: 0, sx: 0, sy: 0, sw: 0, sh: 0, u: 3 };
let wantRot = false; try { wantRot = localStorage.getItem('fsm.rot') === '1'; } catch (e) { }
function el(tag, cls, html) { const e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; }
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
UI.esc = esc;

// ------------------------------------------------------------------ Pinsel-Icons (SVG, eigene Zeichnung)
const S = function (body, vb) { return '<svg viewBox="' + (vb || '0 0 32 32') + '" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">' + body + '</g></svg>'; };
const ICON = UI.ICON = {
  buch: S('<path d="M5 7c4-1.5 7-1 11 1v18c-4-2-7-2.5-11-1z"/><path d="M27 7c-4-1.5-7-1-11 1v18c4-2 7-2.5 11-1z"/><path d="M8 12c2-.4 3.5-.2 5 .5M8 16c2-.4 3.5-.2 5 .5" stroke-width="1.4"/>'),
  beutel: S('<path d="M10 11c-3 3-5 7-4 11 1 4 5 5 10 5s9-1 10-5c1-4-1-8-4-11"/><path d="M10 11c2 1 4 1.4 6 1.4s4-.4 6-1.4"/><path d="M12 11l-1-5c2 .8 3.5 1 5 1s3-.2 5-1l-1 5"/><path d="M16 12v4" stroke-width="1.6"/>'),
  tipp: S('<path d="M12 6h8M11 26h10"/><path d="M12 6c-3 3-4 6-4 10s1 7 4 10M20 6c3 3 4 6 4 10s-1 7-4 10"/><path d="M8 13h16M8 19h16" stroke-width="1.4"/><path d="M16 3v3M16 26v3"/>'),
  zeig: S('<path d="M3 16c4-6 8-9 13-9s9 3 13 9c-4 6-8 9-13 9S7 22 3 16z"/><circle cx="16" cy="16" r="4"/>'),
  menu: S('<path d="M6 9c6-1 13-1 20 .5M6 16c7-.8 14-.5 20 0M6 23c6-.5 13-.8 20 .5"/>'),
  schau: S('<path d="M3 16c4-6 8-9 13-9s9 3 13 9c-4 6-8 9-13 9S7 22 3 16z"/><circle cx="16" cy="16" r="3.5"/>'),
  rede: S('<path d="M6 8c5-2 15-2 20 0 2 4 2 9 0 12-3 1-7 1.5-10 1.5L9 26l1-5c-2-.3-3.5-.6-4-1-2-3-2-8 0-12z"/>'),
  nimm: S('<path d="M10 16V8c0-1.5 2.5-1.5 2.5 0v6M12.5 14V6c0-1.5 2.5-1.5 2.5 0v8M15 14V7c0-1.5 2.5-1.5 2.5 0v8M17.5 15V9.5c0-1.5 2.5-1.5 2.5 0V19c0 5-3 8-7 8-3 0-5-2-7-5l-2-4c-.8-1.4 1-2.6 2-1.5L10 19"/>'),
  benutze: S('<path d="M7 25l10-10"/><path d="M15 9c1-3 4-5 7-4l-3 3 1 4 4 1 3-3c1 3-1 6-4 7-2 .5-3.5 0-4.5-.5"/>'),
  oeffne: S('<path d="M6 5h12v22H6z"/><path d="M18 5l8 3v16l-8 3"/><circle cx="14" cy="16" r="1" fill="currentColor"/>'),
  schiebe: S('<path d="M4 16h18M17 10l6 6-6 6"/><path d="M27 7v18"/>'),
  ziehe: S('<path d="M28 16H10M15 10l-6 6 6 6"/><path d="M5 7v18"/>'),
  sitz: S('<path d="M6 22c6-2 14-2 20 0v4H6z"/><circle cx="16" cy="9" r="3"/><path d="M16 12v6l-5 4M16 18l5 4"/>'),
  geh: S('<path d="M8 27V7h12v20"/><path d="M20 7l6 2v18"/><path d="M13 17h4M15 15l2 2-2 2"/>'),
  lupe: S('<circle cx="13" cy="13" r="7"/><path d="M18 18l8 8"/>')
};
['b-buch', 'b-beutel', 'b-tipp', 'b-zeig', 'b-menu'].forEach(function (id) { $(id).innerHTML = ICON[id.slice(2)]; });

// ------------------------------------------------------------------ Layout: Welt füllt den Schirm; Bedienung darüber oder darunter
function layout() {
  const vw = window.innerWidth, vh = window.innerHeight, portrait = vh > vw * 1.05;
  const rot = portrait && wantRot;
  $('rot').classList.toggle('on', portrait && !wantRot && vw < 900);
  const W = rot ? vh : vw, H = rot ? vw : vh;
  wrap.classList.toggle('rotated', rot);
  if (rot) { wrap.style.width = W + 'px'; wrap.style.height = H + 'px'; wrap.style.transform = 'rotate(90deg) translate(0, -' + vw + 'px)'; }
  else { wrap.style.width = wrap.style.height = wrap.style.transform = ''; }
  let sw = W, sh = W / A; if (sh > H) { sh = H; sw = H * A; }
  document.documentElement.style.setProperty('--H', H + 'px'); document.documentElement.style.setProperty('--Wf', W + 'px');
  if ($('title').classList.contains('on')) {   // Titelbild randlos: füllt den Schirm, Blick leicht nach rechts (Burg, Ren)
    sh = H; sw = H * A; if (sw < W) { sw = W; sh = W / A; }
    const sx = Math.round((W - sw) * 0.66), sy = Math.round((H - sh) * 0.5);
    Object.assign(stage.style, { left: sx + 'px', top: sy + 'px', width: Math.round(sw) + 'px', height: Math.round(sh) + 'px' });
    lower.style.display = 'none'; L = { mode: 'title', rot: rot, W: W, H: H, sx: sx, sy: sy, sw: sw, sh: sh, u: sw / 320, vw: vw, vh: vh, phone: H < 520 };
    document.documentElement.style.setProperty('--u', (sw / 320) + 'px'); return;
  }
  const phone = H < 520;
  const dh = Math.round(phone ? Math.max(70, H * 0.22) : Math.max(112, Math.min(170, H * 0.2)));
  const spare = H - sh, below = spare >= Math.min(dh, 120) + 6;
  const lh = below ? Math.min(spare, dh + 14) : 0;
  const sx = Math.round((W - sw) / 2), sy = Math.round(below ? (H - sh - lh) / 2 : (H - sh) / 2);
  Object.assign(stage.style, { left: sx + 'px', top: sy + 'px', width: Math.round(sw) + 'px', height: Math.round(sh) + 'px' });
  const u = sw / 320; document.documentElement.style.setProperty('--u', u + 'px');
  L = { mode: below ? 'below' : 'overlay', rot: rot, W: W, H: H, sx: sx, sy: sy, sw: sw, sh: sh, u: u, vw: vw, vh: vh, phone: phone };
  const fs = phone ? 15 : (sw > 1100 ? 18 : 17);
  document.documentElement.style.setProperty('--dfs', fs + 'px');
  if (below) {
    const ly = sy + sh; Object.assign(lower.style, { display: 'block', left: sx + 'px', top: ly + 'px', width: Math.round(sw) + 'px', height: Math.round(lh) + 'px' });
    const m = 10, bh = lh - 2 * m - 6;
    Object.assign(dbox.style, { left: (sx + sw * 0.06) + 'px', top: (ly + m + 6) + 'px', width: (sw * 0.88) + 'px', height: bh + 'px' });
    Object.assign(tray.style, { left: (sx + 16) + 'px', top: (ly + m) + 'px', width: (sw - 32) + 'px', height: (lh - 2 * m) + 'px' });
    tray.classList.add('fixed'); tray.classList.remove('on');
    document.documentElement.style.setProperty('--slot', Math.round(Math.min(72, lh - 34)) + 'px');
    document.documentElement.style.setProperty('--por', Math.round(bh * 0.95) + 'px');
  } else {
    lower.style.display = 'none';
    const bh = Math.min(dh, sh * 0.34), m = Math.max(6, sw * 0.012);
    Object.assign(dbox.style, { left: (sx + sw * 0.05) + 'px', top: (sy + sh - bh - m) + 'px', width: (sw * 0.9) + 'px', height: bh + 'px' });
    const th = Math.round(Math.min(84, Math.max(62, sh * 0.2)));
    Object.assign(tray.style, { left: sx + 'px', top: (sy + sh - th) + 'px', width: Math.round(sw) + 'px', height: th + 'px' });
    tray.classList.remove('fixed');
    document.documentElement.style.setProperty('--slot', (th - 16) + 'px');
    document.documentElement.style.setProperty('--por', Math.round(bh * 1.05) + 'px');
  }
  $('b-beutel').style.display = below ? 'none' : '';
  dbox.classList.toggle('compact', !below && sw > 600 && phone);
  renderInv(); updMore();
}
// Rahmen dürfen nie scrollen (Fokus oder scrollIntoView auf ausgeblendete Elemente würde sonst das Bild verschieben)
[wrap, stage, document.scrollingElement || document.documentElement].forEach(function (n) { n.addEventListener('scroll', function () { if (n.scrollTop || n.scrollLeft) { n.scrollTop = 0; n.scrollLeft = 0; } }); });
window.addEventListener('scroll', function () { if (window.scrollX || window.scrollY) window.scrollTo(0, 0); });
window.addEventListener('resize', layout); window.addEventListener('orientationchange', function () { setTimeout(layout, 250); });
$('rotgo').addEventListener('click', function () { wantRot = true; try { localStorage.setItem('fsm.rot', '1'); } catch (e) { } layout(); });
UI.layout = function () { return L; };
// Bildschirmpunkt → Punkt im (ggf. gedrehten) Rahmen bzw. Anteil der Welt
function local(cx, cy) { return L.rot ? [cy, L.vw - cx] : [cx, cy]; }
function worldFrac(cx, cy) { const p = local(cx, cy); const fx = (p[0] - L.sx) / L.sw, fy = (p[1] - L.sy) / L.sh; return [fx, fy, fx >= 0 && fx <= 1 && fy >= 0 && fy <= 1]; }
UI.local = local;

// ------------------------------------------------------------------ Dialogstreifen
let speechQ = null, hideTm = null, dlgOpen = false; const LOG = UI.LOG = [];
function portraitExpr(text) {   // grobe Mimik aus dem Satz: zornig, erschrocken, nachdenklich, misstrauisch, belustigt
  const t = String(text);
  if (/!/.test(t) && /\b(Raus|Schweig|Genug|Wagt|Verräter|Lüg|Hund|Sofort|Halt)\b/i.test(t)) return 'a';
  if (/(Was\?!|Wie bitte|Unmöglich|Nein!|Bei den Göttern|Ihr lebt|Du lebst)/.test(t) || /!\s*$/.test(t) && /^(Was|Wer|Wie|Nein|Ren)/.test(t)) return 'o';
  if (/(Hm\b|Hmm|Seltsam|Merkwürdig|Wirklich\?|So\?|Ach ja\?|…\s*$)/.test(t)) return 's';
  if (/(ha\b|haha|Hah|lacht|lächelt|schmunzelt|Schön|Gut gemacht|Danke)/i.test(t)) return 'l';
  if (/\?\s*$/.test(t)) return 't';
  return '';
}
function showBox(o) {
  clearTimeout(hideTm); dbox.classList.add('on');
  dbox.classList.toggle('narr', !!o.narr);
  const nm = $('dname'); if (o.name && !o.narr) { nm.innerHTML = esc(o.name); nm.classList.add('on'); } else nm.classList.remove('on');
  const por = $('dpor'); por.innerHTML = '';
  const c = !o.narr && o.id && FS.portrait ? FS.portrait(o.id, o.expr) : null;
  if (c) { por.appendChild(c); dbox.classList.add('por'); } else dbox.classList.remove('por');
  if (L.mode === 'overlay') hideTray();
}
function hideBoxSoon() { clearTimeout(hideTm); hideTm = setTimeout(function () { if (!speechQ && !dlgOpen) dbox.classList.remove('on', 'more'); }, 260); }
let userScrolled = false;
function updMore() { const more = dtext.scrollHeight - dtext.clientHeight - dtext.scrollTop > 4; dbox.classList.toggle('more', more); return more; }
dtext.addEventListener('scroll', function () { const atEnd = dtext.scrollHeight - dtext.clientHeight - dtext.scrollTop <= 4; userScrolled = !atEnd; updMore(); });
dtext.addEventListener('wheel', function (e) { e.stopPropagation(); }, { passive: true });
UI.speech = function (text, o) {
  return new Promise(function (res) {
    if (speechQ) { clearTimeout(speechQ.tm); const r = speechQ.res; speechQ = null; r(); }
    const isRen = o.id === 'ren';
    showBox({ narr: o.narr, name: o.narr ? null : (o.name || (isRen ? 'Ren' : null)), id: o.id, expr: portraitExpr(text) });
    dtext.innerHTML = '<p class="line">' + esc(text) + '</p>'; dtext.scrollTop = 0; userScrolled = false;
    LOG.push({ who: o.narr ? null : (o.name || (isRen ? 'Ren' : '')), text: text, narr: !!o.narr }); if (LOG.length > 300) LOG.shift();
    const over = updMore();
    const done = function () { if (!speechQ || speechQ.done !== done) return; clearTimeout(speechQ.tm); speechQ = null; hideBoxSoon(); res(); };
    // Lange Texte, die nicht ganz hineinpassen, warten auf den Spieler; kurze laufen nach ihrer Lesezeit weiter
    speechQ = { res: res, done: done, t0: Date.now(), over: over, tm: over ? null : setTimeout(done, o.dur || 2000) };
    if (over) speechQ.tm = setTimeout(function () { if (speechQ && speechQ.done === done && !userScrolled) dtext.scrollTo({ top: dtext.scrollHeight, behavior: 'smooth' }); }, Math.max(1600, (o.dur || 2000) * 0.55));
  });
};
UI.skipSpeech = function () {
  if (!speechQ || Date.now() - speechQ.t0 < 160) return;
  if (speechQ.over && updMore()) { dtext.scrollBy({ top: dtext.clientHeight * 0.85, behavior: 'smooth' }); return; }
  speechQ.done();
};
UI.speaking = function () { return !!speechQ; };
let dDown = null;
dbox.addEventListener('pointerdown', function (e) { dDown = [e.clientX, e.clientY, dtext.scrollTop]; });
dbox.addEventListener('pointerup', function (e) { if (!dDown || dlgOpen) { dDown = null; return; } const moved = Math.hypot(e.clientX - dDown[0], e.clientY - dDown[1]) > 8 || Math.abs(dtext.scrollTop - dDown[2]) > 4; dDown = null; if (!moved && !e.target.closest('#dlog')) UI.skipSpeech(); });
$('dlog').addEventListener('click', function (e) { e.stopPropagation(); UI.logPanel(); });
UI.choices = function (opts, o) {
  return new Promise(function (res) {
    closeMenus(); dlgOpen = true; if (speechQ) { clearTimeout(speechQ.tm); const r = speechQ.res; speechQ = null; r(); }
    const npc = o && o.npc, a = npc && FS.ACTORS[npc];
    showBox({ name: a ? (a.name || a.cast.name) : null, id: a ? a.cast.id : null });
    const box = el('div'); box.id = 'dlg';
    opts.forEach(function (op, i) { const b = el('button', 'opt' + (op.heart ? ' flirt' : '') + (op.alt ? ' alt' : ''), '<span>' + esc(op.t) + '</span>'); b.dataset.k = op.k || String(i); b.addEventListener('click', function (ev) { ev.stopPropagation(); dlgOpen = false; LOG.push({ who: 'Ren', text: op.t, choice: true }); dtext.innerHTML = ''; hideBoxSoon(); res(op.k !== undefined ? op.k : i); }); box.appendChild(b); });
    dtext.innerHTML = ''; dtext.appendChild(box); dtext.scrollTop = 0; updMore();
  });
};
UI.dlgOpen = function () { return dlgOpen; };

// ------------------------------------------------------------------ Eingabe in der Welt, Hover-Rückmeldung
const fx = $('fx'); const ring = el('div', 'ring', '<svg viewBox="-20 -20 40 40"><path d="M2 -15 C12 -14 16 -6 15 2 C14 11 6 16 -2 15 C-11 14 -16 6 -15 -2 C-14 -9 -8 -14 0 -14" fill="none" stroke="#14110e" stroke-width="4.5" stroke-linecap="round"/><path d="M2 -15 C12 -14 16 -6 15 2 C14 11 6 16 -2 15 C-11 14 -16 6 -15 -2 C-14 -9 -8 -14 0 -14" fill="none" stroke="#d8bf86" stroke-width="2" stroke-linecap="round"/></svg>'); fx.appendChild(ring);
const hname = el('div', 'hovername'); hname.style.display = 'none'; fx.appendChild(hname);
let downAt = null;
UI.canvas.addEventListener('pointerdown', function (e) { FS.audio.unlock(); downAt = [e.clientX, e.clientY]; e.preventDefault(); });
UI.canvas.addEventListener('pointerup', function (e) {
  if (!downAt) return; const d = Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]); downAt = null; if (d > 14) return;
  closeMenus(); if (dlgOpen) return; if (tray.classList.contains('on')) { hideTray(); return; }
  const f = worldFrac(e.clientX, e.clientY); const p = G.toRoom(f[0], f[1]); const lp = local(e.clientX, e.clientY);
  G.tapWorld(p[0], p[1], lp[0], lp[1]);
});
UI.canvas.addEventListener('pointermove', function (e) {
  if (e.pointerType !== 'mouse') return; const f = worldFrac(e.clientX, e.clientY); const p = G.toRoom(f[0], f[1]);
  const info = G.hoverInfo ? G.hoverInfo(p[0], p[1]) : null;
  UI.canvas.classList.toggle('over', !!info);
  if (info) { ring.style.left = (info.fx * 100) + '%'; ring.style.top = (info.fy * 100) + '%'; ring.classList.add('on'); hname.style.display = ''; hname.textContent = held ? FS.G.itemName(held) + ' → ' + info.name : info.name; hname.style.left = (f[0] * 100) + '%'; hname.style.top = (f[1] * 100) + '%'; }
  else { ring.classList.remove('on'); hname.style.display = 'none'; }
});
UI.canvas.addEventListener('pointerleave', function () { ring.classList.remove('on'); hname.style.display = 'none'; });
window.addEventListener('pointerdown', function (e) { if (speechQ && !e.target.closest('#dbox') && !e.target.closest('.menu') && !e.target.closest('.hb') && !e.target.closest('#modal') && !e.target.closest('#book') && e.target !== UI.canvas) UI.skipSpeech(); }, true);
document.addEventListener('keydown', function (e) {
  if (e.key === ' ' || e.key === 'Enter') { if (document.activeElement && document.activeElement.tagName === 'BUTTON' && !speechQ) return; e.preventDefault(); UI.skipSpeech(); }
  if (e.key === 'ArrowDown' && dbox.classList.contains('on')) dtext.scrollBy({ top: 40, behavior: 'smooth' });
  if (e.key === 'ArrowUp' && dbox.classList.contains('on')) dtext.scrollBy({ top: -40, behavior: 'smooth' });
  if (e.key === 'Escape') { if ($('book').classList.contains('on')) FS.BOOK.close(); else if ($('inspect').classList.contains('on')) closeInspect(); else if (modal.classList.contains('on')) closeModal(); else if (G.mode() !== 'title') UI.menu(); }
  if ((e.key === 'n' || e.key === 'N') && G.mode() === 'play') FS.BOOK.open();
  if ((e.key === 'l' || e.key === 'L') && G.mode() !== 'title') UI.logPanel();
  if (e.key === 'h' || e.key === 'H') showMarks();
});

// ------------------------------------------------------------------ Zeigen: Pinselkreise an allen Stellen, kurz
function showMarks() {
  if (G.mode() === 'title') return; Array.prototype.forEach.call(fx.querySelectorAll('.mark'), function (m) { m.remove(); });
  const list = G.hotspotMarks ? G.hotspotMarks() : [];
  list.forEach(function (m, i) { const d = el('div', 'mark', '<svg viewBox="-20 -20 40 40"><path d="M3 -14 C12 -12 15 -4 14 3 C12 11 4 15 -3 14 C-11 12 -15 4 -14 -3 C-12 -10 -6 -14 1 -14" fill="none" stroke="#14110e" stroke-width="5" stroke-linecap="round"/><path d="M3 -14 C12 -12 15 -4 14 3 C12 11 4 15 -3 14 C-11 12 -15 4 -14 -3 C-12 -10 -6 -14 1 -14" fill="none" stroke="' + (m.exit ? '#9cbfb4' : '#d8bf86') + '" stroke-width="2.2" stroke-linecap="round"/></svg>'); d.style.left = (m.fx * 100) + '%'; d.style.top = (m.fy * 100) + '%'; d.style.animationDelay = (i * 25) + 'ms'; fx.appendChild(d); });
  $('b-zeig').classList.add('on'); setTimeout(function () { Array.prototype.forEach.call(fx.querySelectorAll('.mark'), function (m) { m.remove(); }); $('b-zeig').classList.remove('on'); }, 2600);
}

// ------------------------------------------------------------------ Kontextmenü, „Welches?“
let menuEl = null;
function closeMenus() { if (menuEl) { menuEl.remove(); menuEl = null; } }
UI.closeMenus = closeMenus;
function placeMenu(m, sx, sy) { layer.appendChild(m); const ww = L.rot ? L.W : window.innerWidth, wh = L.rot ? L.H : window.innerHeight; let x = sx + 12, y = sy - m.offsetHeight / 2; if (x + m.offsetWidth > ww - 6) x = sx - m.offsetWidth - 12; y = Math.max(6, Math.min(wh - m.offsetHeight - 6, y)); m.style.left = Math.max(6, x) + 'px'; m.style.top = y + 'px'; menuEl = m; }
UI.verbMenu = function (sx, sy, h, verbs, cb) {
  closeMenus(); const m = el('div', 'menu'); m.appendChild(el('h4', '', esc(G.hsName(h))));
  verbs.forEach(function (v) { const b = el('button', '', (ICON[v] || '') + '<span>' + esc(FS.VERB[v]) + '</span>'); b.dataset.v = v; b.addEventListener('click', function (ev) { ev.stopPropagation(); closeMenus(); cb(v); }); m.appendChild(b); });
  placeMenu(m, sx, sy);
};
UI.whichMenu = function (sx, sy, hs, cb) {
  closeMenus(); const m = el('div', 'menu'); m.appendChild(el('h4', '', 'Welches?'));
  hs.forEach(function (h) { const b = el('button', '', ICON.lupe + '<span>' + esc(G.hsName(h)) + '</span>'); b.dataset.h = h.id; b.addEventListener('click', function (ev) { ev.stopPropagation(); closeMenus(); cb(h); }); m.appendChild(b); });
  placeMenu(m, sx, sy);
};

// ------------------------------------------------------------------ Beutel (Inventar) und Detailansicht
let held = null; const icons = {}; const fresh = {};
UI.icon = function (id) { const key = id + (id === 'maske' && FS.GS.flags.maskeRepariert ? ':r' : ''); if (!icons[key]) { icons[key] = FS.ITEMS[id] && FS.itemIcon ? FS.itemIcon(id) : ''; } return icons[key]; };
UI.heldItem = function () { return held; };
UI.holdItem = function (id) {
  held = id; renderInv(); const h = $('held');
  if (id) { h.innerHTML = '<img src="' + UI.icon(id) + '" alt=""><span>' + esc(FS.G.itemName(id)) + ' → worauf?</span><button aria-label="ablegen">×</button>'; h.classList.add('on'); h.querySelector('button').addEventListener('click', function (e) { e.stopPropagation(); UI.holdItem(null); }); }
  else h.classList.remove('on');
};
function hideTray() { tray.classList.remove('on'); $('b-beutel').classList.remove('on'); }
function toggleTray() { if (L.mode === 'below') return; const on = !tray.classList.contains('on'); tray.classList.toggle('on', on); $('b-beutel').classList.toggle('on', on); $('b-beutel').classList.remove('ping'); if (on) renderInv(); }
UI.openTray = function () { if (L.mode !== 'below') { tray.classList.add('on'); $('b-beutel').classList.add('on'); renderInv(); } };
function renderInv() {
  const inv = $('inv'); if (!inv) return; inv.innerHTML = ''; const list = (FS.GS && FS.GS.inv) || [];
  list.forEach(function (id) {
    const s = el('div', 'slot' + (held === id ? ' held' : '') + (fresh[id] ? ' neu' : '')); s.dataset.item = id; s.title = FS.G.itemName(id);
    const im = el('img'); im.src = UI.icon(id); im.alt = FS.G.itemName(id); s.appendChild(im); s.appendChild(el('span', 'nm', esc(FS.G.itemName(id)))); bindSlot(s, id); inv.appendChild(s);
  });
  if (!list.length) inv.appendChild(el('div', 'slot empty', ''));
  const over = inv.scrollWidth > inv.clientWidth + 2; $('inv-l').style.display = $('inv-r').style.display = over ? '' : 'none';
}
UI.renderInv = renderInv;
$('inv-l').addEventListener('click', function () { $('inv').scrollBy({ left: -200, behavior: 'smooth' }); });
$('inv-r').addEventListener('click', function () { $('inv').scrollBy({ left: 200, behavior: 'smooth' }); });
let drag = null;
function bindSlot(s, id) {
  s.addEventListener('pointerdown', function (e) { FS.audio.unlock(); e.stopPropagation(); s.setPointerCapture && s.setPointerCapture(e.pointerId); drag = { id: id, x0: e.clientX, y0: e.clientY, moved: false, ghost: null }; });
  s.addEventListener('pointermove', function (e) {
    if (!drag || drag.id !== id) return; const d = Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0);
    if (!drag.moved && d > 9 && Math.abs(e.clientY - drag.y0) > Math.abs(e.clientX - drag.x0) * 0.6) { drag.moved = true; const g = el('img'); g.id = 'ghost'; g.src = UI.icon(id); g.style.width = g.style.height = '56px'; document.body.appendChild(g); drag.ghost = g; closeMenus(); if (L.mode === 'overlay') setTimeout(hideTray, 60); }
    if (drag.ghost) { drag.ghost.style.left = (e.clientX - 28) + 'px'; drag.ghost.style.top = (e.clientY - 46) + 'px'; }
  });
  s.addEventListener('pointerup', function (e) {
    if (!drag || drag.id !== id) return; const dd = drag; drag = null; delete fresh[id];
    if (dd.ghost) { dd.ghost.remove(); const f = worldFrac(e.clientX, e.clientY); if (f[2]) { const p = G.toRoom(f[0], f[1]); const lp = local(e.clientX, e.clientY); G.dropItem(id, p[0], p[1], lp[0], lp[1]); return; }
      const t = document.elementFromPoint(e.clientX, e.clientY); const sl = t && t.closest && t.closest('.slot'); if (sl && sl.dataset.item && sl.dataset.item !== id) G.combine(id, sl.dataset.item); return; }
    if (Math.hypot(e.clientX - dd.x0, e.clientY - dd.y0) > 9) return;   // war ein Wischen im Beutel
    if (G.isBusy()) { UI.skipSpeech(); return; }
    if (held && held !== id) { const h = held; UI.holdItem(null); G.combine(h, id); return; }
    if (held === id) { UI.holdItem(null); return; }
    openInspect(id);
  });
  s.addEventListener('pointercancel', function () { if (drag && drag.ghost) drag.ghost.remove(); drag = null; });
}
function openInspect(id) {
  const it = FS.ITEMS[id], ins = $('inspect'); closeMenus();
  const kurz = (FS.ITEM_KURZ && FS.ITEM_KURZ[id]) || (typeof it.look === 'string' ? it.look : '');
  ins.innerHTML = '<div class="box"><div class="obj"><img src="' + UI.icon(id) + '" alt=""></div><div><h3>' + esc(FS.G.itemName(id)) + '</h3><div class="desc">' + esc(kurz) + '</div><div class="acts"></div></div></div>';
  const acts = ins.querySelector('.acts');
  const add = function (label, fn, hot) { const b = el('button', 'plaque' + (hot ? ' hot' : ''), esc(label)); b.dataset.v = label; b.addEventListener('click', function (e) { e.stopPropagation(); fn(); }); acts.appendChild(b); };
  if (typeof it.look !== 'string') add('Betrachten', function () { closeInspect(); G.lookItem(id); });
  if (it.use || it.useText) add('Benutzen', function () { closeInspect(); hideTray(); G.useItemAlone(id); });
  add('Benutzen mit …', function () { closeInspect(); hideTray(); UI.holdItem(id); }, true);
  add('Kombinieren', function () { closeInspect(); UI.holdItem(id); UI.openTray(); UI.toast('Mit welchem Gegenstand im Beutel?'); });
  add('Zurück', closeInspect);
  ins.classList.add('on'); const t0 = Date.now(); ins.onclick = function (e) { if (e.target === ins && Date.now() - t0 > 400) closeInspect(); };
}
function closeInspect() { $('inspect').classList.remove('on'); }
UI.itemGained = function (id) { fresh[id] = 1; if (L.mode === 'overlay') $('b-beutel').classList.add('ping'); UI.clue('Im Beutel', FS.G.itemName(id), UI.icon(id)); };

// ------------------------------------------------------------------ Meldungen
UI.toast = function (t) { const e = $('toast'); e.textContent = t; e.classList.add('on'); clearTimeout(e._tm); e._tm = setTimeout(function () { e.classList.remove('on'); }, 2400); };
UI.clue = function (k1, k2, img) { const e = $('clue'); e.innerHTML = '<div class="k1">' + esc(k1) + '</div><div class="k2">' + (img ? '<img src="' + img + '" alt="" style="width:30px;height:30px;image-rendering:pixelated;vertical-align:middle;margin-right:8px">' : '<span class="seal">証</span>') + esc(k2) + '</div>'; e.classList.remove('on'); void e.offsetWidth; e.classList.add('on'); };
UI.heart = function (id, pos) { const e = el('div', 'heart', '♥'); const p = pos || [0.5, 0.3]; e.style.left = (L.sx + p[0] * L.sw) + 'px'; e.style.top = (L.sy + Math.max(0.1, p[1]) * L.sh) + 'px'; layer.appendChild(e); setTimeout(function () { e.remove(); }, 1500); };
UI.taskPing = function () { $('b-buch').classList.add('ping'); };
UI.roomName = function (name, id) {
  Array.prototype.forEach.call(fx.querySelectorAll('.maplabel'), function (m) { m.remove(); });
  if (id === 'karte') setTimeout(function () { (G.hotspotMarks() || []).forEach(function (m) { if (m.fy < 0.12) return; const d = el('div', 'maplabel', esc(m.name)); d.style.left = (m.fx * 100) + '%'; d.style.top = (m.fy * 100) + '%'; fx.appendChild(d); }); }, 60);
  const d = FS.DISTRICT ? FS.DISTRICT(id, FS.GS) : null, loc = $('loc');
  $('loc-name').textContent = name || ''; $('loc-sub').textContent = d ? d.sub : '';
  const seen = UI._seenLoc || (UI._seenLoc = {}), key = id + ':' + (FS.GS.act || 0);
  const card = d && d.card && !seen[key] && G.mode() === 'play';
  clearTimeout(loc._tm); clearTimeout(loc._t2); loc.classList.remove('on');
  loc._t2 = setTimeout(function () { loc.classList.add('on'); loc._tm = setTimeout(function () { loc.classList.remove('on'); }, 4200); }, card ? 2100 : 0);
  if (card) { seen[key] = 1; Array.prototype.forEach.call(stage.querySelectorAll('.loccard'), function (c) { c.remove(); }); const c = el('div', 'loccard', '<div class="n">' + esc(name) + '</div><div class="s">' + esc(d.sub) + '</div>'); stage.appendChild(c); setTimeout(function () { c.remove(); }, 2300); }
};

// ------------------------------------------------------------------ Tafeln
function openModal(node) { modal.innerHTML = ''; modal.appendChild(node); modal.classList.add('on'); }
function closeModal() { const r = modal._res; modal.classList.remove('on'); modal.innerHTML = ''; modal._res = null; modal._sticky = false; if (r) r(); }
UI.closeModal = closeModal;
modal.addEventListener('pointerdown', function (e) { if (e.target === modal && !modal._sticky) closeModal(); });
function panel(title, cls, seal) { const p = el('div', 'panel ' + (cls || '')); if (title) p.appendChild(el('h2', '', esc(title) + (seal ? '<span class="seal">' + seal + '</span>' : ''))); return p; }
function entry(label, fn, small, data) { const b = el('button', 'entry bbtn', '<span>' + esc(label) + '</span>' + (small ? '<small>' + esc(small) + '</small>' : '')); if (data) b.dataset.k = data; b.addEventListener('click', function (e) { e.stopPropagation(); fn(); }); return b; }
function row(p, list) { const r = el('div', 'row'); list.forEach(function (q) { const b = el('button', 'plaque' + (q[2] ? ' hot' : ''), esc(q[0])); b.addEventListener('click', q[1]); r.appendChild(b); }); p.appendChild(r); return r; }
UI.doc = function (title, text, o) {
  return new Promise(function (res) { const p = panel(title, 'doc', '書'); const sc = el('div', 'scroll'); String(text).split('\n\n').forEach(function (par) { sc.appendChild(el('p', '', esc(par))); }); p.appendChild(sc); row(p, [['Schließen', closeModal]]); openModal(p); modal._res = res; });
};
UI.card = function (k2, k3, ms) {
  return new Promise(function (res) {
    const c = el('div', 'card'), act = /^Akt [IV]+$/.test(String(k2));
    if (act) { c.appendChild(el('div', 'seal', '幕')); c.appendChild(el('div', 'k1', esc(k2))); c.appendChild(el('div', 'k2', esc(k3 || ''))); }
    else { c.appendChild(el('div', 'k2', esc(k2))); if (k3) c.appendChild(el('div', 'k3', esc(k3))); }
    wrap.appendChild(c); let done = false; const fin = function () { if (done) return; done = true; c.style.transition = 'opacity .35s'; c.style.opacity = '0'; setTimeout(function () { c.remove(); res(); }, 360); };
    c.addEventListener('pointerdown', function () { setTimeout(fin, 50); }); setTimeout(fin, ms || 3000);
  });
};
UI.bigChoice = function (frage, opts, text) {
  return new Promise(function (res) {
    const p = panel(frage, 'choice', '決'); const sc = el('div', 'scroll'); if (text) sc.appendChild(el('p', 'quiet', esc(text)));
    opts.forEach(function (o) { const b = el('button', 'opt2'); b.dataset.k = o.k; b.innerHTML = '<b>' + esc(o.t) + '</b>' + (o.d ? '<span>' + esc(o.d) + '</span>' : ''); b.addEventListener('click', function () { modal._sticky = false; modal.classList.remove('on'); modal.innerHTML = ''; res(o.k); }); sc.appendChild(b); });
    p.appendChild(sc); openModal(p); modal._sticky = true;
  });
};
UI.logPanel = function () {
  const p = panel('Gesprächsverlauf', 'log', '録'); const sc = el('div', 'scroll');
  LOG.slice(-120).forEach(function (l) { const d = el('div', 'line' + (l.narr ? ' narr' : '')); d.innerHTML = (l.who ? '<b>' + esc(l.who) + (l.choice ? ' (Antwort)' : '') + '</b>' : '') + esc(l.text); sc.appendChild(d); });
  if (!LOG.length) sc.appendChild(el('p', 'quiet', 'Noch wurde nichts gesagt.'));
  p.appendChild(sc); row(p, [['Schließen', closeModal]]); openModal(p); setTimeout(function () { sc.scrollTop = sc.scrollHeight; }, 30);
};
UI.closeupBar = function (on, name) { $('nahbar').style.display = on ? 'flex' : 'none'; $('nahname').textContent = name || ''; $('hud').style.display = on ? 'none' : ''; if (on) hideTray(); };
UI.hideBar = function (on) { $('hud').style.display = on ? 'none' : ''; tray.style.visibility = on ? 'hidden' : ''; lower.style.opacity = on ? '.4' : ''; if (on) { hideTray(); closeMenus(); } };
$('nahzu').addEventListener('click', function () { G.closeCloseup(); });
let fightOn = false;
UI.fightControls = function (on) { fightOn = on; $('fightbar').style.display = on ? 'flex' : 'none'; upFight(); };
function upFight() { if (!fightOn) return; const done = G.fightDone(); $('f-skip').style.display = done ? 'none' : ''; $('f-again').style.display = done ? '' : 'none'; $('f-go').style.display = done ? '' : 'none'; }
$('f-skip').addEventListener('click', function () { G.fightSkip(); });
$('f-again').addEventListener('click', function () { G.fightReplay(); });
$('f-go').addEventListener('click', function () { G.fightFinish('ok'); });
$('b-zeig').addEventListener('click', showMarks);
$('b-menu').addEventListener('click', function () { UI.menu(); });
$('b-beutel').addEventListener('click', function (e) { e.stopPropagation(); toggleTray(); });
$('b-tipp').addEventListener('click', function () { UI.hint(); });
$('b-buch').addEventListener('click', function () { $('b-buch').classList.remove('ping'); FS.BOOK.open(); });
UI.tasks = function () { FS.BOOK.open('faehrten'); };
UI.hint = function () {
  const h = G.hintNow(); const p = panel('Ein Wink', 'hint', '導');
  if (!h) { p.appendChild(el('p', 'quiet', 'Gerade drängt nichts. Sieh dich um, sprich mit den Leuten – oder blättere im Notizbuch.')); row(p, [['Schließen', closeModal]]); openModal(p); return; }
  const st = FS.GS.hintStage[h.id] || 0; const sc = el('div', 'scroll');
  sc.appendChild(el('h3', '', esc(h.title || '')));
  for (let i = 0; i < st; i++) sc.appendChild(el('p', '', '<span class="seal">' + ['一', '二', '三'][i] + '</span> ' + esc(h.steps[i])));
  if (!st) sc.appendChild(el('p', 'quiet', 'Drei Stufen: erst ein Anstoß, dann deutlicher, zuletzt die Lösung.'));
  p.appendChild(sc);
  if (st < h.steps.length) row(p, [[st === 0 ? 'Ein Anstoß' : (st === h.steps.length - 1 ? 'Die Lösung' : 'Deutlicher'), function () { G.hintStep(h); UI.hint(); }, true], ['Schließen', closeModal]]);
  else row(p, [['Schließen', closeModal]]);
  openModal(p);
};
function fmtTime(ms) { const m = Math.max(1, Math.round(ms / 60000)); return m < 60 ? m + ' Min.' : Math.floor(m / 60) + ' Std. ' + (m % 60) + ' Min.'; }
function slotList(p, mode) {
  const box = el('div', 'slots scroll'); const slots = mode === 'laden' ? ['auto', 1, 2, 3] : [1, 2, 3];
  slots.forEach(function (s) {
    const inf = G.slotInfo(s); const b = el('button', 'slotrow'); b.dataset.slot = s;
    b.innerHTML = (inf && inf.img ? '<img src="' + inf.img + '" alt="">' : '<div class="noimg"></div>') + '<div><b>' + (s === 'auto' ? 'Automatisch' : 'Platz ' + ['', '一', '二', '三'][s]) + '</b><small>' + (inf ? 'Akt ' + ['', 'I', 'II', 'III', 'IV', 'V', 'V'][inf.act] + ' · ' + esc(inf.room || '') + ' · ' + fmtTime(inf.ms || 0) + ' · ' + new Date(inf.ts).toLocaleString('de-DE', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) : 'leer') + '</small></div>';
    b.addEventListener('click', function () {
      if (mode === 'laden') { if (!inf) return; closeModal(); $('title').classList.remove('on'); UI.inkWipe().then(function () { return G.load(s); }).then(UI.inkReveal); }
      else { if (G.save(s)) { UI.toast('Gespeichert auf Platz ' + s + '.'); closeModal(); } else UI.toast('Gerade nicht möglich.'); }
    });
    box.appendChild(b);
  });
  p.appendChild(box);
}
UI.saveMenu = function (mode) { const p = panel(mode === 'laden' ? 'Laden' : 'Speichern', '', mode === 'laden' ? '開' : '記'); if (mode !== 'laden' && !G.canSave()) p.appendChild(el('p', 'quiet', 'Während einer Szene kann nicht gespeichert werden.')); slotList(p, mode); row(p, [['Zurück', function () { if (G.mode() === 'title') closeModal(); else UI.menu(); }]]); openModal(p); };
function seg(label, opts, cur, cb) { const r = el('div', 'set'); r.appendChild(el('span', '', esc(label))); const s = el('div', 'seg'); opts.forEach(function (o) { const b = el('button', o[0] === cur ? 'on' : '', esc(o[1])); b.addEventListener('click', function () { cb(o[0]); Array.prototype.forEach.call(s.children, function (c) { c.classList.remove('on'); }); b.classList.add('on'); }); s.appendChild(b); }); r.appendChild(s); return r; }
UI.settings = function () {
  const ST = FS.SET, p = panel('Einstellungen', '', '設'), sc = el('div', 'scroll');
  sc.appendChild(seg('Texttempo', [[1.5, 'ruhig'], [1, 'normal'], [0.65, 'rasch']], ST.tempo, function (v) { ST.tempo = v; FS.saveSettings(); }));
  sc.appendChild(seg('Musik', [[0, 'aus'], [0.3, 'leise'], [0.6, 'mittel'], [1, 'laut']], ST.music, function (v) { ST.music = v; FS.saveSettings(); }));
  sc.appendChild(seg('Geräusche', [[0, 'aus'], [0.4, 'leise'], [0.8, 'mittel'], [1, 'laut']], ST.sfx, function (v) { ST.sfx = v; FS.saveSettings(); }));
  sc.appendChild(seg('Intime Szenen', [['zeigen', 'zeigen'], ['ausblenden', 'nur andeuten']], ST.intim, function (v) { ST.intim = v; FS.saveSettings(); }));
  sc.appendChild(seg('Bild', [[true, 'gemalt'], [false, 'Pixelraster']], ST.smooth !== false, function (v) { ST.smooth = v; FS.saveSettings(); }));
  sc.appendChild(seg('Hochkant', [[false, 'Drehen bitten'], [true, 'quer spielen']], wantRot, function (v) { wantRot = v; try { localStorage.setItem('fsm.rot', v ? '1' : '0'); } catch (e) { } layout(); }));
  p.appendChild(sc);
  row(p, [['Vollbild', function () { const d = document.documentElement; try { if (document.fullscreenElement) document.exitFullscreen(); else if (d.requestFullscreen) d.requestFullscreen(); else if (d.webkitRequestFullscreen) d.webkitRequestFullscreen(); } catch (e) { } }], ['Zurück', function () { if (G.mode() === 'title') closeModal(); else UI.menu(); }]]);
  openModal(p);
};
UI.gallery = function () {
  const p = panel('Kämpfe ansehen', '', '刀'), sc = el('div', 'scroll'); let g = {}; try { g = JSON.parse(FS.rd('fsm.galerie') || '{}'); } catch (e) { }
  const names = { k1: 'I · Schatten auf dem Wandschirm', k2: 'III · Der falsche Sieger', k3a: 'IV · Vor den Zeugen', k3b: 'IV · Durch den Rauch', k4: 'V · Am offenen Tor', k5: 'V · Schatten vom Dach', k6: 'V · Das Urteil', k7: 'V · Daigos letzter Gang' };
  Object.keys(names).forEach(function (k) { const b = entry(names[k], function () { if (!g[k]) return; closeModal(); $('title').classList.remove('on'); layout(); G.playFightGallery(k); }, g[k] ? '' : 'noch nicht gesehen'); b.disabled = !g[k]; b.classList.add('slotrow'); sc.appendChild(b); });
  p.appendChild(sc); row(p, [['Zurück', function () { if (G.mode() === 'title') closeModal(); else UI.menu(); }]]); openModal(p);
};
UI.menu = function () {
  closeMenus(); const p = panel('Innehalten', 'pause', '止'), sc = el('div', 'scroll');
  [['Weiterspielen', closeModal], ['Notizbuch', function () { closeModal(); FS.BOOK.open(); }], ['Gesprächsverlauf', UI.logPanel], ['Speichern', function () { UI.saveMenu('speichern'); }], ['Laden', function () { UI.saveMenu('laden'); }], ['Einstellungen', UI.settings], ['Kämpfe ansehen', UI.gallery], ['Bedienung', UI.help], ['Zum Titelbild', function () { closeModal(); G.autosave(); UI.inkWipe().then(function () { G.toTitle(); UI.inkReveal(); }); }]].forEach(function (q) { sc.appendChild(entry(q[0], q[1])); });
  p.appendChild(sc); p.appendChild(el('p', 'quiet', 'Spielzeit ' + fmtTime(FS.GS.ms) + ' · gespeichert wird bei jedem Ortswechsel'));
  openModal(p);
};
UI.help = function () {
  const p = panel('Bedienung', '', '道'), sc = el('div', 'scroll');
  ['<b>Tippen auf den Boden:</b> Ren geht hin. <b>Auf Ding oder Person:</b> ein Zettel mit den Handlungen, die dort Sinn ergeben. Ausgänge: einmal tippen.', '<b>Dicht beieinander?</b> Das Spiel fragt „Welches?“.', '<b>Beutel:</b> Gegenstand antippen → Detailansicht (Betrachten, Benutzen, Benutzen mit …, Kombinieren). Oder den Gegenstand nach oben ins Bild auf ein Ziel ziehen.', '<b>Gespräche:</b> Lange Texte scrollen im Dialogstreifen (Wischen, Mausrad, Pfeiltasten). Antippen blättert weiter. 録 öffnet den Gesprächsverlauf (Taste L).', '<b>Notizbuch</b> (Taste N): Personen, Orte, Spuren, offene Fragen, Fährten und Vermutungen – so, wie Ren den Fall versteht.', '<b>Ein Wink:</b> gestufte Hilfe. <b>Auge:</b> alle Stellen kurz zeigen (Taste H).', '<b>Kämpfe:</b> ansehen, überspringen oder wiederholen; später im Menü noch einmal.', '<b>Speichern:</b> drei Plätze und automatisch bei jedem Ortswechsel.'].forEach(function (t) { sc.appendChild(el('p', '', t)); });
  p.appendChild(sc); row(p, [['Zurück', function () { if (G.mode() === 'title') closeModal(); else UI.menu(); }]]); openModal(p);
};
UI.credits = function () {
  const p = panel('Mitwirkende', '', '印'), sc = el('div', 'scroll');
  ['<b>Der Fürst stirbt erst morgen</b> – ein Detektiv-Adventure aus der Burgstadt Mizuhara, um 1590.', 'Geschichte, Rätsel, Figuren, Grafik, Musik und Klang: eigens für dieses Spiel entworfen und im Browser erzeugt.', 'Schriften: Shippori Mincho (FONTDASU) und Cormorant Garamond (Christian Thalmann), beide unter der SIL Open Font License.', '<span class="quiet">Gewidmet allen, die einmal auf Befehl gegangen sind.</span>'].forEach(function (t) { sc.appendChild(el('p', '', t)); });
  p.appendChild(sc); row(p, [['Zurück', closeModal]]); openModal(p);
};

// ------------------------------------------------------------------ Übergänge: Tusche breitet sich aus und zieht sich zurück
const wipe = $('wipe');
function animWipe(from, to, ms) { return new Promise(function (res) { const t0 = performance.now(); wipe.style.opacity = '1'; const step = function (now) { const k = Math.min(1, (now - t0) / ms), e = k * k * (3 - 2 * k), r = from + (to - from) * e; wipe.style.setProperty('--wr', r + '%'); if (k < 1) requestAnimationFrame(step); else { if (to <= 0) wipe.style.opacity = '0'; res(); } }; requestAnimationFrame(step); }); }
UI.inkWipe = function () { wipe.style.setProperty('--wx', (40 + Math.random() * 20) + '%'); wipe.style.setProperty('--wy', (40 + Math.random() * 20) + '%'); return animWipe(0, 130, 420); };
UI.inkReveal = function () { return animWipe(130, -12, 480); };

// ------------------------------------------------------------------ Titelbild: Burgstadt in der Dämmerung, Menü als Pinselzeilen
UI.title = function () {
  const t = $('title'); t.innerHTML = ''; t.classList.add('on'); UI.hideBar(true); $('nahbar').style.display = 'none'; $('fightbar').style.display = 'none'; dbox.classList.remove('on'); lower.style.opacity = '0';
  t.appendChild(el('div', 'veil'));
  const tt = el('div', 'tt'); tt.appendChild(el('div', 't1', 'Der Fürst<br>stirbt <em>erst morgen</em>')); tt.appendChild(el('div', 't2', 'Burgstadt Mizuhara, im Jahr der großen Flut')); t.appendChild(tt);
  const m = el('div', 'tm');
  const add = function (label, fn, hot) { const b = el('button', 'bbtn' + (hot ? ' hot' : ''), esc(label)); b.addEventListener('click', function () { FS.audio.unlock(); fn(); }); m.appendChild(b); };
  if (!FS.SET.ageOk) {
    const p = panel('Für Erwachsene', '', '成'); p.appendChild(el('p', '', 'Dieses Abenteuer erzählt von Intrige, blutigen Schwertkämpfen, Shinobi, Seppuku und Begehren. Es gibt erwachsenen Humor, Flirts und intime Szenen, erzählt über Nähe, Licht und Ausblende – im Menü auch auf „nur andeuten“ stellbar. Ren kann nicht sterben und nicht steckenbleiben.'));
    row(p, [['Ich bin volljährig – weiter', function () { FS.SET.ageOk = true; FS.saveSettings(); modal._sticky = false; closeModal(); FS.audio.unlock(); FS.audio.music('titel'); }, true]]); openModal(p); modal._sticky = true;
  }
  const go = function (fn) { return function () { UI.inkWipe().then(function () { t.classList.remove('on'); layout(); const r = fn(); lower.style.opacity = ''; setTimeout(UI.inkReveal, 120); return r; }); }; };
  if (G.slotInfo('auto')) add('Fortsetzen', go(function () { return G.load('auto'); }), true);
  add('Neues Spiel', go(function () { return G.startNew(1); }), !G.slotInfo('auto'));
  add('Laden', function () { UI.saveMenu('laden'); });
  add('Akt wählen', function () { const p = panel('Akt wählen', '', '幕'), sc = el('div', 'scroll'); [1, 2, 3, 4, 5].forEach(function (n) { const b = entry('Akt ' + ['', 'I', 'II', 'III', 'IV', 'V'][n], function () { closeModal(); go(function () { return G.startNew(n); })(); }, FS.ACTS[n] ? FS.ACTS[n].title : ''); b.dataset.act = n; b.classList.add('slotrow'); sc.appendChild(b); }); p.appendChild(sc); p.appendChild(el('p', 'quiet', 'Spätere Akte beginnen mit einem vorbereiteten Stand.')); row(p, [['Zurück', closeModal]]); openModal(p); });
  add('Kämpfe ansehen', UI.gallery);
  add('Einstellungen', UI.settings);
  add('Mitwirkende', UI.credits);
  t.appendChild(m);
  t.appendChild(el('div', 'ver', 'Fassung ' + esc(FS.VERSION || 'dev')));
  const off = el('div', 'off'); off.id = 'offmark'; off.textContent = FS.offlineReady ? 'Offline bereit ✓' : ''; t.appendChild(off);
  layout();
};
UI.offline = function () { const o = $('offmark'); if (o) o.textContent = 'Offline bereit ✓'; };
UI.reset = function () { closeMenus(); if (speechQ) { clearTimeout(speechQ.tm); speechQ = null; } dlgOpen = false; dbox.classList.remove('on', 'more'); held = null; $('held').classList.remove('on'); modal.classList.remove('on'); modal.innerHTML = ''; modal._sticky = false; layer.innerHTML = ''; $('title').classList.remove('on'); $('nahbar').style.display = 'none'; $('fightbar').style.display = 'none'; $('inspect').classList.remove('on'); if (FS.BOOK) FS.BOOK.close(); layout(); Array.prototype.forEach.call(wrap.querySelectorAll('.card'), function (c) { c.remove(); }); UI.hideBar(false); };
UI.tick = function (dt) { upFight(); if (FS.BOOK) FS.BOOK.tick(dt || 16); };
layout();
})(FS);
