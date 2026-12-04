/* cine.js — Zwischensequenzen: filmische Einstellungen statt Textzeilen.
   Eine Sequenz ist eine Liste von Einstellungen („shots“). Jede Einstellung hat
   – einen gemalten Hintergrund (paint → Img, darf breiter als der Schirm sein; wird geglättet wie die Räume),
   – eine Kamerafahrt (pan: von → nach, in Bildpunkten des Hintergrunds),
   – eine bewegte Ebene (draw: Figuren, Regen, Funken, Großaufnahmen – bleibt pixelscharf),
   – Untertitel (sub: [von, bis, Text, Sprecher]), Geräusche (sfx), Musikwechsel, Blitze,
   – einen Übergang hinein (trans: 'cut' | 'fade' | 'ink' | 'white') und optional hinaus (out: 'fade' | 'white').
   Registriert mit FS.cine(id, def), abgespielt über G.playCine(id) bzw. im Skript mit A.film(id).
   Tippen: nächste Einstellung. „Überspringen“ oder Esc: Sequenz beenden. Alle Sequenzen stehen im Kino („Zwischensequenzen“), gesehene ohne Vorgriff-Hinweis. */
(function (FS) {
'use strict';
const F = FS.F, W = 320, H = 144;
const CINES = FS.CINES = {};
FS.cine = function (id, def) { def.id = id; CINES[id] = def; return def; };
const CINE = FS.CINE = {};

CINE.start = function (def, G, done) {
  const st = { def: def, G: G, done: done, i: -1, t: 0, bg: null, kx: 0, dim: 1, white: 0, subKey: null, ended: false, fired: {} };
  next(st);
  return st;
};
function next(st) {
  st.i++;
  if (st.i >= st.def.shots.length) { end(st); return; }
  const sh = st.def.shots[st.i];
  st.t = 0; st.fired = {}; st.subKey = null;
  try { st.bg = sh.paint ? sh.paint({ G: st.G, shot: sh }) : null; } catch (e) { FS.report && FS.report(e); st.bg = null; }
  if (sh.music) FS.audio.music(sh.music);
  if (FS.WORLD && FS.WORLD.cineTone) FS.WORLD.cineTone(sh.tone || st.def.tone || 'film');
  const tr = sh.trans || (st.i === 0 ? 'fade' : 'cut');
  if (tr === 'ink' && FS.UI && FS.UI.inkReveal) FS.UI.inkReveal();
  if (FS.UI && FS.UI.cineShot) FS.UI.cineShot(st.i, st.def.shots.length);
}
function end(st) {
  if (st.ended) return; st.ended = true;
  if (FS.UI && FS.UI.cineSub) FS.UI.cineSub(null);
  st.done();
}
CINE.next = function (st) { if (st && !st.ended && st.t > 0.25) next(st); };   // Tippen: zur nächsten Einstellung
CINE.skip = function (st) { if (st && !st.ended) end(st); };                  // Überspringen: ganze Sequenz

const ease = function (k) { return k * k * (3 - 2 * k); };
CINE.render = function (fb, st, dtMs) {
  if (st.ended) { fb.d.fill(F.k0); return; }
  let sh = st.def.shots[st.i];
  st.t += dtMs / 1000;
  if (st.t >= sh.dur) { next(st); if (st.ended) { fb.d.fill(F.k0); return; } sh = st.def.shots[st.i]; }
  const t = st.t, k = Math.min(1, t / sh.dur);
  // Kamerafahrt über den gemalten Hintergrund
  st.kx = sh.pan ? Math.round(sh.pan[0] + (sh.pan[1] - sh.pan[0]) * (sh.lin ? k : ease(k))) : 0;
  if (st.bg) fb.copyFrom(st.bg, st.kx, 0); else fb.d.fill(F.k0);
  const v = { k: k, kx: st.kx, G: st.G, dur: sh.dur, st: st };
  try { if (sh.draw) sh.draw(fb, t, v); } catch (e) { FS.report && FS.report(e); }
  if (st.def.letterbox !== false && sh.lbox !== false) { fb.rect(0, 0, W, 10, F.k0); fb.rect(0, H - 10, W, 10, F.k0); }
  // Geräusche
  (sh.sfx || []).forEach(function (q, i) { if (!st.fired['s' + i] && t >= q[0]) { st.fired['s' + i] = 1; FS.audio.sfx(q[1]); } });
  // Übergänge und Blitze (werden im Farbraum gerechnet, siehe world.js)
  const tr = sh.trans || (st.i === 0 ? 'fade' : 'cut'), td = sh.trDur || 0.6;
  st.dim = 0; st.white = 0;
  if (tr === 'fade' && t < td) st.dim = 1 - t / td;
  if (tr === 'white' && t < td) st.white = 1 - t / td;
  if (sh.out === 'fade' && t > sh.dur - td) st.dim = Math.max(st.dim, (t - (sh.dur - td)) / td);
  if (sh.out === 'white' && t > sh.dur - td) st.white = Math.max(st.white, (t - (sh.dur - td)) / td);
  (sh.flash || []).forEach(function (q) { const d = t - q; if (d >= 0 && d < 0.3) st.white = Math.max(st.white, 1 - d / 0.3); });
  st.shake = 0; (sh.shake || []).forEach(function (q) { if (t >= q[0] && t < q[0] + (q[1] || 0.3)) st.shake = 1; });
  // Untertitel
  let cur = null; (sh.sub || []).forEach(function (q) { if (t >= q[0] && t < q[1]) cur = q; });
  const key = cur ? st.i + ':' + cur[0] : null;
  if (key !== st.subKey) { st.subKey = key; if (FS.UI && FS.UI.cineSub) FS.UI.cineSub(cur ? { text: cur[2], who: cur[3] || null } : null); }
};
CINE.post = function (st) { return { bg: st.bg, kx: st.kx, dim: st.dim, white: st.white }; };
// Für das Kino-Menü: Länge einer Sequenz in Sekunden und ein Standbild (eine typische Einstellung, ohne Ton und Untertitel)
CINE.len = function (id) { const d = CINES[id]; return d ? d.shots.reduce(function (a, s) { return a + (s.dur || 0); }, 0) : 0; };
CINE.still = function (id) {
  const def = CINES[id]; if (!def || !def.shots.length) return null;
  const th = def.thumb || [Math.floor(def.shots.length / 2), 0.6], i = Math.min(def.shots.length - 1, th[0]), sh = def.shots[i];
  const t = sh.dur * (th[1] == null ? 0.6 : th[1]), k = Math.min(1, t / sh.dur), fb = new FS.Img(W, H, F.k0);
  const bg = sh.paint ? sh.paint({ G: FS.GS, shot: sh }) : null;
  const kx = sh.pan ? Math.round(sh.pan[0] + (sh.pan[1] - sh.pan[0]) * (sh.lin ? k : ease(k))) : 0;
  if (bg) fb.copyFrom(bg, kx, 0);
  const st = { def: def, G: FS.GS, i: i, t: t, fired: {}, kx: kx, still: true };
  try { if (sh.draw) sh.draw(fb, t, { k: k, kx: kx, G: FS.GS, dur: sh.dur, st: st }); } catch (e) { FS.report && FS.report(e); }
  return fb;
};
CINE.list = function () { return Object.keys(CINES).filter(function (k) { return !CINES[k].hidden; }).map(function (k) { return { id: k, title: CINES[k].title || k, act: CINES[k].act || 0 }; }); };
})(FS);
