/* ui.js — Oberfläche im Gestaltungssystem „Sumi, Indigo, Washi“.
   Die Welt ist die Oberfläche: Sie füllt den Schirm (320:144). Dauerhaft sichtbar sind höchstens zwei schmale Register
   (Notizbuch, Beutel) und auf dem Handy ein Eselsohr für „Innehalten“. Ist unter der Welt Platz (Tablet, Desktop),
   liegt alles Bedienbare auf einem dunklen Tuch darunter – über der Welt dann gar nichts.
   Gesprochenes steht im Bild über der Figur, die spricht (Sprechzeile, Stimmfarbe, Tuschehof); solange jemand spricht,
   tritt die Bedienung zurück. Dialogstreifen nur noch für Antworten, Erzähler, Kreuzverhör, Nahansichten und Sprecher
   außerhalb des Bildes: feste Höhe (Handy etwa 18 %, höchstens 25 % der Bildhöhe), Text scrollt innen, Verlauf auf Abruf. */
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
const ctl = $('ctl'), fold = $('b-menu');

// ------------------------------------------------------------------ Schriftstufen (2.6)
// Die Hausschrift ist aus Pixeln gebaut: 13 Schriftpixel je Geviert. Damit jeder Schriftpixel genau k Gerätepixel breit ist
// (kein Verschwimmen, keine ungleich breiten Striche), wird die Schriftgröße aus ganzen Gerätepixeln abgeleitet:
// Grundtext (Sprechzeilen, Antworten, Notizbuch), klein (Gegenstandsnamen, Reiter), Titel und Großtitel.
function fontTiers(u, H) {
  const dpr = Math.max(1, Math.round((window.devicePixelRatio || 1) * 4) / 4), root = document.documentElement.style;
  const kB = Math.max(Math.ceil(1.25 * dpr), Math.min(Math.floor(2 * dpr), Math.round(u * dpr / 2.75)));
  const kS = Math.min(kB, Math.max(Math.ceil(0.9 * dpr), Math.round(kB * 0.6)));
  const kT = Math.max(kB + 1, Math.round(kB * 1.5)), kH = Math.max(kT + 1, Math.round(kB * (H < 520 ? 2 : 2.5)));
  const sz = function (k) { return (13 * k / dpr) + 'px'; };
  root.setProperty('--t-s', sz(kS)); root.setProperty('--t-b', sz(kB)); root.setProperty('--t-t', sz(kT)); root.setProperty('--t-h', sz(kH));
  root.setProperty('--fpx', (kB / dpr) + 'px'); root.setProperty('--zpx', (Math.max(2, Math.round(kB * 1.5)) / dpr) + 'px'); root.setProperty('--dpx', (1 / dpr) + 'px');
  FONT = { dpr: dpr, kS: kS, kB: kB, kT: kT, kH: kH };
}
let FONT = null; UI.font = function () { return FONT; };
// ------------------------------------------------------------------ Layout: Welt füllt den Schirm; Bedienung darüber oder darunter
// 2.6: Pixelbilder (Porträts, Symbole) nur in ganzen Vielfachen ihrer Gerätepixel – nächstliegendes Vielfaches zur Wunschgröße
function pxFit(native, want) { const d = window.devicePixelRatio || 1; const k = Math.max(1, Math.floor(want * d / native + 0.35)); return native * k / d; }
function layout() {
  const vw = window.innerWidth, vh = window.innerHeight, portrait = vh > vw * 1.05;
  const rot = portrait && wantRot;
  $('rot').classList.toggle('on', portrait && !wantRot && vw < 900);
  const W = rot ? vh : vw, H = rot ? vw : vh;
  wrap.classList.toggle('rotated', rot);
  if (rot) { wrap.style.width = W + 'px'; wrap.style.height = H + 'px'; wrap.style.transform = 'rotate(90deg) translate(0, -' + vw + 'px)'; }
  else { wrap.style.width = wrap.style.height = wrap.style.transform = ''; }
  let sw = W, sh = W / A; if (sh > H) { sh = H; sw = H * A; }
  // 2.6: die Welt nur in ganzen Gerätepixeln vergrößern – jedes Weltpixel gleich breit, kein Flimmern beim Kameraschwenk.
  // Der Rest wird schmaler Rand. Nur auf Kleinstschirmen (unter 2 Gerätepixel je Weltpixel) bleibt der krumme Faktor.
  const dpr = window.devicePixelRatio || 1, snapD = function (v) { return Math.round(v * dpr) / dpr; };
  const kW = Math.floor(sw * dpr / 320); if (kW >= 2) { sw = 320 * kW / dpr; sh = 144 * kW / dpr; }
  document.documentElement.style.setProperty('--H', H + 'px'); document.documentElement.style.setProperty('--Wf', W + 'px');
  wrap.classList.toggle('short', H < 520);
  if ($('title').classList.contains('on')) {   // Titelbild randlos: füllt den Schirm, Blick leicht nach rechts (Burg, Ren)
    sh = H; sw = H * A; if (sw < W) { sw = W; sh = W / A; }
    const kT = Math.ceil(sw * dpr / 320 - 0.001); sw = 320 * kT / dpr; sh = 144 * kT / dpr;   // randlos, aber ganzzahlig
    const sx = snapD((W - sw) * 0.66), sy = snapD((H - sh) * 0.5);
    Object.assign(stage.style, { left: sx + 'px', top: sy + 'px', width: sw + 'px', height: sh + 'px' });
    lower.style.display = 'none'; ctl.style.display = fold.style.display = 'none'; L = { mode: 'title', rot: rot, W: W, H: H, sx: sx, sy: sy, sw: sw, sh: sh, u: sw / 320, vw: vw, vh: vh, phone: H < 520 };
    document.documentElement.style.setProperty('--u', (sw / 320) + 'px'); fontTiers(Math.min(W / 320, H / 144), H); return;
  }
  const phone = H < 520;
  const dh = Math.round(phone ? Math.min(H * 0.25, Math.max(64, H * 0.18)) : Math.max(112, Math.min(160, H * 0.19)));
  const spare = H - sh, below = spare >= Math.min(dh, 120) + 6;
  const lh = below ? Math.min(spare, dh + 14) : 0;
  const sx = snapD((W - sw) / 2), sy = snapD(below ? (H - sh - lh) / 2 : (H - sh) / 2);
  Object.assign(stage.style, { left: sx + 'px', top: sy + 'px', width: sw + 'px', height: sh + 'px' });
  const u = sw / 320; document.documentElement.style.setProperty('--u', u + 'px'); fontTiers(u, H);
  L = { mode: below ? 'below' : 'overlay', rot: rot, W: W, H: H, sx: sx, sy: sy, sw: sw, sh: sh, u: u, vw: vw, vh: vh, phone: phone };
  const fs = phone ? 15 : (sw > 1100 ? 18 : 17);
  document.documentElement.style.setProperty('--dfs', fs + 'px');
  const showCtl = ctl.style.visibility !== 'hidden';
  ctl.style.display = fold.style.display = '';
  stage.classList.toggle('fold-left', !below);
  if (below) {
    // Tablet/Desktop: über der Welt liegt nichts. Beutel, Notizbuch und Innehalten wohnen auf dem Tuch darunter.
    const ly = sy + sh; Object.assign(lower.style, { display: 'block', left: sx + 'px', top: ly + 'px', width: sw + 'px', height: Math.round(lh) + 'px' });
    const m = 10, bh = lh - 2 * m - 6, flat = lh < 96, cw = flat ? 250 : 168;
    ctl.className = 'board'; fold.className = 'fold board';
    // flaches Brett (Handy hochkant, gedreht): Notizbuch und Innehalten nebeneinander statt übereinander
    Object.assign(ctl.style, { left: (sx + sw - (flat ? 124 : cw)) + 'px', top: (ly + m) + 'px' });
    Object.assign(fold.style, { left: (sx + sw - cw) + 'px', top: (ly + m + (flat ? 0 : 42)) + 'px' });
    dbox._full = { l: sx + sw * 0.03, t: ly + m + 6, w: sw - cw - sw * 0.03 - 18, h: bh, center: false };
    Object.assign(tray.style, { left: (sx + 14) + 'px', top: (ly + m) + 'px', width: (sw - cw - 28) + 'px', height: (lh - 2 * m) + 'px' });
    tray.classList.add('fixed'); tray.classList.remove('on');
    document.documentElement.style.setProperty('--slot', Math.round(Math.min(72, lh - 34)) + 'px'); document.documentElement.style.setProperty('--ico', pxFit(24, Math.min(72, lh - 34) * 0.66) + 'px');
    document.documentElement.style.setProperty('--por', pxFit(48, Math.min(72, bh - 16)) + 'px');
  } else {
    lower.style.display = 'none';
    // Handy: zwei schmale Register hängen oben rechts vom Bildrand, das Eselsohr sitzt in der Ecke oben links
    ctl.className = ''; fold.className = 'fold';
    Object.assign(fold.style, { left: sx + 'px', top: sy + 'px' });
    ctl.style.left = (sx + sw - (ctl.offsetWidth || 170) - Math.max(6, sw * 0.012)) + 'px'; ctl.style.top = sy + 'px';
    const bh = Math.min(dh, sh * 0.34), m = Math.max(6, sw * 0.012);
    // Handy: Erzähler, Stimmen von außerhalb und Kreuzverhör als schmales dunkles Band oben im Bild (unten liegen Füße und Spuren)
    const cwid = (ctl.offsetWidth || 170) + 14;   // zwischen Eselsohr und Registern
    dbox._full = { l: sx + 56, t: sy + m, w: sw - 56 - cwid, h: Math.round(Math.max(bh, sh * 0.3)), center: true };
    const th = Math.round(Math.min(80, Math.max(60, sh * 0.18)));
    Object.assign(tray.style, { left: sx + 'px', top: (sy + sh - th) + 'px', width: sw + 'px', height: th + 'px' });
    tray.classList.remove('fixed');
    document.documentElement.style.setProperty('--slot', (th - 16) + 'px'); document.documentElement.style.setProperty('--ico', pxFit(24, (th - 16) * 0.66) + 'px');
    document.documentElement.style.setProperty('--por', pxFit(48, 46) + 'px');
  }
  if (!showCtl) ctl.style.visibility = 'hidden';
  dbox.classList.toggle('compact', !below && sw > 600 && phone);
  dbox.classList.toggle('oben', !below);   // Band oben im Bild: Kreuzverhör-Knöpfe hängen darunter statt darüber
  fitBox(); renderInv(); updMore(); placeChoice();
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
const wahl = el('div'); wahl.id = 'wahl'; wrap.appendChild(wahl);   // Antworttafel (siehe unten)
let curC = null, shownItem = null; const cStack = [];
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
// Das Band nimmt nur so viel Platz, wie der Text braucht: „Wer war hier?“ bleibt eine kurze Zeile; Langes wächst bis zur Grenze und scrollt dann
function fitBox() {
  const f = dbox._full; if (!f) return;
  const full = dbox.classList.contains('vh');
  let w = f.w, h = f.h;
  if (dbox.classList.contains('on')) {
    Object.assign(dbox.style, { width: f.w + 'px', height: f.h + 'px' });
    const por = dbox.classList.contains('por') ? $('dpor').offsetWidth : 0, lft = por ? por + 22 : 20, rgt = 76;
    Object.assign(dtext.style, { bottom: 'auto', right: 'auto', width: 'max-content', maxWidth: (f.w - lft - rgt) + 'px' });
    const tw = dtext.offsetWidth, th = dtext.offsetHeight;
    dtext.style.bottom = dtext.style.right = dtext.style.width = dtext.style.maxWidth = '';
    w = full ? f.w : Math.min(f.w, Math.max(L.phone ? 220 : 300, tw + lft + rgt + 6));
    h = Math.min(f.h, Math.max(por ? por * 1.16 + 14 : 40, th + 22));
  }
  Object.assign(dbox.style, { left: Math.round(f.center ? f.l + (f.w - w) / 2 : f.l) + 'px', top: Math.round(f.t) + 'px', width: Math.round(w) + 'px', height: Math.round(h) + 'px' });
}
function hideBoxSoon() { clearTimeout(hideTm); hideTm = setTimeout(function () { if (!speechQ && !dlgOpen) dbox.classList.remove('on', 'more'); }, 260); }
let userScrolled = false;
function updMore() { const more = dtext.scrollHeight - dtext.clientHeight - dtext.scrollTop > 4; dbox.classList.toggle('more', more); return more; }
dtext.addEventListener('scroll', function () { const atEnd = dtext.scrollHeight - dtext.clientHeight - dtext.scrollTop <= 4; userScrolled = !atEnd; updMore(); });
dtext.addEventListener('wheel', function (e) { e.stopPropagation(); }, { passive: true });
// ------------------------------------------------------------------ Sprechzeile im Bild
// Wer spricht, steht im Bild: die Zeile über dem Kopf der Figur, in ihrer Stimmfarbe, auf einem weichen Tuschehof;
// ein Zipfel zeigt auf den Sprecher. Höchstens vier Zeilen – Längeres wird satzweise geblättert. Gesichter bleiben frei.
const say = $('say'), sayT = $('say-t'), sayWho = $('say-who'), sayTail = $('say-tail'), sayPor = $('say-por'), sayShown = $('say-shown');
let sayHideTm = null, sayRaf = 0, quietTm = null;
function sayAllowed(o) {
  if (FS.SET.rede === 'streifen' || o.narr || !o.pos || L.mode === 'title' || G.mode() !== 'play') return false;
  return o.pos[0] > 0.03 && o.pos[0] < 0.97 && o.pos[1] > 0;   // Sprecher außerhalb des Bildes: Streifen
}
function splitAt(t, re) { const out = []; let last = 0, m; re.lastIndex = 0; while ((m = re.exec(t))) { out.push(t.slice(last, m.index + m[1].length)); last = m.index + m[0].length; } out.push(t.slice(last)); return out.filter(function (s) { return s.trim(); }); }
function sayChunks(text, elT, lines) {
  elT = elT || sayT; const maxH = (parseFloat(getComputedStyle(elT).lineHeight) || 22) * (lines || 4.4);
  const fits = function (s) { elT.textContent = s; return elT.offsetHeight <= maxH; };
  if (fits(text)) return [text];
  const out = []; let cur = '';
  const add = function (s) { const t = cur ? cur + ' ' + s : s; if (!cur || fits(t)) cur = t; else { out.push(cur); cur = s; } };
  splitAt(text, /([.!?…]+[“”"’‘»)]*)(\s+)/g).forEach(function (s) { if (fits(s)) add(s); else splitAt(s, /([,;:–—])(\s+)/g).forEach(add); });
  if (cur) out.push(cur); return out;
}
function placeSay(pos) {
  const W = L.sw, H = L.sh, bw = say.offsetWidth, bh = say.offsetHeight, m = Math.max(6, W * 0.015);
  const hx = pos[0] * W, hy = pos[1] * H;
  const x = Math.round(Math.max(m, Math.min(W - m - bw, hx - bw / 2))), y = Math.round(Math.max(m * 0.6, hy - bh - 10));
  say.style.left = x + 'px'; say.style.top = y + 'px';
  sayTail.style.left = Math.round(Math.max(12, Math.min(bw - 12, hx - x))) + 'px';
  say.classList.toggle('flat', y + bh > hy - 2);   // kein Platz über dem Kopf: ohne Zipfel
  clueDodge();
}
// Die Beutel-/Spur-Karte und eine Sprechzeile dürfen sich nicht überlagern: die Karte weicht nach unten auf den Boden aus
function clueDodge() {
  const c = $('clue'); if (!c.classList.contains('on') || !say.classList.contains('on')) return;
  const a = c.getBoundingClientRect(), b = say.getBoundingClientRect();
  if (a.right < b.left - 12 || a.left > b.right + 12 || a.bottom < b.top - 16 || a.top > b.bottom + 16) return;   // auch knapp darüber wäre zu eng
  c.style.top = Math.round(stage.offsetTop + stage.offsetHeight * 0.95 - c.offsetHeight) + 'px';   // in Wrap-Koordinaten, gilt auch im gedrehten Bild
}
function sayFollow(sid) {
  cancelAnimationFrame(sayRaf); if (!sid) return; let last = '';
  const step = function () { if (!say.classList.contains('on')) return; const p = G.speakerPos(sid); if (p) { const k = p[0].toFixed(3) + ':' + p[1].toFixed(3); if (k !== last) { last = k; placeSay(p); } } sayRaf = requestAnimationFrame(step); };
  sayRaf = requestAnimationFrame(step);
}
function hideSay(now) { clearTimeout(sayHideTm); const f = function () { say.classList.remove('on', 'fresh'); cancelAnimationFrame(sayRaf); }; if (now) f(); else sayHideTm = setTimeout(f, 180); }
// Solange jemand spricht, tritt die Bedienung zurück; sie kommt mit der Kontrolle wieder (zwischen zwei Zeilen kein Flackern)
function hudQuiet(on) { clearTimeout(quietTm); if (on) wrap.classList.add('spricht'); else quietTm = setTimeout(function () { wrap.classList.remove('spricht'); }, 200); }
function worldLine(text, o, res, who) {
  clearTimeout(hideTm); dbox.classList.remove('on', 'more'); if (L.mode === 'overlay') hideTray();
  // Gesprochenes hat Vorrang: eine noch stehende Ortskarte macht Platz, statt mit der Zeile zu verschwimmen
  Array.prototype.forEach.call(stage.querySelectorAll('.loccard'), function (c) { if (c._weg) return; c._weg = true; try { c.animate([{ opacity: getComputedStyle(c).opacity }, { opacity: 0 }], { duration: 200, fill: 'forwards' }); } catch (e) { } setTimeout(function () { c.remove(); }, 220); });
  hname.style.display = 'none'; ring.classList.remove('on'); heldCur.classList.remove('on');   // kein Zeigerschild über einer Antwort
  clearTimeout(sayHideTm); say.style.setProperty('--vc', o.color || '#e9eae6'); sayWho.textContent = who ? who + ': ' : '';
  // Gesicht der Figur (nicht Ren): kleines Porträt mit Mimik aus dem Satz – die Reaktion bleibt lesbar, auch wenn die Figur klein ist
  sayPor.innerHTML = ''; const pc = o.id && o.id !== 'ren' && !o.unseen && FS.portrait ? FS.portrait(o.id, portraitExpr(text)) : null;
  say.classList.toggle('unseen', !!o.unseen);
  if (pc) sayPor.appendChild(pc); say.classList.toggle('por', !!pc);
  if (shownItem) { sayShown.innerHTML = '<img src="' + UI.icon(shownItem) + '" alt="">'; sayShown.classList.add('on'); } else sayShown.classList.remove('on');
  say.classList.add('on');
  const chunks = sayChunks(text), tempo = FS.SET.tempo || 1; let i = 0;
  const q = { res: res, world: true, t0: Date.now(), tm: null };
  const show = function () {
    sayT.textContent = chunks[i]; say.classList.toggle('cont', i < chunks.length - 1);
    placeSay(G.speakerPos(o.sid) || o.pos); q.t0 = Date.now();
    clearTimeout(q.tm); q.tm = setTimeout(q.next, chunks.length === 1 ? (o.dur || 2000) : Math.max(1300, 650 + chunks[i].length * 52) * tempo);
    say.classList.remove('fresh'); void say.offsetWidth; say.classList.add('fresh');
  };
  q.next = function () { if (speechQ !== q) return; i++; if (i < chunks.length) show(); else q.done(); };
  q.done = function () { if (speechQ !== q) return; clearTimeout(q.tm); speechQ = null; hideSay(); hudQuiet(false); res(); };
  speechQ = q; hudQuiet(true); show(); sayFollow(o.sid);
}
// ------------------------------------------------------------------ Gesprächsband (2.4): gewöhnlicher Wortwechsel
// Im Gespräch spricht man nicht über den Köpfen, sondern im Band oben: links Ren, rechts das Gegenüber, beide als
// ausgearbeitete Porträts; wer spricht, ist hell. Das Band bleibt zwischen den Zeilen und während der Fragen stehen
// (gedämpft), damit nichts flackert. Unsichtbare Sprecher und Zurufe außerhalb eines Gesprächs bleiben am Ort im Bild.
const band = $('band'), bandT = $('band-t'), bandWho = $('band-who'), bandTx = $('band-tx'), bandL = $('band-l'), bandR = $('band-r'), bandShown = $('band-shown');
function bandAllowed(o) { return !!o.talk && !o.narr && !o.unseen && FS.SET.rede !== 'streifen' && L.mode !== 'title' && G.mode() === 'play'; }
function bandPor(slot, id, expr, aktiv) {
  const key = id + ':' + expr; if (slot._k !== key) { slot.innerHTML = ''; const c = id ? ((FS.portraitHD && FS.portraitHD(id, expr)) || (FS.portrait && FS.portrait(id, expr))) : null; if (c) slot.appendChild(c); slot._k = key; slot._has = !!c; slot._nw = c ? c.width : 0; slot._nh = c ? c.height : 0; }
  porGrid(slot);
  slot.classList.toggle('on', !!slot._has); slot.classList.toggle('aktiv', !!aktiv);
}
function porGrid(slot) {   // Kartengröße = ganzzahliges Vielfaches der Porträtpixel (64×76 fein, 48×56 einfach)
  if (!slot._nw) { slot.style.width = slot.style.height = ''; return; }
  const w = pxFit(slot._nw, band._bpw || 84); slot.style.width = w + 'px'; slot.style.height = (w * slot._nh / slot._nw) + 'px';
}
function bandSize() { const w = pxFit(64, Math.max(50, Math.min(L.phone ? 66 : 108, L.sh * 0.19))); band.style.setProperty('--bpw', w + 'px'); band._bpw = w; band.querySelectorAll('.bp').forEach(porGrid);
  // Handy: Eselsohr links und Register rechts hängen oben im Bild – das Band lässt ihnen Platz, statt sie zu überdecken
  if (L.mode === 'overlay') { band.style.paddingLeft = '46px'; band.style.paddingRight = ((ctl.offsetWidth || 170) + 12) + 'px'; } else { band.style.paddingLeft = ''; band.style.paddingRight = ''; } }
function dropLoc() { $('loc').classList.remove('on'); Array.prototype.forEach.call(stage.querySelectorAll('.loccard'), function (c) { if (c._weg) return; c._weg = true; try { c.animate([{ opacity: getComputedStyle(c).opacity }, { opacity: 0 }], { duration: 200, fill: 'forwards' }); } catch (e) { } setTimeout(function () { c.remove(); }, 220); }); }
function bandHide() { band.classList.remove('on', 'wartet', 'cont'); }
UI.bandEnd = bandHide;
UI.bandRect = function () { return band.classList.contains('on') ? band.getBoundingClientRect() : null; };
function bandLine(text, o, res, who) {
  clearTimeout(hideTm); dbox.classList.remove('on', 'more'); hideSay(true); if (L.mode === 'overlay') hideTray(); dropLoc();
  hname.style.display = 'none'; ring.classList.remove('on'); heldCur.classList.remove('on');
  bandSize();
  const isRen = o.id === 'ren', ex = portraitExpr(text), other = isRen ? o.talk : (o.id || o.talk);
  bandPor(bandL, 'ren', isRen ? ex : '', isRen); bandPor(bandR, other, isRen ? '' : ex, !isRen);
  band.style.setProperty('--vc', o.color || '#e9eae6'); bandWho.textContent = who || ''; bandTx.classList.toggle('rechts', !isRen);
  if (shownItem) { bandShown.innerHTML = '<img src="' + UI.icon(shownItem) + '" alt="">'; bandShown.style.left = isRen ? 'auto' : 'calc(var(--bpw) * .55)'; bandShown.style.right = isRen ? 'calc(var(--bpw) * .55)' : 'auto'; bandShown.classList.add('on'); } else bandShown.classList.remove('on');
  band.classList.add('on'); band.classList.remove('wartet');
  const chunks = sayChunks(text, bandT, L.phone ? 2.4 : 3.3), tempo = FS.SET.tempo || 1; let i = 0;
  const q = { res: res, world: true, t0: Date.now(), tm: null };
  const show = function () {
    bandT.textContent = chunks[i]; band.classList.toggle('cont', i < chunks.length - 1); q.t0 = Date.now();
    clearTimeout(q.tm); q.tm = setTimeout(q.next, chunks.length === 1 ? (o.dur || 2000) : Math.max(1300, 650 + chunks[i].length * 52) * tempo);
    band.classList.remove('fresh'); void band.offsetWidth; band.classList.add('fresh');
  };
  q.next = function () { if (speechQ !== q) return; i++; if (i < chunks.length) show(); else q.done(); };
  q.done = function () { if (speechQ !== q) return; clearTimeout(q.tm); speechQ = null; band.classList.add('wartet'); band.classList.remove('cont'); hudQuiet(false); res(); };
  speechQ = q; hudQuiet(true); show();
}
band.addEventListener('pointerup', function (e) { e.stopPropagation(); if (band.classList.contains('wartet')) return; UI.skipSpeech(); });
band.addEventListener('pointerdown', function (e) { e.stopPropagation(); });
UI.speech = function (text, o) {
  return new Promise(function (res) {
    if (speechQ) { clearTimeout(speechQ.tm); const r = speechQ.res; speechQ = null; r(); }
    const isRen = o.id === 'ren', who = o.narr ? null : (o.name || (isRen ? 'Ren' : ''));
    LOG.push({ who: who, text: text, narr: !!o.narr }); if (LOG.length > 300) LOG.shift();
    if (bandAllowed(o)) { bandLine(text, o, res, who); return; }
    if (!o.talk) bandHide(); else band.classList.remove('on');
    if (sayAllowed(o)) { worldLine(text, o, res, who); return; }
    hideSay(true); hudQuiet(true);
    showBox({ narr: o.narr, name: o.narr ? null : (o.name || (isRen ? 'Ren' : null)), id: o.id, expr: portraitExpr(text) });
    dtext.innerHTML = '<p class="line">' + esc(text) + '</p>'; dtext.scrollTop = 0; userScrolled = false; fitBox();
    const over = updMore();
    const done = function () { if (!speechQ || speechQ.done !== done) return; clearTimeout(speechQ.tm); speechQ = null; hideBoxSoon(); hudQuiet(false); res(); };
    // Lange Texte, die nicht ganz hineinpassen, warten auf den Spieler; kurze laufen nach ihrer Lesezeit weiter
    speechQ = { res: res, done: done, t0: Date.now(), over: over, tm: over ? null : setTimeout(done, o.dur || 2000) };
    if (over) speechQ.tm = setTimeout(function () { if (speechQ && speechQ.done === done && !userScrolled) dtext.scrollTo({ top: dtext.scrollHeight, behavior: 'smooth' }); }, Math.max(1600, (o.dur || 2000) * 0.55));
  });
};
UI.skipSpeech = function () {
  if (!speechQ || Date.now() - speechQ.t0 < 160) return;
  if (speechQ.world) { speechQ.next(); return; }
  if (speechQ.over && updMore()) { dtext.scrollBy({ top: dtext.clientHeight * 0.85, behavior: 'smooth' }); return; }
  speechQ.done();
};
UI.speaking = function () { return !!speechQ; };
let dDown = null;
dbox.addEventListener('pointerdown', function (e) { dDown = [e.clientX, e.clientY, dtext.scrollTop]; });
dbox.addEventListener('pointerup', function (e) { if (!dDown || dlgOpen) { dDown = null; return; } const moved = Math.hypot(e.clientX - dDown[0], e.clientY - dDown[1]) > 8 || Math.abs(dtext.scrollTop - dDown[2]) > 4; dDown = null; if (!moved && !e.target.closest('#dlog')) UI.skipSpeech(); });
$('dlog').addEventListener('click', function (e) { e.stopPropagation(); UI.logPanel(); });
// ------------------------------------------------------------------ Antwortwahl: kleine dunkle Tafel im Bild
// Nah bei Ren, weg von den Gesichtern; ◆ neu, ◇ schon gefragt (gedämpft), „ende“ abgesetzt. Gegenstände zeigt man aus dem Beutel.
// Klickschutz: Die Tafel nimmt erst nach 320 ms Eingaben an – ein Tipp, der die letzte Zeile weiterschaltet, wählt nie mit.
function choiceNpc() { return curC && curC.npc && !curC.busy && wahl.classList.contains('on') ? curC.npc : null; }
UI.choiceNpc = choiceNpc;
// „Seit dem letzten Gespräch neu im Beutel und noch nicht gezeigt“ – verrät nicht, ob die Figur darauf anspringt
function newFor(npc, id) { const last = FS.GS.seen['t:' + npc]; return Array.isArray(last) && last.indexOf(id) < 0 && !FS.GS.seen['z:' + npc + ':' + id]; }
// 2.5 – drei Ansichten wie in einem Verhör: (1) Themenseite im Notizbuch: kurze Stichworte, nach Personen/Orten/Dingen/Spuren;
// (2) Fragentafel: kompakt unten in der Mitte, ganze Fragen, „Zurück“ zuletzt – die Gesichter bleiben im Band oben in den Ecken;
// (3) Sprechen und Zuhören im Band (bandLine). Ob eine Seite ein Themenblatt ist, entscheidet c.ansicht oder: alle Einträge sind Themen.
const ARTEN = [['person', 'Personen'], ['ort', 'Orte'], ['ding', 'Dinge'], ['spur', 'Spuren']];
let wDown = null;   // Durchtipp-Schutz: welcher Eintrag wurde seit dem Erscheinen der Tafel gedrückt?
wahl.addEventListener('pointerdown', function (e) { wDown = { b: e.target.closest('button'), t: performance.now() }; });
function isExit(k) { return k === 'ende' || k === 'zurueck'; }
function choiceView(c) { if (c.ansicht) return c.ansicht; return c.opts.some(function (op) { return op.thema; }) && c.opts.every(function (op) { return op.thema || isExit(op.k); }) ? 'themen' : 'fragen'; }
function inBand(c) { return !!(c.npc && FS.API && FS.API._band === c.npc && FS.ACTORS[c.npc] && bandAllowed({ talk: c.npc })); }
// Während der Wahl: beide Gesichter in den oberen Ecken, keine Zeile – sie stehen an ihrem festen Platz und bleiben dort
function bandChoice(npc) { bandSize(); dropLoc(); bandPor(bandL, 'ren', '', false); bandPor(bandR, npc, '', false); bandShown.classList.remove('on'); bandT.textContent = ''; bandWho.textContent = ''; band.classList.remove('cont', 'fresh', 'wartet'); band.classList.add('on', 'waehlt'); }
function zeigKnopf(cls) {
  const z = el('button', 'zeig' + (cls ? ' ' + cls : ''), '<span>Zeigen</span>'); z.dataset.k = '_zeigen'; z.title = L.mode === 'below' ? 'Gegenstand unten im Beutel antippen' : 'Beutel öffnen und Gegenstand antippen';
  z.addEventListener('click', function (ev) { ev.stopPropagation(); if (wahl.classList.contains('arming')) return; if (L.mode === 'below') { tray.classList.remove('puls'); void tray.offsetWidth; tray.classList.add('puls'); UI.toast('Gegenstand im Beutel antippen, um ihn zu zeigen', 2200); } else toggleTray(); });
  return z;
}
function showChoice(c) {
  wahl.innerHTML = ''; const a = c.npc && FS.ACTORS[c.npc], view = choiceView(c), banded = a && inBand(c);
  c.view = view; wahl.classList.toggle('themen', view === 'themen'); wahl.classList.toggle('fragen', view !== 'themen'); wahl.classList.toggle('imband', !!banded);
  if (banded) bandChoice(c.npc);
  const nm = a ? esc(a.name || a.cast.name) : '';
  if (a && view === 'themen') {
    // Notizbuchkopf: Siegelfeld 帳 (Notizbuch), „Notizbuch“, das Gegenüber; rechts „Zeigen“
    const hd = el('div', 'wk nbk'); hd.appendChild(el('i', 'nbz', '帳')); hd.appendChild(el('b', '', 'Notizbuch')); hd.appendChild(el('em', '', nm));
    if (FS.GS.inv.length) hd.appendChild(zeigKnopf()); wahl.appendChild(hd);
  } else if (a && !banded) {
    // ohne Band (Einstellung „Streifen“): Gesicht und Name in der Kopfzeile wie bisher
    const hd = el('div', 'wk'); const pc = FS.portrait ? FS.portrait(a.cast.id, '') : null; if (pc) { const pw = el('span', 'wp'); pw.appendChild(pc); hd.appendChild(pw); } hd.appendChild(el('b', '', nm));
    if (FS.GS.inv.length) hd.appendChild(zeigKnopf()); wahl.appendChild(hd);
    if (c.nach) wahl.appendChild(el('div', 'crumb', esc(c.nach) + ' ›'));
  } else if (a && !c.nach && FS.GS.inv.length) wahl.appendChild(zeigKnopf('tab'));   // Fragentafel ohne Themenblatt: „Zeigen“ als kleiner Reiter über der Tafel
  const box = el('div'); box.id = 'dlg'; const last = c.npc ? FS.GS.seen['l:' + c.npc + (c.nach ? ':' + c.nach : '')] : null;
  const item = function (op, i) {
    const k = op.k !== undefined ? op.k : String(i), back = k === 'zurueck', exit = isExit(k), asked = !exit && c.npc && FS.GS.seen['q:' + c.npc + ':' + k];
    // Thema: kurzes Stichwort (wie im Notizbuch); die ganze Frage stellt Ren beim Wählen selbst. Marke = steht im Notizbuch, Bild = passender Gegenstand im Beutel
    const nb = op.notiz && noteHit(op.notiz), it = op.item && FS.GS.inv.indexOf(op.item) >= 0 ? op.item : null;
    const inner = op.thema ? (it ? '<img class="it" src="' + UI.icon(it) + '" alt="">' : '') + (nb && view !== 'themen' ? '<i class="nb" title="steht im Notizbuch"></i>' : '') + esc(op.thema) : esc(op.t);
    const b = el('button', 'opt' + (exit ? ' exit' : asked ? ' asked' : ' new') + (back ? ' zurueck' : '') + (op.thema ? ' thema' : '') + (op.einmal ? ' einmal' : '') + (String(last) === String(k) ? ' zuletzt' : '') + (op.heart ? ' flirt' : '') + (op.alt ? ' alt' : ''), '<span>' + inner + '</span>');
    if (op.thema) b.title = op.t;
    b.dataset.k = k; if (i < 9) b.dataset.n = i + 1;
    // Ein Tipp zählt nur, wenn er auf DIESEM Eintrag begonnen hat, nachdem die Tafel erschien (Tastatur/Programm: detail 0)
    b.addEventListener('click', function (ev) { ev.stopPropagation(); if (ev.detail && (!wDown || wDown.b !== b || wDown.t < c.shownAt)) return; pickChoice(c, op, i); });
    return b;
  };
  const idx = c.opts.map(function (op, i) { return i; });
  const grouped = view === 'themen' && c.opts.some(function (op) { return op.art; });
  if (grouped) {
    ARTEN.concat([[null, 'Weiteres']]).forEach(function (ar) {
      const l = idx.filter(function (i) { const op = c.opts[i]; return !isExit(op.k) && (ar[0] ? op.art === ar[0] : !ARTEN.some(function (x) { return x[0] === op.art; })); });
      if (!l.length) return; box.appendChild(el('div', 'grp', ar[1])); l.forEach(function (i) { box.appendChild(item(c.opts[i], i)); });
    });
    idx.filter(function (i) { return isExit(c.opts[i].k); }).forEach(function (i) { box.appendChild(item(c.opts[i], i)); });
  } else idx.forEach(function (i) { box.appendChild(item(c.opts[i], i)); });
  wahl.appendChild(box);
  c.shownAt = performance.now(); wDown = null;
  wahl.classList.add('on', 'arming'); dlgOpen = true; renderInv(); placeChoice(); if ($('toast').classList.contains('on')) placeToast();
  const more = function () { wahl.classList.toggle('mehr', box.scrollHeight - box.clientHeight - box.scrollTop > 4); }; box.addEventListener('scroll', more); more();
  box.addEventListener('wheel', function (e) { e.stopPropagation(); }, { passive: true });
  clearTimeout(c.armTm); c.armTm = setTimeout(function () { wahl.classList.remove('arming'); }, 320);
}
function hideChoice() { wahl.classList.remove('on', 'arming'); band.classList.remove('waehlt'); hideTray(); }
function noteHit(re) { try { const r = new RegExp(re, 'i'); return (FS.GS.notes || []).some(function (n) { return r.test(n); }); } catch (e) { return false; } }
// Notizbuch ↔ Gespräch: welche Themen der offenen Antworttafel passen zu einem Eintrag? (für „… fragen“ im Notizbuch)
UI.topics = function () { if (!curC || curC.busy || !wahl.classList.contains('on') || !curC.npc) return []; const a = FS.ACTORS[curC.npc]; return curC.opts.filter(function (op) { return op.notiz; }).map(function (op) { return { k: op.k, thema: op.thema || op.t, notiz: op.notiz, wer: a ? (a.name || a.cast.name) : '' }; }); };
UI.askTopic = function (k) { if (!curC) return; const i = curC.opts.findIndex(function (op) { return String(op.k) === String(k); }); if (i < 0) return; wahl.classList.remove('arming'); pickChoice(curC, curC.opts[i], i); };
function pickChoice(c, op, i) {
  if (c !== curC || c.busy || wahl.classList.contains('arming')) return;
  const k = op.k !== undefined ? op.k : i;
  if (c.npc && k !== 'ende' && k !== 'zurueck') { FS.GS.seen['q:' + c.npc + ':' + k] = 1; FS.GS.seen['l:' + c.npc + (c.nach ? ':' + c.nach : '')] = k; }
  if (c.npc) FS.GS.seen['t:' + c.npc] = FS.GS.inv.slice();
  LOG.push({ who: 'Ren', text: op.t, choice: true });
  curC = cStack.pop() || null; dlgOpen = !!curC; hideChoice(); renderInv();
  if (curC && !curC.busy) showChoice(curC);
  // Ren stellt die ausgeschriebene Frage: bei Themen immer, auf Fragentafeln eines Verhörs (fragen: true) wörtlich so, wie sie dastand
  if ((op.thema || (c.fragen && !isExit(k))) && op.sag !== false && G.renFragt) G.renFragt(op.t).then(function () { c.res(k); }); else c.res(k);
}
async function presentItem(npc, id) {
  const c = curC; if (!c || c.busy) return;
  c.busy = true; hideChoice(); dlgOpen = false; delete fresh[id];
  LOG.push({ who: 'Ren', text: '(zeigt: ' + FS.G.itemName(id) + ')', choice: true });
  try { await G.showItemTo(npc, id); } finally { c.busy = false; if (curC === c) showChoice(c); }
}
// Platz suchen. Fragentafel (2.5): so breit wie ihr Inhalt, bevorzugt unten in der Mitte; Köpfe und Hände (Oberkörper)
// der Figuren bleiben frei, sonst weicht sie seitlich aus. Themenblatt: schmal, nah bei Ren, weg von den Gesichtern.
function placeChoice() {
  if (!curC || !wahl.classList.contains('on')) return;
  const W = L.sw, H = L.sh, m = Math.max(8, W * 0.014), fr = curC.view !== 'themen';
  const trayH = tray.classList.contains('on') && L.mode !== 'below' ? tray.offsetHeight : 0;
  const top0 = band.classList.contains('on') ? band.querySelector('.bp').offsetHeight + (parseFloat(getComputedStyle(band).paddingTop) || 0) + 4 : 0;   // unter den Porträts
  const maxH = Math.min(H - trayH - 2 * m - (fr ? 0 : top0 * 0.6), L.phone ? H * (fr ? 0.62 : 0.76) : H * (fr ? 0.56 : 0.8)); wahl.style.maxHeight = maxH + 'px';
  const boxes = (G.actorBoxes ? G.actorBoxes() : []).map(function (b) { return { x: b.fx * W, y: b.fy * H, w: b.fw * W, h: b.fh * H, ren: b.id === 'ren', npc: b.id === curC.npc }; });
  const ren = boxes.filter(function (b) { return b.ren; })[0];
  const ui = L.mode !== 'below' ? [{ x: (parseFloat(ctl.style.left) || 0) - L.sx - 4, y: 0, w: ctl.offsetWidth + 8, h: ctl.offsetHeight + 6 }, { x: 0, y: 0, w: 50, h: 50 }] : [];   // Register und Eselsohr bleiben frei
  if (band.classList.contains('on')) { const bp = band.querySelectorAll('.bp'); Array.prototype.forEach.call(bp, function (e) { const r = e.getBoundingClientRect(), s0 = stage.getBoundingClientRect(); if (r.width) ui.push({ x: r.left - s0.left - 4, y: 0, w: r.width + 8, h: r.bottom - s0.top + 6 }); }); if (!band.classList.contains('waehlt')) ui.push({ x: 0, y: 0, w: W, h: band.offsetHeight * 0.9 }); }
  const ov = function (x, y, ww, wh, r) { return Math.max(0, Math.min(x + ww, r.x + r.w) - Math.max(x, r.x)) * Math.max(0, Math.min(y + wh, r.y + r.h) - Math.max(y, r.y)); };
  const caps = fr ? (L.phone ? [0.56, 0.46, 0.38] : [0.44, 0.36, 0.3]) : (L.phone ? [0.36, 0.3] : [0.28, 0.24]);
  let best = null;
  caps.forEach(function (k) {
    const cap = Math.round(Math.min(W * k, fr ? 560 : 540));
    if (fr) { wahl.style.width = ''; wahl.style.maxWidth = cap + 'px'; wahl.style.left = '0px'; } else { wahl.style.maxWidth = ''; wahl.style.width = cap + 'px'; }
    const ww = Math.min(cap, Math.ceil(wahl.getBoundingClientRect().width) + 1), wh = Math.min(wahl.offsetHeight, maxH);
    const xs = [m, W - ww - m, W / 2 - ww / 2]; if (fr) [-0.3, -0.18, -0.09, 0.09, 0.18, 0.3].forEach(function (d) { xs.push(W / 2 - ww / 2 + d * W); }); if (ren) { xs.push(ren.x + ren.w / 2 - ww / 2, ren.x - ww - m, ren.x + ren.w + m); }
    const yb = Math.max(m, H - trayH - wh - m), ys = [Math.max(m, top0), Math.max(m, (H - trayH - wh) / 2), yb]; if (fr) ys.push(Math.max(m, yb - (H - trayH) * 0.08));
    xs.forEach(function (x0) { const x = Math.max(m, Math.min(W - ww - m, x0)); ys.forEach(function (y) {
      let sc = (wh * ww) * 0.02;
      ui.forEach(function (r) { sc += ov(x, y, ww, wh, r) * 40; });
      boxes.forEach(function (b) {
        const head = { x: b.x - b.w * 0.2, y: b.y - 4, w: b.w * 1.4, h: b.h * 0.3 }, hands = { x: b.x - b.w * 0.35, y: b.y + b.h * 0.25, w: b.w * 1.7, h: b.h * 0.4 };
        const who = b.npc || b.ren;
        sc += ov(x, y, ww, wh, head) * (who ? 8 : 3) + ov(x, y, ww, wh, b) * (who ? 1.5 : 0.6) + (fr ? ov(x, y, ww, wh, hands) * (who ? 4 : 1) : 0);
      });
      if (fr) sc += (Math.abs(x + ww / 2 - W / 2) * 1.2 + Math.abs(yb - y) * 2.5) * Math.sqrt(ww * wh) * 0.02;   // unten Mitte ist der Normalfall
      else if (ren) sc += Math.hypot(x + ww / 2 - (ren.x + ren.w / 2), y + wh / 2 - (ren.y + ren.h * 0.4)) * 2;
      if (!best || sc < best.sc) best = { sc: sc, x: x, y: y, w: ww, cap: cap };
    }); });
  });
  if (fr) { wahl.style.width = best.w + 'px'; wahl.style.maxWidth = best.cap + 'px'; } else { wahl.style.maxWidth = ''; wahl.style.width = best.w + 'px'; }
  wahl.style.left = Math.round(L.sx + best.x) + 'px'; wahl.style.top = Math.round(L.sy + best.y) + 'px';
}
UI.choices = function (opts, o) {
  return new Promise(function (res) {
    closeMenus(); if (speechQ) { clearTimeout(speechQ.tm); const r = speechQ.res; speechQ = null; r(); }
    hideSay(true); hudQuiet(false); clearTimeout(hideTm); dbox.classList.remove('on', 'more');
    const c = { opts: opts, npc: o && o.npc, nach: o && o.nach, fragen: !!(o && o.fragen), ansicht: o && o.ansicht, res: res, busy: false };
    if (curC) cStack.push(curC);
    curC = c; showChoice(c);
  });
};
UI.dlgOpen = function () { return dlgOpen; };

// ------------------------------------------------------------------ Eingabe in der Welt, Hover-Rückmeldung
const fx = $('fx'); const ring = el('div', 'ring', '<svg viewBox="-20 -20 40 40"><path d="M2 -15 C12 -14 16 -6 15 2 C14 11 6 16 -2 15 C-11 14 -16 6 -15 -2 C-14 -9 -8 -14 0 -14" fill="none" stroke="#101216" stroke-width="4" stroke-linecap="round"/><path d="M2 -15 C12 -14 16 -6 15 2 C14 11 6 16 -2 15 C-11 14 -16 6 -15 -2 C-14 -9 -8 -14 0 -14" fill="none" stroke="#e9eae6" stroke-width="1.6" stroke-linecap="round"/></svg>'); fx.appendChild(ring);
const hname = el('div', 'hovername'); hname.style.display = 'none'; fx.appendChild(hname);
// 2.6: Zeiger aus Pixeln statt Systempfeil/Pinselkreis – gehört zum Bild (und ist in Aufnahmen sichtbar). Nur für Maus/Stift.
const zeiger = el('div', 'zeiger'); zeiger.id = 'zeiger'; document.body.appendChild(zeiger);
const FEIN = !window.matchMedia || window.matchMedia('(any-pointer: fine)').matches;   // nur mit Maus/Trackpad, nie auf reinen Touch-Geräten
function zeigerAt(e) {
  if (e.pointerType !== 'mouse' || !FEIN) { zeiger.classList.remove('on'); document.body.classList.remove('swzeiger'); return; }
  const dpr = window.devicePixelRatio || 1; zeiger.style.transform = 'translate(' + (Math.round(e.clientX * dpr) / dpr) + 'px,' + (Math.round(e.clientY * dpr) / dpr) + 'px)';
  zeiger.classList.add('on'); document.body.classList.add('swzeiger');
}
window.addEventListener('pointermove', zeigerAt, true); window.addEventListener('pointerdown', zeigerAt, true);
document.addEventListener('pointerleave', function () { zeiger.classList.remove('on'); });
document.documentElement.addEventListener('mouseleave', function () { zeiger.classList.remove('on'); });
let downAt = null;
let pressTm = null, pressed = false;
UI.canvas.addEventListener('pointerdown', function (e) {
  FS.audio.unlock(); downAt = [e.clientX, e.clientY]; e.preventDefault(); pressed = false; clearTimeout(pressTm);
  // Lange drücken (oder Taste H): alle Stellen kurz zeigen – ersetzt den früheren Augen-Knopf
  pressTm = setTimeout(function () { if (downAt && G.mode() === 'play' && !G.isBusy()) { pressed = true; showMarks(); } }, 560);
});
UI.canvas.addEventListener('pointermove', function (e) { if (downAt && Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) > 14) clearTimeout(pressTm); });
UI.canvas.addEventListener('pointerup', function (e) {
  clearTimeout(pressTm); if (pressed) { pressed = false; downAt = null; return; }
  if (!downAt) return; const d = Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]); downAt = null; if (d > 14) return;
  if (G.mode() === 'cine') { G.cineNext(); return; }
  closeMenus(); if (dlgOpen) return; if (tray.classList.contains('on')) hideTray();   // der Tipp schließt den Beutel und gilt trotzdem
  const f = worldFrac(e.clientX, e.clientY); const p = G.toRoom(f[0], f[1]); const lp = local(e.clientX, e.clientY);
  G.tapWorld(p[0], p[1], lp[0], lp[1]);
});
UI.canvas.addEventListener('contextmenu', function (e) { e.preventDefault(); if (held) UI.holdItem(null); });   // Rechtsklick legt ab
UI.canvas.addEventListener('pointermove', function (e) {
  if (e.pointerType !== 'mouse') return; const f = worldFrac(e.clientX, e.clientY); const p = G.toRoom(f[0], f[1]);
  if (held && !G.isBusy()) { heldCur.style.left = (f[0] * 100) + '%'; heldCur.style.top = (f[1] * 100) + '%'; heldCur.classList.add('on'); } else heldCur.classList.remove('on');
  const info = G.hoverInfo ? G.hoverInfo(p[0], p[1]) : null;
  UI.canvas.classList.toggle('over', !!info); zeiger.classList.toggle('hot', !!info);
  if (info) { ring.style.left = (info.fx * 100) + '%'; ring.style.top = (info.fy * 100) + '%'; ring.classList.add('on'); hname.style.display = ''; const ul = held && G.useLabel ? G.useLabel(held, p[0], p[1]) : null; hname.textContent = ul ? ul.text : (held ? FS.G.itemName(held) + ' → ' + info.name : info.name); hname.classList.toggle('satz', !!ul); hname.style.left = (f[0] * 100) + '%'; hname.style.top = (f[1] * 100) + '%'; }
  else { ring.classList.remove('on'); hname.style.display = 'none'; }
});
UI.canvas.addEventListener('pointerleave', function () { zeiger.classList.remove('hot'); ring.classList.remove('on'); hname.style.display = 'none'; heldCur.classList.remove('on'); });
window.addEventListener('pointerdown', function (e) { if (speechQ && !e.target.closest('#dbox') && !e.target.closest('.menu') && !e.target.closest('.reg') && !e.target.closest('.fold') && !e.target.closest('#modal') && !e.target.closest('#book') && e.target !== UI.canvas) UI.skipSpeech(); }, true);
document.addEventListener('keydown', function (e) {
  if (G.mode() === 'cine') { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); G.cineNext(); } if (e.key === 'Escape') G.cineSkip(); return; }
  // Kampf im Kino: Esc überspringt, am Ende geht es zurück in die Liste (kein Innehalten mitten in der Wiedergabe)
  if (G.mode() === 'fight' && G.kinoOn()) { if (e.key === 'Escape') { if (G.fightDone()) G.fightFinish('ok'); else G.fightSkip(); } return; }
  if (vhPick && !modal.classList.contains('on')) { if (e.key === 'ArrowLeft') { vhPick('prev'); return; } if (e.key === 'ArrowRight') { vhPick('next'); return; } }
  if (/^[1-9]$/.test(e.key) && curC && !curC.busy && wahl.classList.contains('on')) { const b = wahl.querySelector('.opt[data-n="' + e.key + '"]'); if (b) { e.preventDefault(); b.click(); } return; }
  if (e.key === ' ' || e.key === 'Enter') { if (document.activeElement && document.activeElement.tagName === 'BUTTON' && !speechQ) return; e.preventDefault(); UI.skipSpeech(); }
  if (e.key === 'ArrowDown' && dbox.classList.contains('on')) dtext.scrollBy({ top: 40, behavior: 'smooth' });
  if (e.key === 'ArrowUp' && dbox.classList.contains('on')) dtext.scrollBy({ top: -40, behavior: 'smooth' });
  if (e.key === 'Escape') { if ($('book').classList.contains('on')) FS.BOOK.close(); else if ($('inspect').classList.contains('on')) closeInspect(); else if (modal.classList.contains('on')) closeModal(); else if (held) UI.holdItem(null); else if (G.mode() !== 'title') UI.menu(); }
  if ((e.key === 'n' || e.key === 'N') && G.mode() === 'play') FS.BOOK.open();
  if ((e.key === 'l' || e.key === 'L') && G.mode() !== 'title') UI.logPanel();
  if (e.key === 'h' || e.key === 'H') showMarks();
});

// ------------------------------------------------------------------ Zeigen: Pinselkreise an allen Stellen, kurz
function MARK_SVG(m) { return '<svg viewBox="-20 -20 40 40"><path d="M3 -14 C12 -12 15 -4 14 3 C12 11 4 15 -3 14 C-11 12 -15 4 -14 -3 C-12 -10 -6 -14 1 -14" fill="none" stroke="#101216" stroke-width="4.5" stroke-linecap="round"/><path d="M3 -14 C12 -12 15 -4 14 3 C12 11 4 15 -3 14 C-11 12 -15 4 -14 -3 C-12 -10 -6 -14 1 -14" fill="none" stroke="' + (m.exit ? '#9fb8c0' : '#e9eae6') + '" stroke-width="2" stroke-linecap="round"/></svg>'; }
let markTm = null, heldMarkTm = null;
function clearMarks() { clearTimeout(markTm); clearInterval(heldMarkTm); heldMarkTm = null; Array.prototype.forEach.call(fx.querySelectorAll('.mark, .mlab'), function (m) { m.remove(); }); }
// Jede Markierung trägt ihren Namen: Touch bekommt so dieselbe Auskunft wie das Schild unter der Maus
function drawMarks(list, still) {
  Array.prototype.forEach.call(fx.querySelectorAll('.mark, .mlab'), function (m) { m.remove(); });
  const placed = [];   // Namen dürfen sich nicht überlagern: ein Schild, das auf ein anderes träfe, weicht eine Zeile aus
  list.forEach(function (m, i) {
    const d = el('div', 'mark' + (still ? ' still' : ''), MARK_SVG(m)); d.style.left = (m.fx * 100) + '%'; d.style.top = (m.fy * 100) + '%'; d.style.animationDelay = (i * 25) + 'ms'; fx.appendChild(d);
    if (m.name) { const t = el('div', 'mlab' + (still ? ' still' : '') + (m.fy > 0.8 ? ' hoch' : ''), esc(m.name)); t.style.top = (m.fy * 100) + '%'; t.style.animationDelay = (i * 25 + 120) + 'ms'; fx.appendChild(t); const W = fx.clientWidth, w = t.offsetWidth; const lx = Math.round(Math.max(4, Math.min(W - w - 4, m.fx * W - w / 2))); t.style.left = lx + 'px';
      let r = t.getBoundingClientRect(), off = 0; const hit = function () { return placed.some(function (q) { return r.left < q.right + 3 && r.right > q.left - 3 && r.top < q.bottom + 1 && r.bottom > q.top - 1; }); };
      for (let k = 0; k < 4 && hit(); k++) { off += (m.fy > 0.8 ? -1 : 1) * (r.height + 2); t.style.marginTop = off + 'px'; r = t.getBoundingClientRect(); }
      placed.push(r); }
  });
}
function showMarks() {
  if (G.mode() === 'title') return; clearMarks();
  drawMarks(G.hotspotMarks ? G.hotspotMarks() : []);
  markTm = setTimeout(function () { if (!held) clearMarks(); }, 2600);
}
// Gegenstand in der Hand: alle möglichen Ziele bleiben markiert und benannt, bis er benutzt oder abgelegt ist
function heldMarks() {
  clearMarks(); let key = '';
  const tick = function () {
    const free = held && G.mode() === 'play' && !G.isBusy() && !speechQ;
    const list = free && G.hotspotMarks ? G.hotspotMarks().filter(function (m) { return !m.exit; }) : [];
    const k = list.map(function (m) { return m.name + m.fx.toFixed(3) + m.fy.toFixed(3); }).join('|');
    if (k !== key) { const first = !key; key = k; drawMarks(list, !first); }
  };
  tick(); heldMarkTm = setInterval(tick, 200);
}

// ------------------------------------------------------------------ Kontextmenü, „Welches?“
let menuEl = null;
function closeMenus() { if (menuEl) { menuEl.remove(); menuEl = null; } }
UI.closeMenus = closeMenus;
function placeMenu(m, sx, sy) { layer.appendChild(m); const ww = L.rot ? L.W : window.innerWidth, wh = L.rot ? L.H : window.innerHeight; let x = sx + 12, y = sy - m.offsetHeight / 2; if (x + m.offsetWidth > ww - 6) x = sx - m.offsetWidth - 12; y = Math.max(6, Math.min(wh - m.offsetHeight - 6, y)); m.style.left = Math.max(6, x) + 'px'; m.style.top = y + 'px'; menuEl = m; }
UI.verbMenu = function (sx, sy, h, verbs, cb) {
  closeMenus(); const m = el('div', 'menu'); m.appendChild(el('h4', '', esc(G.hsName(h))));
  verbs.forEach(function (v) { const b = el('button', '', (ICON[v] || '') + '<span>' + esc(FS.VERB[v]) + '</span>'); b.dataset.v = v; b.addEventListener('click', function (ev) { ev.stopPropagation(); closeMenus(); cb(v); }); m.appendChild(b); });
  placeMenu(m, sx, sy); hname.style.display = 'none';   // der Zettel trägt den Namen selbst; das Schild darunter wäre halb verdeckt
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
// In der Hand: Bild, Name und „worauf?“ als schmales Schild oben im Bild; daneben Ansehen und Ablegen.
// Mit der Maus folgt der Gegenstand zusätzlich dem Zeiger. Alle Ziele bleiben markiert und benannt (auch ohne Maus).
const heldEl = $('held'), heldCur = el('img'); heldCur.id = 'heldcur'; heldCur.alt = ''; stage.appendChild(heldCur);
UI.holdItem = function (id, how) {
  held = id; renderInv();
  if (id) {
    const it = FS.ITEMS[id] || {};
    heldEl.innerHTML = '<img src="' + UI.icon(id) + '" alt=""><span class="hn"><b>' + esc(FS.G.itemName(id)) + '</b><i>worauf?</i></span>' +
      '<button class="hb" data-v="Ansehen">Ansehen</button>' + (it.use || it.useText ? '<button class="hb" data-v="Benutzen">Benutzen</button>' : '') +
      '<button class="hb x" data-v="ablegen" aria-label="ablegen">×</button>';
    Array.prototype.forEach.call(heldEl.querySelectorAll('button'), function (b) { b.addEventListener('click', function (e) { e.stopPropagation(); const v = b.dataset.v, i = held; if (G.isBusy()) return;
      if (v === 'ablegen') UI.holdItem(null); else if (v === 'Ansehen') lookAt(i); else { UI.holdItem(null); hideTray(); G.useItemAlone(i); } }); });
    heldEl.classList.add('on'); heldEl.classList.remove('nope');
    if (how === 'nope') { void heldEl.offsetWidth; heldEl.classList.add('nope'); }
    if (L.mode === 'overlay') hideTray();
    heldCur.src = UI.icon(id);
  } else { heldEl.classList.remove('on', 'nope'); heldCur.classList.remove('on'); }
  UI.canvas.classList.toggle('holding', !!id);
  if (id) heldMarks(); else clearMarks();
};
// Vorgezeigtes bleibt sichtbar, solange die Figur darauf antwortet (kleines Bild an der Sprechzeile)
UI.shown = function (id) { shownItem = id || null; if (!id) sayShown.classList.remove('on'); };
function hideTray() { tray.classList.remove('on'); $('b-beutel').classList.remove('on'); wrap.classList.remove('beutel'); }
function toggleTray() { if (L.mode === 'below') return; const on = !tray.classList.contains('on'); tray.classList.toggle('on', on); wrap.classList.toggle('beutel', on); $('b-beutel').classList.toggle('on', on); $('b-beutel').classList.remove('ping'); if (on) renderInv(); placeChoice(); }
UI.openTray = function () { if (L.mode !== 'below') { tray.classList.add('on'); wrap.classList.add('beutel'); $('b-beutel').classList.add('on'); renderInv(); placeChoice(); } };
function renderInv() {
  const inv = $('inv'); if (!inv) return; inv.innerHTML = ''; const list = (FS.GS && FS.GS.inv) || [];
  const npc = choiceNpc();
  list.forEach(function (id) {
    const nm = FS.G.itemName(id);
    const s = el('div', 'slot' + (held === id ? ' held' : '') + (held && held !== id ? ' mit' : '') + (fresh[id] ? ' neu' : '') + (npc && newFor(npc, id) ? ' frisch' : '')); s.dataset.item = id;
    s.title = held && held !== id ? FS.G.itemName(held) + ' + ' + nm : (npc ? nm + ' zeigen' : nm);
    const im = el('img'); im.src = UI.icon(id); im.alt = nm; s.appendChild(im); s.appendChild(el('span', 'nm', esc(nm))); bindSlot(s, id); inv.appendChild(s);
  });
  if (!list.length) inv.appendChild(el('div', 'slot empty', 'Der Beutel ist leer.'));
  tray.classList.toggle('zeigen', !!npc);
  const over = inv.scrollWidth > inv.clientWidth + 2; $('inv-l').style.display = $('inv-r').style.display = over ? '' : 'none';
  invEnds();
}
// Voller Beutel: Pfeile an den Enden abgeschaltet, Mausrad und Wischen schieben den Streifen (auch wenn das Wischen auf einem Gegenstand beginnt)
function invEnds() { const inv = $('inv'); const l = inv.scrollLeft > 2, r = inv.scrollLeft < inv.scrollWidth - inv.clientWidth - 2; $('inv-l').classList.toggle('aus', !l); $('inv-r').classList.toggle('aus', !r); }
$('inv').addEventListener('scroll', invEnds, { passive: true });
$('inv').addEventListener('wheel', function (e) { const inv = $('inv'); if (inv.scrollWidth <= inv.clientWidth + 2) return; if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) { inv.scrollLeft += e.deltaY; e.preventDefault(); } }, { passive: false });
UI.renderInv = renderInv;
$('inv-l').addEventListener('click', function () { $('inv').scrollBy({ left: -200, behavior: 'smooth' }); });
$('inv-r').addEventListener('click', function () { $('inv').scrollBy({ left: 200, behavior: 'smooth' }); });
let drag = null;
// Tippen = in die Hand (noch einmal = ablegen; ein anderer Gegenstand = kombinieren). Lange drücken oder Rechtsklick = ansehen.
// Im Gespräch: Tippen = der Figur zeigen. Ziehen auf die Welt oder einen Gegenstand geht weiterhin.
// Aktionssatz über dem Finger (Touch und Ziehen): steht immer oberhalb des Berührungspunkts, nie darunter – der Finger verdeckt ihn nicht.
const aktSatz = el('div'); aktSatz.id = 'aktsatz'; document.body.appendChild(aktSatz); let aktTm = null;
function showAkt(cx, cy, item) {
  const f = worldFrac(cx, cy); const p = f[2] ? G.toRoom(f[0], f[1]) : null; const ul = p && G.useLabel ? G.useLabel(item, p[0], p[1]) : null;
  clearTimeout(aktTm); if (!ul) { aktSatz.classList.remove('on'); return null; }
  aktSatz.innerHTML = '<img src="' + UI.icon(item) + '" alt=""><span>' + esc(ul.text) + '</span>'; aktSatz.classList.add('on');
  const w = aktSatz.offsetWidth, h = aktSatz.offsetHeight, lift = (L.phone ? 74 : 62);
  aktSatz.style.left = Math.round(Math.max(6, Math.min(window.innerWidth - w - 6, cx - w / 2))) + 'px'; aktSatz.style.top = Math.round(Math.max(6, cy - lift - h)) + 'px';
  return ul;
}
function hideAkt(ms) { clearTimeout(aktTm); if (ms) aktTm = setTimeout(function () { aktSatz.classList.remove('on'); }, ms); else aktSatz.classList.remove('on'); }
UI.canvas.addEventListener('pointerdown', function (e) { if (held && e.pointerType !== 'mouse' && !dlgOpen && !G.isBusy()) showAkt(e.clientX, e.clientY, held); }, true);
UI.canvas.addEventListener('pointermove', function (e) { if (held && e.pointerType !== 'mouse' && aktSatz.classList.contains('on')) showAkt(e.clientX, e.clientY, held); });
UI.canvas.addEventListener('pointerup', function (e) { if (e.pointerType !== 'mouse') hideAkt(aktSatz.classList.contains('on') ? 900 : 0); }, true);
UI.canvas.addEventListener('pointercancel', function () { hideAkt(); });
function bindSlot(s, id) {
  s.addEventListener('contextmenu', function (e) { e.preventDefault(); e.stopPropagation(); if (!G.isBusy()) lookAt(id); });
  s.addEventListener('pointerdown', function (e) { FS.audio.unlock(); e.stopPropagation(); if (e.button === 2) return; s.setPointerCapture && s.setPointerCapture(e.pointerId);
    drag = { id: id, x0: e.clientX, y0: e.clientY, moved: false, ghost: null, long: false };
    const dd = drag; dd.lt = setTimeout(function () { if (drag === dd && !dd.moved && !G.isBusy() && !choiceNpc()) { dd.long = true; lookAt(id); } }, 520); });
  s.addEventListener('pointermove', function (e) {
    if (!drag || drag.id !== id) return; const d = Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0);
    if (d > 9) clearTimeout(drag.lt);
    if (!drag.moved && (drag.swipe || (d > 9 && Math.abs(e.clientX - drag.x0) >= Math.abs(e.clientY - drag.y0) / 0.6))) { const inv = $('inv'); drag.swipe = true; inv.scrollLeft -= e.clientX - (drag.lx == null ? drag.x0 : drag.lx); drag.lx = e.clientX; return; }
    if (!drag.moved && d > 9 && Math.abs(e.clientY - drag.y0) > Math.abs(e.clientX - drag.x0) * 0.6 && !choiceNpc()) { drag.moved = true; const g = el('img'); g.id = 'ghost'; g.src = UI.icon(id); g.style.width = g.style.height = '56px'; document.body.appendChild(g); drag.ghost = g; closeMenus(); if (L.mode === 'overlay') setTimeout(hideTray, 60); }
    if (drag.ghost) { drag.ghost.style.left = (e.clientX - 28) + 'px'; drag.ghost.style.top = (e.clientY - 46) + 'px'; showAkt(e.clientX, e.clientY - 40, id); }
  });
  s.addEventListener('pointerup', function (e) {
    if (!drag || drag.id !== id) return; const dd = drag; drag = null; clearTimeout(dd.lt); delete fresh[id];
    if (dd.long) return;
    if (dd.ghost) { dd.ghost.remove(); hideAkt(700); const f = worldFrac(e.clientX, e.clientY); if (f[2]) { const p = G.toRoom(f[0], f[1]); const lp = local(e.clientX, e.clientY); UI.holdItem(null); G.dropItem(id, p[0], p[1], lp[0], lp[1]); return; }
      const t = document.elementFromPoint(e.clientX, e.clientY); const sl = t && t.closest && t.closest('.slot'); if (sl && sl.dataset.item && sl.dataset.item !== id) G.combine(id, sl.dataset.item); return; }
    if (Math.hypot(e.clientX - dd.x0, e.clientY - dd.y0) > 9) return;   // war ein Wischen im Beutel
    const npc = choiceNpc(); if (npc) { presentItem(npc, id); return; }
    if (G.isBusy()) { UI.skipSpeech(); return; }
    if (held && held !== id && G.canCombine && !G.canCombine(held, id)) { UI.holdItem(id); return; }   // 2.4: Wechseln mit einem Antippen
    if (held && held !== id) { const h = held; UI.holdItem(null); G.combine(h, id).then(function (ok) { if (!ok && FS.GS.inv.indexOf(h) >= 0 && G.mode() === 'play') UI.holdItem(h, 'nope'); }); return; }
    if (held === id) { UI.holdItem(null); return; }
    UI.holdItem(id);
  });
  s.addEventListener('pointercancel', function () { if (drag) { clearTimeout(drag.lt); if (drag.ghost) drag.ghost.remove(); } drag = null; });
}
// Ansehen: Ren sagt, was er sieht; dazu eine kleine Karte mit dem großen Bild und der Kurzbeschreibung – die Welt bleibt sichtbar
const itemCard = el("div"); itemCard.id = "itemcard"; stage.appendChild(itemCard);
let cardTm = null;
function lookAt(id) {
  const it = FS.ITEMS[id]; if (!it || G.isBusy()) return; closeMenus(); if (held) UI.holdItem(null);   // Ansehen kann eine Nahansicht öffnen – dort soll nichts versehentlich benutzt werden
  const kurz = (FS.ITEM_KURZ && FS.ITEM_KURZ[id]) || '';
  const dup = typeof it.look === 'string' && (!kurz || it.look.indexOf(kurz.slice(0, 30)) === 0);
  itemCard.innerHTML = '<img src="' + UI.icon(id) + '" alt=""><div><b>' + esc(FS.G.itemName(id)) + '</b>' + (kurz && !dup ? '<p>' + esc(kurz) + '</p>' : '') + '</div>';
  itemCard.classList.remove('on'); void itemCard.offsetWidth; itemCard.classList.add('on');
  const t0 = Date.now(); clearInterval(cardTm);
  cardTm = setInterval(function () { if ((Date.now() - t0 > 1500 && !G.isBusy()) || G.mode() !== 'play') { clearInterval(cardTm); itemCard.classList.remove('on'); } }, 200);
  if (L.mode === 'overlay') hideTray();
  G.lookItem(id);
}
UI.lookAt = lookAt;
function closeInspect() { $('inspect').classList.remove('on'); }
UI.itemGained = function (id) { fresh[id] = 1; if (L.mode === 'overlay') $('b-beutel').classList.add('ping'); UI.clue('In den Beutel', FS.G.itemName(id), UI.icon(id)); };

// ------------------------------------------------------------------ Meldungen
UI.toast = function (t, ms) { const e = $('toast'); e.textContent = t; placeToast();
  e.classList.add('on'); clearTimeout(e._tm); e._tm = setTimeout(function () { e.classList.remove('on'); }, ms || 2400); };
// 2.4: nie über einem offenen Auswahlpanel – in die freie Bildhälfte daneben (auch wenn das Panel erst danach aufgeht)
function placeToast() { const e = $('toast'); e.style.left = ''; e.style.maxWidth = '';
  const w = $('wahl'), par = e.offsetParent; if (w && par && w.offsetParent && getComputedStyle(w).display !== 'none' && w.getBoundingClientRect().width) { const r = w.getBoundingClientRect(), pr = par.getBoundingClientRect(), mid = (r.left + r.right) / 2 - pr.left; const left = mid < pr.width / 2, free = left ? (r.right - pr.left + pr.width) / 2 : (r.left - pr.left) / 2, fw = left ? pr.right - r.right : r.left - pr.left; e.style.left = Math.round(free) + 'px'; e.style.maxWidth = Math.round(fw - 16) + 'px'; }
  }
UI.clue = function (k1, k2, img) { const e = $('clue'); e.innerHTML = (img ? '<img src="' + img + '" alt="">' : '<span class="st" aria-hidden="true">証</span>') + '<div><div class="k1">' + esc(k1) + '</div><div class="k2">' + esc(k2) + '</div></div>'; e.classList.remove('on'); e.style.top = ''; void e.offsetWidth; e.classList.add('on'); clueDodge(); };
UI.heart = function (id, pos) { const e = el('div', 'heart', '♥'); const p = pos || [0.5, 0.3]; e.style.left = (L.sx + p[0] * L.sw) + 'px'; e.style.top = (L.sy + Math.max(0.1, p[1]) * L.sh) + 'px'; layer.appendChild(e); setTimeout(function () { e.remove(); }, 1500); };
UI.taskPing = function () { $('b-buch').classList.add('ping'); };
// Einmaliger, leiser Bedienhinweis beim ersten Betreten der Welt (statt dauerhafter Knöpfe)
function firstHint() {
  let seen = false; try { seen = localStorage.getItem('fsm.hint1') === '1'; localStorage.setItem('fsm.hint1', '1'); } catch (e) { seen = true; }
  if (seen) return;
  const touch = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
  // erst, wenn der Spieler die Kontrolle hat – nie über ein laufendes Gespräch und die Figuren darin
  let n = 0; const tick = function () {
    if (G.mode() === 'play' && !G.isBusy() && !speechQ && !dlgOpen && !modal.classList.contains('on')) { UI.toast(touch ? (L.mode === 'below' ? 'Lange drücken: alle Stellen · Notizbuch und Innehalten unter dem Bild' : 'Lange drücken: alle Stellen · Eselsohr oben links: Innehalten') : 'N Notizbuch · Esc Innehalten · H alle Stellen · L Verlauf', 4200); return; }
    if (++n < 600) setTimeout(tick, 500);
  };
  setTimeout(tick, 1800);
}
// Ortskarte: nie zusammen mit einer Aktkarte. Beginnt eine Aktkarte, wird die Ortskarte unterbrochen und danach gezeigt.
let locPending = null;
// Ortsschild und Ortskarte verschwinden, sobald ein Kampf, eine Zwischensequenz oder eine Nahansicht das Bild übernimmt
function hideLoc() { const loc = $('loc'); clearTimeout(loc._tm); clearTimeout(loc._t2); loc.classList.remove('on'); Array.prototype.forEach.call(stage.querySelectorAll('.loccard'), function (c) { c.remove(); }); locPending = null; }
const locFrei = function () { const m = G.mode(); return m !== 'fight' && m !== 'cine' && m !== 'closeup'; };
function showLocCard(name, sub, room) {
  Array.prototype.forEach.call(stage.querySelectorAll('.loccard'), function (c) { c.remove(); });
  locPending = { name: name, sub: sub, room: room };
  const c = el('div', 'loccard', '<div class="n">' + esc(name) + '</div><div class="s">' + esc(sub) + '</div>'); stage.appendChild(c);
  setTimeout(function () { if (c.parentNode) { c.remove(); locPending = null; } }, 2300);
}
UI.roomName = function (name, id) {
  if (G.mode() === 'play') firstHint();
  Array.prototype.forEach.call(fx.querySelectorAll('.maplabel'), function (m) { m.remove(); });
  if (id === 'karte') setTimeout(function () { (G.hotspotMarks() || []).forEach(function (m) { if (m.fy < 0.12) return; const d = el('div', 'maplabel', esc(m.name)); d.style.left = (m.fx * 100) + '%'; d.style.top = (m.fy * 100) + '%'; fx.appendChild(d); }); }, 60);
  const d = FS.DISTRICT ? FS.DISTRICT(id, FS.GS) : null, loc = $('loc');
  $('loc-name').textContent = name || ''; $('loc-sub').textContent = d ? d.sub : '';
  const seen = UI._seenLoc || (UI._seenLoc = {}), key = id + ':' + (FS.GS.act || 0);
  const card = d && d.card && !seen[key] && G.mode() === 'play';
  clearTimeout(loc._tm); clearTimeout(loc._t2); loc.classList.remove('on');
  if (card) seen[key] = 1;
  const roomNow = id, tries = { n: 0 };
  const show = function () {   // nie gleichzeitig mit einer Aktkarte: warten, bis sie verschwunden ist
    if (G.state().room !== roomNow || !locFrei()) return;
    if (wrap.querySelector('.card') && tries.n++ < 20) { loc._t2 = setTimeout(show, 300); return; }
    if (card) showLocCard(name, d.sub, roomNow);
    loc._t2 = setTimeout(function () { if (G.state().room !== roomNow || !locFrei()) return; loc.classList.add('on'); loc._tm = setTimeout(function () { loc.classList.remove('on'); }, 4200); }, card ? 2450 : 0);   // erst wenn die große Ortskarte (2,3 s) verschwunden ist
  };
  show();
};

// ------------------------------------------------------------------ Tafeln
function openModal(node, cls) { modal.innerHTML = ''; modal.className = cls || ''; modal.appendChild(node); modal.classList.add('on'); }
function closeModal() { const r = modal._res; modal.className = ''; modal.innerHTML = ''; modal._res = null; modal._sticky = false; if (r) r(); }
UI.closeModal = closeModal;
modal.addEventListener('pointerdown', function (e) { if (e.target === modal && !modal._sticky) closeModal(); });
// Tafeln: Standard ist dunkle Indigo-Lavierung; 'paper' = kühles Papier (Dokumente, Verlauf); ein Stempel nur auf Dokumenten
function panel(title, cls, stamp) { const p = el('div', 'panel ' + (cls || '')); if (title) p.appendChild(el('h2', '', esc(title))); if (stamp) p.appendChild(el('span', 'stamp', stamp)); return p; }
function entry(label, fn, small, data) { const b = el('button', 'entry bbtn', '<span>' + esc(label) + '</span>' + (small ? '<small>' + esc(small) + '</small>' : '')); if (data) b.dataset.k = data; b.addEventListener('click', function (e) { e.stopPropagation(); fn(); }); return b; }
function row(p, list) { const r = el('div', 'row'); list.forEach(function (q) { const b = el('button', 'act' + (q[2] ? ' hot' : ''), esc(q[0])); b.addEventListener('click', q[1]); r.appendChild(b); }); p.appendChild(r); return r; }
UI.doc = function (title, text, o) {
  return new Promise(function (res) { const p = panel(title, 'doc', '印'); const sc = el('div', 'scroll'); String(text).split('\n\n').forEach(function (par) { sc.appendChild(el('p', '', esc(par))); }); p.appendChild(sc); row(p, [['Schließen', closeModal]]); openModal(p); modal._res = res; });
};
UI.card = function (k2, k3, ms, ex) {
  return new Promise(function (res) {
    const c = el('div', 'card'), act = /^Akt [IV]+$/.test(String(k2));
    if (act && ex && ex.kanji) {
      c.classList.add('akt');
      const zk = el('div', 'zk'); zk.setAttribute('aria-hidden', 'true'); Array.from(ex.kanji).forEach(function (ch, i, l) { zk.appendChild(el('b', i === l.length - 1 ? 'end' : '', esc(ch))); });
      const bx = el('div', 'bx'); bx.appendChild(el('div', 'k1', esc(k2))); bx.appendChild(el('div', 'k2', esc(k3 || '')));
      if (ex.haiku) bx.appendChild(el('div', 'hk', esc(ex.haiku)));
      c.appendChild(zk); c.appendChild(bx);
    } else if (act) { c.appendChild(el('div', 'mk')); c.appendChild(el('div', 'k1', esc(k2))); c.appendChild(el('div', 'k2', esc(k3 || ''))); }
    else { c.appendChild(el('div', 'k2', esc(k2))); if (k3) c.appendChild(el('div', 'k3', esc(k3))); }
    const lp = stage.querySelector('.loccard') && locPending; Array.prototype.forEach.call(stage.querySelectorAll('.loccard'), function (q) { q.remove(); }); $('loc').classList.remove('on');
    wrap.appendChild(c); let done = false; const fin = function () { if (done) return; done = true; c.style.transition = 'opacity .35s'; c.style.opacity = '0'; setTimeout(function () { c.remove(); if (lp && G.state().room === lp.room) setTimeout(function () { showLocCard(lp.name, lp.sub, lp.room); }, 250); res(); }, 360); };
    c.addEventListener('pointerdown', function () { setTimeout(fin, 50); }); setTimeout(fin, ms || 3000);
  });
};
UI.bigChoice = function (frage, opts, text) {
  return new Promise(function (res) {
    const p = panel(frage, 'choice'); const sc = el('div', 'scroll'); if (text) sc.appendChild(el('p', 'quiet', esc(text)));
    opts.forEach(function (o) { const b = el('button', 'opt2'); b.dataset.k = o.k; b.innerHTML = '<b>' + esc(o.t) + '</b>' + (o.d ? '<span>' + esc(o.d) + '</span>' : ''); b.addEventListener('click', function () { modal._sticky = false; modal.classList.remove('on'); modal.innerHTML = ''; res(o.k); }); sc.appendChild(b); });
    p.appendChild(sc); openModal(p); modal._sticky = true;
  });
};
// ------------------------------------------------------------------ Kreuzverhör: Aussage im Gesprächsfeld, Beweiswahl, Stempel
const vhbar = el('div'); vhbar.id = 'vhbar'; dbox.appendChild(vhbar);   // Register am oberen Rand des Gesprächsfelds
let vhPick = null;
UI.aussage = function (o) {
  return new Promise(function (res) {
    closeMenus(); dlgOpen = true; if (speechQ) { clearTimeout(speechQ.tm); const r = speechQ.res; speechQ = null; r(); }
    hideSay(true); hudQuiet(false);
    showBox({ name: o.name, id: o.id, expr: o.done ? 's' : '' }); dbox.classList.add('vh');
    let marks = ''; for (let i = 0; i < o.max; i++) marks += '<i class="' + (i < o.geduld ? 'on' : '') + '"></i>';
    // Nummer und Geduld stehen als stiller Reiter neben den Knöpfen – der Streifen gehört ganz der Aussage (auf dem Handy zwei Zeilen)
    dtext.innerHTML = '<p class="vh-t' + (o.done ? ' done' : '') + '"><q>' + esc(o.text) + '</q>' + (o.done ? ' <span class="vh-wid">widerlegt</span>' : '') + '</p>';
    dtext.scrollTop = 0; fitBox(); updMore();
    if (o.first) { LOG.push({ who: o.name, text: o.text }); if (LOG.length > 300) LOG.shift(); }
    vhbar.innerHTML = '';
    // schmaler Streifen (Handy hochkant mit gedrehtem Bild): kürzere Knöpfe, die Geduld steht am Namensreiter
    const narrow = dbox.offsetWidth < 560; vhbar.classList.toggle('narrow', narrow);
    const info = el('span', 'vh-info', '<span class="n">' + (L.phone ? '' : 'Aussage ') + (o.idx + 1) + ' / ' + o.n + '</span><span class="g">' + (L.phone ? '' : '<em>' + esc(o.gedLabel) + '</em>') + marks + '</span>');
    info.setAttribute('role', 'status'); info.setAttribute('aria-label', 'Aussage ' + (o.idx + 1) + ' von ' + o.n + '. ' + o.gedLabel + ': ' + o.geduld + ' von ' + o.max + '.');
    if (narrow) { info.classList.add('hid'); $('dname').insertAdjacentHTML('beforeend', '<span class="vh-nm" title="' + esc(o.gedLabel) + '">' + marks + '</span>'); }
    vhbar.appendChild(info);
    const finish = function (k) { vhPick = null; dlgOpen = false; dbox.classList.remove('vh'); vhbar.innerHTML = ''; dtext.innerHTML = ''; hideBoxSoon(); res(k); };
    vhPick = finish;
    [['prev', '‹', 'Vorige Aussage'], ['press', 'Nachhaken'], ['present', narrow ? 'Beweis' : 'Beweis vorlegen'], ['next', '›', 'Nächste Aussage']].forEach(function (q) {
      if (q[0] === 'present' && o.done) return;
      const b = el('button', 'vh-b' + (q[0] === 'present' ? ' hot' : '') + (q[2] ? ' nav' : ''), esc(q[1])); b.dataset.k = q[0];
      if (q[2]) { b.title = q[2]; b.setAttribute('aria-label', q[2]); }
      b.addEventListener('click', function (ev) { ev.stopPropagation(); finish(q[0]); });
      vhbar.appendChild(b);
    });
  });
};
UI.beweisWahl = function (o) {
  return new Promise(function (res) {
    const p = panel(o.title || 'Beweis vorlegen', 'evid');
    if (o.text) p.appendChild(el('p', 'vh-q', esc(o.text)));
    const sc = el('div', 'scroll'), grid = el('div', 'evgrid'); sc.appendChild(grid);
    const info = el('div', 'evinfo', '<b>Was hält Ren dagegen?</b><span>Ein Ding aus dem Beutel oder eine Spur aus dem Notizbuch.</span>');
    let sel = null, go = null;
    o.list.forEach(function (e) {
      const c = el('button', 'ev ' + (e.kind === 'c' ? 'clue' : 'item')); c.dataset.ev = e.id;
      c.innerHTML = (e.img ? '<img src="' + e.img + '" alt="">' : '<span class="k" aria-hidden="true">' + esc(e.k || '証') + '</span>') + '<span class="nm">' + esc(e.name) + '</span>';
      c.addEventListener('click', function () { sel = e.id; Array.prototype.forEach.call(grid.children, function (x) { x.classList.toggle('on', x === c); }); info.innerHTML = '<b>' + esc(e.name) + '</b><span>' + esc(e.desc || '') + '</span>'; if (go) go.disabled = false; });
      grid.appendChild(c);
    });
    if (!o.list.length) grid.appendChild(el('p', 'quiet', 'Ren hat nichts, was er vorlegen könnte.'));
    p.appendChild(sc); p.appendChild(info);
    const done = function (v) { modal._res = null; modal._sticky = false; closeModal(); res(v); };
    const r = row(p, [['Zurück', function () { done(null); }], ['Vorlegen', function () { if (sel) done(sel); }, true]]);
    r.firstChild.dataset.k = 'zurueck'; go = r.lastChild; go.dataset.k = 'vorlegen'; go.disabled = true;
    openModal(p, 'evid'); modal._sticky = true; modal._res = function () { res(null); };
  });
};
UI.stempel = function (k, word) {
  return new Promise(function (res) {
    let s = $('vhstamp'); if (!s) { s = el('div'); s.id = 'vhstamp'; s.setAttribute('aria-live', 'assertive'); fx.appendChild(s); }
    s.innerHTML = '<span class="seal" aria-hidden="true">' + Array.from(k).map(function (c) { return '<b>' + esc(c) + '</b>'; }).join('') + '</span><span class="w">' + esc(word) + '</span>';
    s.classList.remove('on'); void s.offsetWidth; s.classList.add('on');
    setTimeout(res, 1150); setTimeout(function () { s.classList.remove('on'); }, 1800);
  });
};
UI.logPanel = function () {
  const p = panel('Gesprächsverlauf', 'paper log'); const sc = el('div', 'scroll');
  LOG.slice(-120).forEach(function (l) { const d = el('div', 'line' + (l.narr ? ' narr' : '') + (l.choice ? ' me' : '')); d.innerHTML = (l.who ? '<b>' + esc(l.who) + (l.choice ? ' · Antwort' : '') + '</b>' : '') + esc(l.text); sc.appendChild(d); });
  if (!LOG.length) sc.appendChild(el('p', 'quiet', 'Noch wurde nichts gesagt.'));
  p.appendChild(sc); row(p, [['Schließen', closeModal]]); openModal(p, 'log'); setTimeout(function () { sc.scrollTop = sc.scrollHeight; }, 30);
};
function ctlVis(on) { ctl.style.visibility = fold.style.visibility = on ? '' : 'hidden'; }
UI.closeupBar = function (on, name) { $('nahbar').style.display = on ? 'flex' : 'none'; $('nahname').textContent = name || ''; ctlVis(!on || L.mode === 'below'); if (on) { hideTray(); hideLoc(); } };
UI.hideBar = function (on) { ctlVis(!on); tray.style.visibility = on ? 'hidden' : ''; lower.style.opacity = on ? '.4' : ''; if (on) { hideTray(); closeMenus(); } };
$('nahzu').addEventListener('click', function () { G.closeCloseup(); });
let fightOn = false, fightReplay = false, fightAuto = null;
UI.fightControls = function (on, replay) { fightOn = on; fightReplay = !!replay; clearTimeout(fightAuto); fightAuto = null; $('fightbar').style.display = on ? 'flex' : 'none'; if (on) { dbox.classList.remove('on', 'more'); closeMenus(); hideLoc(); } upFight(); };
function upFight() {
  if (!fightOn) return; const done = G.fightDone();
  $('f-skip').style.display = done ? 'none' : '';
  const kette = fightReplay && kinoKette;
  $('f-again').style.display = done && fightReplay && !kette ? '' : 'none'; $('f-go').style.display = done && fightReplay && !kette ? '' : 'none';
  $('f-stop').style.display = kette ? '' : 'none';
  // In der Geschichte (und in der Kino-Kette) ist der Kampf eine Zwischensequenz: kurz stehen lassen, dann geht es weiter
  if (done && (!fightReplay || kette) && !fightAuto) fightAuto = setTimeout(function () { fightAuto = null; if (fightOn && G.fightDone()) G.fightFinish('ok'); }, 1500);
}
$('f-skip').addEventListener('click', function () { G.fightSkip(); });
UI.cineControls = function (on) { $('cbar').style.display = on ? 'flex' : 'none'; $('c-stop').style.display = on && kinoKette ? '' : 'none'; if (on) { dbox.classList.remove('on', 'more'); closeMenus(); hideTray(); hideLoc(); } else UI.cineSub(null); };
UI.cineSub = function (s) {
  const e = $('sub'); if (!s || !s.text) { e.classList.remove('on'); return; }
  $('sub-who').textContent = s.who || ''; $('sub-txt').textContent = s.text; e.classList.toggle('narr', !s.who);
  e.classList.remove('on'); void e.offsetWidth; e.classList.add('on');
};
UI.cineShot = function () { };
$('c-skip').addEventListener('click', function (e) { e.stopPropagation(); G.cineSkip(); });
$('c-stop').addEventListener('click', function (e) { e.stopPropagation(); G.kinoStop(); });
$('f-stop').addEventListener('click', function (e) { e.stopPropagation(); G.kinoStop(); });
$('f-again').addEventListener('click', function () { G.fightReplay(); });
$('f-go').addEventListener('click', function () { G.fightFinish('ok'); });
fold.addEventListener('click', function () { UI.menu(); });
$('b-beutel').addEventListener('click', function (e) { e.stopPropagation(); toggleTray(); });
$('b-buch').addEventListener('click', function () { $('b-buch').classList.remove('ping'); FS.BOOK.open(); });
UI.showMarks = showMarks;
UI.tasks = function () { FS.BOOK.open('faehrten'); };
UI.hint = function () {
  const h = G.hintNow(); const p = panel('Ein Wink', 'hint');
  if (!h) { p.appendChild(el('p', 'quiet', 'Gerade drängt nichts. Sieh dich um, sprich mit den Leuten – oder blättere im Notizbuch.')); row(p, [['Zurück', UI.menu], ['Schließen', closeModal]]); openModal(p); return; }
  const st = FS.GS.hintStage[h.id] || 0; const sc = el('div', 'scroll');
  sc.appendChild(el('h3', '', esc(h.title || '')));
  for (let i = 0; i < st; i++) sc.appendChild(el('p', 'step', '<i>' + ['I', 'II', 'III'][i] + '</i><span>' + esc(h.steps[i]) + '</span>'));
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
    b.innerHTML = (inf && inf.img ? '<img src="' + inf.img + '" alt="">' : '<div class="noimg"></div>') + '<div><b>' + (s === 'auto' ? 'Automatisch' : 'Platz ' + s) + '</b><small>' + (inf ? 'Akt ' + ['', 'I', 'II', 'III', 'IV', 'V', 'V'][inf.act] + ' · ' + esc(inf.room || '') + ' · ' + fmtTime(inf.ms || 0) + ' · ' + new Date(inf.ts).toLocaleString('de-DE', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) : 'leer') + '</small></div>';
    b.addEventListener('click', function () {
      if (mode === 'laden') { if (!inf) return; closeModal(); $('title').classList.remove('on'); UI.inkWipe().then(function () { return G.load(s); }).then(UI.inkReveal); }
      else { if (G.save(s)) { UI.toast('Gespeichert auf Platz ' + s + '.'); closeModal(); } else UI.toast('Gerade nicht möglich.'); }
    });
    box.appendChild(b);
  });
  p.appendChild(box);
}
UI.saveMenu = function (mode) { const p = panel(mode === 'laden' ? 'Laden' : 'Speichern'); if (mode !== 'laden' && !G.canSave()) p.appendChild(el('p', 'quiet', 'Während einer Szene kann nicht gespeichert werden.')); slotList(p, mode); row(p, [['Zurück', function () { if (G.mode() === 'title') closeModal(); else UI.menu(); }]]); openModal(p); };
function seg(label, opts, cur, cb) { const r = el('div', 'set'); r.appendChild(el('span', '', esc(label))); const s = el('div', 'seg'); opts.forEach(function (o) { const b = el('button', o[0] === cur ? 'on' : '', esc(o[1])); b.addEventListener('click', function () { cb(o[0]); Array.prototype.forEach.call(s.children, function (c) { c.classList.remove('on'); }); b.classList.add('on'); }); s.appendChild(b); }); r.appendChild(s); return r; }
UI.settings = function () {
  const ST = FS.SET, p = panel('Einstellungen'), sc = el('div', 'scroll');
  sc.appendChild(seg('Texttempo', [[1.5, 'ruhig'], [1, 'normal'], [0.65, 'rasch']], ST.tempo, function (v) { ST.tempo = v; FS.saveSettings(); }));
  sc.appendChild(seg('Gespräche', [['bild', 'über den Figuren'], ['streifen', 'im Streifen']], ST.rede === 'streifen' ? 'streifen' : 'bild', function (v) { ST.rede = v; FS.saveSettings(); }));
  sc.appendChild(seg('Musik', [[0, 'aus'], [0.3, 'leise'], [0.6, 'mittel'], [1, 'laut']], ST.music, function (v) { ST.music = v; FS.saveSettings(); }));
  sc.appendChild(seg('Geräusche', [[0, 'aus'], [0.4, 'leise'], [0.8, 'mittel'], [1, 'laut']], ST.sfx, function (v) { ST.sfx = v; FS.saveSettings(); }));
  sc.appendChild(seg('Intime Szenen', [['zeigen', 'zeigen'], ['ausblenden', 'nur andeuten']], ST.intim, function (v) { ST.intim = v; FS.saveSettings(); }));
  sc.appendChild(seg('Hochkant', [[false, 'Drehen bitten'], [true, 'quer spielen']], wantRot, function (v) { wantRot = v; try { localStorage.setItem('fsm.rot', v ? '1' : '0'); } catch (e) { } layout(); }));
  p.appendChild(sc);
  row(p, [['Vollbild', function () { const d = document.documentElement; try { if (document.fullscreenElement) document.exitFullscreen(); else if (d.requestFullscreen) d.requestFullscreen(); else if (d.webkitRequestFullscreen) d.webkitRequestFullscreen(); } catch (e) { } }], ['Zurück', function () { if (G.mode() === 'title') closeModal(); else UI.menu(); }]]);
  openModal(p);
};
// ------------------------------------------------------------------ Kino: alle Zwischensequenzen und Kämpfe der Geschichte
// Hauptmenü und Innehalten. Alles ist von Anfang an frei – auch was man im Spiel noch nicht erreicht hat, ohne Rückfrage.
// Abgespielt wird als Wiederholung (ohne Folgen für den Spielstand); danach geht es zurück in die Liste.
const KINO = [['flutnacht', 1], ['k1', 1], ['kaede', 2], ['lehrer', 2], ['hanazawa', 3], ['k2', 3], ['wahrheit', 4], ['k3a', 4, 'eine von zwei Fassungen'], ['k3b', 4, 'eine von zwei Fassungen'],
  ['morgen', 5], ['k4', 5], ['k5', 5], ['sugino', 5], ['k7', 5, 'nur in einem Zweig'], ['k6', 5]];
const KAMPF = { k1: 'Schatten auf dem Wandschirm', k2: 'Der falsche Sieger', k3a: 'Vor den Zeugen', k3b: 'Durch den Rauch', k4: 'Am offenen Tor', k5: 'Schatten vom Dach', k6: 'Das Urteil', k7: 'Daigos letzter Gang' };
const KSTILL = { k1: 5.8, k2: 3.2, k3a: 2.5, k3b: 4.2, k4: 7.05, k5: 4.6, k6: 5.4, k7: 5.4 };   // Zeitpunkt des Standbilds je Kampf
const KZ = ['', '第一幕', '第二幕', '第三幕', '第四幕', '第五幕'], KR = ['', 'I', 'II', 'III', 'IV', 'V'];
const stills = {};
let kinoKette = false, kinoLast = null;
function kinoItems() {
  return KINO.filter(function (q) { return (FS.CINES && FS.CINES[q[0]]) || (FS.FIGHTS && FS.FIGHTS[q[0]]); }).map(function (q) {
    const cine = !!(FS.CINES && FS.CINES[q[0]]);
    return { k: q[0], act: q[1], note: q[2] || '', cine: cine,
      t: cine ? String(FS.CINES[q[0]].title || q[0]).replace(/^[IVX]+ · /, '') : (KAMPF[q[0]] || q[0]),
      len: cine ? FS.CINE.len(q[0]) : G.fightLen(q[0]) };
  });
}
function mmss(sek) { sek = Math.round(sek); return Math.floor(sek / 60) + ':' + String(sek % 60).padStart(2, '0'); }
function kinoStill(id) {
  if (id in stills) return stills[id];
  let img = null; try { img = FS.CINES && FS.CINES[id] ? FS.CINE.still(id) : G.fightStill(id, KSTILL[id] || 3); } catch (e) { img = null; }
  if (!img) { if (G.mode() === 'fight' || G.mode() === 'cine') return null; stills[id] = null; return null; }
  try { const c = document.createElement('canvas'); c.width = img.w; c.height = img.h; const x = c.getContext('2d'), d = x.createImageData(img.w, img.h); FS.toRGBA(img, d.data); x.putImageData(d, 0, 0); stills[id] = c.toDataURL('image/jpeg', 0.84); }
  catch (e) { stills[id] = null; }
  return stills[id];
}
UI.kino = function () {
  const items = kinoItems(), p = panel('Zwischensequenzen', 'kino'), sc = el('div', 'scroll'), frei = G.kinoFrei();
  if (frei) p.appendChild(el('p', 'quiet kintro', 'Alle Filme und Kämpfe der Geschichte, von Anfang an frei. Spätere Akte verraten, wie der Fall ausgeht.'));
  else p.appendChild(el('p', 'quiet kwarn', 'Mitten in einem Gespräch oder einer Szene lässt sich nichts abspielen. Danach ist alles hier.'));
  const imgs = []; let act = 0, focus = null;
  items.forEach(function (q) {
    if (q.act !== act) { act = q.act; const a = FS.ACTS && FS.ACTS[act]; sc.appendChild(el('div', 'kgrp', '<span class="kz" aria-hidden="true">' + KZ[act] + '</span><span>Akt ' + KR[act] + (a && a.title ? ' · ' + esc(a.title) : '') + '</span>')); }
    const b = el('button', 'slotrow krow'); b.dataset.k = q.k; b.disabled = !frei;
    const im = document.createElement('img'); im.alt = ''; im.className = 'kimg'; im.setAttribute('aria-hidden', 'true'); b.appendChild(im); imgs.push([im, q.k]);
    b.appendChild(el('span', 'ktx', '<b>' + esc(q.t) + '</b><small>' + (q.cine ? 'Film' : 'Kampf') + '\u00a0· ' + mmss(q.len) + (q.note ? '\u00a0· ' + esc(q.note) : '') + '</small>'));
    b.addEventListener('click', function (e) { e.stopPropagation(); kinoPlay([q.k]); });
    sc.appendChild(b); if (q.k === kinoLast) focus = b;
  });
  p.appendChild(sc);
  const total = items.reduce(function (s, q) { return s + q.len; }, 0);
  row(p, [['Alle der Reihe nach · ' + Math.round(total / 60) + ' Min.', function () { kinoPlay(items.map(function (q) { return q.k; })); }], ['Zurück', function () { if (G.mode() === 'title') closeModal(); else UI.menu(); }]]);
  if (!frei) p.querySelector('.row button').disabled = true;
  openModal(p);
  const mehr = function () { sc.classList.toggle('more', sc.scrollTop + sc.clientHeight < sc.scrollHeight - 6); };
  sc.addEventListener('scroll', mehr, { passive: true }); setTimeout(mehr, 30);
  if (focus) setTimeout(function () { focus.scrollIntoView({ block: 'center' }); focus.classList.add('last'); focus.focus({ preventScroll: true }); mehr(); }, 40);
  // Standbilder nach und nach zeichnen: Die Liste ist sofort da, die Bilder folgen
  let n = 0;
  (function next() {
    if (n >= imgs.length || !imgs[0][0].isConnected) return;
    const q = imgs[n++], u = kinoStill(q[1]);
    if (u) q[0].src = u; else q[0].classList.add('none');
    setTimeout(next, 0);
  })();
};
UI.gallery = UI.kino;
function kinoPlay(ids) {
  if (!G.kinoFrei()) { UI.kino(); return; }
  closeModal(); $('title').classList.remove('on'); layout();
  kinoKette = ids.length > 1;
  G.playKino(ids, function (id) { kinoLast = id; }).then(function (ok) { kinoKette = false; if (ok) UI.kino(); });
}
UI.menu = function () {
  if (G.kinoOn()) return;
  closeMenus(); hideTray(); const p = panel('Innehalten', 'pause'), sc = el('div', 'scroll');
  const g1 = el('div', 'grp1');
  [['Weiterspielen', closeModal], ['Ein Wink', UI.hint], ['Notizbuch', function () { closeModal(); FS.BOOK.open(); }], ['Gesprächsverlauf', UI.logPanel], ['Alle Stellen zeigen', function () { closeModal(); setTimeout(showMarks, 120); }]].forEach(function (q) { g1.appendChild(entry(q[0], q[1])); });
  sc.appendChild(g1); sc.appendChild(el('div', 'sep')); const g2 = el('div', 'grid2');
  [['Speichern', function () { UI.saveMenu('speichern'); }], ['Laden', function () { UI.saveMenu('laden'); }], ['Einstellungen', UI.settings], ['Zwischensequenzen', UI.kino], ['Bedienung', UI.help], ['Zum Titelbild', function () { closeModal(); G.autosave(); UI.inkWipe().then(function () { G.toTitle(); UI.inkReveal(); }); }]].forEach(function (q) { g2.appendChild(entry(q[0], q[1])); });
  sc.appendChild(g2); p.appendChild(sc); p.appendChild(el('p', 'quiet', 'Spielzeit ' + fmtTime(FS.GS.ms) + ' · gespeichert wird bei jedem Ortswechsel'));
  openModal(p, 'left');
};
UI.help = function () {
  const p = panel('Bedienung'), sc = el('div', 'scroll');
  ['<b>Tippen auf den Boden:</b> Ren geht hin. <b>Auf Ding oder Person:</b> ein Zettel mit den Handlungen, die dort Sinn ergeben. Ausgänge: einmal tippen.', '<b>Dicht beieinander?</b> Das Spiel fragt „Welches?“.', '<b>Alle Stellen zeigen:</b> lange auf die Welt drücken – oder Taste H. Jede Stelle trägt ihren Namen.', '<b>Beutel:</b> Gegenstand antippen – er ist in der Hand. Alle Stellen, auf die er passen könnte, sind markiert und benannt; Ziel antippen benutzt ihn, auf eine Person zeigt man ihn vor. Laufen geht weiter, der Gegenstand bleibt in der Hand, auch nach einem Fehlversuch. Anderen Gegenstand antippen = kombinieren. Noch einmal antippen, × oder Rechtsklick = ablegen. <b>Ansehen:</b> lange drücken, Rechtsklick oder „Ansehen“. Ziehen ins Bild geht auch.', '<b>Gespräche:</b> Was eine Figur sagt, steht über ihrem Kopf, in ihrer Farbe – Antippen blättert weiter. Die Antworten erscheinen auf einer dunklen Tafel neben den Figuren: rote Raute = neu, hohle Raute = schon gefragt (Tasten 1–9). „Zeigen“ in der Tafel oder ein Gegenstand aus dem Beutel zeigt ihn der Figur. Erzähler und Kreuzverhör stehen im Band; lange Texte scrollen dort (Wischen, Mausrad, Pfeiltasten). „Gesprächsverlauf“ (Innehalten) oder Taste L zeigt alles noch einmal. Wer lieber alles im Streifen liest: Einstellungen → Gespräche.', '<b>Notizbuch</b> (Taste N): Personen, Orte, Spuren, offene Fragen, Fährten und Vermutungen – so, wie Ren den Fall versteht.', '<b>Innehalten</b> (Esc, auf dem Handy das Eselsohr oben links): Ein Wink (gestufte Hilfe), Speichern, Laden, Einstellungen.', '<b>Zwischensequenzen und Kämpfe</b> laufen als Film: Antippen springt weiter, „Überspringen“ beendet. Unter „Zwischensequenzen“ (Titelbild und Innehalten) lässt sich alles noch einmal ansehen.', '<b>Speichern:</b> drei Plätze und automatisch bei jedem Ortswechsel.'].forEach(function (t) { sc.appendChild(el('p', '', t)); });
  p.appendChild(sc); row(p, [['Zurück', function () { if (G.mode() === 'title') closeModal(); else UI.menu(); }]]); openModal(p);
};
UI.credits = function () {
  const p = panel('Mitwirkende'), sc = el('div', 'scroll');
  ['<b>Der Fürst stirbt erst morgen</b> – ein Detektiv-Adventure aus der Burgstadt Mizuhara, um 1590.', 'Geschichte, Rätsel, Figuren, Grafik, Musik und Klang: eigens für dieses Spiel entworfen und im Browser erzeugt.', 'Schrift: „Fuerst Pixel“, eine eigens für dieses Spiel gezeichnete Pixelschrift. Kanji: Shippori Mincho (FONTDASU) unter der SIL Open Font License.', '<span class="quiet">Gewidmet allen, die einmal auf Befehl gegangen sind.</span>'].forEach(function (t) { sc.appendChild(el('p', '', t)); });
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
    const p = panel('Für Erwachsene'); p.appendChild(el('p', '', 'Dieses Abenteuer erzählt von Intrige, blutigen Schwertkämpfen, Shinobi, Seppuku und Begehren. Es gibt erwachsenen Humor, Flirts und intime Szenen, erzählt über Nähe, Licht und Ausblende – im Menü auch auf „nur andeuten“ stellbar. Ren kann nicht sterben und nicht steckenbleiben.'));
    row(p, [['Ich bin volljährig – weiter', function () { FS.SET.ageOk = true; FS.saveSettings(); modal._sticky = false; closeModal(); FS.audio.unlock(); FS.audio.music('titel'); }, true]]); openModal(p); modal._sticky = true;
  }
  const go = function (fn) { return function () { UI.inkWipe().then(function () { t.classList.remove('on'); layout(); const r = fn(); lower.style.opacity = ''; setTimeout(UI.inkReveal, 120); return r; }); }; };
  if (G.slotInfo('auto')) add('Fortsetzen', go(function () { return G.load('auto'); }), true);
  add('Neues Spiel', go(function () { return G.startNew(1); }), !G.slotInfo('auto'));
  add('Laden', function () { UI.saveMenu('laden'); });
  add('Akt wählen', function () { const p = panel('Akt wählen'), sc = el('div', 'scroll'); [1, 2, 3, 4, 5].forEach(function (n) { const b = entry('Akt ' + ['', 'I', 'II', 'III', 'IV', 'V'][n], function () { closeModal(); go(function () { return G.startNew(n); })(); }, FS.ACTS[n] ? FS.ACTS[n].title : ''); b.dataset.act = n; b.classList.add('slotrow'); sc.appendChild(b); }); p.appendChild(sc); p.appendChild(el('p', 'quiet', 'Spätere Akte beginnen mit einem vorbereiteten Stand.')); row(p, [['Zurück', closeModal]]); openModal(p); });
  add('Zwischensequenzen', UI.kino);
  add('Einstellungen', UI.settings);
  add('Mitwirkende', UI.credits);
  t.appendChild(m);
  t.appendChild(el('div', 'ver', 'Fassung ' + esc(FS.VERSION || 'dev')));
  const off = el('div', 'off'); off.id = 'offmark'; off.textContent = FS.offlineReady ? 'Offline bereit ✓' : ''; t.appendChild(off);
  layout();
};
UI.offline = function () { const o = $('offmark'); if (o) o.textContent = 'Offline bereit ✓'; };
UI.reset = function () { closeMenus(); if (speechQ) { clearTimeout(speechQ.tm); speechQ = null; } dlgOpen = false; curC = null; cStack.length = 0; hideChoice(); shownItem = null; heldCur.classList.remove('on'); itemCard.classList.remove('on'); UI.canvas.classList.remove('holding'); clearMarks(); vhPick = null; vhbar.innerHTML = ''; dbox.classList.remove('on', 'more', 'vh'); held = null; $('held').classList.remove('on'); modal.classList.remove('on'); modal.innerHTML = ''; modal._sticky = false; layer.innerHTML = ''; $('title').classList.remove('on'); $('nahbar').style.display = 'none'; $('fightbar').style.display = 'none'; $('inspect').classList.remove('on'); if (FS.BOOK) FS.BOOK.close(); layout(); Array.prototype.forEach.call(wrap.querySelectorAll('.card'), function (c) { c.remove(); }); UI.hideBar(false); };
UI.tick = function (dt) { upFight(); if (FS.BOOK) FS.BOOK.tick(dt || 16); };
layout();
})(FS);
