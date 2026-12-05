/* book.js — Rens Notizbuch: das zentrale Werkzeug des Detektivs.
   Desktop/Tablet: aufgeschlagene Doppelseite. Handy: eine Seite, die innen scrollt.
   Abschnitte als Lesebändchen: Der Fall · Personen · Orte · Spuren · Fragen · Randnotizen.
   Neue Einträge tragen einen roten Punkt, widerlegte Vermutungen werden mit Tusche durchgestrichen. */
(function (FS) {
'use strict';
const BOOK = FS.BOOK = {};
const $ = function (id) { return document.getElementById(id); };
const root = $('book');
function el(tag, cls, html) { const e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; }
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
const ok = function (w, G) { return !w || w(G); };
const TABS = [['fall', 'Der Fall'], ['personen', 'Personen'], ['orte', 'Orte'], ['spuren', 'Spuren'], ['fragen', 'Fragen'], ['notizen', 'Randnotizen']];
let tab = 'fall', sel = null, lastGS = null;

// ------------------------------------------------------------------ Was steht gerade im Buch? (mit Schlüsseln für „neu“)
function collect(G) {
  const NB = FS.NOTEBOOK; const out = { people: [], clues: [], questions: [], theories: [], threads: [], places: [], keys: [] };
  if (!NB) return out;
  NB.people.forEach(function (p) {
    if (!ok(p.when, G)) return; const lines = [];
    p.lines.forEach(function (l, i) { if (ok(l.when, G)) { lines.push({ t: l.t, mark: l.mark, k: 'p:' + p.id + ':' + i }); out.keys.push('p:' + p.id + ':' + i); } });
    out.people.push({ id: p.id, name: p.name, role: p.role, lines: lines, k: 'p:' + p.id }); out.keys.push('p:' + p.id);
  });
  NB.clues.forEach(function (c) { if (ok(c.when, G)) { out.clues.push(Object.assign({ k: 'c:' + c.id }, c)); out.keys.push('c:' + c.id); } });
  NB.questions.forEach(function (q, i) { if (!ok(q.when, G)) return; const d = q.done && q.done(G); out.questions.push({ q: q.q, a: d ? q.a : null, k: 'q:' + i + (d ? ':a' : '') }); out.keys.push('q:' + i + (d ? ':a' : '')); });
  NB.theories.forEach(function (t, i) { if (!ok(t.when, G)) return; const x = t.cross && t.cross(G); out.theories.push({ t: t.t, crossed: x && !t.confirm, confirmed: x && t.confirm, why: x ? t.why : null, k: 't:' + i + (x ? ':x' : '') }); out.keys.push('t:' + i + (x ? ':x' : '')); });
  NB.threads.forEach(function (t, i) { if (ok(t.when, G)) { out.threads.push(Object.assign({ k: 'f:' + i }, t)); out.keys.push('f:' + i); } });
  Object.keys(NB.places).forEach(function (id) { if (G.rs && G.rs[id] !== undefined) { out.places.push(Object.assign({ id: id, k: 'o:' + id }, NB.places[id])); out.keys.push('o:' + id); } });
  (G.notes || []).forEach(function (n, i) { out.keys.push('n:' + i); });
  return out;
}
function seenMap(G) { if (!G.book) G.book = { seen: {} }; return G.book.seen; }
function isNew(G, k) { return !seenMap(G)[k]; }

// ------------------------------------------------------------------ Laufende Beobachtung: neue Spuren melden, Buch anstupsen
let tAcc = 0;
BOOK.tick = function (dt) {
  const G = FS.GS; if (!G || FS.G.mode() === 'title') return;
  tAcc += dt; if (tAcc < 700) return; tAcc = 0;
  const c = collect(G), seen = seenMap(G);
  // Neuer Spielstand (geladen oder vorbereiteter Akt): Bekanntes still übernehmen
  if (lastGS !== G) { lastGS = G; if (!G.book.init) { c.keys.forEach(function (k) { seen[k] = 1; }); G.book.init = 1; } return; }
  let fresh = 0, banner = null;
  c.keys.forEach(function (k) { if (!seen[k] && !(G.book.pinged || {})[k]) { fresh++; (G.book.pinged = G.book.pinged || {})[k] = 1; if (!banner && /^c:|^f:|^t:.*:x$/.test(k)) banner = k; } });
  if (fresh) {
    FS.UI.taskPing();
    if (banner) {
      let k1 = 'Neue Spur', k2 = '';
      if (banner[0] === 'c') { const x = c.clues.filter(function (q) { return q.k === banner; })[0]; k2 = x ? x.t : ''; }
      else if (banner[0] === 'f') { k1 = 'Widerspruch'; const x = c.threads.filter(function (q) { return q.k === banner; })[0]; k2 = x ? x.a : ''; }
      else { k1 = 'Vermutung überholt'; const x = c.theories.filter(function (q) { return q.k === banner; })[0]; k2 = x ? x.t : ''; }
      if (k2) { FS.UI.clue(k1, k2.length > 46 ? k2.slice(0, 44) + '…' : k2); FS.audio.sfx('hinweis'); }
    }
  }
};

// ------------------------------------------------------------------ Skizzen der Orte: das Raumbild als Tuschezeichnung
const sketchCache = {};
function sketch(id) {
  const G = FS.GS, key = id + ':' + G.act; if (sketchCache[key]) return sketchCache[key];
  try {
    const r = FS.ROOMS[id]; if (!r || !r.paint) return null; const img = r.paint(G.rs[id] || {}, G);
    const w = Math.min(img.w, 320), h = img.h, cx = Math.max(0, Math.round((img.w - w) / 2));
    const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); const d = x.createImageData(w, h);
    const lut = FS.LUT.sepia;
    for (let y = 0; y < h; y++) for (let i = 0; i < w; i++) { let v = img.d[y * img.w + i + cx]; if (v === FS.T) v = 0; v = lut[v]; const q = FS.RGB[v], o = (y * w + i) * 4; const l = (q[0] * 0.3 + q[1] * 0.59 + q[2] * 0.11) / 255; const ink = Math.pow(l, 0.8); d.data[o] = 30 + ink * 200; d.data[o + 1] = 33 + ink * 200; d.data[o + 2] = 40 + ink * 196; /* kühle Tusche */ d.data[o + 3] = 255; }
    x.putImageData(d, 0, 0); sketchCache[key] = c.toDataURL(); return sketchCache[key];
  } catch (e) { return null; }
}

// ------------------------------------------------------------------ Darstellung
function dot(G, k) { return isNew(G, k) ? '<i class="neu" aria-label="neu"></i>' : ''; }
function pageFall(G, c) {
  const a = el('div', 'pg'), b = el('div', 'pg');
  a.appendChild(el('h3', '', 'Fährten <small>was jetzt zu tun ist</small>'));
  const tasks = FS.G.tasksNow(); const ul = el('ul', 'leads');
  tasks.forEach(function (t) { ul.appendChild(el('li', t.done ? 'done' : '', esc(t.text))); });
  if (!tasks.length) ul.appendChild(el('li', 'quiet', 'Gerade keine offene Fährte.'));
  a.appendChild(ul);
  const open = c.questions.filter(function (q) { return !q.a; });
  if (open.length) { a.appendChild(el('h3', '', 'Was ich nicht verstehe')); const u2 = el('ul', 'qs'); open.slice(0, 5).forEach(function (q) { u2.appendChild(el('li', '', dot(G, q.k) + esc(q.q))); }); a.appendChild(u2); }
  b.appendChild(el('h3', '', 'Vermutungen <small>mit Bleistift, nicht mit Tusche</small>'));
  const ut = el('ul', 'theo');
  c.theories.forEach(function (t) { ut.appendChild(el('li', (t.crossed ? 'x' : '') + (t.confirmed ? ' ok' : ''), dot(G, t.k) + '<span>' + esc(t.t) + '</span>' + (t.why ? '<em>' + (t.confirmed ? '✓ ' : '→ ') + esc(t.why) + '</em>' : ''))); });
  if (!c.theories.length) ut.appendChild(el('li', 'quiet', 'Noch zu früh für Vermutungen.'));
  b.appendChild(ut);
  if (c.threads.length) { b.appendChild(el('h3', '', 'Widersprüche')); c.threads.forEach(function (t) { b.appendChild(el('div', 'thread', dot(G, t.k) + '<span>' + esc(t.a) + '</span><b aria-hidden="true"></b><span>' + esc(t.b) + '</span>')); }); }
  return [a, b];
}
function pagePeople(G, c) {
  const a = el('div', 'pg list'), b = el('div', 'pg');
  if (!sel || !c.people.some(function (p) { return p.id === sel; })) sel = c.people.length ? c.people[0].id : null;
  c.people.forEach(function (p) {
    const nNew = p.lines.some(function (l) { return isNew(G, l.k); }) || isNew(G, p.k);
    const bt = el('button', 'who' + (p.id === sel ? ' on' : ''), '<span class="pp"></span><span><b>' + esc(p.name) + '</b><small>' + esc(p.role) + '</small></span>' + (nNew ? '<i class="neu"></i>' : ''));
    const pc = FS.portrait && FS.portrait(p.id); if (pc) bt.querySelector('.pp').appendChild(pc);
    bt.addEventListener('click', function () { sel = p.id; render(); if (narrow()) { const d = root.querySelector('.detail'); if (d) d.scrollIntoView({ behavior: 'smooth', block: 'start' }); } });
    a.appendChild(bt);
  });
  const p = c.people.filter(function (q) { return q.id === sel; })[0];
  if (p) {
    b.classList.add('detail');
    const hd = el('div', 'phead'); const pc = FS.portrait && FS.portrait(p.id); if (pc) { const f = el('div', 'pframe'); f.appendChild(pc); hd.appendChild(f); }
    hd.appendChild(el('div', '', '<h3>' + esc(p.name) + '</h3><small>' + esc(p.role) + '</small>')); b.appendChild(hd);
    const ul = el('ul', 'notes'); p.lines.forEach(function (l) { ul.appendChild(el('li', l.mark ? 'mark' : '', dot(G, l.k) + esc(l.t))); }); b.appendChild(ul);
  }
  return [a, b];
}
function pagePlaces(G, c) {
  const a = el('div', 'pg'), b = el('div', 'pg'); const half = Math.ceil(c.places.length / 2);
  c.places.forEach(function (o, i) {
    const d = el('div', 'place'); const s = sketch(o.id);
    d.innerHTML = (s ? '<img src="' + s + '" alt="">' : '') + '<div>' + dot(G, o.k) + '<b>' + esc(o.n) + '</b><span>' + esc(o.d) + '</span>' + (FS.DISTRICT ? '<small>' + esc(FS.DISTRICT(o.id, G).name) + '</small>' : '') + '</div>';
    (i < half ? a : b).appendChild(d);
  });
  if (!c.places.length) a.appendChild(el('p', 'quiet', 'Noch keine Orte.'));
  return [a, b];
}
function pageClues(G, c) {
  const a = el('div', 'pg'), b = el('div', 'pg');
  a.appendChild(el('h3', '', 'Spuren'));
  c.clues.forEach(function (q, i) { a.appendChild(el('div', 'clue' + (i === c.clues.length - 1 ? ' key' : ''), '<span class="cm"></span><div>' + dot(G, 'c:' + q.id) + '<b>' + esc(q.t) + '</b><span>' + esc(q.d) + '</span></div>')); });
  if (!c.clues.length) a.appendChild(el('p', 'quiet', 'Noch keine Spuren.'));
  b.appendChild(el('h3', '', 'Im Beutel'));
  const g = el('div', 'things'); (G.inv || []).forEach(function (id) { const t = el('div', 'thing', '<img src="' + FS.UI.icon(id) + '" alt=""><span>' + esc(FS.G.itemName(id)) + '</span>'); g.appendChild(t); }); b.appendChild(g);
  if (c.threads.length) { b.appendChild(el('h3', '', 'Fäden')); c.threads.forEach(function (t) { b.appendChild(el('div', 'thread', dot(G, t.k) + '<span>' + esc(t.a) + '</span><b aria-hidden="true"></b><span>' + esc(t.b) + '</span>')); }); }
  return [a, b];
}
function pageQuestions(G, c) {
  const a = el('div', 'pg'), b = el('div', 'pg');
  a.appendChild(el('h3', '', 'Offen')); b.appendChild(el('h3', '', 'Beantwortet'));
  c.questions.forEach(function (q) { const d = el('div', 'q' + (q.a ? ' ans' : ''), dot(G, q.k) + '<b>' + esc(q.q) + '</b>' + (q.a ? '<span>' + esc(q.a) + '</span>' : '')); (q.a ? b : a).appendChild(d); });
  if (!a.querySelector('.q')) a.appendChild(el('p', 'quiet', 'Keine offenen Fragen – im Moment.'));
  return [a, b];
}
function pageNotes(G) {
  const a = el('div', 'pg'), b = el('div', 'pg'); const n = G.notes || []; const half = Math.ceil(n.length / 2);
  n.forEach(function (t, i) { (i < half ? a : b).appendChild(el('p', 'note', dot(G, 'n:' + i) + esc(t))); });
  if (!n.length) a.appendChild(el('p', 'quiet', 'Noch leer.'));
  return [a, b];
}
function narrow() { const L = FS.UI.layout(); return (L.rot ? L.W : window.innerWidth) < 760; }
function render() {
  const G = FS.GS, c = collect(G); root.innerHTML = '';
  const book = el('div', 'nb' + (narrow() ? ' one' : ''));
  const tabs = el('nav', 'tabs');
  TABS.forEach(function (t) {
    const has = c.keys.some(function (k) { return isNew(G, k) && ({ fall: /^[tqf]:/, personen: /^p:/, orte: /^o:/, spuren: /^[cf]:/, fragen: /^q:/, notizen: /^n:/ })[t[0]].test(k); });
    const b = el('button', 'tab' + (t[0] === tab ? ' on' : ''), '<span class="tl">' + t[1] + '</span>' + (has ? '<i class="neu"></i>' : '')); b.dataset.tab = t[0];
    b.addEventListener('click', function () { markSeen(G, c); tab = t[0]; render(); }); tabs.appendChild(b);
  });
  const pages = ({ fall: pageFall, personen: pagePeople, orte: pagePlaces, spuren: pageClues, fragen: pageQuestions, notizen: pageNotes })[tab](G, c);
  const spread = el('div', 'spread');
  const head = el('div', 'bhead', '<span class="bt">' + esc(TABS.filter(function (t) { return t[0] === tab; })[0][1]) + '</span><span class="ba">Akt ' + ['', 'I', 'II', 'III', 'IV', 'V', 'V'][G.act] + (FS.ACTS[G.act] ? ' · ' + esc(FS.ACTS[G.act].title) : '') + '</span>');
  spread.appendChild(head);
  const body = el('div', 'pages'); body.appendChild(pages[0]); body.appendChild(el('div', 'gutter')); body.appendChild(pages[1]); spread.appendChild(body);
  book.appendChild(tabs); book.appendChild(spread);
  const close = el('button', 'act nbclose', 'Schließen'); close.addEventListener('click', BOOK.close); book.appendChild(close);
  root.appendChild(book);
  root._c = c;
  askLinks();
}
// Während eines Gesprächs: Einträge, die zu einem Thema der offenen Antworttafel passen, bekommen „… fragen“ –
// ein Tipp stellt die Frage, ohne das Notizbuch erst schließen und das Thema in der Liste suchen zu müssen.
function askLinks() {
  const T = FS.UI.topics ? FS.UI.topics() : []; if (!T.length) return; const cnt = {};
  root.querySelectorAll('.note, .q, .clue, ul.notes li, .thread, .thing').forEach(function (n) {
    const txt = n.textContent; T.forEach(function (t) { let r; try { r = new RegExp(t.notiz, 'i'); } catch (e) { return; } if (!r.test(txt) || n.querySelector('.nbask[data-k="' + t.k + '"]') || (cnt[t.k] = (cnt[t.k] || 0) + 1) > 3) return;
      const b = el('button', 'nbask', esc(t.wer.split(' ').pop()) + ' fragen: ' + esc(t.thema)); b.dataset.k = t.k; b.addEventListener('click', function (e) { e.stopPropagation(); BOOK.close(); FS.UI.askTopic(t.k); }); n.appendChild(el('br')); n.appendChild(b); });
  });
}
function markSeen(G, c) { const s = seenMap(G); const re = ({ fall: /^[tqf]:/, personen: /^p:/, orte: /^o:/, spuren: /^[cf]:/, fragen: /^q:/, notizen: /^n:/ })[tab]; (c || collect(G)).keys.forEach(function (k) { if (re.test(k)) s[k] = 1; }); }
BOOK.open = function (which) {
  if (FS.G.mode() === 'title') return; FS.UI.closeMenus(); if (which === 'faehrten') which = 'fall'; if (which) tab = which;
  FS.audio.sfx('papier'); render(); root.classList.add('on');
};
BOOK.close = function () { if (!root.classList.contains('on')) return; markSeen(FS.GS, root._c); root.classList.remove('on'); root.innerHTML = ''; };
BOOK.isOpen = function () { return root.classList.contains('on'); };
root.addEventListener('pointerdown', function (e) { if (e.target === root) BOOK.close(); });
root.addEventListener('wheel', function (e) { e.stopPropagation(); }, { passive: true });
window.addEventListener('resize', function () { if (BOOK.isOpen()) render(); });
BOOK.collect = collect;
})(FS);
