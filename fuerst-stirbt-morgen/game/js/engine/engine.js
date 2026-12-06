/* engine.js — Spielzustand, Räume, Wegsuche, Kamera, Akteure, Hotspots, Verben, Inventar, Skript-API,
   Nahansichten, Momente, Kampfszenen, Speichern/Laden. Die Oberfläche (DOM) liegt in ui.js. */
(function (FS) {
'use strict';
const F = FS.F, T = FS.T, Img = FS.Img;
const W = 320, SH = 144;
const G = FS.G = {};
const ROOMS = FS.ROOMS = {}, ITEMS = FS.ITEMS = {}, COMBOS = FS.COMBOS = {}, TASKS = FS.TASKS = [], HINTS = FS.HINTS = [], FIGHTS = FS.FIGHTS = {}, ACTS = FS.ACTS = {};
FS.room = function (d) { d.width = d.width || W; d.hotspots = d.hotspots || []; ROOMS[d.id] = d; return d; };
FS.items = function (o) { Object.keys(o).forEach(function (k) { o[k].id = k; ITEMS[k] = o[k]; }); };
FS.combos = function (o) { Object.keys(o).forEach(function (k) { const p = k.split('+').sort().join('+'); COMBOS[p] = o[k]; }); };
FS.tasks = function (l) { l.forEach(function (t) { TASKS.push(t); }); };
FS.hints = function (l) { l.forEach(function (h) { HINTS.push(h); }); };
FS.fight = function (id, d) { d.id = id; FIGHTS[id] = d; };
FS.act = function (n, d) { d.n = n; ACTS[n] = d; };

// ------------------------------------------------------------------ Einstellungen
const SET = FS.SET = { tempo: 1, music: 0.6, sfx: 0.8, intim: 'zeigen', ageOk: false, hotspotNames: true, rede: 'bild' };
function store() { try { return window.localStorage; } catch (e) { return null; } }
function rd(k) { try { const s = store(); return s ? s.getItem(k) : null; } catch (e) { return null; } }
function wr(k, v) { try { const s = store(); if (s) s.setItem(k, v); return true; } catch (e) { return false; } }
FS.rd = rd; FS.wr = wr;
try { Object.assign(SET, JSON.parse(rd('fsm.settings') || '{}')); } catch (e) { }
FS.saveSettings = function () { wr('fsm.settings', JSON.stringify(SET)); FS.audio.setVol(SET.music, SET.sfx); };

// ------------------------------------------------------------------ Spielzustand
function newGame() { return { v: 1, act: 1, room: null, pos: null, flags: {}, inv: [], heart: { kiri: 0, ayame: 0, suzu: 0, kaede: 0 }, night: {}, notes: [], seen: {}, cyc: {}, hintStage: {}, hintsUsed: 0, ms: 0, fightsSeen: {}, rs: {} }; }
let GS = newGame(); FS.GS = GS;
Object.defineProperty(G, 'GS', { get: function () { return GS; } });
function setGS(n) { GS = n; FS.GS = n; }
G.newGame = newGame;

// ------------------------------------------------------------------ Laufzeit
const fb = new Img(W, SH, 0); FS.fb = fb;
let room = null, bg = null, layers = [], dirty = true, camX = 0, gt = 0, lastT = 0;
let busy = 0, mode = 'title';    // title | play | closeup | moment | fight
let showHot = 0, fade = 0, fadeTarget = 0, fadeRes = null, shake = 0, flash = 0;
let moment = null, fight = null, cine = null, closeStack = [];
const timers = [];
const ACT = {}; FS.ACTORS = ACT;
G.state = function () { return { room: room && room.id, busy: busy > 0, mode: mode, camX: camX, fight: fight ? fight.id : null, moment: !!moment, cine: cine ? cine.def.id + ':' + cine.i : null }; };

class Actor {
  constructor(id, o) { this.id = id; this.cast = FS.CAST[o.cast || id]; this.x = o.x || 160; this.y = o.y || 120; this.dir = o.dir || 'R'; this.anim = o.anim || 'stand'; this.t = 0; this.path = null; this.walkPh = 0; this.visible = o.visible !== false; this.res = null; this.gest = null; this.pose = o.pose || null; this.talking = false; this.scaleMul = o.scale || 1; this.lut = o.lut || null; this.flip = 0; this.zOff = o.z || 0; this.silhouette = false; }
}
FS.Actor = Actor;
const ren = new Actor('ren', { cast: 'ren' }); ACT.ren = ren;

function S() { if (!room) return {}; if (!GS.rs[room.id]) GS.rs[room.id] = room.init ? room.init(GS) : {}; return GS.rs[room.id]; }
G.S = S;

// ------------------------------------------------------------------ Wegsuche (4-px-Raster, A*)
const CELL = 4; let NW = 0, NH = Math.ceil(SH / CELL), grid = null, gridDirty = true;
function walkable(x, y) {
  if (!room || !room.walk) return false; if (x < 0 || y < 0 || x >= room.width || y >= SH) return false;
  let ok = false; const polys = typeof room.walk === 'function' ? room.walk(S(), GS) : room.walk;
  for (let i = 0; i < polys.length; i++) if (inPoly(x, y, polys[i])) { ok = true; break; }
  if (ok && room.blocked) { const bl = room.blocked(S(), GS); for (let i = 0; i < bl.length; i++) { const r = bl[i]; if (x >= r[0] && x < r[0] + r[2] && y >= r[1] && y < r[1] + r[3]) return false; } }
  return ok;
}
function inPoly(x, y, pts) { let c = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const a = pts[i], b = pts[j]; if (((a[1] > y) !== (b[1] > y)) && (x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0])) c = !c; } return c; }
FS.inPoly = inPoly;
function buildGrid() { NW = Math.ceil(room.width / CELL); grid = new Uint8Array(NW * NH); for (let j = 0; j < NH; j++) for (let i = 0; i < NW; i++) grid[j * NW + i] = walkable(i * CELL + CELL / 2, j * CELL + CELL / 2) ? 1 : 0; gridDirty = false; }
function cellOk(i, j) { return i >= 0 && j >= 0 && i < NW && j < NH && grid[j * NW + i] === 1; }
function nearestCell(x, y) { let best = null, bd = 1e9; const ci = Math.floor(x / CELL), cj = Math.floor(y / CELL); for (let j = 0; j < NH; j++) for (let i = 0; i < NW; i++) if (grid[j * NW + i]) { const d = (i - ci) * (i - ci) + (j - cj) * (j - cj) * 1.5; if (d < bd) { bd = d; best = [i, j]; } } return best; }
function los(a, b) { const d = Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])) * 2; for (let k = 0; k <= d; k++) { const t = d ? k / d : 0; if (!cellOk(Math.floor((a[0] + (b[0] - a[0]) * t) / CELL), Math.floor((a[1] + (b[1] - a[1]) * t) / CELL))) return false; } return true; }
function findPath(sx, sy, tx, ty) {
  if (gridDirty) buildGrid();
  let s = [Math.floor(sx / CELL), Math.floor(sy / CELL)]; if (!cellOk(s[0], s[1])) s = nearestCell(sx, sy) || s;
  let t = [Math.floor(tx / CELL), Math.floor(ty / CELL)], exact = true; if (!cellOk(t[0], t[1])) { t = nearestCell(tx, ty); exact = false; if (!t) return null; }
  const key = function (i, j) { return j * NW + i; }, g = new Float32Array(NW * NH).fill(1e9), from = new Int32Array(NW * NH).fill(-1), closed = new Uint8Array(NW * NH);
  const open = [[0, s[0], s[1]]]; g[key(s[0], s[1])] = 0; let found = false, guard = 0;
  while (open.length && guard++ < 20000) {
    let bi = 0; for (let i = 1; i < open.length; i++) if (open[i][0] < open[bi][0]) bi = i; const cur = open.splice(bi, 1)[0], ci = cur[1], cj = cur[2], ck = key(ci, cj);
    if (closed[ck]) continue; closed[ck] = 1; if (ci === t[0] && cj === t[1]) { found = true; break; }
    for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) { if (!di && !dj) continue; const ni = ci + di, nj = cj + dj; if (!cellOk(ni, nj)) continue; if (di && dj && (!cellOk(ci + di, cj) || !cellOk(ci, cj + dj))) continue; const nk = key(ni, nj), ng = g[ck] + (di && dj ? 1.414 : 1); if (ng < g[nk]) { g[nk] = ng; from[nk] = ck; open.push([ng + Math.hypot(t[0] - ni, t[1] - nj), ni, nj]); } }
  }
  if (!found) return null;
  const cells = []; let k = key(t[0], t[1]); while (k >= 0) { cells.unshift([(k % NW) * CELL + CELL / 2, Math.floor(k / NW) * CELL + CELL / 2]); k = from[k]; }
  if (exact) cells[cells.length - 1] = [tx, ty]; cells[0] = [sx, sy];
  const out = [cells[0]]; let a = 0; while (a < cells.length - 1) { let b = cells.length - 1; while (b > a + 1 && !los(cells[a], cells[b])) b--; out.push(cells[b]); a = b; }
  return out.slice(1);
}
G.nearestWalk = function (x, y) { if (gridDirty) buildGrid(); if (walkable(x, y)) return [x, y]; const c = nearestCell(x, y); return c ? [c[0] * CELL + 2, c[1] * CELL + 2] : [x, y]; };

// ------------------------------------------------------------------ Zeit, Blenden
function wait(ms) { return new Promise(function (r) { timers.push({ t: gt + ms, r: r }); }); }
G.wait = wait;
function tickTimers() { for (let i = timers.length - 1; i >= 0; i--) if (gt >= timers[i].t) { const r = timers[i].r; timers.splice(i, 1); r(); } }
function fadeTo(v, ms) { return new Promise(function (r) { fadeTarget = v; fadeRes = { r: r, from: fade, t0: gt, ms: ms || 400 }; }); }

// ------------------------------------------------------------------ Akteure
function scaleAt(y) { return room && room.scale ? room.scale(y) : 1; }
// 2.6: Figurenhöhe in ganzen Pixeln – die Tiefenskalierung ändert sie in Stufen statt jedes Bild um Bruchteile (Flimmern)
function actorH(a) { return Math.max(8, Math.round(a.cast.H * scaleAt(a.y) * (a.scaleMul || 1))); }
function walkActor(a, x, y, run) {
  return new Promise(function (res) {
    if (a.res) { const r = a.res; a.res = null; r(false); }
    const p = findPath(a.x, a.y, x, y);
    if (!p || !p.length) { res(Math.hypot(a.x - x, a.y - y) < 4); return; }
    a.path = p; a.run = !!run; a.anim = run ? 'run' : 'walk'; a.res = res; a.gest = null; if (a.pose && a.pose._auto) a.pose = null;
  });
}
function faceActor(a, d) {
  if (a.dir === d) return Promise.resolve();
  if ((a.dir === 'L' && d === 'R') || (a.dir === 'R' && d === 'L')) { a.dir = 'F'; return wait(90).then(function () { a.dir = d; }); }
  a.dir = d; return wait(60);
}
function gesture(a, name, ms) { const fn = FS.GESTURES[name]; if (!fn) return Promise.resolve(); return new Promise(function (res) { a.gest = { fn: fn, t0: gt, ms: ms || 1400, res: res }; }); }
function poseHold(a, name, ms) { a.pose = typeof name === 'string' ? FS.POSES[name] : name; return ms ? wait(ms).then(function () { a.pose = null; }) : Promise.resolve(); }
function updActor(a, dt) {
  a.t += dt;
  if (a.path) {
    // 2.6: ruhigeres Tempo (vorher ×1,3), und die Schrittphase läuft über die zurückgelegte Strecke (FS.gaitMove)
    const Hs = actorH(a), sp = (a.cast.speed || 44) * (a.run ? 2 : 1) * (Hs / a.cast.H) * (dt / 1000) * 0.95;
    let left = sp; const x0 = a.x, y0 = a.y;
    while (left > 0 && a.path.length) {
      const tg = a.path[0], dx = tg[0] - a.x, dy = tg[1] - a.y, d = Math.hypot(dx, dy * 1.6);
      if (Math.abs(dx) > 0.5) a.dir = dx > 0 ? 'R' : 'L'; else if (Math.abs(dy) > 2 && Math.abs(dx) < 1) a.dir = dy > 0 ? 'F' : 'B';
      if (d <= left) { a.x = tg[0]; a.y = tg[1]; a.path.shift(); left -= d; } else { a.x += dx / d * left; a.y += dy / d * left; left = 0; }
    }
    a.walkPh += (sp - left) / (Hs * 0.16);
    if (!a.run && FS.gaitMove(a, a.x - x0, a.y - y0, sp - left, actorH(a), dt) && a.id === 'ren') FS.audio.sfx('schritt', room && room.floor);
    if (a.run && a.id === 'ren' && Math.floor(a.walkPh / Math.PI) !== Math.floor((a.walkPh - (sp - left) / (Hs * 0.16)) / Math.PI)) FS.audio.sfx('schritt', room && room.floor);
    if (!a.path.length) { a.path = null; a.anim = 'stand'; if (a.dir === 'F' || a.dir === 'B') a.dir = a.lastSide || 'R'; FS.gaitStop(a, actorH(a)); const r = a.res; a.res = null; if (r) r(true); }
    if (a.dir === 'L' || a.dir === 'R') a.lastSide = a.dir;
  } else if (a.gait) FS.gaitTick(a, dt, actorH(a));
  if (a.gest && gt - a.gest.t0 > a.gest.ms) { const r = a.gest.res; a.gest = null; if (r) r(); }
  // persönliche Geste im Leerlauf: man erkennt die Figur auch ohne Porträt
  if (a.id !== 'ren' && !a.path && !a.pose && !a.gest && !a.talking && !a.silhouette && a.cast.gesture && mode === 'play') {
    a.idleT = (a.idleT || (4000 + (a.cast.H * 131) % 5000)) - dt;
    if (a.idleT <= 0) { a.idleT = 7000 + Math.random() * 7000; gesture(a, a.cast.gesture, 1500); }
  }
}
function poseOf(a) { const p = poseOf0(a); return a.gait && !a.run ? FS.gaitApply(a, p, actorH(a), a.dir === 'F' || a.dir === 'B' ? a.dir : 'S') : p; }
function poseOf0(a) {
  if (a.gest) { const g = a.gest.fn((gt - a.gest.t0) / a.gest.ms); if (a.pose && a.pose.sit && a.gest.keepSit !== false) return Object.assign({}, g, { sit: a.pose.sit, lF: a.pose.lF, lB: a.pose.lB, lean: Math.max(g.lean || 0, a.pose.lean || 0) }); return g; }   // Sitzende gestikulieren im Sitzen
  if (a.pose) { const p = Object.assign({}, a.pose); if (a.talking) p.talk = 1; return p; }
  if (a.path) return FS.animPose(a.cast, a.anim, a.t / 1000, a);
  if (a.talking) return FS.animPose(a.cast, 'talk', a.t / 1000, a);
  return FS.animPose(a.cast, a.idleAnim || 'stand', a.t / 1000, a);
}
function drawCat(dst, a, sx) {
  const x = Math.round(sx), y = Math.round(a.y), m = a.dir === 'L' ? -1 : 1, look = a.catLook || (GS.flags['p4.katzeWeg'] ? 'away' : 'me');
  const C = [F.k2, F.g1, F.g2]; dst.ellipse(x, y - 4, 6, 3, C[1]); dst.rect(x - 5 * m - (m < 0 ? 1 : 0), y - 3, 2, 3, C[0]); dst.rect(x + 3 * m - (m < 0 ? 1 : 0), y - 3, 2, 3, C[0]);
  dst.ellipse(x + 6 * m, y - 7, 3, 3, C[1]); dst.px(x + 5 * m, y - 10, C[1]); dst.px(x + 7 * m, y - 10, C[1]);
  dst.line(x - 6 * m, y - 5, x - 9 * m, y - 9 - Math.round(Math.sin(gt / 300) * 2), C[1]);
  if (look !== 'away') { dst.px(x + 6 * m + (m > 0 ? 1 : -1), y - 8, F.y4); dst.px(x + 6 * m, y - 8, F.y4); }
}
// Figurenlicht (2.4): Der Raum nennt seine Lichtquelle. Die zugewandte Kontur bekommt eine helle Kante, die abgewandte Seite
// rutscht eine Stufe ab, die Füße stehen im Dunkel des Bodens; wer in einer Lichtbahn steht, wird darin heller. Kein Filter
// über das Bild – nur die Figur reagiert auf das Licht, das im Raum gemalt ist.
function litFigure(img, a, sc) {
  const L = room.light, w = img.w, h = img.h, d = img.d, T = FS.T, src = img.clone().d;
  let side = L.x < a.x ? -1 : 1; if (a.dir === 'L') side = -side;   // Bild wird beim Zeichnen gespiegelt
  const k = L.k === undefined ? 1 : L.k, sh = L.shaft ? L.shaft(a.x, a.y) : 0, bright = sh > 0.6 ? 1 : 0;
  let top = h, bot = 0; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (src[y * w + x] !== T) { if (y < top) top = y; bot = y; }
  const span = Math.max(1, bot - top);
  for (let y = top; y <= bot; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x, c = src[i]; if (c === T || c === FS.F.k1) continue;
    const toL = x + side >= 0 && x + side < w ? src[i + side] : T, away = x - side >= 0 && x - side < w ? src[i - side] : T, away2 = x - 2 * side >= 0 && x - 2 * side < w ? src[i - 2 * side] : T;
    let n = bright;
    if (toL === T || toL === FS.F.k1) n += k > 0.6 ? 2 : 1; else if (away === T || away === FS.F.k1 || away2 === T) n -= 1;
    const fy = (y - top) / span; if (fy > 0.86 && FS.bayer(x, y) < (fy - 0.86) * 6) n -= 1;
    if (n) d[i] = FS.step(c, n);
  }
}
function drawActor(dst, a, kx) {
  if (!a.visible) return;
  if (a.cast.isCat) return drawCat(dst, a, a.x - kx);
  const sc = actorH(a) / a.cast.H, view = (a.dir === 'F' || a.dir === 'B') ? a.dir : 'S';
  const pose = poseOf(a);
  const r = FS.drawFigure(a.cast, pose, view === 'S' ? 'R' : view, sc, a.t / 1000);
  let lut = a.lut || (room && room.figLut ? room.figLut(a.x, a.y, S(), GS) : null);
  if (typeof lut === 'number') lut = FS.stepLut(lut);
  if (a.silhouette) lut = a.silhouette;
  if (room && room.light && !a.silhouette) litFigure(r.img, a, sc);
  const bx = Math.round(a.x - kx - (a.dir === 'L' ? r.img.w - r.ox : r.ox)), by = Math.round(a.y - r.oy);
  dst.blit(r.img, bx, by, a.dir === 'L', lut, a.clip || null);
  a.lastFig = { img: r.img, x: bx + kx, y: by, flip: a.dir === 'L' };   // für Prüfwerkzeuge: zuletzt gezeichnetes Figurenbild in Weltkoordinaten
  a.lastH = a.cast.H * sc * (pose.sit ? 0.7 : 1);
}

// ------------------------------------------------------------------ Räume betreten
function placeNpcs() {
  Object.keys(ACT).forEach(function (k) { if (k !== 'ren') delete ACT[k]; });
  if (!room.npcs) return; const l = room.npcs(S(), GS) || [];
  l.forEach(function (n) { const a = new Actor(n.id, n); a.idleAnim = n.idle || null; a.pose = n.pose ? (typeof n.pose === 'string' ? FS.POSES[n.pose] : n.pose) : null; a.hot = n.hot !== false; a.name = n.name; ACT[n.key || n.id] = a; });
}
G.refresh = function () { dirty = true; gridDirty = true; const keep = {}; Object.keys(ACT).forEach(function (k) { if (k !== 'ren') keep[k] = ACT[k]; }); placeNpcs(); Object.keys(ACT).forEach(function (k) { if (k !== 'ren' && keep[k] && keep[k].x !== undefined) { const o = keep[k], n = ACT[k]; if (n.cast === o.cast && !n.fixed) { n.x = o.x; n.y = o.y; n.dir = o.dir; n.t = o.t; } } }); };
function loadRoom(id, entry) {
  room = ROOMS[id]; if (!room) throw new Error('Raum fehlt: ' + id); GS.room = id; S();
  dirty = true; gridDirty = true;
  const e = (entry && room.entries && room.entries[entry]) || (Array.isArray(entry) ? entry : null) || room.start || [160, 120, 'R'];
  ren.x = e[0]; ren.y = e[1]; ren.dir = e[2] || 'R'; ren.path = null; ren.gait = null; ren.anim = 'stand'; ren.visible = !room.noRen; ren.pose = null; ren.gest = null; ren.lut = null; ren.silhouette = false;
  placeNpcs(); camSet();
  FS.audio.music(typeof room.music === 'function' ? room.music(S(), GS) : room.music); FS.audio.ambience(typeof room.amb === 'function' ? room.amb(S(), GS) : room.amb);
  if (FS.WORLD) FS.WORLD.setRoom(id, GS);
  if (FS.audio.scape) { const dd = FS.DISTRICT ? FS.DISTRICT(id, GS) : null; FS.audio.scape(dd ? dd.scape : []); }
  if (FS.UI) FS.UI.roomName(typeof room.name === 'function' ? room.name(S(), GS) : room.name, id);
}
async function gotoRoom(id, entry, opt) {
  opt = opt || {};
  busy++; API._band = null; if (FS.UI && FS.UI.bandEnd) FS.UI.bandEnd();   // 2.4: Gesprächsband endet mit dem Raum
  try {
    if (!opt.noFade) await fadeTo(1, 300);
    if (room && room.leave) await room.leave(API);
    loadRoom(id, entry);
    if (!opt.noFade) await fadeTo(0, 300);
    if (!opt.noSave && !room.noSave) autosave();
    if (room.enter) await room.enter(API, entry);
  } catch (e) { report(e); } finally { busy = Math.max(0, busy - 1); }
}
G.gotoRoom = gotoRoom;
// Nur für Prüfbilder: Raum zeigen, ohne sein Eintrittsskript auszuführen (Ren an x/y, Kamera optional)
G.peekRoom = function (id, x, y, cx) { loadRoom(id, x != null ? [x, y, 'R'] : null); if (cx != null) { camX = cx; } fade = 0; busy = 0; mode = 'play'; };
function camSet() { camX = room.camX !== undefined ? room.camX : Math.max(0, Math.min(room.width - W, Math.round(ren.x - 160))); }
function camUpd(dt) { if (room.camX !== undefined || camLock !== null) { if (camLock !== null) camX += (camLock - camX) * Math.min(1, dt / 250); return; } const tgt = Math.max(0, Math.min(room.width - W, ren.x - 160)); camX += (tgt - camX) * Math.min(1, dt / 220); if (Math.abs(tgt - camX) < 0.5) camX = tgt; }
let camLock = null;

// ------------------------------------------------------------------ Zeichnen
function drawFrame() {
  if (cine) { FS.CINE.render(fb, cine, lastDt); if (cine && cine.shake) shake = Math.max(shake, 40); return; }
  if (mode === 'title') { if (FS.drawTitle) FS.drawTitle(fb, gt / 1000); return; }
  if (fight) { drawFight(); return; }
  if (moment) { fb.d.fill(F.k0); moment.draw(fb, (gt - moment.t0) / 1000, moment); return; }
  if (!room) { fb.d.fill(0); return; }
  if (dirty) { bg = room.paint(S(), GS); if (FS.WORLD && FS.WORLD.dress) bg = FS.WORLD.dress(bg, room.id, S(), GS); layers = room.layers ? room.layers(S(), GS) : []; dirty = false; }
  const kx = Math.round(camX);
  fb.copyFrom(bg, kx, 0);
  const v = { t: gt / 1000, kx: kx, S: S(), G: GS };
  if (room.anim) room.anim(fb, v);
  if (FS.WORLD && FS.WORLD.back) FS.WORLD.back(fb, v, room.id, GS);
  const list = [];
  Object.keys(ACT).forEach(function (k) { const a = ACT[k]; if (a.visible) list.push({ y: a.y + (a.zOff || 0), a: a }); });
  layers.forEach(function (l) { list.push({ y: l.y, l: l }); });
  list.sort(function (p, q) { return p.y - q.y; });
  list.forEach(function (e) { if (e.a) drawActor(fb, e.a, kx); else if (e.l.img) fb.blit(e.l.img, (e.l.x || 0) - kx, e.l.oy || 0); else if (e.l.draw) e.l.draw(fb, v); });
  if (room.front) room.front(fb, v);
  if (FS.WORLD && !room.noWorld) { FS.WORLD.front(fb, v); FS.WORLD.over(fb, v, room.id); }
  if (showHot > 0) drawHotMarks(kx);
}
function drawHotMarks(kx) {
  hotspotsNow().forEach(function (h) { const r = hsRect(h); if (!r) return; const cx = Math.round(r[0] + r[2] / 2 - kx), cy = Math.round(r[1] + r[3] / 2); const pul = (Math.sin(gt / 150) + 1) / 2; fb.ellipse(cx, cy, 3, 3, h.exit ? F.t6 : F.y4); fb.px(cx, cy, F.l1); if (pul > 0.5) fb.ring(cx + 0.5, cy + 0.5, 5, 5, h.exit ? F.t5 : F.y3); });
}
function postFx(out) {
  // Blende, Blitz, Wackeln werden auf den RGBA-Puffer angewendet
  if (flash > 0) { const k = Math.min(1, flash / 120); for (let i = 0; i < out.length; i += 4) { out[i] = out[i] + (255 - out[i]) * k; out[i + 1] = out[i + 1] + (255 - out[i + 1]) * k; out[i + 2] = out[i + 2] + (255 - out[i + 2]) * k; } }
  if (fade > 0) { const k = 1 - fade; for (let y = 0; y < SH; y++) for (let x = 0; x < W; x++) { const i = (y * W + x) * 4; const q = FS.bayer(x, y) < fade ? 0 : 1; const m = k * 0.6 + q * 0.4 * k; out[i] *= m; out[i + 1] *= m; out[i + 2] *= m; } }
}

// ------------------------------------------------------------------ Hotspots
function hotspotsNow() {
  if (!room) return [];
  const out = [];
  room.hotspots.forEach(function (h) { if (h.when && !h.when(S(), GS)) return; out.push(h); });
  Object.keys(ACT).forEach(function (k) {
    if (k === 'ren') return; const a = ACT[k]; if (!a.visible || a.hot === false) return;
    if (out.some(function (h) { return h.npc === k; })) return;
    const def = room.talk && room.talk[k]; if (!def) return;
    out.push(Object.assign({ id: k, npc: k }, def));
  });
  return out;
}
G.hotspots = hotspotsNow;
// Wer wirft einen Kontaktschatten? (sichtbare Figuren in Bildschirmkoordinaten)
function casters() { const out = [], kx = Math.round(camX); Object.keys(ACT).forEach(function (k) { const a = ACT[k]; if (!a.visible || a.silhouette || !a.cast) return; if (a.cast.isCat) { out.push({ x: a.x - kx, y: a.y, w: 9, cat: true }); return; } const sc = scaleAt(a.y) * (a.scaleMul || 1); out.push({ x: a.x - kx, y: a.y, w: a.cast.H * sc * 0.3 }); }); return out; }
function hsRect(h) {
  if (h.npc && ACT[h.npc]) { const a = ACT[h.npc]; if (!a.visible) return null; const hh = (a.lastH || a.cast.H * scaleAt(a.y)), w = Math.max(14, hh * 0.32); if (a.cast.isCat) return [a.x - 10, a.y - 13, 20, 14]; return [a.x - w / 2, a.y - hh, w, hh]; }
  return typeof h.r === 'function' ? h.r(S(), GS) : h.r;
}
G.hsRect = hsRect;
function hsName(h) { if (h.npc && ACT[h.npc] && !h.name) return ACT[h.npc].name || ACT[h.npc].cast.name; return typeof h.name === 'function' ? h.name(S(), GS) : h.name; }
G.hsName = hsName;
function hitHotspots(x, y) {
  const hs = hotspotsNow(), inside = [], near = [];
  hs.forEach(function (h) { const r = hsRect(h); if (!r) return; const pad = 5; if (x >= r[0] && x < r[0] + r[2] && y >= r[1] && y < r[1] + r[3]) inside.push(h); else if (x >= r[0] - pad && x < r[0] + r[2] + pad && y >= r[1] - pad && y < r[1] + r[3] + pad) near.push(h); });
  const area = function (h) { const r = hsRect(h); return r[2] * r[3] / (h.npc ? 3 : 1) - (h.prio || 0) * 100000; };
  if (inside.length) { inside.sort(function (a, b) { return area(a) - area(b); }); const out = [inside[0]]; inside.slice(1).forEach(function (h) { if (Math.abs(area(h) - area(inside[0])) < area(inside[0]) * 0.6 && !h.bg) out.push(h); }); return out.slice(0, 4); }
  return near.filter(function (h) { return !h.bg; }).slice(0, 4);
}
G.hitHotspots = hitHotspots;
const VERB = { geh: 'Gehen', schau: 'Ansehen', nimm: 'Nehmen', rede: 'Reden', benutze: 'Benutzen', oeffne: 'Öffnen', schiebe: 'Schieben', ziehe: 'Ziehen', sitz: 'Setzen' };
FS.VERB = VERB;
function verbsFor(h) {
  const v = []; if (h.exit) v.push('geh');
  v.push('schau'); ['rede', 'nimm', 'benutze', 'oeffne', 'schiebe', 'ziehe', 'sitz'].forEach(function (k) { if (h[k] !== undefined && (typeof h[k] !== 'function' || !h[k + 'When'] || h[k + 'When'](S(), GS))) v.push(k); });
  if (h.npc && v.indexOf('rede') < 0 && h.rede !== false) v.push('rede');
  return v;
}
G.verbsFor = verbsFor;
const DEF = {
  schau: ['Nichts, was mir weiterhilft.', 'Ich sehe es mir an. Es sieht zurück, unbeeindruckt.', 'Drei Jahre Theater haben mich gelehrt: Nicht alles auf der Bühne ist Requisit.'],
  nimm: ['Das lasse ich, wo es ist.', 'Ein Rōnin mit vollen Taschen ist ein Dieb mit Schwert.', 'Wozu? Mir fällt kein zweiter Schritt ein.'],
  benutze: ['Ich wüsste nicht, wie.', 'So nicht.', 'Das bringt nichts.'],
  oeffne: ['Da ist nichts zu öffnen.'], schiebe: ['Es bewegt sich nicht.'], ziehe: ['Es bewegt sich nicht.'], sitz: ['Hier sitze ich nicht.'],
  rede: ['Keine Antwort. Wenigstens widerspricht es nicht.'],
  mit: ['%a an %b? Nein.', 'Das passt nicht zusammen.', '%a und %b haben sich nichts zu sagen.', 'Ich probiere es im Kopf durch. Es scheitert schon dort.'],
  gib: ['%b will %a nicht.', 'Das wäre ein seltsames Geschenk.']
};
FS.DEF = DEF;
function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
function itemName(id) { const it = ITEMS[id]; return it ? (typeof it.name === 'function' ? it.name(GS) : it.name) : id; }
G.itemName = itemName;

async function approach(h) {
  if (room.noRen || mode === 'closeup') return true;
  if (h.npc && ACT[h.npc]) {
    const a = ACT[h.npc], side = ren.x < a.x ? -1 : 1, d = h.dist || Math.max(16, a.cast.H * scaleAt(a.y) * 0.38);
    const tgt = h.st ? h.st : G.nearestWalk(a.x + side * d, a.y + (h.dy || 0));   // h.st: eigener Standplatz (neben dem Pult statt davor)
    const ok = await walkActor(ren, tgt[0], tgt[1]); if (!ok && Math.hypot(ren.x - tgt[0], ren.y - tgt[1]) > 12) return false;
    await faceActor(ren, ren.x < a.x ? 'R' : 'L'); if (!h.noTurn && !a.pose && !a.gest) await faceActor(a, a.x < ren.x ? 'R' : 'L'); return true;
  }
  const st = typeof h.st === 'function' ? h.st(S(), GS) : h.st;
  if (st) { const ok = await walkActor(ren, st[0], st[1]); if (!ok && Math.hypot(ren.x - st[0], ren.y - st[1]) > 10) return false; if (st[2]) await faceActor(ren, st[2]); }
  return true;
}
async function runHandler(val, ctx) {
  if (val === undefined || val === null) return;
  if (typeof val === 'string') return API.sag(val);
  if (Array.isArray(val)) { const k = (room ? room.id : '') + ':' + ctx.key; const i = GS.cyc[k] || 0; GS.cyc[k] = i + 1; return runHandler(val[Math.min(i, val.length - 1)], ctx); }
  if (typeof val === 'function') return val(API, ctx);
}
// Untersuchen sieht man in der Welt: Steht Ren vor einem Ding auf Tisch- oder Bodenhöhe, beugt er sich kurz darüber.
// Läuft nebenher und hält nichts auf; wer selbst eine Pose setzt oder Ren gehen lässt, löst sie ab.
function lookPose(h) {
  if (room.noRen || mode !== 'play' || h.npc || h.exit || !ren.visible || ren.pose || ren.gest || ren.path) return;
  const r = hsRect(h); if (!r) return;
  const hs = ren.cast.H * scaleAt(ren.y), cy = r[1] + r[3] / 2;
  if (Math.abs(r[0] + r[2] / 2 - ren.x) > hs * 1.6) return;
  const n = cy > ren.y - hs * 0.35 ? 'crouch' : (cy > ren.y - hs * 0.78 ? 'peek' : null); if (!n) return;
  const P = Object.assign({}, FS.POSES[n], { _auto: true }); ren.pose = P;
  setTimeout(function () { if (ren.pose === P) ren.pose = null; }, 1300);
}
async function doVerb(v, h, item) {
  if (busy) return; busy++;
  try {
    if (v === 'geh' && h.exit) { await takeExit(h); return; }
    if (!(await approach(h))) return;
    if (v === 'schau' && !item) lookPose(h);
    if (h.npc && ACT[h.npc]) { API._talkTo = h.npc; if (v === 'rede' || item) API._band = h.npc; }   // Gesprächsband nur für Reden und Zeigen, nicht fürs Ansehen
    const ctx = { key: h.id + ':' + v + (item ? ':' + item : ''), h: h, item: item };
    if (item) {
      const it = ITEMS[item], hw = h.with && h.with[item];
      if (hw !== undefined) await runHandler(hw, ctx);
      else if (it && it.on && it.on[h.id] !== undefined) await runHandler(it.on[h.id], ctx);
      else if (h.wrong) await runHandler(h.wrong, ctx);
      else if (it && it.fail) await runHandler(it.fail, ctx);
      else { FS.audio.sfx('fehl'); await API.sag(pick(DEF.mit).replace('%a', itemName(item)).replace('%b', hsName(h))); }
    } else {
      const val = h[v];
      if (val !== undefined && val !== false) await runHandler(val, ctx);
      else if (v === 'rede' && h.npc) await API.sag('Ich habe gerade nichts zu sagen.');
      else await API.sag(pick(DEF[v] || DEF.benutze));
    }
    if (room && room.check && mode !== 'title') await room.check(API);
    if (room && FS.afterAction && mode !== 'title') await FS.afterAction(API);
  } catch (e) { report(e); } finally { busy = Math.max(0, busy - 1); API._talkTo = null; API._band = null; if (FS.UI) { FS.UI.renderInv(); FS.UI.bandEnd && FS.UI.bandEnd(); } }
}
G.doVerb = doVerb;
async function takeExit(h) {
  const e = typeof h.exit === 'function' ? h.exit(S(), GS) : h.exit; if (!e) return;
  if (h.canLeave) { const ok = await h.canLeave(API); if (!ok) return; }
  const st = typeof h.st === 'function' ? h.st(S(), GS) : h.st; if (st && !room.noRen) { const ok = await walkActor(ren, st[0], st[1]); if (!ok) return; }
  busy = Math.max(0, busy - 1); try { await gotoRoom(e.to, e.entry); } finally { busy++; }
}
async function combine(a, b) {
  if (busy) return; busy++;
  let ok = false;
  try { const k = [a, b].sort().join('+'); if (COMBOS[k]) { ok = typeof COMBOS[k] === 'function'; await runHandler(COMBOS[k], { key: 'combo:' + k }); } else { FS.audio.sfx('fehl'); const fa = ITEMS[a] && ITEMS[a].failWith && ITEMS[a].failWith[b]; await API.sag(fa || pick(DEF.mit).replace('%a', itemName(a)).replace('%b', itemName(b))); } if (room && FS.afterAction && mode !== 'title') await FS.afterAction(API); }
  catch (e) { report(e); } finally { busy = Math.max(0, busy - 1); FS.UI.renderInv(); }
  return ok;
}
G.combine = combine;
G.canCombine = function (a, b) { return !!(COMBOS[[a, b].sort().join('+')] || (ITEMS[a] && ITEMS[a].failWith && ITEMS[a].failWith[b]) || (ITEMS[b] && ITEMS[b].failWith && ITEMS[b].failWith[a])); };   // 2.4: sonst wechselt das Antippen
async function lookItem(id) { if (busy) return; busy++; try { const it = ITEMS[id]; await runHandler(typeof it.look === 'function' ? it.look : (it.look || 'Nichts Besonderes.'), { key: 'look:' + id }); } catch (e) { report(e); } finally { busy = Math.max(0, busy - 1); } }
async function useItemAlone(id) { if (busy) return; busy++; try { const it = ITEMS[id]; if (it.use) await runHandler(it.use, { key: 'use:' + id }); else await API.sag(it.useText || 'Allein bringt das nichts. Ich brauche etwas, woran ich es benutze.'); if (room && room.check && mode !== 'title') await room.check(API); if (room && FS.afterAction && mode !== 'title') await FS.afterAction(API); } catch (e) { report(e); } finally { busy = Math.max(0, busy - 1); FS.UI.renderInv(); } }
G.lookItem = lookItem; G.useItemAlone = useItemAlone;

// ------------------------------------------------------------------ Eingabe (von ui.js aufgerufen)
G.tapWorld = function (rx, ry, sx, sy) {
  if (mode === 'title') return;
  if (busy) { FS.UI.skipSpeech(); return; }
  const x = rx + (room && room.noRen ? 0 : 0), hs = hitHotspots(x, ry);
  const held = FS.UI.heldItem();
  // Gegenstand in der Hand: ein Ziel antippen benutzt ihn; ein Tipp auf freien Boden geht dorthin und behält ihn in der Hand.
  // Scheitert der Versuch (keine Handlung, nur ein Satz), liegt er danach wieder in der Hand – das nächste Ziel ist ein Tipp.
  if (held) {
    if (!hs.length) { if (!room.noRen) { const t = G.nearestWalk(x, ry); walkActor(ren, t[0], t[1]); } return; }
    const go = function (h) { useHeld(h, held); };
    if (hs.length > 1) FS.UI.whichMenu(sx, sy, hs, go); else go(hs[0]);
    return;
  }
  if (!hs.length) { if (room.noRen) return; const t = G.nearestWalk(x, ry); walkActor(ren, t[0], t[1]); return; }
  const open = function (h) { const v = verbsFor(h); if (v.length === 1) doVerb(v[0], h); else if (h.exit && v.length === 2) doVerb('geh', h); else FS.UI.verbMenu(sx, sy, h, v, function (vb) { doVerb(vb, h); }); };
  if (hs.length > 1) FS.UI.whichMenu(sx, sy, hs, open); else open(hs[0]);
};
function handlerFor(h, item) { const it = ITEMS[item]; if (h.with && h.with[item] !== undefined) return h.with[item]; if (it && it.on && it.on[h.id] !== undefined) return it.on[h.id]; return undefined; }
// Erfolg = es gibt eine Handlung (Funktion) für genau dieses Paar; bloße Sätze und Fehlversuche gelten als „nicht gepasst“
function useHeld(h, item) {
  const hw = handlerFor(h, item), ok = typeof hw === 'function';
  FS.UI.holdItem(null); if (h.npc) FS.UI.shown(item);
  return doVerb('benutze', h, item).then(function () { FS.UI.shown(null); if (!ok && mode === 'play' && GS.inv.indexOf(item) >= 0) FS.UI.holdItem(item, 'nope'); });
}
G.useHeld = useHeld;
// Im Gespräch einen Gegenstand vorzeigen: dieselbe Reaktion wie beim Antippen der Figur mit dem Gegenstand, ohne das Gespräch zu verlassen
G.showItemTo = async function (npc, item) {
  const def = room && room.talk && room.talk[npc]; const h = Object.assign({ id: npc, npc: npc }, def || {});
  const it = ITEMS[item], ctx = { key: npc + ':benutze:' + item, h: h, item: item }, hw = handlerFor(h, item);
  GS.seen['z:' + npc + ':' + item] = 1; FS.UI.shown(item);
  try {
    if (hw !== undefined) await runHandler(hw, ctx);
    else if (h.wrong) await runHandler(h.wrong, ctx);
    else if (it && it.fail) await runHandler(it.fail, ctx);
    else { FS.audio.sfx('fehl'); await API.sag(pick(DEF.mit).replace('%a', itemName(item)).replace('%b', hsName(h))); }
  } catch (e) { report(e); } finally { FS.UI.shown(null); FS.UI.renderInv(); }
};
G.dropItem = function (id, rx, ry, sx, sy) { if (busy || mode === 'title') return; const hs = hitHotspots(rx, ry); if (!hs.length) { API.sag('Da ist nichts, woran ich ' + itemName(id) + ' benutzen könnte.'); return; } if (hs.length > 1) FS.UI.whichMenu(sx, sy, hs, function (h) { doVerb('benutze', h, id); }); else doVerb('benutze', hs[0], id); };
G.hoverInfo = function (rx, ry) { if (!room || busy || (mode !== 'play' && mode !== 'closeup')) return null; const hs = hitHotspots(rx, ry); if (!hs.length) return null; const r = hsRect(hs[0]); if (!r) return null; return { fx: (r[0] + r[2] / 2 - camX) / W, fy: Math.max(0.06, Math.min(0.94, (r[1] + r[3] / 2) / SH)), name: hsName(hs[0]), exit: !!hs[0].exit }; };
G.hotspotMarks = function () { if (!room || (mode !== 'play' && mode !== 'closeup')) return []; return hotspotsNow().map(function (h) { const r = hsRect(h); if (!r) return null; const fx = (r[0] + r[2] / 2 - camX) / W; if (fx < -0.02 || fx > 1.02) return null; return { fx: fx, fy: (r[1] + r[3] / 2) / SH, exit: !!h.exit, name: hsName(h) }; }).filter(Boolean); };
// Aktionssatz (2.4): Gegenstand, Ziel und Absicht in natürlichem Deutsch – „Abschrift Bestellbuch dem Schreiber zeigen“.
// Figuren: Dativ aus der Besetzung (dat), sonst der Rufname; Orte: eigener Satz je Gegenstand (satz) oder „… mit … benutzen“.
function actionPhrase(item, h) {
  const nm = itemName(item); if (h.satz && h.satz[item]) return h.satz[item];
  if (h.npc) { const a = ACT[h.npc], c = a && a.cast; return nm + ' ' + ((c && c.dat) || hsName(h).split(' ').pop()) + ' zeigen'; }
  return nm + ' ' + (h.dat || datOrt(hsName(h))) + ' benutzen';
}
// 2.4: „an der Dielenritze“, „am weißen Kies“, „an Daigos Schwert“, „an den Regalen“ – Dativ aus dem Hotspot-Namen
const FEM = /(e|ung|ei|heit|keit|schaft|ion|tät|ur|tür|wand|nis|kunft|macht|haut|hand|bank|nacht|luft|schrift|wacht|statt|kraft|maus|gans|laus|frucht|flucht|furt|glut|brut|saat|naht|tracht|rast|last|fracht|liste|leiter|mauer|feder|kammer|kiste|matte|kiefer|anda|trommel|nadel|gabel|schachtel|kugel|insel|tafel|regel)$/i;
const MN_E = /(käse|auge|ende|erbe|gebirge|gemälde|getreide|gewebe|gebäude|vorhänge|gehege|zubehör|knie|kokue|krise|stelle?n)$/i;
const PLUR = /(regale|rollen|steine|bretter|bücher|kisten|fässer|krüge|säcke|schalen|truhen|töpfe|laternen|stäbe|stufen|planken|schriftrollen|kästen|körbe|reste|spuren|papiere|vorräte|kostüme|masken|figuren|kerben|kraniche|münzen|scherben|fäden|tücher|gewänder)$/i;
function adjDat(a) { const l = a.charAt(0).toLowerCase() + a.slice(1); return l.replace(/(es|er|e|en)$/, '') + 'en'; }
function datOrt(name) {
  let n = String(name).replace(/\s*\([^)]*\)/g, '').replace(/[„“"]/g, '').trim();
  if (!/\sund\s/.test(n) && /^[A-ZÄÖÜ][a-zäöüß]+[^u]s\s/.test(n) && !/^(Altes|Leeres|Großes|Kleines|Rotes|Schwarzes|Weißes|Neues|Eisernes|Hölzernes|Offenes|Halbes)\s/.test(n)) return 'an ' + n;   // Daigos Schwert
  if (/[:·]|\sund\s/.test(n) || /^(Die|Der|Das|Zum|Zur|Zurück|Ins|Im|Am|Nach|Den)\s/.test(n) || /\s[a-zäöü]+en$/.test(n)) return 'an „' + n + '“';
  if (/^Mein\s/.test(n)) return 'an meinem ' + n.slice(5);
  if (/^Meine\s/.test(n)) return 'an meiner ' + n.slice(6);
  const m = n.split(/\s(?=(?:mit|aus|des|der|vom|von|im|am|an|auf|unter|hinter|über|für|zum|zur|neben)\s)/); const head = m[0], rest = m.length > 1 ? ' ' + m.slice(1).join(' ') : '';
  const w = head.split(' '), noun = w[w.length - 1], adj = w.slice(0, -1);
  if (adj.some(function (x) { return /^[a-zäöü]/.test(x) || !/(e|er|es|en)$/.test(x); }) || w.length > 3) return 'an „' + n + '“';
  const plur = PLUR.test(noun), fem = !plur && FEM.test(noun) && !MN_E.test(noun);
  const nn = plur && !/[ns]$/.test(noun) ? noun + 'n' : noun;
  const a = adj.map(adjDat).join(' ');
  return (plur ? 'an den ' : fem ? 'an der ' : 'am ') + (a ? a + ' ' : '') + nn + rest;
}
G.datOrt = datOrt;
G.actionPhrase = actionPhrase;
G.useLabel = function (item, rx, ry) { if (!room || (mode !== 'play' && mode !== 'closeup')) return null; const hs = hitHotspots(rx, ry).filter(function (h) { return !h.exit; }); if (!hs.length) return null; const r = hsRect(hs[0]); return { text: actionPhrase(item, hs[0]), fx: r ? (r[0] + r[2] / 2 - camX) / W : null, fy: r ? r[1] / SH : null }; };
G.hoverName = function (rx, ry) { if (!room || busy || mode === 'title') return ''; const hs = hitHotspots(rx, ry); return hs.length ? hsName(hs[0]) : ''; };
G.toRoom = function (fx, fy) { return [fx * W + (room && !room.noRen ? camX : camX), fy * SH]; };
G.toScreen = function (x, y) { return [(x - camX) / W, y / SH]; };
G.isBusy = function () { return busy > 0; };
G.toggleHot = function () { showHot = showHot ? 0 : 1; if (showHot) setTimeout(function () { showHot = 0; }, 2500); return showHot; };

// ------------------------------------------------------------------ Gespräche: Sprechen
function speakerPos(id) {
  const a = ACT[id] || ren; if (!a || !a.visible || mode === 'moment' || mode === 'fight') return null;
  const h = a.lastH || a.cast.H * scaleAt(a.y); return G.toScreen(a.x, a.y - h - 4);
}
async function say(id, text, o) {
  o = o || {};
  const a = ACT[id];
  if (a) a.talking = true;
  const c = (a && a.cast) || FS.CAST[id] || { voice: '#fff', name: id };
  const dur = Math.max(1300, 650 + text.length * 52) * (SET.tempo || 1);
  try { await FS.UI.speech(text, { talk: o.narr || o.unseen || !API._band || !FS.ACTORS[API._band] ? null : API._band, id: o.portrait || (a && a.cast ? a.cast.id : (FS.CAST[id] ? id : null)), sid: a ? id : null, color: o.color || c.voice, pos: o.pos || speakerPos(id), name: o.name || (id === 'ren' ? null : (c.name)), dur: dur, narr: o.narr }); }
  finally { if (a) a.talking = false; }
}
// Kopfposition der sprechenden Figur (Anteil am Bild) – die Sprechzeile folgt ihr, falls sie sich bewegt
// Wo stehen die sichtbaren Figuren? (Anteile am Bild; für die Platzwahl der Antworttafel)
G.actorBoxes = function () { const out = []; if (mode !== 'play') return out; Object.keys(ACT).forEach(function (k) { const a = ACT[k]; if (!a.visible || !a.cast) return; const h = a.lastH || a.cast.H * scaleAt(a.y), w = Math.max(10, h * 0.42), p = G.toScreen(a.x - w / 2, a.y - h); out.push({ id: k, fx: p[0], fy: p[1], fw: w / W, fh: h / SH }); }); return out; };
G.renFragt = function (t) { return say('ren', t); };
G.speakerPos = function (id) { return id && mode === 'play' ? speakerPos(id) : null; };

// ------------------------------------------------------------------ Skript-API
const API = {
  get S() { return S(); }, get G() { return GS; }, get room() { return room; }, get ren() { return ren; }, get gt() { return gt; },
  sag: function (t, o) { return say('ren', t, o); },
  sagt: function (id, t, o) { return say(id, t, o); },
  erz: function (t) { return say('#', t, { narr: true, color: '#f4ead2', pos: null }); },
  wait: wait,
  geh: function (x, y, run) { return walkActor(ren, x, y, run); },
  blick: function (d) { return faceActor(ren, d); },
  pose: function (n, ms) { return poseHold(ren, n, ms); },
  geste: function (n, ms) { return gesture(ren, n, ms); },
  npc: function (id) { return ACT[id]; },
  npcGeh: function (id, x, y, run) { const a = ACT[id]; return a ? walkActor(a, x, y, run) : Promise.resolve(); },
  npcBlick: function (id, d) { const a = ACT[id]; return a ? faceActor(a, d) : Promise.resolve(); },
  npcPose: function (id, n, ms) { const a = ACT[id]; return a ? poseHold(a, n, ms) : Promise.resolve(); },
  npcGeste: function (id, n, ms) { const a = ACT[id]; return a ? gesture(a, n || a.cast.gesture, ms) : Promise.resolve(); },
  // 2.5: Haltung wechseln und dabei rücken – bleibt danach stehen (zurückweichen, sich setzen, sich vorbeugen). o.x = Zielort, o.dx = relativ
  npcHaltung: function (id, n, o) {
    const a = ACT[id]; if (!a) return Promise.resolve(); o = o || {};
    const to = typeof n === 'string' ? FS.POSES[n] : n, from = Object.assign({}, poseOf(a)), x0 = a.x, x1 = o.x !== undefined ? o.x : x0 + (o.dx || 0), ms = o.ms || 450;
    const ease = function (k) { k = Math.min(1, Math.max(0, k)); return k < 0.5 ? 2 * k * k : 1 - Math.pow(2 - 2 * k, 2) / 2; };
    a.pose = null; a.idleT = 9000;
    return new Promise(function (res) { a.gest = { keepSit: false, ms: ms, t0: gt, fn: function (k) { const e = ease(k); a.x = x0 + (x1 - x0) * e; return FS.lerpPose(from, to, e); }, res: function () { a.x = x1; a.pose = to; dirty = true; gridDirty = true; res(); } }; });
  },
  npcNeu: function (key, o) { const a = new Actor(key, o); a.hot = o.hot !== false; a.name = o.name; a.idleAnim = o.idle || null; ACT[key] = a; return a; },
  npcWeg: function (key) { if (key !== 'ren') delete ACT[key]; },
  zeige: function (v) { ren.visible = v !== false; },
  platz: function (x, y, d) { ren.path = null; ren.gait = null; ren.x = x; ren.y = y; if (d) ren.dir = d; },
  f: function (k) { return GS.flags[k]; },
  set: function (k, v) { GS.flags[k] = (v === undefined ? true : v); dirty = true; gridDirty = true; },
  hat: function (id) { return GS.inv.indexOf(id) >= 0; },
  gib: function (id, quiet) { if (!ITEMS[id]) throw new Error('Ding fehlt: ' + id); if (GS.inv.indexOf(id) < 0) { GS.inv.push(id); if (!quiet) { FS.audio.sfx('nimm'); FS.UI.itemGained(id); } } FS.UI.renderInv(); },
  weg: function (id) { const i = GS.inv.indexOf(id); if (i >= 0) GS.inv.splice(i, 1); FS.UI.renderInv(); if (FS.UI.heldItem() === id) FS.UI.holdItem(null); },
  erstmals: function (k) { if (GS.seen[k]) return false; GS.seen[k] = 1; return true; },
  // 2.5: einmal-Fragen verschwinden, sobald sie gestellt sind; bleibt nur „Zurück“, gibt es nichts zu entscheiden – keine Tafel
  wahl: function (opts, o) {
    o = Object.assign({ npc: API._talkTo }, o || {});
    const l = opts.filter(function (x) { return x && (x.when === undefined || x.when) && !(x.einmal && o.npc && GS.seen['q:' + o.npc + ':' + x.k]); });
    if (l.length === 1 && l[0].k === 'zurueck') return Promise.resolve('zurueck');
    return FS.UI.choices(l, o);
  },
  entscheidung: function (frage, opts, text) { return FS.UI.bigChoice(frage, opts, text); },
  herz: function (id, d) { GS.heart[id] = (GS.heart[id] || 0) + (d || 1); if (d > 0 || d === undefined) { FS.audio.sfx('herz'); FS.UI.heart(id, ACT[id] ? G.toScreen(ACT[id].x, ACT[id].y - 60) : null); } return GS.heart[id]; },
  herzen: function (id) { return GS.heart[id] || 0; },
  notiz: function (t) { if (GS.notes.indexOf(t) < 0) { GS.notes.push(t); FS.UI.toast('Notiz: ' + (t.length > 60 ? t.slice(0, 57) + '…' : t)); } },
  doku: function (titel, text, o) { FS.audio.sfx('papier'); return FS.UI.doc(titel, text, o); },
  gehZu: function (id, e, o) { busy = Math.max(0, busy - 1); return gotoRoom(id, e, o).finally(function () { busy++; }); },
  blende: function (v, ms) { return fadeTo(v, ms); },
  wackel: function (ms) { shake = ms || 300; },
  blitz: function (ms) { flash = ms || 120; },
  sfx: function (n, p) { FS.audio.sfx(n, p); },
  musik: function (n) { FS.audio.music(n); },
  kulisse: function (n) { FS.audio.ambience(n); },
  neu: function () { dirty = true; gridDirty = true; },
  refresh: function () { G.refresh(); },
  kamera: function (x) { camLock = x === null || x === undefined ? null : Math.max(0, Math.min(room.width - W, x)); return wait(400); },
  sichern: function () { return autosave(); },
  akt: function (n) { return startAct(n, true); },
  karte: function (titel, text, ms) { return FS.UI.card(titel, text, ms); },
  intim: function () { return SET.intim !== 'ausblenden'; },
  nah: function (id) { return openCloseup(id); },
  nahZu: function () { return closeCloseup(); },
  moment: function (draw, script) { return runMoment(draw, script); },
  film: function (id) { return playCine(id); },
  kampf: function (id) { return playFight(id); },
  // Ermittlerhandlung (2.4): Ren wendet sich dem Ziel zu, beugt sich oder geht in die Hocke, die Hand findet per IK den Punkt
  // (Weltkoordinaten), hält dort – währenddessen ändert dann() die Welt – und kehrt zurück. Die Füße bleiben stehen.
  greifZu: async function (tx, ty, o) {
    o = o || {}; const a = ren, P = FS.POSES;
    if (Math.abs(tx - a.x) > 2) await faceActor(a, tx < a.x ? 'L' : 'R');
    const H = a.cast.H * scaleAt(a.y) * a.scaleMul, m = a.dir === 'L' ? -1 : 1, lx = (tx - a.x) * m, ly = ty - a.y;
    const base = o.pose ? P[o.pose] : (-ly < H * 0.24 ? P.crouch : (-ly < H * 0.55 ? P.bendReach : (-ly > H * 0.9 ? P.reachHigh : P.stand)));
    const h0 = [H * 0.08, -H * 0.42];
    const at = function (k) { const e = k * k * (3 - 2 * k), p = FS.lerpPose(P.stand, base, e); p.ikF = [h0[0] + (lx - h0[0]) * e, h0[1] + (ly - h0[1]) * e]; p.head = (p.head || 0) + 0.28 * e; p.eyes = 1; return p; };
    const ms = (o.ms || 380) * (SET.tempo || 1);
    a.pose = null; await new Promise(function (res) { a.gest = { fn: function (k) { return at(Math.min(1, k)); }, t0: gt, ms: ms, res: res }; });
    a.pose = at(1);
    if (o.dann) await o.dann();
    await wait(o.halt || 260);
    a.pose = null; await new Promise(function (res) { a.gest = { fn: function (k) { return at(1 - Math.min(1, k)); }, t0: gt, ms: ms * 0.85, res: res }; });
  },
  // Unsichtbarer Sprecher: Text an der Stelle, von der die Stimme kommt (Weltpunkt), ohne Gesicht und ohne Namen der Figur
  ruf: function (id, text, at, wer) { const a = ACT[id]; if (a) a.talking = true; const c = (a && a.cast) || FS.CAST[id] || {}; return FS.UI.speech(text, { id: null, unseen: true, color: c.voice, pos: G.toScreen(at[0], at[1]), name: wer || 'eine Stimme', dur: Math.max(1400, 700 + text.length * 55) * (SET.tempo || 1) }).finally(function () { if (a) a.talking = false; }); },
  greif: async function (hoehe) { const n = hoehe === 'tief' ? 'reachLow' : (hoehe === 'hoch' ? 'reachHigh' : 'reachMid'); ren.pose = FS.POSES[n]; await wait(420); ren.pose = null; },
  aufgabe: function () { FS.UI.taskPing(); },
  ende: function (id) { return FS.showEnding(id); }
};
FS.API = API;
G.API = API;

// ------------------------------------------------------------------ Nahansichten
async function openCloseup(id) {
  closeStack.push({ room: room.id, x: ren.x, y: ren.y, dir: ren.dir, cam: camX, actors: Object.assign({}, ACT) });
  await fadeTo(1, 200); room = ROOMS[id]; S(); dirty = true; gridDirty = true; mode = 'closeup'; camX = 0; ren.visible = false;
  Object.keys(ACT).forEach(function (k) { if (k !== 'ren') delete ACT[k]; }); placeNpcs();
  FS.UI.closeupBar(true, typeof room.name === 'function' ? room.name(S(), GS) : room.name); await fadeTo(0, 200);
  if (room.enter) { busy++; try { await room.enter(API); } finally { busy = Math.max(0, busy - 1); } }
}
async function closeCloseup() {
  const c = closeStack.pop(); if (!c) return; await fadeTo(1, 200);
  room = ROOMS[c.room]; dirty = true; gridDirty = true; mode = 'play'; ren.visible = !room.noRen; ren.pose = null; ren.x = c.x; ren.y = c.y; ren.dir = c.dir; camX = c.cam;
  Object.keys(ACT).forEach(function (k) { if (k !== 'ren') delete ACT[k]; }); Object.keys(c.actors).forEach(function (k) { if (k !== 'ren') ACT[k] = c.actors[k]; });
  G.refresh(); FS.UI.closeupBar(false); await fadeTo(0, 200);
  if (room.check) { busy++; try { await room.check(API); } finally { busy = Math.max(0, busy - 1); } }
}
G.closeCloseup = function () { if (busy) return; closeCloseup(); };
G.inCloseup = function () { return mode === 'closeup'; };

// ------------------------------------------------------------------ Momente (gemalte Szenen, Intimes mit Ausblende)
async function runMoment(draw, script) {
  await fadeTo(1, 400); const prev = mode; moment = { draw: draw, t0: gt }; mode = 'moment'; FS.UI.hideBar(true); await fadeTo(0, 500);
  try { await script(API); } finally { await fadeTo(1, 500); moment = null; mode = prev === 'moment' ? 'play' : prev; FS.UI.hideBar(false); dirty = true; await fadeTo(0, 400); }
}
G.momentBild = function () { return moment; };

// ------------------------------------------------------------------ Kampfszenen
function keysAt(keys, t) { let i = 0; while (i < keys.length - 1 && keys[i + 1].t <= t) i++; const a = keys[i], b = keys[Math.min(i + 1, keys.length - 1)]; const k = b.t > a.t ? Math.max(0, Math.min(1, (t - a.t) / (b.t - a.t))) : 1; const e = b.ease === 'snap' ? (k > 0.5 ? 1 : 0) : (b.ease === 'in' ? k * k : (b.ease === 'lin' ? k : k * k * (3 - 2 * k))); return { a: a, b: b, k: e, raw: k }; }
function poseFrom(x) { return typeof x === 'string' ? FS.POSES[x] : x; }
function camAt(cam, t) {
  if (!cam || !cam.length) return { x: 160, y: 72, z: 1 };
  let i = 0; while (i < cam.length - 1 && cam[i + 1].t <= t) i++;
  const a = cam[i], b = cam[Math.min(i + 1, cam.length - 1)], k0 = b.t > a.t ? Math.max(0, Math.min(1, (t - a.t) / (b.t - a.t))) : 1, k = b.cut ? (k0 > 0 ? 1 : 0) : k0 * k0 * (3 - 2 * k0);
  return { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k, z: a.z + (b.z - a.z) * k };
}
function slowAt(def, t) { const l = def.slow || []; for (let i = 0; i < l.length; i++) if (t >= l[i][0] && t < l[i][1]) return l[i][2]; return 1; }
function actorState(f, k, t) {
  const d = f.def.actors[k], q = keysAt(d.keys, t);
  const pa = poseFrom(q.a.p || 'stand'), pb = poseFrom(q.b.p || q.a.p || 'stand');
  let pose = FS.lerpPose(pa, pb, q.k);
  if (q.b.walk) pose = FS.animPose(FS.CAST[d.cast], 'walk', t, { walkPh: t * 9 });
  if (q.b.run) pose = FS.animPose(FS.CAST[d.cast], 'run', t, { walkPh: t * 9 });
  if (q.b.lift !== undefined || q.a.lift !== undefined) { pose = Object.assign({}, pose); const la = q.a.lift || 0, lb = q.b.lift || 0; pose.lift = la + (lb - la) * q.k + (q.b.arc ? Math.sin(q.raw * Math.PI) * q.b.arc : 0); }
  const ax = q.a.x !== undefined ? q.a.x : d.x, bx = q.b.x !== undefined ? q.b.x : ax;
  const x = ax + (bx - ax) * (q.b.walk || q.b.run ? q.raw : q.k);
  const ay = q.a.y !== undefined ? q.a.y : d.y, by = q.b.y !== undefined ? q.b.y : ay;
  const y = ay + (by - ay) * q.k;
  const dirn = (q.k > 0.5 ? q.b.d : q.a.d) || d.d || 'R';
  return { y: y, x: x, pose: pose, d: d, dir: dirn, k: k };
}
let fightTmp = null, lastDt = 16; const GHOST = FS.stepLut(-3);
function blitActor(f, e, t, lut) {
  const c = FS.CAST[e.d.cast], view = (e.dir === 'F' || e.dir === 'B') ? e.dir : 'R';
  const r = FS.drawFigure(c, e.pose, view, e.d.scale || 1, t);
  const dm = e.d.mask ? function (x, y) { return e.d.mask(x, y, t) && (!f.def.mask || f.def.mask(x, y)); } : (f.def.mask || null);
  fb.blit(r.img, Math.round(e.x - (e.dir === 'L' ? r.img.w - r.ox : r.ox)), Math.round(e.y - r.oy), e.dir === 'L', lut, dm);
}
function drawFight() {
  const f = fight, def = f.def;
  // Einschnitte: gemalte Großaufnahmen an Schlüsselmomenten; die Kampfzeit steht währenddessen still
  if (f.ins) {
    f.ins.el += lastDt / 1000; const I = FS.INSERTS && FS.INSERTS[f.ins.id];
    if (!I || f.ins.el >= f.ins.dur) f.ins = null;
    else { fb.copyFrom(I.img(), 0, 0); I.draw(fb, f.ins.el, {}); fb.rect(0, 0, W, 10, F.k0); fb.rect(0, SH - 10, W, 10, F.k0); return; }
  }
  if (def.inserts && !f.insDone) f.insDone = {};
  if (def.inserts) for (let i = 0; i < def.inserts.length; i++) { const q = def.inserts[i]; if (!f.insDone[i] && f.tt >= q.t && f.tt < q.t + 0.5) { f.insDone[i] = 1; const I = FS.INSERTS && FS.INSERTS[q.id]; if (I) { f.ins = { id: q.id, el: 0, dur: q.dur || I.dur }; if (q.sfx) FS.audio.sfx(q.sfx); fb.copyFrom(I.img(), 0, 0); I.draw(fb, 0, {}); fb.rect(0, 0, W, 10, F.k0); fb.rect(0, SH - 10, W, 10, F.k0); return; } } else if (f.tt >= q.t + 0.5) f.insDone[i] = 1; }
  // Zeit: Zeitlupe, Trefferstopp, Überspringen
  if (f.freeze > 0) f.freeze -= lastDt / 1000; else f.tt = Math.min(def.dur, f.tt + lastDt / 1000 * f.speed * slowAt(def, f.tt));
  const t = f.tt; f.t = t;
  def.bg(fb, t, f);
  const keys = Object.keys(def.actors), list = keys.map(function (k) { return actorState(f, k, t); });
  list.sort(function (a, b) { return a.y - b.y; });
  const trail = (def.trail || []).some(function (q) { return t >= q[0] && t < q[1]; });
  list.forEach(function (e) {
    const base = def.lut ? def.lut(e, t) : null;
    if (trail && !e.d.noTrail) [0.1, 0.05].forEach(function (dt) { const g = actorState(f, e.k, Math.max(0, t - dt)); if (Math.abs(g.x - e.x) > 1.5 || g.pose.swA !== e.pose.swA) blitActor(f, g, t - dt, base ? FS.stepLut(1) && base : GHOST); });
    blitActor(f, e, t, base);
    f.pos[e.k] = [e.x, e.y];
  });
  (def.fx || []).forEach(function (q) { const dt = t - q[0]; if (dt < 0 || dt > (q[3] || 0.35)) return; if (q[1] === 'eyes' || q[1] === 'rush') return; fxDraw(q[1], q[2], dt, q[3] || 0.35, f); });
  (def.fx || []).forEach(function (q, i) { if (!f.fired[i] && t >= q[0]) { f.fired[i] = 1; if (q[1] === 'shake') shake = 260; if (q[1] === 'flash') flash = 90; if (q[1] === 'hit') { f.freeze = q[2] && q[2].ms ? q[2].ms / 1000 : 0.11; flash = 60; shake = 200; FS.audio.sfx('treffer'); } if (q[1] === 'sfx') FS.audio.sfx(q[2]); if (q[1] === 'spark' && !q[2].silent) FS.audio.sfx('klinge'); if (q[1] === 'slash') FS.audio.sfx('hieb'); } });
  if (def.front) def.front(fb, t, f);
  // Kamera: Schwenk und Zoom
  const cm = camAt(def.cam, t);
  if (cm.z !== 1 || cm.x !== 160 || cm.y !== 72) {
    if (!fightTmp) fightTmp = new Img(W, SH); fightTmp.d.set(fb.d);
    for (let y = 0; y < SH; y++) { const sy = Math.max(0, Math.min(SH - 1, Math.floor(cm.y + (y - 72) / cm.z))); for (let x = 0; x < W; x++) { const sx = Math.max(0, Math.min(W - 1, Math.floor(cm.x + (x - 160) / cm.z))); fb.d[y * W + x] = fightTmp.d[sy * W + sx]; } }
  }
  // Bildschirmeffekte nach der Kamera: Tempolinien, Augen-Einblendung, Kinobalken
  (def.fx || []).forEach(function (q) { const dt = t - q[0], dur = q[3] || 0.35; if (dt < 0 || dt > dur) return; if (q[1] === 'rush') fxRush(q[2], dt, dur); if (q[1] === 'eyes') fxEyes(q[2], dt, dur); });
  if (def.letterbox !== false) { fb.rect(0, 0, W, 10, F.k0); fb.rect(0, SH - 10, W, 10, F.k0); }
}
function fxRush(p, dt, dur) {
  for (let i = 0; i < 26; i++) { const y = 12 + Math.floor(FS.hash(i, 71) * 120), len = 20 + FS.hash(i, 72) * 60, sp = (dt * 900 + FS.hash(i, 73) * 400) % 420 - 60; const x = p.dir < 0 ? W - sp : sp; fb.hl(Math.round(x), Math.round(x + len * (p.dir < 0 ? 1 : -1)), y, i % 3 ? F.g3 : F.g5); }
}
function fxEyes(p, dt, dur) {
  // geteiltes Bild: die Augen beider Kämpfer, groß, wie im Samuraifilm
  const k = Math.min(1, dt / 0.25, (dur - dt) / 0.25), h = Math.round(30 * k);
  [[p.a, 0, false], [p.b, 1, true]].forEach(function (q) {
    const img = FS.portraitImg(q[0]); if (!img) return; const y0 = 72 - h - 1 + q[1] * (h + 2);
    for (let y = 0; y < h; y++) { const sy = 22 + Math.floor((y + (30 - h) / 2) / 30 * 7); for (let x = 0; x < W; x++) { let sx = 4 + Math.floor(x / W * 40); if (q[2]) sx = 47 - sx; const c = img.get(sx, sy); fb.px(x, y0 + y, c === T ? F.k0 : c); } }
    fb.hl(0, W - 1, y0 - 1, F.k0); fb.hl(0, W - 1, y0 + h, F.k0);
  });
}
function fxDraw(type, p, dt, dur, f) {
  const k = dt / dur;
  if (type === 'spark') { const n = 10; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + i, r = 2 + k * 12 * (0.5 + FS.hash(i, 3)); fb.px(Math.round(p.x + Math.cos(a) * r), Math.round(p.y + Math.sin(a) * r * 0.7 + k * k * 6), k < 0.5 ? F.l1 : F.o4); } if (k < 0.3) fb.ellipse(p.x, p.y, 3, 3, F.l0); }
  else if (type === 'slash') { const a0 = p.a0, a1 = p.a1, r = p.r || 18; for (let i = 0; i <= 14; i++) { const a = a0 + (a1 - a0) * (i / 14) * Math.min(1, k * 2.5); const x = p.x + Math.cos(a) * r, y = p.y + Math.sin(a) * r; if (i / 14 > k * 1.5 - 0.6) fb.px(Math.round(x), Math.round(y), i % 2 ? F.l1 : F.g5); } }
  else if (type === 'dust') { for (let i = 0; i < 8; i++) { const x = p.x + (FS.hash(i, 1) - 0.5) * 20 * (0.4 + k), y = p.y - k * 6 * FS.hash(i, 2); if (FS.bayer(Math.round(x), Math.round(y)) < 1 - k) fb.px(Math.round(x), Math.round(y), p.c || F.c3); } }
  else if (type === 'mark') { const s = '!'; fb.rect(p.x - 1, p.y - 7, 2, 5, F.l0); fb.rect(p.x - 1, p.y - 1, 2, 2, F.l0); }
  else if (type === 'lines') { for (let i = 0; i < 6; i++) { const y = p.y + i * 5 - 12; fb.hl(p.x - 20 + Math.round(k * 10), p.x - 6 + Math.round(k * 10), y, F.g4); } }
  else if (type === 'shuriken') { const x = p.x0 + (p.x1 - p.x0) * k, y = p.y0 + (p.y1 - p.y0) * k, a = dt * 30; for (let i = 0; i < 4; i++) { const aa = a + i * Math.PI / 2; fb.line(x, y, x + Math.cos(aa) * 3, y + Math.sin(aa) * 3, F.g5); } fb.px(Math.round(x), Math.round(y), F.k1); }
  else if (type === 'smoke') { const r = 6 + k * (p.r || 40); for (let y = Math.floor(p.y - r); y < p.y + r; y++) for (let x = Math.floor(p.x - r * 1.3); x < p.x + r * 1.3; x++) { const d = Math.hypot((x - p.x) / 1.3, y - p.y) / r; if (d < 1 && FS.bayer(x, y) < (1 - d) * (1.2 - k * 0.8) + FS.noise(x * 0.15 + dt * 2, y * 0.15) * 0.3 - 0.2) fb.px(x, y, d < 0.5 ? F.g4 : F.g3); } }
  else if (type === 'spray') { for (let i = 0; i < 18; i++) { const a = (p.a || -1.2) + (FS.hash(i, 7) - 0.5) * 1.4, v = 6 + FS.hash(i, 8) * 22; const x = p.x + Math.cos(a) * v * k, y = p.y + Math.sin(a) * v * k + k * k * 18; fb.px(Math.round(x), Math.round(y), i % 3 ? F.r3 : F.r2); if (i % 2) fb.px(Math.round(x) + 1, Math.round(y), F.r2); } }
  else if (type === 'blood') { for (let i = 0; i < 5; i++) fb.px(Math.round(p.x + i * (p.dx || 1)), Math.round(p.y + k * 8 * FS.hash(i, 4)), F.r3); }
}
G.fightPos = function () { return fight ? fight.pos : null; };
function playFight(id, replay) {
  const def = FIGHTS[id]; if (!def) return Promise.resolve();
  return new Promise(function (res) {
    const prev = mode; mode = 'fight';
    fight = { id: id, def: def, t0: gt, tt: 0, freeze: 0, speed: 1, fired: {}, pos: {}, res: res, prev: prev };
    FS.audio.music(def.music || 'kampf'); FS.UI.hideBar(true); FS.UI.fightControls(true, replay);
  }).then(function (how) {
    const prev = fight.prev; fight = null; mode = prev === 'fight' ? 'play' : prev; FS.UI.fightControls(false); FS.UI.hideBar(false);
    if (!replay) { GS.fightsSeen[id] = 1; try { const g = JSON.parse(rd('fsm.galerie') || '{}'); g[id] = 1; wr('fsm.galerie', JSON.stringify(g)); } catch (e) { } if (def.end) def.end(GS); dirty = true; G.refresh(); FS.audio.music(room ? (typeof room.music === 'function' ? room.music(S(), GS) : room.music) : null); }
    return how;
  });
}
G.fightSkip = function () { if (!fight) return; fight.tt = fight.def.dur; fight.freeze = 0; fight.ins = null; fight.insDone = {}; (fight.def.inserts || []).forEach(function (q, i) { fight.insDone[i] = 1; }); };
G.fightDone = function () { if (!fight) return false; return fight.t >= fight.def.dur; };
G.fightReplay = function () { if (!fight) return; fight.tt = 0; fight.freeze = 0; fight.fired = {}; fight.ins = null; fight.insDone = {}; };
G.fightFinish = function (how) { if (fight && fight.res) { const r = fight.res; fight.res = null; r(how || 'ok'); } };
// ------------------------------------------------------------------ Zwischensequenzen (cine.js)
function playCine(id, replay) {
  const def = FS.CINES && FS.CINES[id]; if (!def) return Promise.resolve();
  return new Promise(function (res) {
    const prev = mode; mode = 'cine';
    cine = FS.CINE.start(def, GS, res); cine.prev = prev; cine.replay = !!replay; cine.fadePrev = fade; fade = 0; fadeTarget = 0; fadeRes = null;
    FS.UI.hideBar(true); FS.UI.cineControls(true, replay);
    if (def.music) FS.audio.music(def.music);
  }).then(function () {
    const prev = cine ? cine.prev : 'play', fp = cine ? cine.fadePrev : 0; cine = null; mode = prev === 'cine' ? 'play' : prev; fade = fp; fadeTarget = fp;
    FS.UI.cineControls(false); FS.UI.hideBar(false);
    if (!replay) { GS.seen['cine:' + id] = 1; try { const g = JSON.parse(rd('fsm.szenen') || '{}'); g[id] = 1; wr('fsm.szenen', JSON.stringify(g)); } catch (e) { } if (def.end) def.end(GS); }
    dirty = true; if (room) { G.refresh(); FS.audio.music(typeof room.music === 'function' ? room.music(S(), GS) : room.music); }
  });
}
G.playCine = playCine;
G.cineNext = function () { if (cine) FS.CINE.next(cine); };
G.cineSkip = function () { if (cine) FS.CINE.skip(cine); };
// ---- Kino (Hauptmenü „Zwischensequenzen“ und Innehalten): Filme und Kämpfe als Wiederholung, ohne Folgen für den Spielstand
let kinoStop = false, kinoOn = false;
G.kinoOn = function () { return kinoOn; };
// Abspielen nur vom Titelbild oder aus der ruhenden Welt – nie über ein laufendes Gespräch, einen Kampf oder eine Szene
G.kinoFrei = function () { return !kinoOn && (mode === 'title' || (mode === 'play' && !busy && !fight && !moment && !cine)); };
G.playKino = async function (list, onItem) {
  if (!G.kinoFrei()) return false;
  const was = mode; kinoOn = true; kinoStop = false;
  try {
    for (let i = 0; i < list.length && !kinoStop; i++) {
      const id = list[i]; if (onItem) onItem(id, i);
      if (FS.CINES && FS.CINES[id]) await playCine(id, true); else if (FIGHTS[id]) await playFight(id, true);
      mode = was;
    }
  } finally {
    kinoOn = false; mode = was;
    if (was === 'title') { FS.UI.title(); FS.audio.music('titel'); }
    else if (room) FS.audio.music(typeof room.music === 'function' ? room.music(S(), GS) : room.music);
  }
  return true;
};
G.kinoStop = function () { kinoStop = true; if (cine) FS.CINE.skip(cine); else if (fight) { G.fightSkip(); G.fightFinish('ok'); } };
// Länge eines Kampfs in Sekunden, wie man ihn sieht: mit Zeitlupe, Trefferstopps und gemalten Einschnitten
G.fightLen = function (id) {
  const def = FIGHTS[id]; if (!def) return 0; let s = 0;
  for (let t = 0; t < def.dur; t += 0.05) s += 0.05 / Math.max(0.05, slowAt(def, t));
  (def.fx || []).forEach(function (q) { if (q[1] === 'hit') s += q[2] && q[2].ms ? q[2].ms / 1000 : 0.11; });
  (def.inserts || []).forEach(function (q) { const I = FS.INSERTS && FS.INSERTS[q.id]; s += q.dur || (I ? I.dur : 0); });
  return s;
};
// Standbild eines Kampfs zur Zeit t – ohne Ton, Einschnitte, Erschütterung und ohne den laufenden Zustand anzufassen
G.fightStill = function (id, t) {
  const def = FIGHTS[id]; if (!def || fight) return null;
  const save = fb.d.slice(), keep = [shake, flash, lastDt], fired = {}, insDone = {};
  (def.fx || []).forEach(function (q, i) { fired[i] = 1; }); (def.inserts || []).forEach(function (q, i) { insDone[i] = 1; });
  fight = { id: id, def: def, tt: Math.min(def.dur, t), t: t, freeze: 0, speed: 1, fired: fired, pos: {}, insDone: insDone, still: true };
  lastDt = 0; let out = null;
  try { drawFight(); out = new Img(W, SH); out.d.set(fb.d); } catch (e) { report(e); }
  finally { fb.d.set(save); fight = null; shake = keep[0]; flash = keep[1]; lastDt = keep[2]; }
  return out;
};
G.playCineGallery = function (id) { if (mode !== 'play' && mode !== 'title') return; const was = mode; playCine(id, true).then(function () { mode = was; if (was === 'title') FS.UI.title(); }); };
G.playFightGallery = function (id) { if (mode !== 'play' && mode !== 'title') return; const was = mode; playFight(id, true).then(function () { mode = was; if (was === 'title') FS.UI.title(); }); };
G.fightTime = function () { return fight ? fight.t : -1; };
G.videoStart = function (id) { const def = FIGHTS[id]; if (!def) return false; fight = { id: id, def: def, tt: 0, freeze: 0, speed: 1, fired: {}, pos: {}, video: true, prev: mode }; mode = 'fight'; return def.dur; };
G.videoStep = function (dtSec) {   // für tools/fight_video.js: genau ein Bild weiter, in Echtzeit inkl. Zeitlupe und Trefferstopp
  if (!fight || !fight.video) return null; lastDt = dtSec * 1000; if (shake > 0) shake -= lastDt; if (flash > 0) flash -= lastDt; drawFight();
  if (!ctx2) { ctx2 = FS.UI.canvas.getContext('2d'); imgData = ctx2.createImageData(W, SH); }
  FS.toRGBA(fb, imgData.data); if (FS.WORLD && cine) { const co = FS.CINE.post(cine); FS.WORLD.post(imgData.data, { mode: 'cine', fb: fb, bg: co.bg, kx: co.kx, t: gt / 1000, dim: co.dim, white: co.white }); } else if (FS.WORLD && (room || mode === 'title' || fight)) FS.WORLD.post(imgData.data, { mode: fight ? 'fight' : mode, fb: fb, bg: mode === 'title' ? FS.WORLD.titleBase() : (room && !fight && !moment ? bg : null), kx: mode === 'title' ? 0 : Math.round(camX), t: gt / 1000, casters: (room && !fight && !moment && mode !== 'title') ? casters() : null, fine: !!(room && room.smooth === 'fein'), raw: !!(room && room.smooth === 'aus'), lightX: room && room.light ? room.light.x - Math.round(camX) : null }); postFx(imgData.data); ctx2.putImageData(imgData, shake > 0 ? Math.round((Math.random() - 0.5) * 4) : 0, shake > 0 ? Math.round((Math.random() - 0.5) * 3) : 0);
  return { t: fight.tt, done: fight.tt >= fight.def.dur && fight.freeze <= 0 };
};
G.endVideo = function () { if (fight && fight.video) { mode = fight.prev; fight = null; } };

// ------------------------------------------------------------------ Akte, Aufgaben, Tipps
// Aktkarte: „Akt II“, Titel, das Zeichen 第二幕 und ein Haiku; dazu die Holzklappern (Hyōshigi) wie vor dem Vorhang im Theater
const AKTZ = ['', '第一幕', '第二幕', '第三幕', '第四幕', '第五幕'];
function actCard(n) { const a = ACTS[n]; FS.audio.sfx('hyoshigi'); return FS.UI.card('Akt ' + ['', 'I', 'II', 'III', 'IV', 'V'][n], a.title, a.haiku ? 5200 : 3200, { kanji: AKTZ[n], haiku: a.haiku }); }
async function startAct(n, fromScript) {
  const a = ACTS[n]; if (!a) return; GS.act = n; API._band = null; API._talkTo = null; if (FS.UI && FS.UI.bandEnd) FS.UI.bandEnd();
  if (fromScript) busy = Math.max(0, busy - 1);
  try { await actCard(n); if (fromScript && a.room) await gotoRoom(a.room, a.entry, { noSave: true }); if (a.begin) { busy++; try { await a.begin(API); } finally { busy = Math.max(0, busy - 1); } } }
  finally { if (fromScript) busy++; }
  autosave();
}
G.startAct = startAct;
G.tasksNow = function () { return TASKS.filter(function (t) { return t.act === GS.act && (!t.when || t.when(GS)); }).map(function (t) { return { text: typeof t.text === 'function' ? t.text(GS) : t.text, done: !!(t.done && t.done(GS)) }; }); };
G.hintNow = function () {
  for (let i = 0; i < HINTS.length; i++) { const h = HINTS[i]; if (h.act !== GS.act) continue; try { if (h.done && h.done(GS)) continue; if (h.when && !h.when(GS)) continue; } catch (e) { continue; } return h; }
  return null;
};
G.hintStep = function (h) { const s = GS.hintStage[h.id] || 0; GS.hintStage[h.id] = Math.min(h.steps.length, s + 1); GS.hintsUsed++; return h.steps[Math.min(s, h.steps.length - 1)]; };

// ------------------------------------------------------------------ Speichern/Laden
function snapshot() { const g = JSON.parse(JSON.stringify(GS)); g.pos = [ren.x, ren.y, ren.dir]; return g; }
function thumb() { try { const c = document.createElement('canvas'); c.width = 96; c.height = 43; const x = c.getContext('2d'); x.imageSmoothingEnabled = true; x.drawImage(FS.UI.canvas, 0, 0, 96, 43); return c.toDataURL('image/jpeg', 0.6); } catch (e) { return null; } }
function canSave() { return room && mode === 'play' && !room.noSave && !fight && !moment; }
G.canSave = canSave;
function saveTo(slot) {
  if (!canSave()) return false;
  const d = { GS: snapshot(), ts: Date.now(), act: GS.act, room: typeof room.name === 'function' ? room.name(S(), GS) : room.name, img: thumb() };
  return wr('fsm.save.' + slot, JSON.stringify(d));
}
function autosave() { if (!canSave()) { pendingSave = true; return false; } pendingSave = false; return saveTo('auto'); }
let pendingSave = false;
G.save = saveTo; G.autosave = autosave;
G.slotInfo = function (slot) { try { const r = rd('fsm.save.' + slot); if (!r) return null; const d = JSON.parse(r); return { act: d.act, room: d.room, ts: d.ts, img: d.img, ms: d.GS.ms }; } catch (e) { return null; } };
G.load = async function (slot) {
  let d; try { d = JSON.parse(rd('fsm.save.' + slot)); } catch (e) { return false; } if (!d || !d.GS) return false;
  const g = Object.assign(newGame(), d.GS); setGS(g); mode = 'play'; fight = null; moment = null; closeStack = []; timers.length = 0; busy = 0; FS.UI.reset();
  loadRoom(g.room, g.pos); FS.UI.renderInv(); FS.UI.hideBar(false); fade = 1;
  // Szenen, die über einen Speicherpunkt hinweg laufen, setzen nach dem Laden wieder ein (z. B. das Finale in Akt V).
  // Nicht abwarten: Das Laden ist mit dem Einblenden fertig, die Szene läuft danach wie jedes andere Skript weiter.
  const res = room.resume, rid = room.id, tok = ++loadTok;
  if (res) busy++;
  await fadeTo(0, 400);
  if (res) {
    (async function () {
      try { if (tok === loadTok && room && room.id === rid && mode === 'play') await res(API); } catch (e) { report(e); }
      finally { if (tok === loadTok) { busy = Math.max(0, busy - 1); G.refresh(); } }
    })();
  }
  return true;
};
let loadTok = 0;
G.startNew = async function (act) {
  loadTok++; setGS(newGame()); mode = 'play'; busy = 0; timers.length = 0; FS.UI.reset();
  const a = ACTS[act || 1]; if (a.setup) a.setup(GS, API); GS.act = act || 1;
  loadRoom(a.room, a.entry); FS.UI.renderInv(); FS.UI.hideBar(false); fade = 1;
  busy++; try { await fadeTo(0, 500); if (a.intro) await a.intro(API); await actCard(GS.act); if (a.begin) await a.begin(API); if (room && room.enter) await room.enter(API, a.entry); } catch (e) { report(e); } finally { busy = Math.max(0, busy - 1); }
  autosave();
};
G.toTitle = function () { loadTok++; kinoOn = false; mode = 'title'; room = null; fight = null; moment = null; busy = 0; timers.length = 0; closeStack = []; FS.UI.reset(); FS.UI.title(); FS.audio.music('titel'); FS.audio.ambience(null); };

// ------------------------------------------------------------------ Hauptschleife
const ERR = FS.ERRORS = [];
function report(e) { ERR.push(String(e && e.stack || e)); console.error(e); }
FS.report = report;
let ctx2 = null, imgData = null;
function frame(now) {
  const dt = Math.min(100, lastT ? now - lastT : 16); lastT = now; gt += dt; lastDt = dt;
  if (fight && fight.video) { requestAnimationFrame(frame); return; }
  if (mode !== 'title') GS.ms += dt;
  tickTimers();
  if (fadeRes) { const k = Math.min(1, (gt - fadeRes.t0) / fadeRes.ms); fade = fadeRes.from + (fadeTarget - fadeRes.from) * k; if (k >= 1) { const r = fadeRes.r; fadeRes = null; r(); } }
  if (flash > 0) flash -= dt; if (shake > 0) shake -= dt;
  try {
    if (room && mode !== 'title') { Object.keys(ACT).forEach(function (k) { updActor(ACT[k], dt); }); if (!fight && !moment) camUpd(dt); if (room.tick && !busy) room.tick(API, dt); }
    if (pendingSave && !busy) autosave();
    drawFrame();
  } catch (e) { report(e); }
  if (!ctx2) { ctx2 = FS.UI.canvas.getContext('2d'); imgData = ctx2.createImageData(W, SH); }
  FS.toRGBA(fb, imgData.data); if (FS.WORLD && cine) { const co = FS.CINE.post(cine); FS.WORLD.post(imgData.data, { mode: 'cine', fb: fb, bg: co.bg, kx: co.kx, t: gt / 1000, dim: co.dim, white: co.white }); } else if (FS.WORLD && (room || mode === 'title' || fight)) FS.WORLD.post(imgData.data, { mode: fight ? 'fight' : mode, fb: fb, bg: mode === 'title' ? FS.WORLD.titleBase() : (room && !fight && !moment ? bg : null), kx: mode === 'title' ? 0 : Math.round(camX), t: gt / 1000, casters: (room && !fight && !moment && mode !== 'title') ? casters() : null, fine: !!(room && room.smooth === 'fein'), raw: !!(room && room.smooth === 'aus'), lightX: room && room.light ? room.light.x - Math.round(camX) : null }); postFx(imgData.data);
  ctx2.putImageData(imgData, shake > 0 ? Math.round((Math.random() - 0.5) * 4) : 0, shake > 0 ? Math.round((Math.random() - 0.5) * 3) : 0);
  FS.UI.tick(dt);
  requestAnimationFrame(frame);
}
G.start = function () { ren.cast = FS.CAST.ren; requestAnimationFrame(frame); };
G.gt = function () { return gt; };
G.mode = function () { return mode; };
})(FS);
