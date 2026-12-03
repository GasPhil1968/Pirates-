/* motor.js — Räume, Zustand, Wegsuche, Akteure, Kamera, Skripte (async/await), Eingabe auf der Szene, Speichern.
   Szene 384×216 Pixel; alle Bedienelemente liegen als HTML darüber (oberflaeche.js). */
(function (K) {
'use strict';
const W = 384, SH = 216;
K.W = W; K.SH = SH;

// ------------------------------------------------------------ Register
K.RAEUME = {}; K.DINGE = {}; K.KOMBIS = {}; K.AKTE = {};
K.raum = function (def) {
  def.breite = def.breite || W; def.hotspots = def.hotspots || []; def.ausgaenge = def.ausgaenge || [];
  def.hotspots.forEach(function (h) { h.raum = def.id; });
  K.RAEUME[def.id] = def; return def;
};
K.dinge = function (o) { Object.keys(o).forEach(function (k) { o[k].id = k; K.DINGE[k] = o[k]; }); };
K.kombis = function (o) { Object.assign(K.KOMBIS, o); };

// ------------------------------------------------------------ Einstellungen
const EINST = { tempo: 1, musik: 0.6, ton: 0.8, textgroesse: 1, kampfAuto: false, kampfModus: 'kaempfen', kampfStufe: 'normal', blut: true };
function lies(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
function schreib(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } }
try { const alt = JSON.parse(lies('kyoto.einst') || '{}'); Object.assign(EINST, alt); if (alt.kampfAuto && !alt.kampfModus) EINST.kampfModus = 'aus'; } catch (e) { /* Standard */ }
K.EINST = EINST;
K.einstSichern = function () { schreib('kyoto.einst', JSON.stringify(EINST)); };

// ------------------------------------------------------------ Spielzustand
function neuesSpiel() {
  return { v: 1, akt: 1, raum: null, pos: null, blick: 'r', flags: {}, inv: [], beweise: [], neueBeweise: {}, uhr: {}, rs: {}, spielMs: 0, hilfe: {}, hilfeGenutzt: 0, gesehen: {}, themen: {}, irrtuemer: [], start: Date.now() };
}
K.neuesSpiel = neuesSpiel;
K.GS = neuesSpiel();
K.F = function (k) { return K.GS.flags[k]; };
K.setF = function (k, v) { K.GS.flags[k] = (v === undefined ? true : v); K.UI && K.UI.aufgabenAktualisieren && K.UI.aufgabenAktualisieren(); };
K.hat = function (d) { return K.GS.inv.indexOf(d) >= 0; };
K.RS = function () { const id = K.GS.raum; if (!K.GS.rs[id]) K.GS.rs[id] = {}; return K.GS.rs[id]; };

// ------------------------------------------------------------ Akteure
const AKT = {}; K.AKT = AKT;
function akteur(id, sp, x, y, ansicht) {
  let a = AKT[id];
  if (!a) { a = AKT[id] = { id: id, sp: sp, x: x, y: y, ansicht: ansicht || 'r', anim: 'stehen', fr: 0, ft: 0, weg: [], tempo: 62, sichtbar: true, redet: false, sonder: null }; }
  a.sp = sp; a.x = x; a.y = y; a.ansicht = ansicht || a.ansicht; a.weg = []; a.anim = 'stehen'; a.sichtbar = true; a.sonder = null;
  return a;
}
K.akteur = akteur;
K.spieler = function () { return AKT.jubei; };

// ------------------------------------------------------------ Raum, Hintergrund, Ebenen
let raum = null, hg = null, vorne = null, ebenen = [], netz = null, NW = 0; const NH = SH / 2;
let kamX = 0, kamZiel = 0;
K.raumAktuell = function () { return raum; };
function malen() {
  const S = K.GS;
  hg = K.leinwand(raum.breite, SH); const g = K.maler(hg); raum.malen(g, S);
  if (raum.licht && raum.licht !== 'tag') K.toenen(hg, raum.licht);
  K.veredeln(hg, { boden: raum.boden });
  if (raum.nachLicht) raum.nachLicht(g, S);
  vorne = null;
  if (raum.vorne) { vorne = K.leinwand(raum.breite, SH); raum.vorne(K.maler(vorne), S); if (raum.licht && raum.licht !== 'tag') K.toenen(vorne, raum.licht); }
  ebenen = (raum.ebenen || []).filter(function (e) { return !e.wenn || e.wenn(S); }).map(function (e) { const c = K.leinwand(raum.breite, SH); e.malen(K.maler(c), S); if (raum.licht && raum.licht !== 'tag') K.toenen(c, raum.licht); return { y: e.y, c: c }; });
}
K.neuMalen = function () { malen(); netz = null; };
function begehbar(x, y) {
  if (!raum || x < 0 || y < 0 || x >= raum.breite || y >= SH) return false;
  const L = typeof raum.laufen === 'function' ? raum.laufen : null;
  if (L) return !!L(x, y, K.GS);
  let ok = false; const P = raum.laufen || [];
  for (let i = 0; i < P.length; i++) if (inPoly(x, y, P[i])) { ok = true; break; }
  if (!ok) return false;
  const lo = raum.sperren ? raum.sperren(K.GS) : [];
  for (let i = 0; i < lo.length; i++) { const l = lo[i]; if (x >= l[0] && x <= l[0] + l[2] && y >= l[1] && y <= l[1] + l[3]) return false; }
  return true;
}
function inPoly(x, y, pts) { let c = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const a = pts[i], b = pts[j]; if (((a[1] > y) !== (b[1] > y)) && (x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0])) c = !c; } return c; }
K.inPoly = inPoly;
K.begehbar = begehbar;
function baueNetz() { NW = Math.ceil(raum.breite / 2); netz = new Uint8Array(NW * NH); for (let j = 0; j < NH; j++) for (let i = 0; i < NW; i++) netz[j * NW + i] = begehbar(i * 2 + 1, j * 2 + 1) ? 1 : 0; }
function zok(i, j) { return i >= 0 && j >= 0 && i < NW && j < NH && netz[j * NW + i] === 1; }
function naechste(x, y) { const ci = Math.floor(x / 2), cj = Math.floor(y / 2); if (zok(ci, cj)) return [ci, cj]; for (let r = 1; r < 200; r++) for (let dj = -r; dj <= r; dj++) for (let di = -r; di <= r; di++) { if (Math.max(Math.abs(di), Math.abs(dj)) !== r) continue; if (zok(ci + di, cj + dj)) return [ci + di, cj + dj]; } return [ci, cj]; }
function sicht(ax, ay, bx, by) { const d = Math.max(Math.abs(bx - ax), Math.abs(by - ay)); for (let k = 0; k <= d; k++) { const t = d ? k / d : 0; if (!zok(Math.floor((ax + (bx - ax) * t) / 2), Math.floor((ay + (by - ay) * t) / 2))) return false; } return true; }
function weg(sx, sy, tx, ty) {
  if (!netz) baueNetz();
  const s = naechste(sx, sy), t = naechste(tx, ty);
  const ziel = begehbar(tx, ty) ? [tx, ty] : [t[0] * 2 + 1, t[1] * 2 + 1];
  if (begehbar(sx, sy) && sicht(sx, sy, ziel[0], ziel[1])) return [ziel];
  const N = NW * NH, gk = new Float32Array(N).fill(1e9), her = new Int32Array(N).fill(-1), zu = new Uint8Array(N), heap = [];
  const push = function (p, v) { heap.push([p, v]); let i = heap.length - 1; while (i > 0) { const j = (i - 1) >> 1; if (heap[j][0] <= heap[i][0]) break; const tt = heap[i]; heap[i] = heap[j]; heap[j] = tt; i = j; } };
  const pop = function () { const top = heap[0], last = heap.pop(); if (heap.length) { heap[0] = last; let i = 0; for (;;) { const l = i * 2 + 1, r = l + 1; let m = i; if (l < heap.length && heap[l][0] < heap[m][0]) m = l; if (r < heap.length && heap[r][0] < heap[m][0]) m = r; if (m === i) break; const tt = heap[i]; heap[i] = heap[m]; heap[m] = tt; i = m; } } return top; };
  const si = s[1] * NW + s[0], ti = t[1] * NW + t[0]; gk[si] = 0; push(0, si);
  while (heap.length) {
    const cur = pop()[1]; if (cur === ti) break; if (zu[cur]) continue; zu[cur] = 1;
    const ci = cur % NW, cj = (cur / NW) | 0;
    for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
      if (!di && !dj) continue; const ni = ci + di, nj = cj + dj; if (!zok(ni, nj)) continue;
      if (di && dj && (!zok(ci + di, cj) || !zok(ci, cj + dj))) continue;
      const n = nj * NW + ni, ng = gk[cur] + (di && dj ? 1.414 : 1);
      if (ng < gk[n]) { gk[n] = ng; her[n] = cur; push(ng + Math.hypot(ni - t[0], nj - t[1]), n); }
    }
  }
  if (her[ti] < 0 && ti !== si) return [ziel];
  const zl = []; for (let c = ti; c !== si && c >= 0; c = her[c]) zl.push(c); zl.reverse();
  let pk = zl.map(function (c) { return [(c % NW) * 2 + 1, ((c / NW) | 0) * 2 + 1]; }); if (pk.length) pk[pk.length - 1] = ziel; else pk = [ziel];
  const out = []; let cx = sx, cy = sy, i = 0;
  while (i < pk.length) { let f = i; for (let k = pk.length - 1; k > i; k--) if (sicht(cx, cy, pk[k][0], pk[k][1])) { f = k; break; } out.push(pk[f]); cx = pk[f][0]; cy = pk[f][1]; i = f + 1; }
  return out;
}
K.weg = weg;

// ------------------------------------------------------------ Uhr, Warten, Blende
let jetzt = 0; const zeitgeber = [];
K.warte = function (ms) { return new Promise(function (r) { zeitgeber.push({ t: jetzt + ms * (K.schnell ? 0.05 : 1), r: r }); }); };
let blende = 0, blendeZiel = 0, blendeR = null, blendeFarbe = '#0b0a0d';
K.blende = function (aus, ms, farbe) { blendeZiel = aus ? 1 : 0; blendeFarbe = farbe || '#0b0a0d'; const d = (ms || 400) * (K.schnell ? 0.05 : 1); K._blendeTempo = 1 / Math.max(1, d); return new Promise(function (r) { blendeR = r; }); };
K.blendeSofort = function (v) { blende = blendeZiel = v; };

// ------------------------------------------------------------ Bewegung
K.geh = function (id, x, y, opt) {
  const a = AKT[id]; if (!a) return Promise.resolve();
  const p = weg(a.x, a.y, x, y);
  a.weg = p; a.anim = 'gehen';
  return new Promise(function (r) { a.fertig = r; if (!p.length) { a.anim = 'stehen'; a.fertig = null; r(); } });
};
K.gehDirekt = function (id, x, y) { const a = AKT[id]; a.weg = [[x, y]]; a.anim = 'gehen'; return new Promise(function (r) { a.fertig = r; }); };
K.dreh = function (id, ansicht) { const a = AKT[id]; if (a) a.ansicht = ansicht; };
K.zuwenden = function (id, x) { const a = AKT[id]; if (!a) return; if (typeof x === 'string') { const b = AKT[x]; if (!b) return; x = b.x; } a.ansicht = x < a.x ? 'l' : 'r'; };
K.anim = function (id, name, ms) { const a = AKT[id]; if (!a) return Promise.resolve(); a.anim = name; a.fr = 0; if (!ms) return Promise.resolve(); return K.warte(ms).then(function () { if (a.anim === name) a.anim = 'stehen'; }); };
function bewegen(a, dt) {
  if (!a.weg.length) return;
  const z = a.weg[0], dx = z[0] - a.x, dy = z[1] - a.y, d = Math.hypot(dx, dy);
  const v = a.tempo * (K.schnell ? 8 : 1) * dt / 1000;
  if (Math.abs(dx) > Math.abs(dy) * 0.8) a.ansicht = dx < 0 ? 'l' : 'r'; else if (d > 2) a.ansicht = dy < 0 ? 'b' : 'f';
  if (d <= v) { a.x = z[0]; a.y = z[1]; a.weg.shift(); if (!a.weg.length) { a.anim = 'stehen'; if (a.ansicht === 'b' || a.ansicht === 'f') a.ansicht = dx < 0 ? 'l' : 'r'; const f = a.fertig; a.fertig = null; if (f) f(); } }
  else { a.x += dx / d * v; a.y += dy / d * v * 0.8 + (dy / d * v * 0.2); }
}

// ------------------------------------------------------------ Raum betreten
K.betreten = async function (id, x, y, ansicht, ohneBlende) {
  const r = K.RAEUME[id]; if (!r) throw new Error('Raum fehlt: ' + id);
  if (!ohneBlende && raum) { if (K.UI && K.UI.tusche) await K.UI.tusche(true); else await K.blende(true, 260); }
  Object.keys(AKT).forEach(function (k) { if (k !== 'jubei') delete AKT[k]; });
  raum = r; K.GS.raum = id; K.GS.gesehen[id] = (K.GS.gesehen[id] || 0) + 1; if (K.Leben) K.Leben.betreten();
  if (r.vorbereiten) r.vorbereiten(K.GS);
  const innen = !r.breite && (r.ton === 'innen' || r.ton === 'masuya' || r.ton === 'kamigyo' && id === 'vordach');
  K.schattenLicht = r.licht === 'nacht' ? { dx: 0, len: 0, a: 0.16 } : r.licht === 'regen' ? { dx: 0, len: 0.2, a: 0.2 } : innen ? { dx: 0.3, len: 0.5, a: 0.22 } : id === 'masuyaHof' ? { dx: -1, len: 1.8, a: 0.18 } : { dx: 1, len: 1.4, a: 0.26 };
  malen(); netz = null;
  const sp = akteur('jubei', K.BES.jubei, x, y, ansicht || 'r');
  sp.sichtbar = r.ohneSpieler ? false : true;
  figurenSetzen();
  kamZiel = kamX = K.clamp(x - W / 2, 0, r.breite - W);
  K.Ton && K.Ton.ort(r.ton || null, r.wetter || null);
  K.UI && K.UI.ortsname(r.name, r.ortsteil); K.UI && K.UI.schwebe(null);
  K.GS.pos = [x, y]; K.GS.blick = ansicht || 'r';
  if (!ohneBlende) { if (K.UI && K.UI.tusche) { K.blendeSofort(0); await K.UI.tusche(false); } else await K.blende(false, 300); }
  if (r.betreten) await K.skript(function () { return r.betreten(K.GS); });
  K.autoSichern();
};
function figurenSetzen() {
  const list = raum.figuren ? raum.figuren(K.GS) : [];
  const da = {};
  list.forEach(function (f) {
    da[f.id] = 1;
    const vorh = AKT[f.id];
    if (vorh && vorh._gesetzt) { vorh.sichtbar = true; return; }
    const a = akteur(f.id, K.BES[f.sp || f.id], f.x, f.y, f.ansicht || 'r');
    a.anim = f.anim || 'stehen'; a.leben = f.leben || null; a._gesetzt = true; a.name = f.name || (K.BES[f.sp || f.id] || {}).name;
  });
  Object.keys(AKT).forEach(function (k) { if (k !== 'jubei' && !da[k] && AKT[k]._gesetzt) delete AKT[k]; });
}
K.figurenNeu = function () { Object.keys(AKT).forEach(function (k) { if (k !== 'jubei') AKT[k]._gesetzt = false; }); figurenSetzen(); };
K.figurAuftritt = function (id, sp, x, y, ansicht) { const a = akteur(id, K.BES[sp || id], x, y, ansicht); a._gesetzt = false; a.name = K.BES[sp || id].name; return a; };
K.figurWeg = function (id) { delete AKT[id]; };

// ------------------------------------------------------------ Skripte
let skriptTiefe = 0;
K.inSkript = function () { return skriptTiefe > 0; };
K.skript = async function (fn) {
  skriptTiefe++; K.UI && K.UI.sperren(true);
  try { await fn(); }
  catch (e) { console.error(e); }
  finally { skriptTiefe--; if (!skriptTiefe) { K.UI && K.UI.sperren(false); K.UI && K.UI.aufgabenAktualisieren(); } }
};

// ------------------------------------------------------------ Hotspots
function hsSichtbar(h) { return !h.wenn || h.wenn(K.GS); }
function hsRect(h) {
  if (h.figur) { const a = AKT[h.figur]; if (!a || !a.sichtbar) return null; const hh = 56 * (a.sp.gross || 1) * (a.anim === 'sitzen' ? 0.68 : 1); return [a.x - 9, a.y - hh, 18, hh + 2]; }
  return typeof h.r === 'function' ? h.r(K.GS) : h.r;
}
K.hsRect = hsRect;
K.hotspotsAktiv = function () {
  if (!raum) return [];
  const l = [];
  raum.hotspots.forEach(function (h) { if (hsSichtbar(h) && hsRect(h)) l.push(h); });
  raum.ausgaenge.forEach(function (h) { if (hsSichtbar(h)) { h.ausgang = true; l.push(h); } });
  return l;
};
K.hotspotBei = function (x, y, tol) {
  const l = K.hotspotsAktiv(); let best = null, bd = 1e9;
  for (let i = l.length - 1; i >= 0; i--) {
    const h = l[i], r = hsRect(h); if (!r) continue;
    const dx = Math.max(r[0] - x, 0, x - (r[0] + r[2])), dy = Math.max(r[1] - y, 0, y - (r[1] + r[3])), d = Math.hypot(dx, dy);
    const prio = (h.figur ? -0.5 : 0) + (h.ausgang ? 1 : 0) + (r[2] * r[3] > 9000 ? 1.5 : 0);
    if (d <= (tol || 0) && d + prio < bd) { bd = d + prio; best = h; }
  }
  return best;
};
K.hotspotName = function (h) { return typeof h.name === 'function' ? h.name(K.GS) : h.name; };
K.verben = function (h) {
  if (h.ausgang) return ['geh'];
  const v = [];
  if (h.rede) v.push('rede');
  if (h.nimm && (!h.nimmWenn || h.nimmWenn(K.GS))) v.push('nimm');
  if (h.nah) v.push('nah');
  if (h.benutze) v.push('benutze');
  v.push('schau');
  return v;
};
K.VERB = { schau: 'Ansehen', nimm: 'Nehmen', rede: 'Sprechen', benutze: 'Benutzen', nah: 'Genau untersuchen', geh: 'Hingehen' };

// Zum Hotspot gehen und sich ihm zuwenden
async function hingehen(h) {
  const a = AKT.jubei; let ziel = typeof h.hin === 'function' ? h.hin(K.GS) : h.hin;
  if (!ziel) { const r = hsRect(h); if (h.figur) { const f = AKT[h.figur]; const s = a.x < f.x ? -1 : 1; ziel = [f.x + s * 18, f.y]; } else ziel = [r[0] + r[2] / 2, Math.min(SH - 4, r[1] + r[3] + 4)]; }
  if (!h.nichtHin) await K.geh('jubei', ziel[0], ziel[1]);
  if (h.figur) { K.zuwenden('jubei', h.figur); if (!h.starr) K.zuwenden(h.figur, 'jubei'); }
  else if (h.blick) K.dreh('jubei', h.blick);
  else { const r = hsRect(h); if (r) K.zuwenden('jubei', r[0] + r[2] / 2); }
}
K.handle = function (h, verb, ding) {
  return K.skript(async function () {
    if (h.ausgang) {
      await hingehen(h);
      if (h.geh) { await h.geh(K.GS); return; }
      if (h.nach === 'karte') { await K.UI.karte(); return; }
      const ank = typeof h.ankunft === 'function' ? h.ankunft(K.GS) : h.ankunft;
      await K.betreten(h.nach, ank[0], ank[1], ank[2]);
      return;
    }
    await hingehen(h);
    if (ding) {
      const f = (h.mit && h.mit[ding]) || (h.gib && h.gib[ding]);
      if (f) { await f(K.GS); return; }
      if (h.mitSonst) { await h.mitSonst(ding, K.GS); return; }
      await K.sag('jubei', K.falschBenutzt(ding, h)); return;
    }
    const f = h[verb];
    if (verb === 'schau' && typeof f === 'string') { await K.sag('jubei', f); return; }
    if (typeof f === 'string') { await K.sag('jubei', f); return; }
    if (f) { await f(K.GS); return; }
  });
};
const FALSCH = ['Das passt nicht zusammen.', 'Damit erreiche ich dort nichts.', 'Nein. Das wäre nur Getue.', 'Das gehört woanders hin.'];
K.falschBenutzt = function (ding, h) {
  const d = K.DINGE[ding];
  if (h.figur) return d && d.zeigen ? d.zeigen : 'Ich zeige ' + (h.figur === 'jubei' ? 'mir' : (K.BES[h.figur] ? K.BES[h.figur].name : 'ihr')) + ' ' + (d ? d.akk || d.name : 'das') + ' lieber nicht ohne Grund.';
  return FALSCH[(ding.length + (h.id || '').length) % FALSCH.length];
};
K.kombinieren = function (a, b) {
  return K.skript(async function () {
    const f = K.KOMBIS[a + '+' + b] || K.KOMBIS[b + '+' + a];
    if (f) { await f(K.GS); return; }
    await K.sag('jubei', 'Das eine hat mit dem anderen nichts zu tun.');
  });
};
K.dingAnsehen = function (d) {
  return K.skript(async function () {
    const def = K.DINGE[d]; if (!def) return;
    if (def.ansehen) { await def.ansehen(K.GS); return; }
    if (def.nah) { await K.UI.nahansicht(def.nah); return; }
    await K.sag('jubei', def.text || def.name);
  });
};

// ------------------------------------------------------------ Inventar
K.gib = function (d, still) { if (!K.hat(d)) { K.GS.inv.push(d); if (!still) { K.UI.tuchAktualisieren(d); K.Ton && K.Ton.effekt('nehmen'); } } else K.UI.tuchAktualisieren(); };
K.weg_ = function (d) { const i = K.GS.inv.indexOf(d); if (i >= 0) K.GS.inv.splice(i, 1); K.UI.tuchAktualisieren(); };

// ------------------------------------------------------------ Sprechen (durch die Oberfläche)
K.sag = function (wer, text, opt) { return K.UI.sag(wer, text, opt || {}); };
K.frage = function (opts, wer) { return K.UI.frage(opts.filter(function (o) { return !o.wenn || o.wenn(K.GS); }), wer); };

// ------------------------------------------------------------ Speichern
K.speicherPlatz = function (n) { return 'kyoto.v1.' + n; };
K.zustandText = function () {
  const a = AKT.jubei; if (a) { K.GS.pos = [Math.round(a.x), Math.round(a.y)]; K.GS.blick = a.ansicht; }
  return JSON.stringify(K.GS);
};
K.sichern = function (n, titel) {
  if (!raum) return false;
  const daten = { zeit: Date.now(), akt: K.GS.akt, raum: raum.name, titel: titel || '', spielMs: K.GS.spielMs, gs: JSON.parse(K.zustandText()) };
  return schreib(K.speicherPlatz(n), JSON.stringify(daten));
};
K.autoSichern = function () { if (!K.GS.ende && !K.kein_auto) K.sichern('auto'); };
K.speicherInfo = function (n) { try { return JSON.parse(lies(K.speicherPlatz(n)) || 'null'); } catch (e) { return null; } };
K.laden = async function (n) {
  const d = K.speicherInfo(n); if (!d) return false;
  K.GS = Object.assign(neuesSpiel(), d.gs);
  Object.keys(AKT).forEach(function (k) { delete AKT[k]; });
  raum = null;
  K.UI.tuchAktualisieren(); K.UI.aufgabenAktualisieren();
  await K.betreten(K.GS.raum, K.GS.pos[0], K.GS.pos[1], K.GS.blick, true);
  return true;
};

// ------------------------------------------------------------ Darstellung
let cv, ctx, letzte = 0, zeigenBis = 0;
K.zeigen = function () { zeigenBis = jetzt + 2600; K.UI.zeigenMarken(); };
K.zeigenAktiv = function () { return jetzt < zeigenBis; };
const partikel = [];
K.partikel = partikel;
K.kamera = function () { return kamX; };
K.setKamera = function (x, sofort) { kamZiel = K.clamp(x, 0, raum.breite - W); if (sofort) kamX = kamZiel; };
K.kameraFrei = false;
function zeichnen() {
  ctx.fillStyle = '#0b0a0d'; ctx.fillRect(0, 0, W, SH);
  if (!raum || !hg) return;
  const cx = Math.round(kamX);
  ctx.drawImage(hg, -cx, 0);
  if (raum.hinten) { ctx.save(); ctx.translate(-cx, 0); raum.hinten(ctx, jetzt, K.GS); ctx.restore(); }
  if (K.Leben) { ctx.save(); ctx.translate(-cx, 0); K.Leben.zeichneBoden(ctx, raum); ctx.restore(); }
  if (K.Welt) { ctx.save(); ctx.translate(-cx, 0); K.Welt.zeichneHinten(ctx, jetzt, raum); ctx.restore(); }
  // Ebenen und Akteure nach Fußlinie sortieren
  const l = ebenen.map(function (e) { return { y: e.y, e: e }; });
  Object.keys(AKT).forEach(function (k) { const a = AKT[k]; if (a.sichtbar) l.push({ y: a.y, a: a }); });
  l.sort(function (p, q) { return p.y - q.y; });
  ctx.save(); ctx.translate(-cx, 0);
  l.forEach(function (o) {
    if (o.e) { ctx.drawImage(o.e.c, 0, 0); return; }
    const a = o.a;
    if (a.sonder) { a.sonder(ctx, a, jetzt); return; }
    if (!raum.ohneSchatten) K.figurSchatten(ctx, a.x, a.y, 6 * (a.sp.breite || 1));
    let anim = a.anim, fr = a.fr;
    if (a.redet && (anim === 'stehen' || anim === 'reden')) { anim = 'reden'; }
    if (a.blink && (anim === 'stehen' || anim === 'reden' || anim === 'denken')) anim = anim + '_zu';
    if (a.redet && anim === 'sitzen') { fr = Math.floor(jetzt / 160); }
    K.figurZeichnen(ctx, a.sp, anim, fr, a.ansicht, a.x, a.y, a.alpha, a.hell ? (raum.licht === 'nacht' ? 'laterne' : null) : (raum.figurTon || (raum.licht === 'nacht' ? 'nacht' : raum.licht === 'regen' ? 'regen' : raum.licht === 'abend' ? 'abend' : null)));
  });
  if (vorne) ctx.drawImage(vorne, 0, 0);
  if (raum.vordergrund) raum.vordergrund(ctx, jetzt, K.GS);
  if (K.Leben) K.Leben.zeichneWelt(ctx, jetzt, raum);
  // Partikel (Regen, Laub, Funken)
  for (let i = partikel.length - 1; i >= 0; i--) { const p = partikel[i]; ctx.fillStyle = p.c; ctx.fillRect(Math.round(p.x), Math.round(p.y), p.w || 1, p.h || 1); }
  // Zeigen: alle Stellen markieren
  if (K.zeigenAktiv()) {
    const t = (zeigenBis - jetzt) / 2600;
    ctx.globalAlpha = Math.min(1, t * 3);
    K.hotspotsAktiv().forEach(function (h) {
      const r = hsRect(h); if (!r) return;
      const mx = Math.round(r[0] + r[2] / 2), my = Math.round(h.figur ? r[1] + 10 : r[1] + r[3] / 2);
      const pul = 3 + Math.round((Math.sin(jetzt / 140) + 1) * 1.5);
      ctx.fillStyle = h.ausgang ? '#9fb0c8' : '#f3e29a';
      ctx.fillRect(mx - pul, my, pul * 2 + 1, 1); ctx.fillRect(mx, my - pul, 1, pul * 2 + 1);
      ctx.fillStyle = '#0b0a0d'; ctx.fillRect(mx - 1, my - 1, 3, 3); ctx.fillStyle = h.ausgang ? '#9fb0c8' : '#f3e29a'; ctx.fillRect(mx, my, 1, 1);
    });
    ctx.globalAlpha = 1;
  }
  // Rahmen um das gemeinte Ding
  if (K.markiert) { const r = hsRect(K.markiert); if (r) { ctx.strokeStyle = '#f3e29a'; ctx.lineWidth = 1; ctx.setLineDash([2, 2]); ctx.strokeRect(Math.round(r[0]) + 0.5, Math.round(r[1]) + 0.5, Math.round(r[2]), Math.round(r[3])); ctx.setLineDash([]); } }
  ctx.restore();
  if (K.Welt) K.Welt.zeichneVorne(ctx, jetzt, raum, kamX);
  if (K.Leben) K.Leben.zeichneLicht(ctx, raum);
  if (raum.ueberlagerung) raum.ueberlagerung(ctx, jetzt, K.GS);
  if (blende > 0) { ctx.globalAlpha = blende; ctx.fillStyle = blendeFarbe; ctx.fillRect(0, 0, W, SH); ctx.globalAlpha = 1; }
}
function takt(t) {
  const dt = Math.min(60, t - (letzte || t)); letzte = t; jetzt += dt;
  if (!K.pause) K.GS.spielMs += dt;
  // Zeitgeber
  for (let i = zeitgeber.length - 1; i >= 0; i--) if (jetzt >= zeitgeber[i].t) { const r = zeitgeber[i].r; zeitgeber.splice(i, 1); r(); }
  if (blende !== blendeZiel) { const s = dt * (K._blendeTempo || 0.003); blende = blende < blendeZiel ? Math.min(blendeZiel, blende + s) : Math.max(blendeZiel, blende - s); if (blende === blendeZiel && blendeR) { const r = blendeR; blendeR = null; r(); } }
  if (raum) {
    Object.keys(AKT).forEach(function (k) {
      const a = AKT[k]; bewegen(a, dt);
      a.ft += dt; const dauer = a.anim === 'gehen' ? 105 : a.anim === 'tragen' ? 120 : a.redet ? 150 : 400;
      if (a.ft > dauer) { a.ft = 0; a.fr++; }
      if (a.leben && !a.weg.length && !K.inSkript()) a.leben(a, dt, jetzt);
    });
    if (K.Leben) K.Leben.takt(dt, jetzt, raum);
    const s = AKT.jubei;
    if (s && raum.breite > W && !K.kameraFrei) kamZiel = K.clamp(s.x - W / 2, 0, raum.breite - W);
    kamX += (kamZiel - kamX) * Math.min(1, dt / 220);
    if (Math.abs(kamZiel - kamX) < 0.3) kamX = kamZiel;
    if (raum.takt) raum.takt(dt, jetzt, K.GS);
    // Wetter
    if (raum.wetter === 'regen') regen(dt);
    for (let i = partikel.length - 1; i >= 0; i--) { const p = partikel[i]; p.x += (p.vx || 0) * dt / 1000; p.y += (p.vy || 0) * dt / 1000; p.leben -= dt; if (p.leben <= 0 || p.y > SH + 4) partikel.splice(i, 1); }
  }
  if (K.Kampf && K.Kampf.aktiv) K.Kampf.takt(dt, jetzt); else zeichnen();
  K.UI && K.UI.takt && K.UI.takt(dt, jetzt);
  requestAnimationFrame(takt);
}
function regen(dt) {
  const n = Math.round(dt * 0.35);
  for (let i = 0; i < n; i++) partikel.push({ x: kamX + Math.random() * (W + 40) - 20, y: -4, vx: -40, vy: 330 + Math.random() * 60, h: 4 + Math.floor(Math.random() * 3), c: Math.random() < 0.5 ? '#8d99a6' : '#6b7889', leben: 900 });
}
K.jetzt = function () { return jetzt; };

// ------------------------------------------------------------ Eingabe auf der Szene
function szenePunkt(e) { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * W + kamX, (e.clientY - r.top) / r.height * SH]; }
K.szenePunkt = szenePunkt;
K.bildschirmPunkt = function (x, y) { const r = cv.getBoundingClientRect(); return [r.left + (x - kamX) / W * r.width, r.top + y / SH * r.height]; };
function tippen(e) {
  if (K.inSkript() || K.UI.modal()) return;
  // ein Tipp, der gerade ein Gespräch geschlossen hat, soll nicht durch die Szene laufen
  if (K.UI.gesprZu && performance.now() - K.UI.gesprZu < 350) return;
  const p = szenePunkt(e);
  K.UI.menueZu();
  const tol = e.pointerType === 'touch' ? 9 : 4;
  const h = K.hotspotBei(p[0], p[1], tol);
  if (K.UI.benutzeMit) { const d = K.UI.benutzeMit; K.UI.benutzeMitEnde(); if (h && !h.ausgang) K.handle(h, null, d); else K.skript(function () { return K.sag('jubei', 'Dort ist nichts, wofür ich das gebrauchen könnte.'); }); return; }
  if (h) {
    const v = K.verben(h);
    if (v.length === 1) { K.handle(h, v[0]); return; }
    K.markiert = h; K.UI.menue(h, v, e.clientX, e.clientY);
    return;
  }
  // Boden
  const a = AKT.jubei; if (!a || !a.sichtbar) return;
  K.UI.tippMarke(e.clientX, e.clientY);
  K.geh('jubei', p[0], p[1]);
}
K.init = function () {
  cv = document.getElementById('szene'); ctx = cv.getContext('2d'); ctx.imageSmoothingEnabled = false;
  // Lange drücken (Touch) zeigt alle Stellen; der folgende Tipp löst dann nichts aus
  let langT = null, langStart = null, langAus = false;
  cv.addEventListener('pointerdown', function (e) { if (e.pointerType === 'mouse') return; langAus = false; langStart = [e.clientX, e.clientY]; clearTimeout(langT); langT = setTimeout(function () { if (!K.inSkript() && !K.UI.modal()) { langAus = true; K.zeigen(); } }, 520); });
  cv.addEventListener('pointermove', function (e) { if (langStart && Math.hypot(e.clientX - langStart[0], e.clientY - langStart[1]) > 10) { clearTimeout(langT); langStart = null; } });
  cv.addEventListener('pointerup', function (e) { clearTimeout(langT); langStart = null; if (langAus) { langAus = false; return; } if (e.button && e.button !== 0) return; tippen(e); });
  cv.addEventListener('pointercancel', function () { clearTimeout(langT); langStart = null; });
  cv.addEventListener('pointermove', function (e) { if (e.pointerType !== 'mouse') return; if (K.inSkript() || K.UI.modal()) { K.UI.schwebe(null); cv.classList.remove('ueber', 'tor'); return; } const p = szenePunkt(e); const h = K.hotspotBei(p[0], p[1], 2); K.UI.schwebe(h, e.clientX, e.clientY); cv.classList.toggle('ueber', !!h && !h.ausgang); cv.classList.toggle('tor', !!h && !!h.ausgang); });
  cv.addEventListener('pointerleave', function () { K.UI.schwebe(null); });
  requestAnimationFrame(takt);
};
K.ctx = function () { return ctx; };
K.cv = function () { return cv; };
})(K);
