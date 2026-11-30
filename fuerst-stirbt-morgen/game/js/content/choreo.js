/* choreo.js — Baukasten für Kampfchoreografien. Statt einzelner Schlüsselposen beschreibt man Kampf-Takte:
   Belauern, Annähern, Hieb, Schlagfolge, Klingenbindung, Sprungangriff, Überspringen, Ausweichen, Treffer, Durchgang.
   Daraus entstehen Schlüsselposen, Funken, Blut, Trefferstopp, Zeitlupe, Bewegungsschlieren und Kamerafahrten. */
(function (FS) {
'use strict';
const F = FS.F;
FS.Choreo = function (actors) {
  const c = { t: 0, A: {}, fx: [], cam: [{ t: 0, x: 160, y: 72, z: 1 }], slow: [], trail: [], marks: {} };
  Object.keys(actors).forEach(function (k) { const a = actors[k]; c.A[k] = { def: a, x: a.x, y: a.y, d: a.d || 'R', p: a.p || 'stand', keys: [{ t: 0, p: a.p || 'stand', x: a.x, y: a.y, d: a.d || 'R' }] }; });
  const H = function (k) { const a = c.A[k]; return FS.CAST[a.def.cast].H * (a.def.scale || 1); };
  const cy = function (k) { return c.A[k].y - H(k) * 0.56; };
  const dirTo = function (a, b) { return c.A[b].x >= c.A[a].x ? 1 : -1; };
  const face = function (a, b) { return dirTo(a, b) > 0 ? 'R' : 'L'; };
  c.key = function (k, dt, p, x, o) { const a = c.A[k]; const kk = Object.assign({ t: c.t + dt, p: p || a.p, x: x === undefined ? a.x : x, y: a.y, d: a.d }, o || {}); if (kk.y !== undefined) a.y = kk.y; a.keys.push(kk); a.p = kk.p; a.x = kk.x; a.d = kk.d; return c; };
  c.hold = function (dt, only) { Object.keys(c.A).forEach(function (k) { const a = c.A[k], last = a.keys[a.keys.length - 1]; if (last.t > c.t + dt + 1e-6) return; if (!only || only.indexOf(k) >= 0) c.key(k, dt); }); return c; };
  c.free = function (k, list) { list.forEach(function (q) { const a = c.A[k]; a.keys.push(Object.assign({ t: c.t + q[0], p: q[1], x: q[2] === undefined ? a.x : q[2], y: a.y, d: a.d }, q[3] || {})); const kk = a.keys[a.keys.length - 1]; a.p = kk.p; a.x = kk.x; a.d = kk.d; if (kk.y !== undefined) a.y = kk.y; }); return c; };
  c.wait = function (dt) { c.hold(dt); c.t += dt; return c; };
  c.fxAt = function (dt, type, p, dur) { c.fx.push([+(c.t + dt).toFixed(3), type, p, dur]); return c; };
  c.camTo = function (dt, x, y, z, cut) { c.cam.push({ t: c.t + dt, x: x, y: y, z: z, cut: !!cut }); return c; };
  c.camOn = function (dt, a, b, z) { const x = b ? (c.A[a].x + c.A[b].x) / 2 : c.A[a].x, y = Math.min(cy(a), b ? cy(b) : cy(a)) + 6; return c.camTo(dt, Math.max(160 / z, Math.min(320 - 160 / z, x)), Math.max(72 / z, Math.min(144 - 72 / z, y)), z); };
  c.wide = function (dt) { return c.camTo(dt, 160, 72, 1); };
  c.slowFor = function (dt, f) { c.slow.push([c.t, c.t + dt, f]); return c; };
  c.trailFor = function (dt) { c.trail.push([c.t, c.t + dt]); return c; };
  c.mark = function (name) { c.marks[name] = c.t; return c; };
  c.turn = function (k, to) { c.A[k].d = face(k, to); return c.key(k, 0.12); };
  // --- Takte
  c.draw = function (list) { list.forEach(function (k) { c.key(k, 0.35, 'hilt').key(k, 0.75, 'draw').key(k, 1.1, 'guard'); }); c.fxAt(0.6, 'sfx', 'zieh'); c.hold(1.1); c.t += 1.1; return c; };
  c.standoff = function (a, b, dt, o) { o = o || {}; c.key(a, 0.5, o.pa || 'guard').key(b, 0.5, o.pb || 'guard'); if (o.zoom) c.camOn(0.2, a, b, 1.0).camOn(dt * 0.8, a, b, o.zoom); c.hold(dt); c.t += dt; return c; };
  c.eyes = function (a, b, dt) { c.fxAt(0, 'eyes', { a: a, b: b }, dt); c.hold(dt); c.t += dt; return c; };
  c.walkTo = function (k, x, dt) { c.key(k, dt, c.A[k].p === 'stand' ? 'stand' : 'guard', x, { walk: true }); return c; };
  c.approach = function (a, b, gap, dt) { const m = (c.A[a].x + c.A[b].x) / 2, s = dirTo(a, b); c.key(a, dt, 'guard', m - s * gap / 2, { walk: true }).key(b, dt, 'guard', m + s * gap / 2, { walk: true }); c.hold(dt); c.t += dt; c.key(a, 0.15, 'guard').key(b, 0.15, 'guard'); c.t += 0.15; return c; };
  c.circle = function (a, b, dx, dt) { c.key(a, dt, 'guard', c.A[a].x + dx, { walk: true }).key(b, dt, 'guard', c.A[b].x + dx, { walk: true }); c.hold(dt); c.t += dt; c.key(a, 0.1, 'guard').key(b, 0.1, 'guard'); c.t += 0.1; return c; };
  c.cut = function (a, b, kind, o) {
    o = o || {}; const s = dirTo(a, b); c.A[a].d = face(a, b); c.A[b].d = face(b, a);
    const atk = { high: ['high', 'strike'], low: ['guard', 'lowCut'], thrust: ['guard', 'thrust'], side: ['guard', 'strike'] }[kind || 'high'];
    const def = { high: 'parry', low: 'sideParry', thrust: 'sideParry', side: 'sideParry' }[kind || 'high'];
    const adv = o.adv === undefined ? 12 : o.adv, ret = o.ret === undefined ? 9 : o.ret, wind = o.fast ? 0.14 : 0.28, hitT = wind + (o.fast ? 0.12 : 0.18);
    c.key(a, wind, atk[0]).key(a, hitT, atk[1], c.A[a].x + s * adv, { ease: 'in' });
    c.key(b, hitT - 0.04, def).key(b, hitT + 0.02, def, c.A[b].x + s * ret);
    const mx = (c.A[a].x + c.A[b].x) / 2, my = (cy(a) + cy(b)) / 2 - (kind === 'low' ? -8 : 4);
    if (o.miss) c.fxAt(hitT, 'slash', { x: mx, y: my, a0: s > 0 ? -2.6 : -0.6, a1: s > 0 ? -0.4 : -2.6, r: 18 }, 0.3);
    else { c.fxAt(hitT, 'spark', { x: mx, y: my }); if (o.shake) c.fxAt(hitT, 'shake'); }
    c.key(a, hitT + 0.3, 'guard').key(b, hitT + 0.3, 'guard'); c.hold(hitT + 0.3); c.t += hitT + 0.3 + (o.pause || 0); return c;
  };
  c.flurry = function (a, b, n, o) { o = o || {}; c.trailFor(n * 0.42); const kinds = o.kinds || ['high', 'low', 'thrust', 'side']; for (let i = 0; i < n; i++) c.cut(a, b, kinds[i % kinds.length], { fast: true, adv: 8, ret: 7, shake: i === n - 1 }); return c; };
  c.bind = function (a, b, dt) {
    const s = dirTo(a, b), m = (c.A[a].x + c.A[b].x) / 2;
    c.key(a, 0.25, 'guard', m - s * 11).key(b, 0.25, 'guard', m + s * 11); c.t += 0.25;
    const n = Math.floor(dt / 0.4); for (let i = 0; i < n; i++) { const push = (i % 2 ? 3 : -3); c.key(a, 0.4, i % 2 ? 'parry' : 'guard', m - s * 11 + push).key(b, 0.4, i % 2 ? 'guard' : 'parry', m + s * 11 + push); c.fxAt(0.38, 'spark', { x: m + push, y: (cy(a) + cy(b)) / 2 - 6, silent: i % 2 === 1 }, 0.25); if (i === n - 1) c.fxAt(0.38, 'shake'); c.t += 0.4; }
    c.key(a, 0.45, 'recoil', c.A[a].x - s * 26, { lift: 0, arc: 10 }).key(b, 0.45, 'recoil', c.A[b].x + s * 26, { lift: 0, arc: 10 }); c.fxAt(0.4, 'dust', { x: c.A[a].x - s * 26, y: c.A[a].y }, 0.5).fxAt(0.4, 'dust', { x: c.A[b].x + s * 26, y: c.A[b].y }, 0.5); c.hold(0.45); c.t += 0.45;
    c.key(a, 0.25, 'guard').key(b, 0.25, 'guard'); c.t += 0.25; return c;
  };
  c.dash = function (a, b, gap, dt) { const s = dirTo(a, b); c.fxAt(0, 'rush', { dir: s }, dt); c.key(a, dt, 'run', c.A[b].x - s * gap, { run: true }); c.hold(dt); c.t += dt; c.key(a, 0.1, 'guard'); c.t += 0.1; return c; };
  c.leap = function (a, b, o) {   // Sprungangriff aus der Luft, b weicht aus
    o = o || {}; const s = dirTo(a, b); c.fxAt(0.1, 'rush', { dir: s }, 0.5);
    c.key(a, 0.3, 'crouch').key(a, 0.75, 'high', c.A[b].x - s * 16, { lift: 0, arc: o.arc || 28 }).key(a, 0.9, 'lowCut', c.A[a].x, { ease: 'in' });
    c.key(b, 0.7, 'crouch', c.A[b].x + s * (o.dodge || 22)).key(b, 0.95, 'guard');
    c.fxAt(0.88, 'slash', { x: c.A[a].x + s * 14, y: cy(b) + 10, a0: s > 0 ? -2.4 : -0.7, a1: s > 0 ? 0.3 : -3.4, r: 22 }, 0.35).fxAt(0.9, 'dust', { x: c.A[a].x + s * 6, y: c.A[a].y }, 0.6).fxAt(0.9, 'shake');
    c.hold(0.95); c.t += 0.95; c.key(a, 0.3, 'guard').key(b, 0.2, 'guard'); c.hold(0.3); c.t += 0.3; return c;
  };
  c.vault = function (a, b) {   // a springt über b hinweg und landet auf der anderen Seite
    const s = dirTo(a, b), land = c.A[b].x + s * 34; c.fxAt(0.1, 'rush', { dir: s }, 0.6);
    c.key(a, 0.25, 'crouch').key(a, 0.75, 'high', land, { lift: 0, arc: 44, ease: 'lin' }).key(a, 0.95, 'crouch', land); c.A[a].d = s > 0 ? 'L' : 'R';
    c.key(b, 0.5, 'parry').key(b, 0.9, 'guard'); c.A[b].d = s > 0 ? 'R' : 'L'; c.key(b, 1.0, 'guard');
    c.fxAt(0.95, 'dust', { x: land, y: c.A[a].y }, 0.6); c.hold(1.0); c.t += 1.0; c.key(a, 0.3, 'guard'); c.hold(0.3); c.t += 0.3; return c;
  };
  c.dodge = function (a, b) { const s = dirTo(a, b); c.key(a, 0.2, 'guard').key(a, 0.38, 'thrust', c.A[a].x + s * 16, { ease: 'in' }); c.key(b, 0.34, 'recoil', c.A[b].x + s * 14); c.fxAt(0.36, 'slash', { x: (c.A[a].x + c.A[b].x) / 2, y: cy(b), a0: -0.3, a1: 0.3, r: 26 }, 0.25); c.key(a, 0.7, 'guard').key(b, 0.7, 'guard'); c.hold(0.7); c.t += 0.7; return c; };
  c.kick = function (a, b) { const s = dirTo(a, b); c.key(a, 0.22, 'kick', c.A[a].x + s * 6); c.key(b, 0.26, 'stagger', c.A[b].x + s * 22); c.fxAt(0.24, 'hit', { ms: 70 }).fxAt(0.3, 'dust', { x: c.A[b].x + s * 22, y: c.A[b].y }, 0.5); c.key(a, 0.6, 'guard').key(b, 0.75, 'guard'); c.hold(0.75); c.t += 0.75; return c; };
  c.hit = function (a, b, o) {   // Treffer mit Blut und Trefferstopp
    o = o || {}; const s = dirTo(a, b); c.key(a, 0.22, o.wind || 'guard').key(a, 0.4, o.atk || 'lowCut', c.A[a].x + s * (o.adv || 14), { ease: 'in' });
    c.key(b, 0.42, o.react || 'stagger', c.A[b].x + s * (o.knock || 16));
    c.fxAt(0.4, 'slash', { x: (c.A[a].x + c.A[b].x) / 2 + s * 6, y: cy(b) + (o.dy || 0), a0: s > 0 ? -2.6 : -0.5, a1: s > 0 ? -0.5 : -2.6, r: 20 }, 0.3).fxAt(0.4, 'hit', { ms: o.ms || 110 }).fxAt(0.42, 'spray', { x: c.A[b].x - s * 4, y: cy(b) + (o.dy || 0), a: s > 0 ? -0.5 : -2.6 }, 0.7);
    if (o.end) { c.hold(0.42); c.t += 0.42; return c; }
    c.key(a, 0.8, 'ready').key(b, 0.95, o.after || 'guard'); c.hold(0.95); c.t += 0.95; return c;
  };
  c.pass = function (a, b, o) {   // Durchgang: beide stürmen aneinander vorbei, ein Schnitt
    o = o || {}; const s = dirTo(a, b), xa = c.A[a].x, xb = c.A[b].x;
    c.fxAt(0, 'rush', { dir: s }, 0.6);
    c.key(a, 0.55, 'run', xb + s * (o.overA || 30), { run: true }).key(b, 0.55, 'run', xa - s * (o.overB || 30), { run: true });
    c.fxAt(0.3, 'flash').fxAt(0.3, 'slash', { x: (xa + xb) / 2, y: cy(a), a0: -0.2, a1: 0.2, r: 34 }, 0.4).fxAt(0.3, 'sfx', 'hieb');
    c.t += 0.55; c.key(a, 0.25, 'lowCut').key(b, 0.25, 'lowCut'); c.hold(0.25); c.t += 0.25; return c;
  };
  c.build = function (extra) {
    const out = { dur: +(c.t).toFixed(2), actors: {}, fx: c.fx, cam: c.cam, slow: c.slow, trail: c.trail, marks: c.marks };
    Object.keys(c.A).forEach(function (k) { const a = c.A[k]; a.keys.sort(function (p, q) { return p.t - q.t; }); out.actors[k] = Object.assign({}, a.def, { keys: a.keys }); });
    out.fx.sort(function (p, q) { return p[0] - q[0]; });
    return Object.assign(out, extra || {});
  };
  return c;
};
})(FS);
