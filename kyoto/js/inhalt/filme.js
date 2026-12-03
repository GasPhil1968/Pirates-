/* filme.js — die Zwischensequenzen: Prolog (die Brandnacht), zwei Erinnerungen an Ryōsai, Sōans dreißig Jahre,
   Epilog am Kamo. Alles in Tusche auf Indigo; Text in der Art von Beischriften einer Bildrolle.
   Der Prolog verrät den Täter nicht: Im Lager wartet „jemand“. */
(function (K) {
'use strict';
const NACHT = ['#090e19', '#111a2d', '#1c2640', '#2b3654'], DAEMMER = ['#151c2c', '#2d3850', '#5d677c', '#8e97a6'];
function pagode(c, x, y, s, farbe) {
  c.fillStyle = farbe;
  for (let i = 0; i < 5; i++) { const b = s * (1 - i * 0.13), yy = y - i * s * 0.36; c.fillRect(x - b * 0.28, yy - s * 0.3, b * 0.56, s * 0.3); c.beginPath(); c.moveTo(x - b * 0.62, yy - s * 0.24); c.quadraticCurveTo(x - b * 0.4, yy - s * 0.3, x - b * 0.3, yy - s * 0.42); c.lineTo(x + b * 0.3, yy - s * 0.42); c.quadraticCurveTo(x + b * 0.4, yy - s * 0.3, x + b * 0.62, yy - s * 0.24); c.lineTo(x + b * 0.5, yy - s * 0.2); c.lineTo(x - b * 0.5, yy - s * 0.2); c.closePath(); c.fill(); }
  c.fillRect(x - s * 0.015, y - s * 2.2, s * 0.03, s * 0.5);
}
function boden(c, w, h, y, farbe) { const g = c.createLinearGradient(0, y, 0, h); g.addColorStop(0, farbe || '#12151d'); g.addColorStop(1, '#07080b'); c.fillStyle = g; c.fillRect(-w * 0.5, y, w * 2, h); }
function innenraum(c, w, h, t) {
  c.fillStyle = '#121828'; c.fillRect(-w, -h, w * 3, h * 3);
  // Shoji mit kühlem Tageslicht und Bambusschatten
  c.fillStyle = 'rgba(214,222,232,.13)'; c.fillRect(w * 0.55, h * 0.12, w * 0.4, h * 0.52);
  c.strokeStyle = 'rgba(10,12,18,.8)'; c.lineWidth = w * 0.004; for (let i = 0; i <= 6; i++) { c.beginPath(); c.moveTo(w * (0.55 + i * 0.4 / 6), h * 0.12); c.lineTo(w * (0.55 + i * 0.4 / 6), h * 0.64); c.stroke(); } for (let j = 0; j <= 5; j++) { c.beginPath(); c.moveTo(w * 0.55, h * (0.12 + j * 0.52 / 5)); c.lineTo(w * 0.95, h * (0.12 + j * 0.52 / 5)); c.stroke(); }
  c.fillStyle = 'rgba(10,14,22,.35)'; for (let i = 0; i < 4; i++) { const bx = w * (0.6 + i * 0.09) + Math.sin(t / 1800 + i) * w * 0.004; c.fillRect(bx, h * 0.12, w * 0.006, h * 0.52); c.beginPath(); c.ellipse(bx + w * 0.02, h * (0.2 + i * 0.07), w * 0.03, h * 0.008, -0.4, 0, 7); c.fill(); }
  // Tatami
  c.fillStyle = '#25261e'; c.fillRect(-w, h * 0.7, w * 3, h); c.strokeStyle = 'rgba(0,0,0,.4)'; c.lineWidth = w * 0.003; c.beginPath(); c.moveTo(-w, h * 0.7); c.lineTo(w * 2, h * 0.7); c.moveTo(w * 0.3, h * 0.7); c.lineTo(w * 0.22, h); c.stroke();
}
function gewichtWeg(S) { const g = S.weg || {}; const l = [['jin', g.jin || 0], ['makoto', g.makoto || 0], ['gi', g.gi || 0]]; l.sort(function (a, b) { return b[1] - a[1]; }); return l[0][1] ? l[0][0] : 'makoto'; }

// ---------------------------------------------------------------- Prolog
K.FILME.prolog = { titel: 'Die Nacht des vierzehnten Tages', szenen: [
  { dauer: 7500, floete: [[392, 2.6], [349, 1.8], [294, 3.4]], kamera: { von: [-0.02, 1.05], nach: [0.03, 1.0] },
    text: 'Kyōto, im neunten Monat des vierzehnten Jahres Tenshō. Oben in Kamigyō die Paläste, unten in Shimogyō die Läden.',
    malen: function (c, w, h, t, p, Z) { Z.himmel(c, w, h, NACHT); Z.mond(c, w * 0.72, h * 0.2, h * 0.05); Z.berge(c, w, h, h * 0.5, h * 0.08, 'rgba(46,54,76,.85)', 3); Z.berge(c, w, h, h * 0.56, h * 0.06, 'rgba(32,38,56,.95)', 9); pagode(c, w * 0.63, h * 0.6, h * 0.11, '#1e2535'); Z.daecher(c, w, h, h * 0.64, '#1d2331', 4); Z.daecher(c, w, h, h * 0.7, '#151a25', 8); Z.daecher(c, w, h, h * 0.77, '#0e1119', 12, 1.3); const r = Z.zufall(11); for (let i = 0; i < 14; i++) { const x = r() * w, y = h * (0.66 + r() * 0.12); c.fillStyle = 'rgba(232,163,90,' + (0.4 + 0.3 * Math.sin(t / 300 + i)) + ')'; c.fillRect(x, y, w * 0.002, w * 0.002); } Z.nebel(c, w, h, t, h * 0.62, 0.12); } },
  { dauer: 7500, kamera: { von: [-0.03, 1.08], nach: [0.04, 1.08] },
    text: 'Am Abend geht ein alter Schätzer durch die Gassen, ein gefaltetes Blatt in der Hand. Er will etwas geraderücken, bevor es zu spät ist.',
    malen: function (c, w, h, t, p, Z) { Z.himmel(c, w, h, ['#151c2e', '#232d48', '#3a4561', '#4f5a74']); Z.haus(c, -w * 0.1, h * 0.8, w * 0.42, h * 0.46, { noren: '#1d2638' }); Z.haus(c, w * 0.62, h * 0.8, w * 0.5, h * 0.5, {}); boden(c, w, h, h * 0.8); Z.laterne(c, w * 0.66, h * 0.4, h * 0.022, t); const x = w * (0.32 + p * 0.12); Z.figur(c, x, h * 0.86, h * 0.36, { zopf: true, gebeugt: true, arm: 'vor', farbe: '#0a0b0f' }); c.fillStyle = 'rgba(232,234,234,.85)'; c.fillRect(x + h * 0.09, h * 0.86 - h * 0.36 * 0.48, h * 0.035, h * 0.022); Z.nebel(c, w, h, t, h * 0.74, 0.1); } },
  { dauer: 6500, kamera: { von: [0, 1.0], nach: [0.02, 1.12] },
    text: 'Im Lager des Hauses Izutsuya brennt noch Licht. Jemand wartet dort.',
    malen: function (c, w, h, t, p, Z) { Z.himmel(c, w, h, NACHT); c.fillStyle = '#0f121a'; c.fillRect(w * 0.18, h * 0.3, w * 0.64, h * 0.55); Z.dach(c, w * 0.12, h * 0.3, w * 0.76, h * 0.12, '#0a0c12'); const g = c.createRadialGradient(w * 0.5, h * 0.66, 0, w * 0.5, h * 0.66, h * 0.28); g.addColorStop(0, 'rgba(232,163,90,.42)'); g.addColorStop(1, 'rgba(232,163,90,0)'); c.fillStyle = '#1b1a1a'; c.fillRect(w * 0.43, h * 0.48, w * 0.14, h * 0.37); c.fillStyle = g; c.fillRect(w * 0.2, h * 0.3, w * 0.6, h * 0.6); Z.figur(c, w * 0.53, h * 0.85, h * 0.3, { farbe: '#050608' }); boden(c, w, h, h * 0.85); Z.regen(c, w, h, t, 40, 0.08); } },
  { dauer: 7000, ton: 'feuerglocke', kamera: { von: [0.02, 1.1], nach: [-0.02, 1.02] },
    text: 'In der Nacht schlägt die Feuerglocke.',
    malen: function (c, w, h, t, p, Z) { Z.himmel(c, w, h, ['#0d0f17', '#1a1720', '#2e1f22', '#3c2422']); Z.daecher(c, w, h, h * 0.7, '#100f14', 21); c.fillStyle = '#0c0d12'; c.fillRect(w * 0.3, h * 0.42, w * 0.4, h * 0.4); Z.flammen(c, w * 0.5, h * 0.44, w * 0.42, h * 0.32, t); Z.funken(c, w * 0.5, h * 0.36, w * 0.4, t); Z.rauch(c, w * 0.5, h * 0.2, w * 0.3, t, '#3a3540'); boden(c, w, h, h * 0.82, '#140f10'); Z.menge(c, w * 0.04, h * 0.9, 9, h * 0.2, 5, '#07080b'); } },
  { dauer: 7000, kamera: { von: [-0.02, 1.04], nach: [0.03, 1.08] },
    text: 'Am Morgen sucht man in der Asche acht schwarze Teeschalen aus Mino. Man findet einen Toten.',
    malen: function (c, w, h, t, p, Z) { Z.himmel(c, w, h, DAEMMER); Z.berge(c, w, h, h * 0.55, h * 0.05, 'rgba(70,80,100,.6)', 5); boden(c, w, h, h * 0.72, '#1a1c22'); c.fillStyle = '#0c0d10'; [[0.36, -0.5], [0.44, 0.3], [0.58, -0.2], [0.63, 0.45]].forEach(function (b) { c.save(); c.translate(w * b[0], h * 0.74); c.rotate(b[1]); c.fillRect(-w * 0.004, -h * 0.3, w * 0.009, h * 0.3); c.restore(); }); c.fillStyle = '#0f1014'; c.beginPath(); c.ellipse(w * 0.5, h * 0.78, w * 0.24, h * 0.05, 0, 0, 7); c.fill(); Z.rauch(c, w * 0.48, h * 0.72, w * 0.18, t, '#6f7686'); Z.figur(c, w * 0.75, h * 0.86, h * 0.24, { zopf: true, arm: 'vor', farbe: '#0b0c10' }); c.strokeStyle = '#0b0c10'; c.lineWidth = w * 0.003; c.beginPath(); c.moveTo(w * 0.79, h * 0.75); c.lineTo(w * 0.73 + Math.sin(t / 300) * w * 0.01, h * 0.86); c.stroke(); } },
  { dauer: 7500, ton: 'tempelglocke', kamera: { von: [0, 1.0], nach: [0.02, 1.14] },
    text: 'Der Tote war der Lehrer des Rōnin Mizuno Jūbei. Seit Jahren hatten die beiden kein Wort gewechselt.',
    malen: function (c, w, h, t, p, Z) { Z.himmel(c, w, h, DAEMMER); boden(c, w, h, h * 0.78, '#16181e'); c.fillStyle = '#0d0e12'; c.fillRect(w * 0.1, h * 0.36, w * 0.05, h * 0.44); c.fillRect(w * 0.3, h * 0.36, w * 0.05, h * 0.44); Z.dach(c, w * 0.06, h * 0.36, w * 0.33, h * 0.1, '#0d0e12'); Z.figur(c, w * (0.52 + p * 0.03), h * 0.9, h * 0.5, { kasa: true, schwert: true, farbe: '#08090c' }); Z.rauch(c, w * 0.8, h * 0.7, w * 0.15, t, '#5f6676'); } }
] };

// ---------------------------------------------------------------- Erinnerung: Der Fuß zuerst (vor Akt II)
K.FILME.fuss = { titel: 'Erinnerung · Der Fuß zuerst', szenen: [
  { dauer: 7000, floete: [[330, 2.2], [294, 1.6], [262, 3]], wer: 'Ryōsai', text: 'Wer zuerst die Glasur bewundert, hat schon verloren, Jūbei.',
    malen: function (c, w, h, t, p, Z) { innenraum(c, w, h, t); Z.figur(c, w * 0.3, h * 0.84, h * 0.5, { knien: true, zopf: true, gebeugt: true, farbe: '#090a0e' }); Z.figur(c, w * 0.62, h * 0.84, h * 0.42, { knien: true, zopf: true, links: true, farbe: '#0c0e14' }); c.fillStyle = '#1d2840'; c.fillRect(w * 0.4, h * 0.79, w * 0.14, h * 0.03); Z.schale(c, w * 0.47, h * 0.77, h * 0.07, { fenster: true }); } },
  { dauer: 9000, wer: 'Ryōsai', text: 'Erst der Fuß. Dann der Leib. Dann der Rand. Zuletzt das Licht auf der Glasur.', kamera: { von: [0, 1.0], nach: [0, 1.04] },
    malen: function (c, w, h, t, p, Z) {
      c.fillStyle = '#10141f'; c.fillRect(-w, -h, w * 3, h * 3); c.fillStyle = '#1b2438'; c.beginPath(); c.ellipse(w * 0.5, h * 0.86, w * 0.36, h * 0.08, 0, 0, 7); c.fill();
      const s = h * 0.62, x = w * 0.5, y = h * 0.62; Z.schale(c, x, y, s, { fenster: true });
      const hl = function (an, f) { c.strokeStyle = 'rgba(196,85,60,' + an + ')'; c.lineWidth = w * 0.004; c.beginPath(); f(); c.stroke(); };
      const phase = Math.floor(p * 4.4);
      hl(phase === 0 ? 1 : 0.25, function () { c.rect(x - s * 0.22, y + s * 0.02, s * 0.44, s * 0.13); });
      if (phase >= 1) hl(phase === 1 ? 1 : 0.25, function () { c.moveTo(x - s * 0.5, y - s * 0.55); c.quadraticCurveTo(x - s * 0.58, y - s * 0.08, x - s * 0.22, y + s * 0.02); });
      if (phase >= 2) hl(phase === 2 ? 1 : 0.25, function () { c.moveTo(x - s * 0.5, y - s * 0.62); c.quadraticCurveTo(x, y - s * 0.67, x + s * 0.5, y - s * 0.62); });
      if (phase >= 3) { const g = c.createRadialGradient(x + s * 0.18, y - s * 0.4, 0, x + s * 0.18, y - s * 0.4, s * 0.2); g.addColorStop(0, 'rgba(226,232,240,.5)'); g.addColorStop(1, 'rgba(226,232,240,0)'); c.fillStyle = g; c.fillRect(x - s * 0.1, y - s * 0.7, s * 0.6, s * 0.6); }
      const namen = ['Fuß', 'Leib', 'Rand', 'Glasur']; for (let i = 0; i <= Math.min(3, phase); i++) Z.text(c, namen[i], w * (0.2 + i * 0.2), h * 0.12, h * 0.045, i === Math.min(3, phase) ? 'rgba(232,234,234,.9)' : 'rgba(162,167,176,.55)');
    } },
  { dauer: 7000, wer: 'Ryōsai', text: 'Den Fuß sieht niemand an. Darum hat ihm auch niemand ein falsches Gesicht gegeben.',
    malen: function (c, w, h, t, p, Z) { innenraum(c, w, h, t); Z.figur(c, w * 0.34, h * 0.84, h * 0.5, { knien: true, zopf: true, arm: 'schale', farbe: '#090a0e' }); Z.ahorn(c, w, h, t, 6); } },
  { dauer: 7500, wer: 'Jūbei', text: 'Er hat mir das Sehen beigebracht. Und eines Tages habe ich es gegen ihn gewandt.', kamera: { von: [0.02, 1.0], nach: [0, 1.1] },
    malen: function (c, w, h, t, p, Z) { Z.himmel(c, w, h, DAEMMER); boden(c, w, h, h * 0.76, '#16181e'); Z.figur(c, w * 0.48, h * 0.9, h * 0.52, { zopf: true, schwert: true, arm: 'vor', farbe: '#08090c' }); Z.schale(c, w * 0.48 + h * 0.15, h * 0.9 - h * 0.52 * 0.46, h * 0.05, { farbe: '#16171b' }); Z.rauch(c, w * 0.2, h * 0.76, w * 0.12, t, '#5f6676'); } }
] };

// ---------------------------------------------------------------- Erinnerung: Der Markt (vor Akt III)
K.FILME.markt = { titel: 'Erinnerung · Der Markt', szenen: [
  { dauer: 7500, floete: [[294, 2], [330, 1.4], [262, 3.2]], text: 'Vor dreizehn Jahren, auf dem Markt an der Shijō-Brücke. Ryōsai hatte ein Stück begutachtet und gesiegelt. Die halbe Stadt sah zu.',
    malen: function (c, w, h, t, p, Z) { Z.himmel(c, w, h, ['#1c2536', '#33405a', '#56627a', '#7a8496']); Z.wasser(c, w, h, h * 0.62, t); c.fillStyle = '#121620'; c.fillRect(-w * 0.2, h * 0.52, w * 1.4, h * 0.03); for (let i = 0; i < 12; i++) c.fillRect(-w * 0.2 + i * w * 0.12, h * 0.55, w * 0.01, h * 0.07); boden(c, w, h, h * 0.74, '#171a21'); c.fillStyle = '#1d2638'; c.fillRect(w * 0.42, h * 0.66, w * 0.16, h * 0.02); Z.schale(c, w * 0.5, h * 0.645, h * 0.05, { farbe: '#202227' }); Z.figur(c, w * 0.62, h * 0.86, h * 0.36, { zopf: true, links: true, farbe: '#0a0b0f' }); Z.menge(c, w * 0.02, h * 0.92, 8, h * 0.2, 9); c.fillStyle = '#842a1e'; c.fillRect(w * 0.86, h * 0.3, w * 0.02, h * 0.36); } },
  { dauer: 6500, wer: 'Jūbei, damals', text: 'Dieser Schätzer sieht, was er sehen will!', kamera: { von: [0, 1.05], nach: [0.02, 1.18] },
    malen: function (c, w, h, t, p, Z) { Z.himmel(c, w, h, ['#1c2536', '#33405a', '#56627a', '#7a8496']); boden(c, w, h, h * 0.74, '#171a21'); Z.figur(c, w * 0.36, h * 0.9, h * 0.46, { zopf: true, schwert: true, arm: 'vor', farbe: '#08090c' }); Z.figur(c, w * 0.66, h * 0.88, h * 0.38, { zopf: true, links: true, farbe: '#0d0f14' }); Z.menge(c, w * -0.1, h * 0.96, 10, h * 0.18, 4, '#0b0c11'); } },
  { dauer: 6500, text: 'Ryōsai sagte nichts. Die Leute sagten genug.',
    malen: function (c, w, h, t, p, Z) { Z.himmel(c, w, h, ['#18202f', '#29344c', '#46516a', '#646f84']); boden(c, w, h, h * 0.74, '#171a21'); Z.figur(c, w * 0.5, h * 0.88, h * 0.42, { zopf: true, farbe: '#0d0f14' }); Z.siegel(c, w * 0.6, h * 0.62, h * 0.05); Z.regen(c, w, h, t, 90, 0.14 * p); } },
  { dauer: 7500, wer: 'Jūbei', text: 'Drei Tage später brauchte mein Herr keinen Verwalter mehr, der den berühmtesten Schätzer der Stadt vor allen Leuten einen Blinden nennt.', ton: 'holz',
    malen: function (c, w, h, t, p, Z) { Z.himmel(c, w, h, ['#121826', '#1f2840', '#323d58', '#465170']); boden(c, w, h, h * 0.8, '#12141a'); c.fillStyle = '#0c0e13'; const zu = Math.min(1, p * 2.2); c.fillRect(w * 0.3, h * 0.3, w * 0.2 * zu, h * 0.5); c.fillRect(w * 0.7 - w * 0.2 * zu, h * 0.3, w * 0.2 * zu, h * 0.5); Z.dach(c, w * 0.24, h * 0.3, w * 0.52, h * 0.12, '#0a0c11'); Z.figur(c, w * 0.5, h * 0.92, h * 0.38, { zopf: true, schwert: true, links: true, farbe: '#07080b' }); Z.regen(c, w, h, t, 120, 0.18); } },
  { dauer: 7000, wer: 'Jūbei', text: 'Ich hatte recht mit dem Stück. Ich habe nie gefragt, ob er es auch wusste.',
    malen: function (c, w, h, t, p, Z) { Z.himmel(c, w, h, ['#121826', '#1f2840', '#323d58', '#465170']); Z.wasser(c, w, h, h * 0.6, t, '#0f1624'); Z.figur(c, w * 0.42, h * 0.62, h * 0.3, { zopf: true, schwert: true, farbe: '#07080b' }); Z.regen(c, w, h, t, 120, 0.16); } }
] };

// ---------------------------------------------------------------- Sōan: Dreißig Jahre (vor seinem Ende)
K.FILME.soan = { titel: 'Dreißig Jahre', szenen: [
  { dauer: 6500, floete: [[262, 2.6], [247, 2], [220, 3.4]], text: 'Dreißig Jahre hat Sōan dem Haus Fuyuno gedient.',
    malen: function (c, w, h, t, p, Z) { Z.himmel(c, w, h, ['#1b2333', '#2f3a52', '#4c5770', '#6d778b']); boden(c, w, h, h * 0.8, '#15171d'); c.fillStyle = '#0d0f14'; c.fillRect(w * 0.28, h * 0.3, w * 0.06, h * 0.5); c.fillRect(w * 0.66, h * 0.3, w * 0.06, h * 0.5); Z.dach(c, w * 0.22, h * 0.3, w * 0.56, h * 0.13, '#0b0d12'); Z.figur(c, w * (0.36 + p * 0.1), h * 0.9, h * 0.36, { eboshi: true, arm: 'vor', farbe: '#090a0e' }); } },
  { dauer: 7000, text: 'Als das Geld des Hauses ausging, zahlte er die Löhne aus eigener Tasche.',
    malen: function (c, w, h, t, p, Z) { Z.himmel(c, w, h, ['#1d2434', '#323c52', '#525c72', '#79839a']); Z.daecher(c, w, h, h * 0.55, '#181c26', 14, 1.6); boden(c, w, h, h * 0.78, '#16181e'); const r = Z.zufall(4); c.fillStyle = 'rgba(232,234,234,.8)'; for (let i = 0; i < 40; i++) c.fillRect((r() * w + t * 0.01) % w, (r() * h + t * 0.03) % h, w * 0.0025, w * 0.0025); Z.figur(c, w * 0.42, h * 0.88, h * 0.36, { eboshi: true, arm: 'vor', farbe: '#090a0e' }); Z.figur(c, w * 0.58, h * 0.88, h * 0.3, { gebeugt: true, links: true, frau: true, farbe: '#0d0f14' }); Z.figur(c, w * 0.68, h * 0.88, h * 0.3, { gebeugt: true, links: true, zopf: true, farbe: '#0d0f14' }); } },
  { dauer: 7000, text: 'Als seine Tasche leer war, nahm er die Schalen.',
    malen: function (c, w, h, t, p, Z) { c.fillStyle = '#0d111c'; c.fillRect(-w, -h, w * 3, h * 3); Z.laterne(c, w * 0.22, h * 0.36, h * 0.025, t); c.fillStyle = '#1a1714'; for (let i = 0; i < 8; i++) { const x = w * (0.34 + (i % 4) * 0.1), y = h * (0.6 + Math.floor(i / 4) * 0.13); c.fillRect(x, y, w * 0.08, h * 0.1); c.fillStyle = '#2c3e65'; c.fillRect(x + w * 0.038, y, w * 0.004, h * 0.1); c.fillStyle = '#1a1714'; } Z.figur(c, w * 0.26, h * 0.88, h * 0.36, { eboshi: true, gebeugt: true, farbe: '#07080b' }); } },
  { dauer: 7500, ton: 'tempelglocke', text: 'Er wollte das Haus vor der Schande bewahren. Er hat ihm die größte gebracht.',
    malen: function (c, w, h, t, p, Z) { Z.himmel(c, w, h, ['#1a2130', '#2b3448', '#3d4760', '#525d76']); boden(c, w, h, h * 0.74, '#1a1d24'); Z.figur(c, w * 0.5, h * 0.84, h * 0.46, { knien: true, eboshi: true, farbe: 'rgba(226,230,232,.9)' }); Z.regen(c, w, h, t, 140, 0.2); } }
] };

// ---------------------------------------------------------------- Epilog: Herbst am Kamo (hängt von Entscheidungen ab)
K.FILME.epilog = function (S) {
  const vertrauen = S.nuiVertrauen || 0, weg = gewichtWeg(S), gold = !!S.flags.kintsugi;
  return { titel: 'Herbst am Kamo', szenen: [
    { dauer: 7500, floete: [[392, 2.4], [440, 1.6], [392, 1.6], [330, 3.2]],
      text: S.flags.epilog === 'eng' ? 'Der Brief des Hauses Fuyuno liegt in der Nische des Arbeitszimmers. Wer ihn lesen muss, liest ihn.' : 'An O-Fumis Ladentür hängt Ryōsais Widerruf. Die Leute lesen ihn und gehen weiter, langsamer als sonst.',
      malen: function (c, w, h, t, p, Z) { Z.himmel(c, w, h, ['#202a3c', '#3b4760', '#6c7789', '#a1a9b5']); Z.berge(c, w, h, h * 0.5, h * 0.06, 'rgba(60,70,92,.7)', 7); Z.wasser(c, w, h, h * 0.58, t, '#18233a'); Z.ahorn(c, w, h, t, 22); Z.nebel(c, w, h, t, h * 0.56, 0.12); } },
    { dauer: 7500, text: gold ? 'Die achte Schale geht zurück ins Haus Fuyuno. Wo der Ausbruch weggeschliffen war, liegt jetzt ein Faden aus Gold.' : 'Die achte Schale geht zurück ins Haus Fuyuno. Den weggeschliffenen Ausbruch sieht nur, wer weiß, wo er war.', kamera: { von: [0, 1.0], nach: [0, 1.12] },
      malen: function (c, w, h, t, p, Z) { c.fillStyle = '#10141f'; c.fillRect(-w, -h, w * 3, h * 3); c.fillStyle = '#1b2438'; c.beginPath(); c.ellipse(w * 0.5, h * 0.84, w * 0.34, h * 0.07, 0, 0, 7); c.fill(); const s = h * 0.56; Z.schale(c, w * 0.5, h * 0.66, s, { fenster: true }); if (gold) { c.strokeStyle = 'rgba(214,172,92,' + Math.min(1, p * 2) + ')'; c.lineWidth = w * 0.004; c.beginPath(); c.arc(w * 0.5 + s * 0.12, h * 0.66 + s * 0.1, s * 0.07, Math.PI, Math.PI * 2); c.stroke(); } } },
    { dauer: 7500, text: vertrauen >= 2 ? 'Nui zeichnet. Jūbei sieht hin, den Fuß zuerst. Sie streiten über einen Strich und werden sich einig.' : 'Nui zeichnet, Jūbei prüft. Sie reden nicht viel. Es reicht für ein Gutachten.',
      malen: function (c, w, h, t, p, Z) { Z.himmel(c, w, h, ['#202a3c', '#3b4760', '#6c7789', '#a1a9b5']); Z.wasser(c, w, h, h * 0.62, t, '#18233a'); boden(c, w, h, h * 0.8, '#1a1d24'); Z.figur(c, w * 0.42, h * 0.86, h * 0.36, { knien: true, frau: true, arm: 'vor', farbe: '#0b0c10' }); c.fillStyle = 'rgba(232,234,234,.8)'; c.fillRect(w * 0.47, h * 0.8, w * 0.06, h * 0.025); Z.figur(c, w * 0.6, h * 0.86, h * 0.4, { knien: true, zopf: true, links: vertrauen < 2, farbe: '#08090c' }); Z.ahorn(c, w, h, t, 10); } },
    { dauer: 9000, ton: 'tempelglocke', wer: 'Jūbei',
      text: weg === 'jin' ? 'Ich habe ihm vor allen Leuten widersprochen. Jetzt verzeihe ich ihm vor niemandem. Das genügt.' : weg === 'gi' ? 'Ein Schätzer schuldet dem Stück die Wahrheit, ein Schüler seinem Lehrer. Ich habe beide Schulden bezahlt.' : 'Er hat sich geirrt und wollte es sagen. Ich habe mich auch geirrt. Ich sage es jetzt.',
      malen: function (c, w, h, t, p, Z) { Z.himmel(c, w, h, ['#1a2232', '#2d384e', '#4a556c', '#6a748a']); boden(c, w, h, h * 0.76, '#16181e'); c.fillStyle = '#2a2d34'; c.fillRect(w * 0.47, h * 0.5, w * 0.06, h * 0.27); c.fillRect(w * 0.45, h * 0.48, w * 0.1, h * 0.03); Z.rauch(c, w * 0.5, h * 0.72, w * 0.05, t, '#9aa2b0'); Z.figur(c, w * 0.32, h * 0.86, h * 0.4, { knien: true, zopf: true, farbe: '#08090c' }); if (p > 0.55) { c.globalAlpha = Math.min(1, (p - 0.55) * 3); Z.text(c, '終', w * 0.82, h * 0.42, h * 0.12, 'rgba(232,234,234,.85)'); Z.siegel(c, w * 0.82, h * 0.52, h * 0.045); c.globalAlpha = 1; } c.globalAlpha = 1; } }
  ] };
};

// ---------------------------------------------------------------- Einbindung: Erinnerungen vor Akt II und III
const Akt = K.Akt = K.Akt || {}; Akt.vorspann = Akt.vorspann || {};
const alt2 = Akt.vorspann[2], alt3 = Akt.vorspann[3];
Akt.vorspann[2] = async function () { await K.Film.spielen('fuss'); K.GS.flags.erinnerungFuss = true; if (alt2) await alt2(); };
Akt.vorspann[3] = async function () { await K.Film.spielen('markt'); K.GS.flags.erinnerungMarkt = true; if (alt3) await alt3(); };
})(K);
