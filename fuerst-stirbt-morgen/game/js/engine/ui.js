/* ui.js — DOM-Oberfläche: Skalierung, Eingabe (Maus und Touch), Inventar mit Ziehen, Kontextmenü, Sprechtexte,
   Dialogwahl mit Porträt, Tafeln (Menü, Spielstände, Einstellungen, Aufgaben, Tipps, Notizen), Kampfsteuerung. */
(function (FS) {
'use strict';
const G = FS.G, $ = function (id) { return document.getElementById(id); };
const UI = FS.UI = {};
UI.canvas = $('world');
const stage = $('stage'), layer = $('layer'), modal = $('modal');
let unit = 3;
function resize() {
  const vw = window.innerWidth, vh = window.innerHeight;
  unit = Math.max(1, Math.min(vw / 320, vh / 200));
  document.documentElement.style.setProperty('--u', unit + 'px');
}
window.addEventListener('resize', resize); window.addEventListener('orientationchange', function () { setTimeout(resize, 200); }); resize();
UI.unit = function () { return unit; };
function el(tag, cls, html) { const e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; }
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
UI.esc = esc;
function stagePt(cx, cy) { const r = stage.getBoundingClientRect(); return [cx - r.left, cy - r.top, r]; }
function worldFrac(cx, cy) { const r = UI.canvas.getBoundingClientRect(); return [(cx - r.left) / r.width, (cy - r.top) / r.height, cx >= r.left && cx <= r.right && cy >= r.top && cy <= r.bottom]; }

// ------------------------------------------------------------------ Sprechtexte
let speechQ = null;
UI.speech = function (text, o) {
  return new Promise(function (res) {
    if (speechQ) { speechQ.el.remove(); clearTimeout(speechQ.tm); speechQ.res(); }
    const e = el('div', 'speech' + (o.narr || !o.pos ? ' narr' : ''));
    e.style.color = o.color || '#fff';
    e.innerHTML = (o.name && !o.narr ? '<span class="who">' + esc(o.name) + '</span>' : '') + esc(text);
    layer.appendChild(e);
    if (o.pos && !o.narr) {
      const sw = stage.clientWidth, wh = stage.clientHeight * 0.72; let x = o.pos[0] * sw, y = Math.max(o.pos[1] * wh, 0);
      e.style.left = x + 'px'; e.style.top = y + 'px';
      const bw = e.offsetWidth, bh = e.offsetHeight; x = Math.max(bw / 2 + 4, Math.min(sw - bw / 2 - 4, x)); y = Math.max(bh + 2, y);
      e.style.left = x + 'px'; e.style.top = y + 'px';
    }
    const done = function () { if (!speechQ || speechQ.el !== e) return; e.remove(); clearTimeout(speechQ.tm); speechQ = null; res(); };
    speechQ = { el: e, res: res, tm: setTimeout(done, o.dur || 2000), t0: Date.now(), done: done };
  });
};
UI.skipSpeech = function () { if (speechQ && Date.now() - speechQ.t0 > 180) speechQ.done(); };
UI.speaking = function () { return !!speechQ; };

// ------------------------------------------------------------------ Eingabe in der Welt
let downAt = null;
UI.canvas.addEventListener('pointerdown', function (e) { FS.audio.unlock(); downAt = [e.clientX, e.clientY, Date.now()]; e.preventDefault(); });
UI.canvas.addEventListener('pointerup', function (e) {
  if (!downAt) return; const d = Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]); downAt = null; if (d > 14) return;
  closeMenus(); if (dlgOpen) return;
  const f = worldFrac(e.clientX, e.clientY); const p = G.toRoom(f[0], f[1]); const sp = stagePt(e.clientX, e.clientY);
  G.tapWorld(p[0], p[1], sp[0], sp[1]);
});
UI.canvas.addEventListener('pointermove', function (e) { if (e.pointerType !== 'mouse') return; const f = worldFrac(e.clientX, e.clientY); const p = G.toRoom(f[0], f[1]); const n = G.hoverName(p[0], p[1]); $('hover').textContent = n ? (held ? FS.G.itemName(held) + ' → ' + n : n) : (held ? FS.G.itemName(held) + ' → …' : ''); });
UI.canvas.addEventListener('pointerleave', function () { $('hover').textContent = ''; });
layer.addEventListener('pointerdown', function (e) { if (e.target === layer) UI.skipSpeech(); });
stage.addEventListener('pointerdown', function (e) { if (speechQ && e.target.closest && !e.target.closest('.menu') && !e.target.closest('#dlg') && !e.target.closest('.bbtn') && !e.target.closest('.panel')) UI.skipSpeech(); }, true);
document.addEventListener('keydown', function (e) {
  if (e.key === ' ' || e.key === 'Enter') { UI.skipSpeech(); }
  if (e.key === 'Escape') { if (modal.classList.contains('on')) closeModal(); else if (G.mode() !== 'title') UI.menu(); }
  if (e.key === 'h' || e.key === 'H') G.toggleHot();
});

// ------------------------------------------------------------------ Kontextmenü, „Welches?“
let menuEl = null;
function closeMenus() { if (menuEl) { menuEl.remove(); menuEl = null; } }
UI.closeMenus = closeMenus;
function placeMenu(m, sx, sy) { layer.appendChild(m); const sw = stage.clientWidth, sh = stage.clientHeight; let x = sx + 8, y = sy - m.offsetHeight / 2; if (x + m.offsetWidth > sw - 4) x = sx - m.offsetWidth - 8; y = Math.max(4, Math.min(sh * 0.72 - m.offsetHeight - 2, y)); m.style.left = Math.max(4, x) + 'px'; m.style.top = Math.max(4, y) + 'px'; menuEl = m; }
UI.verbMenu = function (sx, sy, h, verbs, cb) {
  closeMenus(); const m = el('div', 'menu'); m.appendChild(el('h4', '', esc(G.hsName(h))));
  verbs.forEach(function (v) { const b = el('button', '', esc(FS.VERB[v])); b.dataset.v = v; b.addEventListener('click', function (ev) { ev.stopPropagation(); closeMenus(); cb(v); }); m.appendChild(b); });
  placeMenu(m, sx, sy);
};
UI.whichMenu = function (sx, sy, hs, cb) {
  closeMenus(); const m = el('div', 'menu'); m.appendChild(el('h4', '', 'Welches?'));
  hs.forEach(function (h) { const b = el('button', '', esc(G.hsName(h))); b.dataset.h = h.id; b.addEventListener('click', function (ev) { ev.stopPropagation(); closeMenus(); cb(h); }); m.appendChild(b); });
  placeMenu(m, sx, sy);
};

// ------------------------------------------------------------------ Inventar
let held = null, invPage = 0; const PER = 6; const icons = {};
UI.icon = function (id) { const key = id + (id === 'maske' && FS.GS.flags.maskeRepariert ? ':r' : ''); if (!icons[key]) { const it = FS.ITEMS[id]; icons[key] = it && FS.itemIcon ? FS.itemIcon(id) : ''; } return icons[key]; };
UI.heldItem = function () { return held; };
UI.holdItem = function (id) { held = id; renderInv(); $('hover').textContent = id ? FS.G.itemName(id) + ' → …' : ''; };
const fresh = {};
function renderInv() {
  const inv = $('inv'); inv.innerHTML = ''; const list = FS.GS.inv; const pages = Math.max(1, Math.ceil(list.length / PER)); invPage = Math.min(invPage, pages - 1);
  for (let i = invPage * PER; i < Math.min(list.length, invPage * PER + PER); i++) {
    const id = list[i], s = el('div', 'slot' + (held === id ? ' held' : '') + (fresh[id] ? ' neu' : '')); s.dataset.item = id; s.title = FS.G.itemName(id);
    const im = el('img'); im.src = UI.icon(id); im.alt = FS.G.itemName(id); s.appendChild(im); bindSlot(s, id); inv.appendChild(s);
  }
  for (let i = inv.children.length; i < PER; i++) inv.appendChild(el('div', 'slot'));
  $('inv-l').disabled = invPage <= 0; $('inv-r').disabled = invPage >= pages - 1;
}
UI.renderInv = renderInv;
$('inv-l').addEventListener('click', function () { invPage = Math.max(0, invPage - 1); renderInv(); });
$('inv-r').addEventListener('click', function () { invPage++; renderInv(); });
let swipe = null;
$('inv').addEventListener('pointerdown', function (e) { swipe = [e.clientX, Date.now()]; });
$('inv').addEventListener('pointerup', function (e) { if (!swipe || drag) return; const dx = e.clientX - swipe[0]; if (Math.abs(dx) > unit * 30 && Date.now() - swipe[1] < 600) { invPage = Math.max(0, invPage + (dx < 0 ? 1 : -1)); renderInv(); } swipe = null; });
let drag = null;
function bindSlot(s, id) {
  s.addEventListener('pointerdown', function (e) {
    FS.audio.unlock(); e.preventDefault(); e.stopPropagation(); s.setPointerCapture && s.setPointerCapture(e.pointerId);
    drag = { id: id, x0: e.clientX, y0: e.clientY, moved: false, ghost: null, el: s };
  });
  s.addEventListener('pointermove', function (e) {
    if (!drag || drag.id !== id) return; const d = Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0);
    if (!drag.moved && d > unit * 5) { drag.moved = true; const g = el('img'); g.id = 'ghost'; g.src = UI.icon(id); g.style.width = g.style.height = (unit * 26) + 'px'; document.body.appendChild(g); drag.ghost = g; closeMenus(); }
    if (drag.ghost) { drag.ghost.style.left = (e.clientX - unit * 13) + 'px'; drag.ghost.style.top = (e.clientY - unit * 22) + 'px'; const f = worldFrac(e.clientX, e.clientY); if (f[2]) { const p = G.toRoom(f[0], f[1]); const n = G.hoverName(p[0], p[1]); $('hover').textContent = FS.G.itemName(id) + (n ? ' → ' + n : ''); } }
  });
  s.addEventListener('pointerup', function (e) {
    if (!drag || drag.id !== id) return; const dd = drag; drag = null; delete fresh[id];
    if (dd.ghost) { dd.ghost.remove(); $('hover').textContent = ''; const f = worldFrac(e.clientX, e.clientY); if (f[2]) { const p = G.toRoom(f[0], f[1]); const sp = stagePt(e.clientX, e.clientY); G.dropItem(id, p[0], p[1], sp[0], sp[1]); return; }
      const t = document.elementFromPoint(e.clientX, e.clientY); const sl = t && t.closest && t.closest('.slot'); if (sl && sl.dataset.item && sl.dataset.item !== id) G.combine(id, sl.dataset.item); return; }
    // Tippen
    if (G.isBusy()) { UI.skipSpeech(); return; }
    if (held && held !== id) { const h = held; UI.holdItem(null); G.combine(h, id); return; }
    if (held === id) { UI.holdItem(null); return; }
    const r = s.getBoundingClientRect(), sp = stagePt(r.left + r.width / 2, r.top);
    closeMenus(); const m = el('div', 'menu'); m.appendChild(el('h4', '', esc(FS.G.itemName(id))));
    [['Ansehen', function () { G.lookItem(id); }], ['Benutzen mit …', function () { UI.holdItem(id); UI.toast('Worauf? Ding, Person oder Gegenstand antippen.'); }], FS.ITEMS[id].use || FS.ITEMS[id].useText ? ['Benutzen', function () { G.useItemAlone(id); }] : null].forEach(function (q) {
      if (!q) return; const b = el('button', '', q[0]); b.dataset.v = q[0]; b.addEventListener('click', function (ev) { ev.stopPropagation(); closeMenus(); q[1](); }); m.appendChild(b);
    });
    layer.appendChild(m); const sw = stage.clientWidth; m.style.left = Math.max(4, Math.min(sw - m.offsetWidth - 4, sp[0] - m.offsetWidth / 2)) + 'px'; m.style.top = Math.max(4, sp[1] - m.offsetHeight - 6) + 'px'; menuEl = m;
    renderInv();
  });
  s.addEventListener('pointercancel', function () { if (drag && drag.ghost) drag.ghost.remove(); drag = null; });
}
UI.itemGained = function (id) {
  fresh[id] = 1; const e = el('div', 'itemget'); const im = el('img'); im.src = UI.icon(id); e.appendChild(im); e.appendChild(el('span', '', esc(FS.G.itemName(id)))); layer.appendChild(e);
  setTimeout(function () { e.remove(); }, 1800); const pages = Math.ceil(FS.GS.inv.length / PER); invPage = pages - 1;
};

// ------------------------------------------------------------------ Dialogwahl
let dlgOpen = false;
UI.choices = function (opts, o) {
  return new Promise(function (res) {
    closeMenus(); dlgOpen = true;
    const d = el('div'); d.id = 'dlg';
    const npc = o && o.npc; const pc = npc && FS.portrait ? FS.portrait(FS.ACTORS[npc] ? FS.ACTORS[npc].cast.id : npc, o.expr) : null;
    if (pc) { pc.className = 'por'; d.appendChild(pc); }
    const box = el('div', 'opts');
    opts.forEach(function (op, i) { const b = el('button', (op.heart ? 'flirt' : '') + (op.alt ? ' alt' : ''), esc(op.t)); b.dataset.k = op.k || String(i); b.addEventListener('click', function (ev) { ev.stopPropagation(); d.remove(); dlgOpen = false; res(op.k !== undefined ? op.k : i); }); box.appendChild(b); });
    d.appendChild(box); stage.appendChild(d);
  });
};
UI.dlgOpen = function () { return dlgOpen; };

// ------------------------------------------------------------------ Tafeln
function openModal(node) { modal.innerHTML = ''; modal.appendChild(node); modal.classList.add('on'); }
function closeModal() { const r = modal._res; modal.classList.remove('on'); modal.innerHTML = ''; modal._res = null; if (r) r(); }
UI.closeModal = closeModal;
modal.addEventListener('pointerdown', function (e) { if (e.target === modal && !modal._sticky) closeModal(); });
function panel(title, cls) { const p = el('div', 'panel ' + (cls || '')); if (title) p.appendChild(el('h2', '', esc(title))); return p; }
function btnRow(p, list) { const r = el('div', 'row'); list.forEach(function (q) { const b = el('button', 'bbtn' + (q[2] ? ' hot' : ''), esc(q[0])); b.addEventListener('click', q[1]); r.appendChild(b); }); p.appendChild(r); return r; }
UI.doc = function (title, text, o) {
  return new Promise(function (res) { const p = panel(title, 'doc'); String(text).split('\n\n').forEach(function (par) { p.appendChild(el('p', '', esc(par))); }); btnRow(p, [['Schließen', closeModal]]); openModal(p); modal._res = res; });
};
UI.card = function (k2, k3, ms) {
  return new Promise(function (res) {
    const c = el('div', 'card'); const parts = String(k2).match(/^(Akt [IV]+)$/);
    if (parts) { c.appendChild(el('div', 'k1', esc(k2))); c.appendChild(el('div', 'k2', esc(k3 || ''))); }
    else { c.appendChild(el('div', 'k2', esc(k2))); if (k3) c.appendChild(el('div', 'k3', esc(k3))); }
    stage.appendChild(c); let done = false; const fin = function () { if (done) return; done = true; c.remove(); res(); };
    c.addEventListener('pointerdown', function () { setTimeout(fin, 50); }); setTimeout(fin, ms || 3000);
  });
};
UI.bigChoice = function (frage, opts, text) {
  return new Promise(function (res) {
    const p = panel(frage, 'choice'); if (text) p.appendChild(el('p', '', esc(text)));
    opts.forEach(function (o) { const b = el('button', 'opt'); b.dataset.k = o.k; b.innerHTML = '<b>' + esc(o.t) + '</b>' + (o.d ? '<span>' + esc(o.d) + '</span>' : ''); b.addEventListener('click', function () { modal._sticky = false; modal.classList.remove('on'); modal.innerHTML = ''; res(o.k); }); p.appendChild(b); });
    openModal(p); modal._sticky = true;
  });
};
UI.toast = function (t) { const e = $('toast'); e.textContent = t; e.classList.add('on'); clearTimeout(e._tm); e._tm = setTimeout(function () { e.classList.remove('on'); }, 2400); };
UI.heart = function (id, pos) { const e = el('div', 'heart', '♥'); const sw = stage.clientWidth, sh = stage.clientHeight * 0.72; e.style.left = ((pos ? pos[0] : 0.5) * sw) + 'px'; e.style.top = (Math.max(0.1, pos ? pos[1] : 0.3) * sh) + 'px'; layer.appendChild(e); setTimeout(function () { e.remove(); }, 1500); };
UI.taskPing = function () { $('b-aufg').classList.add('hot'); setTimeout(function () { $('b-aufg').classList.remove('hot'); }, 2500); };
UI.roomName = function () { };
UI.hideBar = function (on) { $('bar').style.visibility = on ? 'hidden' : 'visible'; };
UI.closeupBar = function (on, name) { $('nahbar').style.display = on ? 'flex' : 'none'; $('nahname').textContent = name || ''; $('bar').style.visibility = on ? 'hidden' : 'visible'; };
$('nahzu').addEventListener('click', function () { G.closeCloseup(); });

// Kampfsteuerung: Überspringen; am Ende Nochmal ansehen / Weiter
let fightOn = false, fightReplay = false;
UI.fightControls = function (on, replay) { fightOn = on; fightReplay = replay; $('fightbar').style.display = on ? 'flex' : 'none'; upFight(); };
function upFight() { if (!fightOn) return; const done = G.fightDone(); $('f-skip').style.display = done ? 'none' : ''; $('f-again').style.display = done ? '' : 'none'; $('f-go').style.display = done ? '' : 'none'; }
$('f-skip').addEventListener('click', function () { G.fightSkip(); });
$('f-again').addEventListener('click', function () { G.fightReplay(); });
$('f-go').addEventListener('click', function () { G.fightFinish('ok'); });

// Leistenknöpfe
$('b-zeig').addEventListener('click', function () { const on = G.toggleHot(); $('b-zeig').classList.toggle('on', !!on); setTimeout(function () { $('b-zeig').classList.remove('on'); }, 2500); });
$('b-menu').addEventListener('click', function () { UI.menu(); });
$('b-aufg').addEventListener('click', function () { UI.tasks(); });
$('b-tipp').addEventListener('click', function () { UI.hint(); });
UI.tasks = function (tab) {
  const p = panel(tab === 'notizen' ? 'Notizbuch' : 'Aufgaben');
  if (tab === 'notizen') { const ul = el('ul'); FS.GS.notes.forEach(function (n) { ul.appendChild(el('li', '', esc(n))); }); if (!FS.GS.notes.length) p.appendChild(el('p', '', 'Noch keine Notizen.')); p.appendChild(ul); btnRow(p, [['Aufgaben', function () { UI.tasks(); }], ['Schließen', closeModal]]); }
  else {
    const a = FS.ACTS[FS.GS.act]; if (a) p.appendChild(el('p', '', '<i>Akt ' + ['', 'I', 'II', 'III', 'IV', 'V'][FS.GS.act] + ' – ' + esc(a.title) + '</i>'));
    const ul = el('ul'); G.tasksNow().forEach(function (t) { ul.appendChild(el('li', t.done ? 'done' : '', esc(t.text))); }); p.appendChild(ul);
    btnRow(p, [['Notizbuch', function () { UI.tasks('notizen'); }], ['Schließen', closeModal]]);
  }
  openModal(p);
};
UI.hint = function () {
  const h = G.hintNow(); const p = panel('Tipp');
  if (!h) { p.appendChild(el('p', '', 'Gerade gibt es nichts, was drängt. Sieh dich um, rede mit den Leuten, oder schau in die Aufgaben.')); btnRow(p, [['Schließen', closeModal]]); openModal(p); return; }
  const st = FS.GS.hintStage[h.id] || 0;
  p.appendChild(el('p', '', '<i>' + esc(h.title || '') + '</i>'));
  for (let i = 0; i < st; i++) p.appendChild(el('p', '', (i + 1) + '. ' + esc(h.steps[i])));
  if (st < h.steps.length) btnRow(p, [[st === 0 ? 'Kleiner Schubs' : (st === h.steps.length - 1 ? 'Die Lösung zeigen' : 'Deutlicher'), function () { G.hintStep(h); UI.hint(); }, true], ['Schließen', closeModal]]);
  else btnRow(p, [['Schließen', closeModal]]);
  openModal(p);
};
function fmtTime(ms) { const m = Math.max(1, Math.round(ms / 60000)); return m < 60 ? m + ' Min.' : Math.floor(m / 60) + ' Std. ' + (m % 60) + ' Min.'; }
function slotList(p, mode) {
  const box = el('div', 'slots'); const slots = mode === 'laden' ? ['auto', 1, 2, 3] : [1, 2, 3];
  slots.forEach(function (s) {
    const inf = G.slotInfo(s); const b = el('button', 'slotrow'); b.dataset.slot = s;
    b.innerHTML = (inf && inf.img ? '<img src="' + inf.img + '" alt="">' : '<div class="noimg"></div>') + '<div>' + (s === 'auto' ? 'Automatisch' : 'Platz ' + s) + '<br><small>' + (inf ? 'Akt ' + inf.act + ' · ' + esc(inf.room || '') + ' · ' + fmtTime(inf.ms || 0) + ' · ' + new Date(inf.ts).toLocaleString('de-DE', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) : 'leer') + '</small></div>';
    b.addEventListener('click', function () {
      if (mode === 'laden') { if (!inf) return; closeModal(); $('title').classList.remove('on'); G.load(s); }
      else { if (G.save(s)) { UI.toast('Gespeichert auf Platz ' + s + '.'); closeModal(); } else UI.toast('Gerade nicht möglich.'); }
    });
    box.appendChild(b);
  });
  p.appendChild(box);
}
UI.saveMenu = function (mode) { const p = panel(mode === 'laden' ? 'Laden' : 'Speichern'); if (mode !== 'laden' && !G.canSave()) p.appendChild(el('p', '', 'Während einer Szene kann nicht gespeichert werden.')); slotList(p, mode); btnRow(p, [['Zurück', function () { if (G.mode() === 'title') closeModal(); else UI.menu(); }]]); openModal(p); };
function seg(label, opts, cur, cb) { const r = el('div', 'set'); r.appendChild(el('span', '', esc(label))); const s = el('div', 'seg'); opts.forEach(function (o) { const b = el('button', o[0] === cur ? 'on' : '', esc(o[1])); b.addEventListener('click', function () { cb(o[0]); Array.prototype.forEach.call(s.children, function (c) { c.classList.remove('on'); }); b.classList.add('on'); }); s.appendChild(b); }); r.appendChild(s); return r; }
UI.settings = function () {
  const S = FS.SET, p = panel('Einstellungen');
  p.appendChild(seg('Texttempo', [[1.5, 'langsam'], [1, 'normal'], [0.65, 'schnell']], S.tempo, function (v) { S.tempo = v; FS.saveSettings(); }));
  p.appendChild(seg('Musik', [[0, 'aus'], [0.3, 'leise'], [0.6, 'mittel'], [1, 'laut']], S.music, function (v) { S.music = v; FS.saveSettings(); }));
  p.appendChild(seg('Geräusche', [[0, 'aus'], [0.4, 'leise'], [0.8, 'mittel'], [1, 'laut']], S.sfx, function (v) { S.sfx = v; FS.saveSettings(); }));
  p.appendChild(seg('Intime Szenen', [['zeigen', 'zeigen'], ['ausblenden', 'nur andeuten']], S.intim, function (v) { S.intim = v; FS.saveSettings(); }));
  btnRow(p, [['Vollbild', function () { const d = document.documentElement; try { if (document.fullscreenElement) document.exitFullscreen(); else if (d.requestFullscreen) d.requestFullscreen(); else if (d.webkitRequestFullscreen) d.webkitRequestFullscreen(); } catch (e) { } }], ['Zurück', function () { if (G.mode() === 'title') closeModal(); else UI.menu(); }]]);
  openModal(p);
};
UI.gallery = function () {
  const p = panel('Kämpfe ansehen'); let g = {}; try { g = JSON.parse(FS.rd('fsm.galerie') || '{}'); } catch (e) { }
  const names = { k1: 'I · Schatten auf dem Wandschirm', k2: 'III · Der falsche Sieger', k3a: 'IV · Vor den Zeugen', k3b: 'IV · Durch den Rauch', k4: 'V · Am offenen Tor', k5: 'V · Schatten vom Dach', k6: 'V · Das Urteil', k7: 'V · Daigos letzter Gang' };
  Object.keys(names).forEach(function (k) { const b = el('button', 'slotrow', esc(names[k]) + (g[k] ? '' : ' <small>(noch nicht gesehen)</small>')); b.disabled = !g[k]; b.addEventListener('click', function () { if (!g[k]) return; closeModal(); $('title').classList.remove('on'); G.playFightGallery(k); }); p.appendChild(b); });
  btnRow(p, [['Zurück', function () { if (G.mode() === 'title') closeModal(); else UI.menu(); }]]); openModal(p);
};
UI.menu = function () {
  closeMenus(); const p = panel('Menü');
  btnRow(p, [['Weiterspielen', closeModal, true], ['Speichern', function () { UI.saveMenu('speichern'); }], ['Laden', function () { UI.saveMenu('laden'); }], ['Einstellungen', UI.settings], ['Kämpfe ansehen', UI.gallery], ['Anleitung', UI.help], ['Zum Titelbild', function () { closeModal(); G.autosave(); G.toTitle(); }]]);
  p.appendChild(el('p', '', '<small>Spielzeit: ' + fmtTime(FS.GS.ms) + ' · Automatisch gespeichert wird bei jedem Ortswechsel.</small>'));
  openModal(p);
};
UI.help = function () {
  const p = panel('Bedienung');
  ['<b>Tippen auf den Boden:</b> Ren geht hin.', '<b>Tippen auf Ding oder Person:</b> Menü mit dem, was dort Sinn ergibt. Gibt es nur „Ansehen“, schaut Ren direkt hin.', '<b>Liegen Ziele dicht beieinander,</b> fragt das Spiel „Welches?“.', '<b>Inventar:</b> Gegenstand antippen → Ansehen / Benutzen mit … (dann Ziel antippen). Oder Gegenstand auf ein Ziel oder einen anderen Gegenstand ziehen.', '<b>Gespräche:</b> Antwort antippen. Ein Herz bedeutet einen Flirt, freundlich ablehnen geht immer.', '<b>Reden überspringen:</b> irgendwo hintippen (oder Leertaste).', '<b>Tipp:</b> gestufte Hilfe – erst ein Schubs, dann deutlicher, dann die Lösung.', '<b>Zeigen:</b> alle anklickbaren Stellen kurz markieren (Taste H).', '<b>Kämpfe:</b> ansehen, überspringen oder wiederholen – im Menü auch später noch.', '<b>Speichern:</b> drei Plätze plus automatisches Speichern bei jedem Ortswechsel.'].forEach(function (t) { p.appendChild(el('p', '', t)); });
  btnRow(p, [['Zurück', function () { if (G.mode() === 'title') closeModal(); else UI.menu(); }]]); openModal(p);
};

// ------------------------------------------------------------------ Titelbild
UI.title = function () {
  const t = $('title'); t.innerHTML = ''; t.classList.add('on'); UI.hideBar(true); $('nahbar').style.display = 'none'; $('fightbar').style.display = 'none';
  t.appendChild(el('div', 't1', 'Der Fürst stirbt erst morgen')); t.appendChild(el('div', 't2', 'Ein Abenteuer im Japan der ausgehenden Sengoku-Zeit'));
  const m = el('div', 'tm');
  const add = function (label, fn, hot) { const b = el('button', 'bbtn' + (hot ? ' hot' : ''), esc(label)); b.addEventListener('click', function () { FS.audio.unlock(); fn(); }); m.appendChild(b); };
  if (!FS.SET.ageOk) {
    const p = panel('Für Erwachsene'); p.appendChild(el('p', '', 'Dieses Abenteuer erzählt von Intrige, blutigen Schwertkämpfen, Shinobi, Seppuku und Begehren. Es gibt erwachsenen Humor, Flirts und intime Szenen, die das Spiel über Nähe, Licht und Ausblende erzählt – im Menü lassen sie sich auf „nur andeuten“ stellen. Ren kann nicht sterben und nicht steckenbleiben.'));
    btnRow(p, [['Ich bin volljährig. Weiter', function () { FS.SET.ageOk = true; FS.saveSettings(); modal._sticky = false; closeModal(); FS.audio.unlock(); FS.audio.music('titel'); }, true]]); openModal(p); modal._sticky = true;
  }
  if (G.slotInfo('auto')) add('Fortsetzen', function () { t.classList.remove('on'); G.load('auto'); }, true);
  add('Neues Spiel', function () { t.classList.remove('on'); G.startNew(1); }, !G.slotInfo('auto'));
  add('Laden', function () { UI.saveMenu('laden'); });
  add('Akt wählen', function () { const p = panel('Akt wählen'); [1, 2, 3, 4, 5].forEach(function (n) { const b = el('button', 'slotrow', 'Akt ' + ['', 'I', 'II', 'III', 'IV', 'V'][n] + ' – ' + esc(FS.ACTS[n] ? FS.ACTS[n].title : '')); b.dataset.act = n; b.addEventListener('click', function () { closeModal(); t.classList.remove('on'); G.startNew(n); }); p.appendChild(b); }); p.appendChild(el('p', '', '<small>Spätere Akte beginnen mit einem vorbereiteten Stand (freundschaftlicher Weg, Wahl in Akt IV: Zeugen).</small>')); btnRow(p, [['Zurück', closeModal]]); openModal(p); });
  add('Kämpfe ansehen', UI.gallery);
  add('Einstellungen', UI.settings);
  t.appendChild(m);
  t.appendChild(el('div', 'ver', 'Fassung ' + (FS.VERSION || 'dev')));
  const off = el('div', 'off'); off.id = 'offmark'; off.textContent = FS.offlineReady ? 'Offline bereit ✓' : ''; t.appendChild(off);
};
UI.offline = function () { const o = $('offmark'); if (o) o.textContent = 'Offline bereit ✓'; };
UI.reset = function () { closeMenus(); if (speechQ) { speechQ.el.remove(); clearTimeout(speechQ.tm); speechQ = null; } const d = $('dlg'); if (d) d.remove(); dlgOpen = false; held = null; modal.classList.remove('on'); modal.innerHTML = ''; modal._sticky = false; layer.innerHTML = ''; $('title').classList.remove('on'); $('nahbar').style.display = 'none'; $('fightbar').style.display = 'none'; Array.prototype.forEach.call(stage.querySelectorAll('.card'), function (c) { c.remove(); }); };
UI.tick = function () { upFight(); };
})(FS);
