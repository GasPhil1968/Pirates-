/* cines.js — die Zwischensequenzen der Geschichte. Sie zeigen, was bisher nur erzählt wurde:
   die Flutnacht (Akt I), Kaedes Mann und Kiris Lehrer (Akt II), Hanazawa – Ren und Daigo als Jungen (Akt III),
   die Wahrheit aus Daigos Sicht (Akt IV), den Morgen am Tor und Suginos Rechnung (Akt V).
   Jede Einstellung: gemalter Hintergrund (paint), Bewegtes (draw), Untertitel (sub), Geräusche (sfx). */
(function (FS) {
'use strict';
const F = FS.F, R = FS.R, ramp = FS.ramp, hash = FS.hash, C = FS.CA, INS = FS.INSERTS, W = 320, H = 144;

// ------------------------------------------------------------------ Besetzung der Rückblenden (Varianten vorhandener Figuren)
function variant(id, base, o) { const b = FS.CAST[base]; if (!b) return; const c = Object.assign({}, b, { id: id, name: o.name }); ['top', 'low', 'sash', 'inner', 'hair', 'skin', 'acc'].forEach(function (k) { if (o[k]) c[k] = R(o[k]); }); if (o.H) c.H = o.H; if (o.extras) c.extras = o.extras; if (o.hairStyle) c.hairStyle = o.hairStyle; FS.CAST[id] = c; }
variant('tadaoki', 'tadamasa', { name: 'Tadaoki-sama', top: 'k1 k2 g0 g1 g2', low: 'k0 k1 k2 g0 g1', hair: 'g2 g3 g4 g5', sash: 'i0 i1 i2 i3' });
variant('yasuda', 'daigo', { name: 'Yasuda-taichō', top: 'i0 i1 i2 i3 i4', low: 'g0 g1 g2 g3 g4', sash: 'k1 k2 g0 g1' });
variant('renJung', 'ren', { name: 'Ren', H: 44, top: 'i1 i2 i3 i4 n6', low: 'c0 c1 c2 c3 c4', extras: [] });
variant('daigoJung', 'daigo', { name: 'Daigo', H: 46, top: 'b2 b3 b4 b5 b6', low: 'g1 g2 g3 g4 g5', extras: [] });
variant('okiku', 'ochika', { name: 'Okiku', H: 42, top: 'q1 q2 q3 q4 q5', sash: 'w1 w2 w3 w4' });
variant('meister', 'bunzo', { name: 'Meister Jōun', top: 'c0 c1 c2 c3 c4', low: 'b1 b2 b3 b4 b5', hair: 'g3 g4 g5 g6' });
variant('kiriJung', 'kiri', { name: 'Kiri', H: 40, top: 'c1 c2 c3 c4 c5' });
variant('suginoJung', 'kotaro', { name: 'Sugino', top: 'g1 g2 g3 g4 g5', low: 'g0 g1 g2 g3 g4' });
variant('bauer', 'matsuzo', { name: 'Bauer', top: 'g1 g2 g3 g4 g5', low: 'c0 c1 c2 c3 c4' });

// ------------------------------------------------------------------ Bausteine
const night = FS.stepLut(-1), dark2 = FS.stepLut(-2), shadow = C.shadowLut;
function roomBg(id, act, flags, lut) { return function () { const G = { act: act, flags: flags || {}, rs: {}, inv: [], heart: {}, night: {} }; const Rm = FS.ROOMS[id]; const S = Rm.init ? Rm.init(G) : {}; let b = Rm.paint(S, G); if (FS.WORLD && FS.WORLD.dress) b = FS.WORLD.dress(b, id, S, G); if (lut) { b = b.clone(); b.map(0, 0, b.w, b.h, lut); } return b; }; }
function insShot(id, extra) { const I = INS[id]; return Object.assign({ dur: I.dur, paint: function () { return I.img(); }, draw: function (fb, t) { I.draw(fb, t, {}); } }, extra || {}); }
function black() { return C.img(W, H, F.k0); }
function closeUp(id, expr, s, extra) { return Object.assign({ paint: function () { const b = C.img(); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) b.px(x, y, ramp(R((extra && extra.bgR) || 'k0 k1 n0 n1 n2'), 0.22 + Math.max(0, 1 - Math.hypot((x - 150) / 120, (y - 60) / 90)) * 0.45 + (FS.fbm(x * 0.02, y * 0.04, 2) - 0.5) * 0.3, x, y)); return b; }, draw: function (fb, t) { const sc = s || 2; C.portrait(fb, id, expr, Math.round(160 - 24 * sc), Math.round(134 - 56 * sc), sc); } }, extra || {}); }
function wet(b, y0) { for (let y = y0; y < H; y++) for (let x = 0; x < W; x++) if (hash(x >> 2, y) > 0.86) b.px(x, y, FS.UP[b.get(x, y)]); }

// ================================================================== AKT I · Die Flutnacht
FS.cine('flutnacht', { title: 'I · Die Flutnacht', thumb: [5, 0.6], act: 1, tone: 'memory', music: 'nacht', shots: [
  { dur: 6.6, pan: [320, 0], trans: 'fade', flash: [0.9, 4.2], sfx: [[0, 'hyoshigi'], [0.8, 'donner'], [4.1, 'donner']],
    paint: function () { const b = C.img(640, 144); C.sky(b, 0, 0, 640, 100, 'storm', { clouds: 3, band: 0.18, pow: 0.75 }); C.hills(b, 0, 640, 84, 22, 'n1 n2 n3 g1', 5, 0.009);
      FS.WORLD.titleCastle(b, 472, 80); C.roofs(b, 0, 640, 98, 'n1 n2 n3', 10, 11, true); C.roofs(b, 0, 640, 106, 'k1 n1 n2', 13, 17, true);
      C.gate(b, 112, 116, 0.5, {}); C.ground(b, 0, 114, 640, 30, 'k0 n0 n1', { v: 0.2 });
      C.kasumi(b, [[20, 260, 30, 8], [300, 610, 44, 9], [150, 420, 90, 7], [460, 640, 100, 6], [0, 140, 70, 6]], 'n3 n4 n5'); return b; },
    draw: function (fb, t, v) { C.water(fb, 0, 118, W, 16, t, 'night', v.kx); [95, 129].forEach(function (x) { C.torch(fb, x - v.kx, 82, t, 0.6, { noPole: true, s: 0.9 }); }); C.rain(fb, t, { n: 90, c: F.n4, c2: F.n3 }); },
    sub: [[0.8, 6.2, 'Vor drei Jahren. Die Nacht des Hochwassers.']] },
  { dur: 6.4, trans: 'ink', paint: function () { const b = C.img(); C.sky(b, 0, 0, W, 60, 'storm', { band: 0.25 }); C.gate(b, 160, 126, 1.12, {}); C.ground(b, 0, 126, W, 18, 'k0 k1 g0 g1', { v: 0.3 }); wet(b, 126); return b; },
    draw: function (fb, t) { [122, 198].forEach(function (x) { C.torch(fb, x, 54, t, 1, { noPole: true }); });
      C.fig(fb, 'ren', t < 4.2 ? 'hilt' : 'stand', 'R', 1.6, 92, 132, { lut: night, t: t });
      C.fig(fb, 'tadaoki', t > 4.2 ? 'point' : 'stand', 'R', 1.62, 230, 132, { dir: 'L', lut: night, t: t });
      C.rain(fb, t, { n: 80, c: F.g3, c2: F.g2 }); },
    sub: [[0.4, 2.8, '„Verlass das Tor, Ren. Hol die Familien aus dem Wasser.“', 'Tadaoki-sama'], [2.9, 4.3, '„Tono – das Tor …“', 'Ren'], [4.4, 6.2, '„Das ist ein Befehl.“', 'Tadaoki-sama']] },
  { dur: 2.8, paint: function () { const b = black(); C.paintEyes(b, 'ren', 's', 34, 76); return b; }, sfx: [[0.1, 'puls']], draw: function (fb, t) { C.rain(fb, t, { n: 40, c: F.n3, c2: F.n2 }); } },
  { dur: 6.2, trans: 'cut', paint: function () { const b = C.img(); C.sky(b, 0, 0, W, 80, 'storm', { clouds: 7 }); C.roofs(b, 0, W, 84, 'k1 n0 n1', 16, 23, false); for (let y = 84; y < 100; y++) for (let x = 0; x < W; x++) if (hash(x >> 3, 7) > 0.5) b.px(x, y, F.k1); return b; },
    draw: function (fb, t) { C.water(fb, 0, 92, W, 42, t, 'night'); const x = 80 + t * 12;
      const r = C.fig(fb, 'ren', C.walk('ren', t, 3.2), 'R', 1.5, x, 140, { lut: night, t: t, mask: function (xx, yy) { return yy < 108; } });
      C.fig(fb, 'kotaro', 'sitBier', 'R', 0.7, x - 3, 70, { lut: night }); C.fig(fb, 'kotaro', 'reachMid', 'R', 0.8, x + 26, 122, { dir: 'L', lut: night, mask: function (xx, yy) { return yy < 112; } });
      C.splash(fb, x, 108, (t * 1.3) % 1, 14, { c: F.n5, c2: F.n6 }); C.rain(fb, t, { n: 100, c: F.n4, c2: F.n3 }); },
    sub: [[0.5, 5.8, 'Ich trug Kinder durch den Fluss, bis ich meine Arme nicht mehr spürte.']] },
  insShot('blutpfosten', { trans: 'ink', sub: [[0.3, 3.2, 'Als ich zurückkam, war das Tor leer.']] }),
  insShot('maske', { sub: [[0.3, 3.4, 'Blut am Pfosten. Eine Maske im Wasser.']] }),
  { dur: 3.8, paint: function () { const b = C.img(); C.sky(b, 0, 0, W, 90, 'night', { band: 0.3 }); C.gate(b, 270, 120, 0.7, {}); C.ground(b, 0, 118, W, 26, 'k0 k1 n0', { v: 0.15 }); return b; },
    sfx: [[0.2, 'schritte'], [1.6, 'schritte']], draw: function (fb, t) { const k = t / 3.8; [[60, 0], [110, 0.3], [160, 0.15], [210, 0.45], [250, 0.2]].forEach(function (q, i) { const sc = 0.9 + k * 0.5 + q[1] * 0.2, x = q[0] + Math.sin(i + t) * 2, y = 128 + k * 8; C.fig(fb, 'wache', C.walk('wache', t + i, 4), 'F', sc, x, y, { lut: shadow, t: t }); C.torch(fb, x + 8 * sc, y - 46 * sc, t + i, 0.8 * sc, { noPole: true }); }); C.rain(fb, t, { n: 60, c: F.n3, c2: F.n2 }); },
    sub: [[0.3, 3.5, 'Fackeln. Stimmen, die meinen Namen riefen.']] },
  { dur: 3.6, out: 'white', flash: [3.0], paint: function () { const b = C.img(); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) b.px(x, y, ramp(R('k0 k1 n0 n1'), 0.2 + x / W * 0.25, x, y)); return b; },
    draw: function (fb, t) { FS.glow(fb, 320, 70, 70, t, 1.2); C.figRim(fb, 'ren', 'stand', 'R', 2.3, 150, 152, { light: 'R', rim: F.o2, rim2: F.o1, t: t }); const k = Math.min(1, Math.max(0, (t - 0.6) / 1.6)); C.mask(fb, 158, 96 - k * 42, 0.85, {}); C.rain(fb, t, { n: 50, c: F.n3, c2: F.n2 }); },
    sub: [[0.4, 2.9, 'Ich duckte mich ins Dunkel und hielt mir die Maske vors Gesicht.']] },
  { dur: 4.4, trans: 'white', tone: 'film', pan: [150, 170], paint: roomBg('buehne', 1, { 'p0.gereist': true }),
    sub: [[0.5, 4.2, 'Und dann stand ich auf einer Bühne. Vierhundert Jahre später.']] },
  { dur: 5.8, trans: 'ink', tone: 'memory', paint: function () { const b = C.img(); for (let y = 10; y < 58; y++) for (let x = 0; x < W; x++) b.px(x, y, FS.tex.planksV(x, y, R('k0 b0 b1 b2'), 12, 5)); for (let i = 0; i < 6; i++) FS.shoji ? FS.shoji(b, 20 + i * 48, 14, 44, 34, { lit: true }) : 0; b.rect(0, 56, W, 6, F.b1); C.gravel(b, 0, 62, W, 82, {}); return b; },
    draw: function (fb, t) { C.fig(fb, 'sugino', 'seiza', 'L', 1.15, 214, 58, { dir: 'L' }); C.fig(fb, 'wache', 'guard', 'L', 1.1, 286, 60, { dir: 'L' }); C.fig(fb, 'daigo', 'seizaBow', 'R', 1.45, 112, 122, { t: t }); },
    sub: [[0.4, 3.0, 'Vor Gericht sagte Daigo, mein Waffenbruder, er habe mich das Tor verlassen sehen.'], [3.1, 5.6, 'Den Befehl hat er verschwiegen.']] }
] });

// ================================================================== AKT II · Kaedes Mann
FS.cine('kaede', { title: 'II · Kaede zählt', thumb: [3, 0.6], act: 2, tone: 'memory', music: 'nacht', shots: [
  { dur: 6.2, trans: 'fade', paint: roomBg('kueche', 2, {}, FS.LUT.night), sfx: [[0, 'glocke']],
    draw: function (fb, t) { C.fig(fb, 'yasuda', t < 3 ? 'hilt' : 'stand', 'R', 1.55, 116, 130, { t: t }); C.fig(fb, 'kaede', 'stand', 'L', 1.45, 214, 130, { dir: 'L', t: t }); FS.lantern(fb, 194, 82, 8, 10, true); FS.glow(fb, 198, 88, 20, t, 1.2); },
    sub: [[0.4, 3.4, '„Das Tor braucht mich heute Nacht. Zähl die Säcke, Kaede.“', 'Yasuda-taichō'], [3.5, 6.0, '„Morgen zählen wir zusammen.“', 'Yasuda-taichō']] },
  insShot('soroban', { sub: [[0.4, 3.2, 'Er kam nicht zurück. Ich zählte trotzdem.', 'Kaede']] }),
  { dur: 5.6, trans: 'ink', paint: function () { const b = C.img(); C.sky(b, 0, 0, W, 70, 'grey', { band: 0.1 }); C.hills(b, 0, W, 72, 10, 'g1 g2 g3 g4', 9, 0.02); C.ground(b, 0, 96, W, 48, 'k1 g0 g1 g2', { v: 0.4 }); for (let y = 76; y < 96; y++) for (let x = 0; x < W; x++) b.px(x, y, ramp(R('g1 g2 g3 t3'), 0.4 + Math.sin(x * 0.2 + y) * 0.06, x, y));
      b.poly([[170, 118], [252, 114], [258, 126], [174, 130]], function (x, y) { return ramp(R('c2 c3 c4 c5'), 0.45 + ((x + y) % 4 === 0 ? 0.2 : 0), x, y); }); b.thick(176, 132, 238, 128, 1.2, F.k1); b.thick(186, 133, 196, 131, 1.4, F.b2); return b; },
    draw: function (fb, t) { C.fig(fb, 'kaede', 'seiza', 'B', 1.45, 136, 120, { t: t }); C.rain(fb, t, { n: 30, c: F.g4, c2: F.g3, speed: 200 }); },
    sub: [[0.5, 5.2, '„Treibholz“, sagten sie. Ich habe die Wunde gesehen.', 'Kaede']] },
  { dur: 6.2, trans: 'cut', paint: function () { const b = C.img(); C.sky(b, 0, 0, W, 40, 'night', { band: 0.3 }); C.kura(b, 60, 40, 200, 90); C.ground(b, 0, 128, W, 16, 'k0 k1 g0', { v: 0.2 }); b.map(0, 0, W, H, FS.LUT.night); b.map(0, 0, W, H, FS.stepLut(-1)); return b; },
    draw: function (fb, t) { C.fig(fb, 'kaede', 'reachMid', 'R', 1.4, 134, 134, { lut: night, t: t }); C.fig(fb, 'kotaro', 'stand', 'L', 1.0, 196, 134, { dir: 'L', lut: night }); fb.ellipse(170, 116, 9, 7, F.c2); fb.ring(170.5, 110.5, 3, 2, F.c4); FS.lantern(fb, 108, 116, 8, 10, true); FS.glow(fb, 112, 120, 24, t, 1.3); },
    sub: [[0.4, 3.0, 'Was fehlte, schrieb ich den Toten zu.', 'Kaede'], [3.1, 6.0, 'Die Toten haben nie widersprochen.', 'Kaede']] },
  closeUp('kaede', '', 2, { dur: 4.2, trans: 'ink', sub: [[0.3, 4.0, '„Fällst du siebenmal, steh achtmal auf.“ Das hat er immer gesagt.', 'Kaede']] })
] });

// ================================================================== AKT II · Kiris Lehrer
FS.cine('lehrer', { title: 'II · Der Meister schnitzt die Augen zuletzt', thumb: [1, 0.6], act: 2, tone: 'memory', music: 'werkstatt', shots: [
  { dur: 5.2, trans: 'fade', paint: roomBg('werkstatt', 2, {}), sfx: [[0.2, 'meissel'], [1.4, 'meissel']],
    draw: function (fb, t) { C.fig(fb, 'meister', 'reachLow', 'R', 1.45, 160, 126, { t: t }); C.fig(fb, 'kiriJung', 'stand', 'R', 1.1, 112, 126, { t: t }); },
    sub: [[0.4, 4.8, 'Vor Jahren. Kiri, zwölf. Ihr Meister schnitzt die Maske für den jungen Fürsten.']] },
  insShot('schnitz', { sub: [[0.4, 3.6, '„Die Augen schnitzt man zuletzt. Sonst sieht sie dir bei der Arbeit zu.“', 'Meister Jōun']] }),
  { dur: 5.4, trans: 'cut', paint: roomBg('werkstatt', 2, {}),
    draw: function (fb, t) { C.fig(fb, 'meister', 'reachMid', 'R', 1.45, 158, 126, { t: t }); C.fig(fb, 'kiriJung', 'point', 'R', 1.1, 112, 126, { t: t }); if (FS.RAETSEL) FS.RAETSEL.mini(fb, 186, 90, t < 2.6); },
    sub: [[0.3, 2.6, '„Was legt Ihr da hinein, Meister?“', 'Kiri'], [2.7, 5.2, '„Holz für ein Gesicht, das eines Tages bricht.“', 'Meister Jōun']] },
  { dur: 5.2, trans: 'cut', paint: roomBg('werkstatt', 2, {}), sfx: [[1.2, 'holz'], [1.7, 'holz']],
    draw: function (fb, t) { C.fig(fb, 'meister', 'stand', 'L', 1.45, 196, 126, { dir: 'L', t: t }); const sh = t > 1.1 && t < 2.2 ? Math.round(Math.sin(t * 40) * 1.5) : 0; C.fig(fb, 'kiriJung', 'reachMid', 'R', 1.1, 132 + sh, 126, { t: t }); if (FS.RAETSEL) FS.RAETSEL.mini(fb, 146 + sh, 92, false); },
    sub: [[0.3, 2.5, '„Und wie geht es auf?“', 'Kiri'], [2.6, 5.0, '„Wenn du gelernt hast zu warten. Keinen Tag früher.“', 'Meister Jōun']] },
  closeUp('kiri', 'l', 2, { dur: 4.2, trans: 'ink', tone: 'film', sub: [[0.3, 4.0, '„Ein Riss, den man versteckt, bricht wieder.“ Jetzt verstehe ich ihn.', 'Kiri']] })
] });

// ================================================================== AKT III · Hanazawa
function summerBank(withWater) { return function () { const b = C.img(480, 144); C.sky(b, 0, 0, 480, 70, 'summer', { band: 0.2, clouds: 2 }); C.hills(b, 0, 480, 66, 18, 'p2 p3 p4 m3', 4, 0.01);
  for (let y = 66; y < 96; y++) for (let x = 0; x < 480; x++) b.px(x, y, ramp(R('p2 p3 p4 p5 m4'), 0.45 + ((y - 66) % 5 === 0 ? -0.18 : 0) + (FS.noise(x * 0.04, y * 0.3) - 0.5) * 0.2, x, y));
  for (let y = 96; y < 144; y++) for (let x = 0; x < 480; x++) b.px(x, y, ramp(R('t2 t3 t4 t5 t6'), 0.5 + (y - 96) / 140 + Math.sin(x * 0.1 + y * 0.6) * 0.05, x, y)); return b; }; }
FS.cine('hanazawa', { title: 'III · Hanazawa', thumb: [1, 0.6], act: 3, tone: 'summer', music: 'liebe', shots: [
  { dur: 5.2, trans: 'white', pan: [0, 150], paint: summerBank(), sfx: [[0, 'glocke'], [0.6, 'zikade'], [3, 'zikade']],
    draw: function (fb, t, v) { C.water(fb, 0, 100, W, 34, t, 'summer', v.kx); },
    sub: [[0.5, 4.8, 'Hanazawa. Der Sommer, in dem wir vierzehn waren.']] },
  { dur: 6.0, paint: summerBank(), pan: [80, 80], sfx: [[0.3, 'zikade']],
    draw: function (fb, t) { const x = 128 + t * 7; C.ox(fb, x, 122, 1.5, t, {}); C.fig(fb, 'renJung', 'sitBier', 'R', 1.0, x + 6, 96, { t: t }); C.fig(fb, 'daigoJung', 'sitBier', 'R', 1.0, x - 12, 95, { t: t }); C.water(fb, 0, 112, W, 22, t, 'summer'); C.fig(fb, 'okiku', 'stand', 'R', 0.9, 40, 100, { t: t }); },
    sub: [[0.4, 2.7, '„Ein Ochse trägt zwei, hast du gesagt!“', 'Daigo'], [2.8, 5.8, '„Er trägt uns ja. Nur nicht ans Ufer.“', 'Ren']] },
  { dur: 2.8, paint: summerBank(), pan: [80, 80], sfx: [[0.3, 'platsch'], [0.5, 'platsch']], shake: [[0.3, 0.4]],
    draw: function (fb, t) { const x = 178; C.ox(fb, x, 126 + Math.min(8, t * 12), 1.5, t, {}); C.fig(fb, 'renJung', 'stagger', 'R', 1.0, x + 18, 112 + t * 10, { t: t }); C.fig(fb, 'daigoJung', 'stagger', 'L', 1.0, x - 20, 110 + t * 12, { t: t, dir: 'L' }); C.water(fb, 0, 112, W, 22, t, 'summer'); C.splash(fb, x, 112, Math.min(1, t / 1.6), 40, {}); } },
  { dur: 5.8, paint: function () { const b = C.img(); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) b.px(x, y, y < 50 ? ramp(R('p2 p3 p4 m3'), 0.4 + (FS.noise(x * 0.05, y * 0.1) - 0.5) * 0.4, x, y) : ramp(R('t2 t3 t4 t5 t6'), 0.45 + Math.sin(x * 0.12 + y * 0.5) * 0.05 + (y - 50) / 300, x, y)); return b; },
    draw: function (fb, t) { C.fig(fb, 'daigoJung', 'reachMid', 'R', 1.6, 132, 150, { t: t }); C.fig(fb, 'renJung', 'stand', 'L', 1.55, 196, 150, { t: t, dir: 'L' }); C.water(fb, 0, 98, W, 36, t, 'summer'); },
    sub: [[0.4, 3.0, '„Halt dich an mir fest. Ich lass nicht los.“', 'Daigo'], [3.1, 5.6, '„Wer zuerst loslässt, zahlt den Sake.“', 'Ren']] },
  { dur: 4.2, paint: summerBank(), pan: [20, 20], sfx: [[0.4, 'lachen']],
    draw: function (fb, t) { C.fig(fb, 'okiku', Math.floor(t * 4) % 2 ? 'cheer' : 'stand', 'R', 1.4, 100, 104, { t: t }); C.ox(fb, 230, 118, 1.3, t, { dir: 'L' }); C.water(fb, 0, 112, W, 22, t, 'summer'); },
    sub: [[0.4, 4.0, 'Okiku applaudierte. Dem Ochsen.']] }
] });

// ================================================================== AKT IV · Die Wahrheit der Flutnacht
FS.cine('wahrheit', { title: 'IV · Was Daigo vom Turm sah', thumb: [0, 0.6], act: 4, tone: 'memory', music: 'nacht', shots: [
  { dur: 5.2, trans: 'ink', sfx: [[0.2, 'donner']], paint: function () { const b = C.img(); C.sky(b, 0, 0, W, 40, 'storm', { band: 0.3 }); for (let y = 40; y < H; y++) { const k = (y - 40) / 104; for (let x = 0; x < W; x++) { const u = (x - 160) / (60 + k * 200); b.px(x, y, (Math.abs(u) > 1) ? ramp(R('k0 k1 n0'), 0.3, x, y) : FS.tex.stone(Math.round(x / (0.6 + k)), y, R('k1 g0 g1 g2'))); } } return b; },
    draw: function (fb, t) { C.fig(fb, 'tadaoki', 'point', 'L', 0.7, 150, 96, { dir: 'L', lut: night }); const rx = 168 + t * 28; C.fig(fb, 'ren', C.runPose('ren', t), 'R', 0.7, rx, 98, { lut: night, t: t }); [124, 196].forEach(function (x) { C.torch(fb, x, 74, t, 0.5, { noPole: true }); });
      fb.rect(0, 118, W, 6, F.b1); fb.hl(0, W - 1, 118, F.b3); FS.glow(fb, 160, 74, 50, t, 0.9); C.figRim(fb, 'daigo', 'stand', 'B', 2.4, 56, 196, { light: 'R', rim: F.n5, rim2: F.n4, t: t }); C.rain(fb, t, { n: 80, c: F.n4, c2: F.n3 }); },
    sub: [[0.4, 4.9, 'Ich stand auf dem Turm. Ich sah, wie er dich fortschickte.', 'Daigo']] },
  { dur: 5.6, paint: function () { const b = C.img(); C.sky(b, 0, 0, W, 60, 'storm', { band: 0.25 }); C.gate(b, 150, 126, 1.0, {}); C.ground(b, 0, 126, W, 18, 'k0 k1 g0', { v: 0.3 }); wet(b, 126); return b; },
    draw: function (fb, t) { C.fig(fb, 'tadaoki', 'stand', 'R', 1.5, 140, 132, { lut: night, t: t }); const sx = Math.max(226, 300 - t * 30); C.fig(fb, 'sugino', t < 2.5 ? C.walk('sugino', t, 4) : 'stand', 'L', 1.5, sx, 132, { dir: 'L', lut: night, t: t }); [sx + 30, sx + 56].forEach(function (x, i) { C.fig(fb, 'wache', C.walk('wache', t + i, 4), 'L', 1.35, x, 132, { dir: 'L', lut: night, t: t }); C.torch(fb, x - 6, 80, t + i, 0.9, { noPole: true }); }); C.rain(fb, t, { n: 70, c: F.g3, c2: F.g2 }); },
    sub: [[0.3, 2.7, '„Ukon. Ich weiß von den Booten.“', 'Tadaoki-sama'], [2.8, 5.4, '„Dann wisst Ihr zu viel, Schwager.“', 'Sugino']] },
  { dur: 4.4, paint: function () { const b = C.img(); C.sky(b, 0, 0, W, 60, 'storm', { band: 0.25 }); C.gate(b, 150, 126, 1.0, {}); C.ground(b, 0, 126, W, 18, 'k0 k1 g0', { v: 0.3 }); return b; },
    sfx: [[1.1, 'zieh'], [1.4, 'klinge'], [1.5, 'treffer'], [2.3, 'fall']], shake: [[1.5, 0.3]],
    draw: function (fb, t) { C.fig(fb, 'tadaoki', 'stand', 'R', 1.5, 120, 132, { lut: night, t: t }); C.fig(fb, 'yasuda', t < 1.5 ? 'guard' : (t < 2.2 ? 'stagger' : 'lying'), 'R', 1.55, t < 2.2 ? 178 : 168, t < 2.2 ? 132 : 128, { lut: night, t: t }); C.fig(fb, 'sugino', t < 1.2 ? 'draw' : 'strike', 'L', 1.5, 226, 132, { dir: 'L', lut: night, t: t });
      if (t > 1.35 && t < 1.6) { fb.line(150, 60, 230, 100, F.l1); fb.line(151, 61, 231, 101, F.g5); } C.rain(fb, t, { n: 70, c: F.g3, c2: F.g2 }); },
    sub: [[0.2, 1.3, '„Nicht den Fürsten!“', 'Yasuda-taichō']] },
  { dur: 3.6, flash: [1.0], sfx: [[0.9, 'treffer']], paint: function () { const b = C.img(); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) b.px(x, y, ramp(R('k0 k1 n0 n1 r1'), 0.15 + Math.max(0, 1 - Math.hypot(x - 160, y - 70) / 150) * 0.7, x, y)); return b; },
    draw: function (fb, t) { FS.glow(fb, 160, 70, 80, t, 1.3); C.figRim(fb, 'tadaoki', t < 1 ? 'guard' : 'recoil', 'R', 2.2, 126, 156, { light: 'R', rim: F.o2, rim2: F.o1, t: t }); C.figRim(fb, 'sugino', t < 0.9 ? 'guard' : 'thrust', 'L', 2.2, 196, 156, { dir: 'L', light: 'L', rim: F.o2, rim2: F.o1, t: t }); if (t > 1.0) C.ink(fb, 150, 70, 4, 21, F.r3, Math.min(1.6, (t - 1) * 3)); C.rain(fb, t, { n: 60, c: F.n3, c2: F.n2 }); } },
  { dur: 3.2, paint: function () { const b = black(); C.paintEyes(b, 'daigo', 'o', 34, 76); return b; }, sfx: [[0.1, 'puls']], draw: function (fb, t) { C.rain(fb, t, { n: 40, c: F.n3, c2: F.n2 }); },
    sub: [[0.3, 3.0, 'Ich habe mich abgewandt. Eine Herzschlaglänge.', 'Daigo']] },
  { dur: 3.4, out: 'fade', paint: function () { const b = C.img(); for (let y = 0; y < H; y++) for (let x = 0; x < 70; x++) b.px(x, y, FS.tex.planksV(x, y, R('k0 b0 b1 b2'), 20, 3)); return b; },
    draw: function (fb, t) { C.water(fb, 0, 100, W, 44, t, 'night'); FS.glow(fb, 250, 30, 90, t, 1.2, 'cool'); C.torch(fb, 46, 58, t, 1.1, { noPole: true }); C.fig(fb, 'tadaoki', 'kneelHurt', 'R', 1.6, 170, 146, { t: t, mask: function (x, y) { return y < 112; } }); const k = Math.min(1, Math.max(0, (t - 0.4) / 2)); C.mask(fb, 186 + k * 4, 104 - k * 40, 0.75, {}); C.rain(fb, t, { n: 50, c: F.n4, c2: F.n3 }); } },
  { dur: 3.2, trans: 'fade', paint: function () { const b = C.img(); for (let y = 0; y < H; y++) for (let x = 0; x < 70; x++) b.px(x, y, FS.tex.planksV(x, y, R('k0 b0 b1 b2'), 20, 3)); return b; },
    draw: function (fb, t) { C.water(fb, 0, 100, W, 44, t, 'night'); FS.glow(fb, 250, 30, 90, t, 1.2, 'cool'); C.torch(fb, 46, 58, t, 1.1, { noPole: true }); C.mask(fb, 190, 108 + Math.sin(t * 1.6) * 1.5, 0.75, {}); C.rain(fb, t, { n: 50, c: F.n4, c2: F.n3 }); },
    sub: [[0.4, 3.0, 'Als ich wieder hinsah, war er fort. Nur die Maske trieb im Wasser.', 'Daigo']] },
  closeUp('ren', 't', 2, { dur: 5.4, trans: 'ink', tone: 'film', sub: [[0.4, 5.2, 'Ich bin nicht weggelaufen. Ich bin geschickt worden. Und er hat gelogen, damit ich lebe.', 'Ren']] })
] });

// ================================================================== AKT V · Morgengrauen am Tor
FS.cine('morgen', { title: 'V · Morgengrauen', thumb: [1, 0.55], act: 5, tone: 'dawn', music: 'finale', shots: [
  { dur: 5.4, trans: 'fade', pan: [0, 150], sfx: [[0, 'hyoshigi'], [1, 'kraehe']], paint: function () { const b = C.img(480, 144); C.sky(b, 0, 0, 480, 96, 'dawn', { band: 0.2, clouds: 5 }); C.kasumi(b, [[30, 250, 40, 6], [280, 470, 58, 7]], 'v2 q2 q3'); C.hills(b, 0, 480, 84, 20, 'n1 n2 v1 g2', 6, 0.01); FS.WORLD.titleCastle(b, 360, 78); C.roofs(b, 0, 480, 98, 'n1 n2 n3', 11, 31, true); C.roofs(b, 0, 480, 106, 'k1 n1 n2', 13, 37, false); C.gate(b, 120, 118, 0.5, { open: true, beyond: 'q2 q3 q4' }); C.ground(b, 0, 116, 480, 28, 'k1 n0 n1', { v: 0.2 }); return b; },
    draw: function (fb, t, v) { for (let i = 0; i < 4; i++) { const ph = (t * 0.9 + i * 1.3) % 30, x = Math.round(40 + ph * 14 + i * 9), y = Math.round(26 + i * 4 + Math.sin(ph) * 2), fl = Math.floor(t * 5 + i) % 2; fb.px(x, y, F.k1); fb.px(x - 1, y - fl, F.k1); fb.px(x + 1, y - fl, F.k1); fb.px(x - 2, y - 1 + fl, F.k1); fb.px(x + 2, y - 1 + fl, F.k1); } },
    sub: [[0.5, 5.0, 'Morgengrauen. Der Tag, an dem der Fürst sterben soll.']] },
  { dur: 5.4, trans: 'cut', sfx: [[0.3, 'menge']], paint: function () { const b = C.img(); C.sky(b, 0, 0, W, 70, 'dawn', { band: 0.2 }); C.gate(b, 230, 122, 0.9, { open: true, beyond: 'q2 q3 q4 q5' }); C.pyre(b, 236, 122, 1.0); C.ground(b, 0, 122, W, 22, 'k1 g0 g1', { v: 0.3 }); return b; },
    draw: function (fb, t) { const x = 40 + t * 18; for (let i = 0; i < 4; i++) C.fig(fb, 'buerger', C.walk('buerger', t + i * 0.3, 3), 'R', 1.05, x + (i % 2) * 26 - 13, 128 + (i < 2 ? 0 : 3), { t: t }); fb.rect(Math.round(x - 26), 92, 52, 7, F.w3); fb.rect(Math.round(x - 26), 99, 52, 4, F.b2); C.crowd(fb, 0, W, 135, t, 5); },
    sub: [[0.4, 5.0, 'Die Bahre. Der Holzstoß. Und Daigo im Tor – wie ich damals.']] },
  insShot('griff', { trans: 'cut', dur: 2.0 }),
  closeUp('ren', '', 2, { dur: 4.4, sub: [[0.3, 4.2, '„Der Fürst stirbt erst morgen“, hat Sugino gesagt. Morgen ist heute.', 'Ren']] })
] });

// ================================================================== AKT V · Suginos Rechnung
FS.cine('sugino', { title: 'V · Suginos Rechnung', thumb: [0, 0.6], act: 5, tone: 'winter', music: 'nacht', shots: [
  { dur: 5.6, trans: 'ink', paint: function () { const b = C.img(); C.sky(b, 0, 0, W, 80, 'winter', { band: 0.15 }); C.hills(b, 0, W, 76, 12, 'g2 g3 g4 g5', 2, 0.02); C.ground(b, 0, 96, W, 48, 'g4 g5 g6 l0', { v: 0.5, n: 0.15 }); [[40, 70], [230, 80]].forEach(function (q) { FS.sc.roof(b, q[0], q[0] + 60, q[1] - 10, q[1] + 8, 'g4 g5 g6', 1); b.rect(q[0] + 6, q[1] + 8, 48, 20, F.c1); }); return b; },
    draw: function (fb, t) { C.fig(fb, 'suginoJung', 'seiza', 'R', 1.3, 150, 128, { t: t }); fb.rect(160, 118, 22, 4, F.c2); for (let i = 0; i < 9; i++) fb.px(163 + i * 2, 117, (Math.floor(t * 3) + i) % 4 ? F.w3 : F.w4); C.snow(fb, t, { n: 70 }); },
    sub: [[0.4, 5.2, '„Ihr zählt Reis in Ballen. Ich habe ihn als Kind in Körnern gezählt.“', 'Sugino']] },
  { dur: 5.6, paint: function () { const b = C.img(); C.sky(b, 0, 0, W, 60, 'winter', { band: 0.15 }); C.kura(b, 170, 46, 130, 80); C.ground(b, 0, 124, W, 20, 'g4 g5 g6', { v: 0.5 }); return b; },
    draw: function (fb, t) { C.fig(fb, 'wache', 'guard', 'L', 1.3, 168, 132, { dir: 'L' }); C.fig(fb, 'wache', 'guard', 'R', 1.3, 296, 132, {}); [70, 96, 120].forEach(function (x, i) { C.fig(fb, i % 2 ? 'buergerin' : 'bauer', 'stand', 'L', 1.05, x, 134, { dir: 'L', t: t + i }); }); C.fig(fb, 'suginoJung', 'stand', 'R', 0.95, 36, 134, {}); C.snow(fb, t, { n: 60 }); },
    sub: [[0.4, 5.3, '„Die Speicher waren voll, die Tore blieben zu. Da habe ich gelernt: Wer zählt, der herrscht.“', 'Sugino']] },
  closeUp('sugino', 'a', 2, { dur: 4.6, trans: 'cut', tone: 'film', sub: [[0.3, 4.4, '„Wer gewinnt, ist das Heer des Kaisers. Wer verliert, ist ein Rebell.“', 'Sugino']] })
] });
})(FS);
