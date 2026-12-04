/* audio.js — Musik und Geräusche, vollständig im Browser erzeugt: Koto (gezupft), Shakuhachi (Hauch + Sinus),
   Shamisen (scharf gezupft), Taiko (Pauke), Kane (Gong). Getrennte Lautstärke für Musik und Geräusche. */
(function (FS) {
'use strict';
let ctx = null, master = null, musGain = null, sfxGain = null, ambGain = null, noiseBuf = null;
const A = FS.audio = { vMusic: 0.6, vSfx: 0.8, track: null, amb: null };
function init() {
  if (ctx) return true;
  try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return false; }
  master = ctx.createGain(); master.gain.value = 0.9; master.connect(ctx.destination);
  musGain = ctx.createGain(); musGain.connect(master); sfxGain = ctx.createGain(); sfxGain.connect(master); ambGain = ctx.createGain(); ambGain.connect(sfxGain);
  noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  A.setVol(A.vMusic, A.vSfx); return true;
}
A.unlock = function () { if (!init()) return; if (ctx.state === 'suspended') ctx.resume(); if (A.track && !A.playing) A.music(A.track, true); if (A.amb && !A.ambNode) A.ambience(A.amb, true); };
A.setVol = function (m, s) { A.vMusic = m; A.vSfx = s; if (!ctx) return; musGain.gain.setTargetAtTime(m * 0.55, ctx.currentTime, 0.1); sfxGain.gain.setTargetAtTime(s * 0.9, ctx.currentTime, 0.05); };
function noise(t, dur, f, q, g, type, dest) {
  const s = ctx.createBufferSource(); s.buffer = noiseBuf; s.loop = true; const fl = ctx.createBiquadFilter(); fl.type = type || 'bandpass'; fl.frequency.value = f; fl.Q.value = q || 1;
  const gn = ctx.createGain(); gn.gain.setValueAtTime(0.0001, t); gn.gain.exponentialRampToValueAtTime(g, t + 0.005); gn.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(fl); fl.connect(gn); gn.connect(dest || sfxGain); s.start(t, Math.random()); s.stop(t + dur + 0.05); return fl;
}
function tone(t, f, dur, g, type, dest, att, bend) {
  const o = ctx.createOscillator(); o.type = type || 'sine'; o.frequency.setValueAtTime(f * (bend || 1), t); if (bend) o.frequency.exponentialRampToValueAtTime(f, t + 0.04);
  const gn = ctx.createGain(); gn.gain.setValueAtTime(0.0001, t); gn.gain.exponentialRampToValueAtTime(g, t + (att || 0.004)); gn.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(gn); gn.connect(dest || sfxGain); o.start(t); o.stop(t + dur + 0.05); return o;
}
// ------------------------------------------------------------------ Instrumente
const INS = {
  koto: function (t, f, g, dest) { tone(t, f, 1.6, g * 0.5, 'triangle', dest, 0.003, 1.01); tone(t, f * 2, 0.6, g * 0.18, 'sine', dest); tone(t, f * 3.01, 0.25, g * 0.07, 'sine', dest); noise(t, 0.03, f * 4, 2, g * 0.1, 'bandpass', dest); },
  shami: function (t, f, g, dest) { tone(t, f, 0.5, g * 0.35, 'sawtooth', dest, 0.002, 1.03); tone(t, f * 2, 0.2, g * 0.1, 'square', dest); noise(t, 0.02, 3000, 1, g * 0.2, 'highpass', dest); },
  flute: function (t, f, g, dest, dur) {
    dur = dur || 1.2; const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.setValueAtTime(f * 0.97, t); o.frequency.linearRampToValueAtTime(f, t + 0.15);
    const lfo = ctx.createOscillator(); lfo.frequency.value = 5; const lg = ctx.createGain(); lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(f * 0.012, t + dur * 0.6); lfo.connect(lg); lg.connect(o.frequency);
    const gn = ctx.createGain(); gn.gain.setValueAtTime(0.0001, t); gn.gain.exponentialRampToValueAtTime(g * 0.3, t + 0.12); gn.gain.setValueAtTime(g * 0.3, t + dur * 0.7); gn.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(gn); gn.connect(dest); o.start(t); o.stop(t + dur + 0.1); lfo.start(t); lfo.stop(t + dur + 0.1); noise(t, dur * 0.8, f * 2, 3, g * 0.04, 'bandpass', dest);
  },
  taiko: function (t, f, g, dest) { const o = ctx.createOscillator(); o.frequency.setValueAtTime(f * 2.2, t); o.frequency.exponentialRampToValueAtTime(f, t + 0.12); const gn = ctx.createGain(); gn.gain.setValueAtTime(g, t); gn.gain.exponentialRampToValueAtTime(0.0001, t + 0.6); o.connect(gn); gn.connect(dest); o.start(t); o.stop(t + 0.7); noise(t, 0.08, 400, 0.7, g * 0.3, 'lowpass', dest); },
  rim: function (t, f, g, dest) { noise(t, 0.05, 2500, 4, g * 0.4, 'bandpass', dest); tone(t, 900, 0.05, g * 0.15, 'square', dest); },
  kane: function (t, f, g, dest) { [1, 2.76, 5.4, 8.9].forEach(function (m, i) { tone(t, f * m, 2.5 / (i + 1), g * 0.2 / (i + 1), 'sine', dest); }); },
  drone: function (t, f, g, dest, dur) { tone(t, f, dur, g * 0.12, 'sine', dest, 1.2); tone(t, f * 1.5, dur, g * 0.05, 'sine', dest, 1.5); }
};
// Skalen (Halbtöne über Grundton): In (melancholisch), Yo (hell), Ritsu
const SC = { in: [0, 1, 5, 7, 8, 12, 13, 17, 19, 20, 24], yo: [0, 2, 5, 7, 9, 12, 14, 17, 19, 21, 24], ritsu: [0, 2, 5, 7, 10, 12, 14, 17, 19, 22, 24] };
function hz(root, step, sc) { const s = SC[sc], o = Math.floor(step / s.length), i = ((step % s.length) + s.length) % s.length; return root * Math.pow(2, (s[i] + o * 12) / 12); }
// Stücke: Tempo, Skala, Grundton, Muster je Instrument (Zahlen = Skalenstufen, . = Pause)
const TRACKS = {
  titel: { bpm: 62, sc: 'in', root: 196, lead: 'flute', mel: '4 . . 3 2 . . . 1 . 2 . 3 . . . 4 . 6 . 5 . 4 . 3 . . . . . . .', bass: 'drone', kot: '0 . 2 . 4 . 2 . 0 . 2 . 4 . 7 .', drum: '' },
  laden: { bpm: 70, sc: 'yo', root: 220, lead: 'koto', mel: '. . 4 . 5 . 7 . 5 . 4 . 2 . . . . . 4 . 2 . 0 . 2 . . . . . . .', kot: '0 . . 4 . . 2 . 0 . . 4 . . 5 .', drum: '' },
  buehne: { bpm: 96, sc: 'yo', root: 247, lead: 'shami', mel: '4 4 . 5 7 . 5 4 2 . 4 . . . . . 7 . 5 4 5 . 4 2 0 . 2 . . . . .', kot: '0 . 4 . 2 . 4 .', drum: 'r . . . r . r . t . . . r . . .' },
  stadt: { bpm: 84, sc: 'yo', root: 262, lead: 'koto', mel: '2 . 4 5 . . 4 . 2 . 0 . 2 . . . 4 . 5 7 . . 9 . 7 . 5 . 4 . . .', kot: '0 . 4 . 0 . 5 . 0 . 4 . 2 . 4 .', drum: 't . . . . . . . t . . . . . r .' },
  fluss: { bpm: 58, sc: 'in', root: 175, lead: 'flute', mel: '3 . . . 2 . 1 . 0 . . . . . . . 2 . . . 3 . 4 . 3 . . . . . . .', kot: '0 . . 2 . . 4 . 0 . . 2 . . 3 .', drum: '' },
  werkstatt: { bpm: 76, sc: 'ritsu', root: 208, lead: 'koto', mel: '0 . 2 . 3 . 4 . . . 3 . 2 . . . 4 . 5 . 7 . . . 5 . 4 . 2 . . .', kot: '0 . . . 4 . . . 2 . . . 4 . . .', drum: 'r . . . . . . . r . . . . . . .' },
  nacht: { bpm: 54, sc: 'in', root: 165, lead: 'flute', mel: '1 . . . . . 0 . . . . . . . . . 3 . . . 2 . . . 1 . . . . . . .', kot: '0 . . . . . . . 1 . . . . . . .', drum: 't . . . . . . . . . . . . . . .' },
  liebe: { bpm: 60, sc: 'yo', root: 233, lead: 'koto', mel: '4 . 5 . 7 . . . 5 . 4 . 2 . . . 4 . 2 . 0 . . . 2 . 4 . . . . .', kot: '0 . 4 . 7 . 4 . 0 . 4 . 5 . 4 .', drum: '' },
  kampf: { bpm: 132, sc: 'in', root: 147, lead: 'shami', mel: '0 0 1 . 0 . 3 . 4 . 3 1 0 . . . 5 . 4 . 3 . 1 . 0 . 1 . 3 . . .', kot: '0 . 0 . 1 . 0 .', drum: 't . t . T . t r t . t . T . r r' },
  duell: { bpm: 72, sc: 'in', root: 139, lead: 'flute', mel: '5 . . . 4 . . . 3 . . . 1 . . . 0 . . . . . . . 1 . 3 . 4 . . .', kot: '', drum: 'T . . . . . . . t . . . . . . .' },
  finale: { bpm: 80, sc: 'yo', root: 196, lead: 'flute', mel: '4 . 5 . 7 . 9 . 7 . . . 5 . 4 . 5 . 4 . 2 . 4 . . . . . . . . .', kot: '0 . 4 . 7 . 4 . 2 . 5 . 9 . 5 .', drum: 't . . . t . . . T . . . t . r .' },
  traum: { bpm: 50, sc: 'in', root: 185, lead: 'koto', mel: '7 . . 5 . . 4 . . 3 . . 1 . . . 0 . . . . . . . . . . . . . . .', kot: '', drum: '' }
};
let timer = null, step = 0, nextT = 0;
A.music = function (name, force) {
  if (A.track === name && A.playing && !force) return; A.track = name;
  if (timer) { clearInterval(timer); timer = null; } A.playing = false;
  if (!ctx || !name || !TRACKS[name] || ctx.state !== 'running') return;
  const tr = TRACKS[name], mel = tr.mel.split(' '), kot = tr.kot ? tr.kot.split(' ') : [], drm = tr.drum ? tr.drum.split(' ') : [], sp = 60 / tr.bpm / 2;
  step = 0; nextT = ctx.currentTime + 0.1; A.playing = true;
  const bus = ctx.createGain(); bus.gain.value = 1; bus.connect(musGain);
  const dl = ctx.createDelay(); dl.delayTime.value = sp * 3; const fb = ctx.createGain(); fb.gain.value = 0.28; bus.connect(dl); dl.connect(fb); fb.connect(dl); dl.connect(musGain);
  let bar = 0;
  timer = setInterval(function () {
    if (!ctx) return;
    while (nextT < ctx.currentTime + 0.25) {
      const m = mel[step % mel.length]; const vari = (Math.floor(step / mel.length) % 2) ? 1 : 0;
      if (m && m !== '.') { const n = +m + (vari && step % 7 === 3 ? 1 : 0); INS[tr.lead](nextT, hz(tr.root, n, tr.sc) * (tr.lead === 'flute' ? 2 : 1), 0.5, bus, sp * 3.5); }
      if (kot.length) { const k = kot[step % kot.length]; if (k !== '.') INS.koto(nextT, hz(tr.root / 2, +k, tr.sc), 0.35, bus); }
      if (drm.length) { const d = drm[step % drm.length]; if (d === 't') INS.taiko(nextT, 70, 0.5, bus); else if (d === 'T') INS.taiko(nextT, 52, 0.9, bus); else if (d === 'r') INS.rim(nextT, 0, 0.4, bus); }
      if (tr.bass === 'drone' && step % mel.length === 0) INS.drone(nextT, tr.root / 2, 0.6, bus, sp * mel.length);
      step++; nextT += sp; if (step % mel.length === 0) bar++;
    }
  }, 60);
};
A.stopMusic = function () { if (timer) clearInterval(timer); timer = null; A.playing = false; };
// ------------------------------------------------------------------ Kulisse (Dauergeräusch)
A.ambience = function (name, force) {
  if (A.amb === name && A.ambNode && !force) return; A.amb = name;
  if (A.ambNode) { try { A.ambNode.stop(); } catch (e) { } A.ambNode = null; }
  if (!ctx || !name || ctx.state !== 'running') return;
  const s = ctx.createBufferSource(); s.buffer = noiseBuf; s.loop = true; const f = ctx.createBiquadFilter(); const g = ctx.createGain();
  const cfg = { regen: ['bandpass', 1800, 0.5, 0.07], fluss: ['lowpass', 500, 0.7, 0.12], wind: ['bandpass', 400, 0.6, 0.05], innen: ['lowpass', 200, 0.5, 0.02], nacht: ['highpass', 4000, 0.4, 0.012], menge: ['bandpass', 700, 0.8, 0.06], strasse: ['lowpass', 300, 0.5, 0.03] }[name] || ['lowpass', 300, 0.5, 0.02];
  f.type = cfg[0]; f.frequency.value = cfg[1]; f.Q.value = cfg[2]; g.gain.value = cfg[3]; s.connect(f); f.connect(g); g.connect(ambGain); s.start(); A.ambNode = s;
};
// ------------------------------------------------------------------ Geräusche
A.sfx = function (n, p) {
  if (!ctx || ctx.state !== 'running') return; const t = ctx.currentTime + 0.01;
  switch (n) {
    case 'schritt': noise(t, 0.06, p === 'holz' ? 300 : (p === 'wasser' ? 900 : 600), 1.2, 0.12, 'bandpass'); break;
    case 'klinge': tone(t, 2400, 0.9, 0.12, 'sine'); tone(t, 3610, 0.6, 0.08, 'sine'); noise(t, 0.25, 6000, 2, 0.25, 'highpass'); break;
    case 'zieh': { const fl = noise(t, 0.45, 2000, 3, 0.18, 'bandpass'); fl.frequency.exponentialRampToValueAtTime(7000, t + 0.4); tone(t + 0.35, 3200, 0.6, 0.06); break; }
    case 'hieb': { const fl = noise(t, 0.18, 800, 1, 0.25, 'bandpass'); fl.frequency.exponentialRampToValueAtTime(3000, t + 0.15); break; }
    case 'treffer': noise(t, 0.12, 300, 1, 0.3, 'lowpass'); tone(t, 90, 0.15, 0.2, 'sine'); break;
    case 'fall': noise(t, 0.3, 200, 0.7, 0.4, 'lowpass'); tone(t, 60, 0.3, 0.3); break;
    case 'schiebetuer': { const fl = noise(t, 0.5, 500, 2, 0.12, 'bandpass'); fl.frequency.linearRampToValueAtTime(900, t + 0.45); break; }
    case 'holz': INS.rim(t, 0, 0.6, sfxGain); tone(t, 420, 0.12, 0.12, 'triangle'); break;
    case 'boot': tone(t, 110, 0.25, 0.25, 'sine'); noise(t, 0.1, 250, 1, 0.2, 'lowpass'); break;
    case 'platsch': noise(t, 0.5, 1200, 0.6, 0.25, 'bandpass'); break;
    case 'papier': noise(t, 0.18, 4000, 0.8, 0.12, 'highpass'); noise(t + 0.1, 0.12, 3000, 0.8, 0.08, 'highpass'); break;
    case 'meissel': tone(t, 1800, 0.08, 0.12, 'square'); noise(t, 0.04, 3500, 2, 0.2); break;
    case 'gong': INS.kane(t, 196, 1.2, sfxGain); break;
    case 'glocke': INS.kane(t, 660, 0.6, sfxGain); break;
    case 'hinweis': INS.koto(t, 784, 0.5, sfxGain); INS.koto(t + 0.12, 1046, 0.4, sfxGain); break;
    case 'nimm': INS.koto(t, 523, 0.4, sfxGain); INS.koto(t + 0.08, 784, 0.35, sfxGain); break;
    case 'fehl': tone(t, 180, 0.2, 0.1, 'triangle'); tone(t + 0.1, 150, 0.25, 0.1, 'triangle'); break;
    case 'herz': INS.koto(t, 659, 0.4, sfxGain); INS.koto(t + 0.1, 880, 0.35, sfxGain); INS.koto(t + 0.2, 1175, 0.3, sfxGain); break;
    case 'menge': noise(t, 1.2, 700, 0.6, 0.18, 'bandpass'); break;
    case 'jubel': noise(t, 1.5, 1200, 0.5, 0.25, 'bandpass'); noise(t + 0.2, 1.2, 2000, 0.5, 0.15, 'bandpass'); break;
    case 'raunen': noise(t, 1.0, 350, 0.8, 0.15, 'bandpass'); break;
    case 'zeit': { const o = tone(t, 220, 2.2, 0.15, 'sine', sfxGain, 0.5); o.frequency.exponentialRampToValueAtTime(1760, t + 2); INS.kane(t + 1.8, 392, 0.8, sfxGain); break; }
    case 'feuer': noise(t, 1.5, 600, 0.5, 0.18, 'lowpass'); for (let i = 0; i < 6; i++) noise(t + Math.random() * 1.2, 0.03, 2500, 2, 0.15); break;
    case 'miau': { const o = tone(t, 700, 0.5, 0.12, 'triangle'); o.frequency.linearRampToValueAtTime(1000, t + 0.15); o.frequency.linearRampToValueAtTime(600, t + 0.45); break; }
    case 'klopf': tone(t, 300, 0.06, 0.25, 'triangle'); tone(t + 0.18, 300, 0.06, 0.25, 'triangle'); break;
    case 'klick': tone(t, 1200, 0.03, 0.1, 'square'); break;
    case 'tee': noise(t, 0.8, 2500, 3, 0.06, 'bandpass'); break;
    // Zwischensequenzen
    case 'hyoshigi': { [0, 0.42, 0.7, 0.88, 0.99, 1.07, 1.12].forEach(function (d, i) { tone(t + d, 1900 + i * 30, 0.05, 0.22, 'square'); noise(t + d, 0.04, 3200, 3, 0.3, 'bandpass'); }); break; }
    case 'donner': { const fl = noise(t, 2.4, 160, 0.6, 0.38, 'lowpass'); fl.frequency.exponentialRampToValueAtTime(70, t + 2.2); noise(t + 0.05, 0.4, 900, 0.8, 0.12, 'bandpass'); break; }
    case 'puls': for (let i = 0; i < 2; i++) { tone(t + i * 0.7, 58, 0.16, 0.5, 'sine'); tone(t + i * 0.7 + 0.18, 52, 0.14, 0.32, 'sine'); } break;
    case 'zikade': { for (let i = 0; i < 14; i++) tone(t + i * 0.06, 4600 + (i % 3) * 300, 0.05, 0.03, 'sawtooth'); break; }
    // Klangkulisse der Viertel (leise, vereinzelt)
    case 'shishi': tone(t, 380, 0.09, 0.22, 'triangle'); tone(t, 190, 0.2, 0.12, 'sine'); noise(t + 0.6, 0.6, 1400, 0.7, 0.03, 'bandpass'); break;
    case 'furin': INS.kane(t, 2093, 0.18, sfxGain); INS.kane(t + 0.13, 2637, 0.12, sfxGain); break;
    case 'vogel': { for (let i = 0; i < 3; i++) { const o = tone(t + i * 0.12, 2800 + Math.random() * 600, 0.07, 0.05, 'sine'); o.frequency.exponentialRampToValueAtTime(3800, t + i * 0.12 + 0.06); } break; }
    case 'kraehe': { for (let i = 0; i < 2; i++) { const o = tone(t + i * 0.34, 520, 0.22, 0.06, 'sawtooth'); o.frequency.linearRampToValueAtTime(380, t + i * 0.34 + 0.2); noise(t + i * 0.34, 0.2, 900, 2, 0.04, 'bandpass'); } break; }
    case 'banner': { const fl = noise(t, 0.9, 500, 1.5, 0.05, 'bandpass'); fl.frequency.linearRampToValueAtTime(900, t + 0.5); break; }
    case 'schritte': for (let i = 0; i < 4; i++) noise(t + i * 0.42, 0.05, 500, 1.2, 0.05, 'bandpass'); break;
    case 'ruf': { const o = tone(t, 330, 0.9, 0.035, 'triangle'); o.frequency.linearRampToValueAtTime(440, t + 0.3); o.frequency.linearRampToValueAtTime(300, t + 0.8); break; }
    case 'geta': for (let i = 0; i < 6; i++) tone(t + i * 0.28 + (i % 2) * 0.03, 900 + (i % 2) * 140, 0.03, 0.05, 'triangle'); break;
    case 'abakus': for (let i = 0; i < 5; i++) tone(t + i * 0.07 + Math.random() * 0.03, 1700 + Math.random() * 400, 0.02, 0.05, 'square'); break;
    case 'shamisen': { const n = [0, 3, 5, 7, 10][Math.floor(Math.random() * 5)]; INS.koto(t, 294 * Math.pow(2, n / 12), 0.18, sfxGain); INS.koto(t + 0.35, 220 * Math.pow(2, n / 12), 0.14, sfxGain); break; }
    case 'trommel': INS.taiko(t, 80, 0.18, sfxGain); INS.taiko(t + 0.5, 80, 0.12, sfxGain); break;
    case 'lachen': noise(t, 0.5, 900, 2.5, 0.025, 'bandpass'); noise(t + 0.2, 0.4, 1200, 2.5, 0.02, 'bandpass'); break;
    case 'hammer': for (let i = 0; i < 3; i++) { tone(t + i * 0.5, 600, 0.05, 0.06, 'square'); noise(t + i * 0.5, 0.04, 2500, 1.5, 0.05); } break;
    case 'saege': for (let i = 0; i < 4; i++) noise(t + i * 0.3, 0.22, 2200, 3, 0.03, 'bandpass'); break;
    case 'wasser': for (let i = 0; i < 4; i++) noise(t + i * 0.3 + Math.random() * 0.2, 0.18, 700 + Math.random() * 500, 1.5, 0.05, 'bandpass'); break;
    case 'ruder': { const o = tone(t, 160, 0.4, 0.06, 'sawtooth'); o.frequency.linearRampToValueAtTime(130, t + 0.35); noise(t + 0.5, 0.4, 600, 1, 0.05, 'bandpass'); break; }
    case 'reiher': { const o = tone(t, 700, 0.35, 0.04, 'sawtooth'); o.frequency.linearRampToValueAtTime(420, t + 0.3); break; }
    case 'tempel': INS.kane(t, 110, 0.35, sfxGain); break;
    case 'grille': for (let i = 0; i < 8; i++) tone(t + i * 0.09, 4200, 0.04, 0.025, 'square'); break;
    case 'tropfen': for (let i = 0; i < 3; i++) { const o = tone(t + i * 0.6 + Math.random() * 0.3, 1200 + Math.random() * 600, 0.08, 0.04, 'sine'); o.frequency.exponentialRampToValueAtTime(500, t + i * 0.6 + 0.08); } break;
    case 'uhr': for (let i = 0; i < 4; i++) tone(t + i * 1.0, 2000, 0.02, 0.03, 'square'); break;
    default: break;
  }
};
// Viertel-Klangkulisse: vereinzelte Ereignisse in unregelmäßigen Abständen
let scapeTm = null, scapeList = [];
A.scape = function (list) { scapeList = list || []; if (scapeTm) clearTimeout(scapeTm); scapeTm = null; if (!scapeList.length) return; const next = function () { scapeTm = setTimeout(function () { if (ctx && ctx.state === 'running' && scapeList.length) A.sfx(scapeList[Math.floor(Math.random() * scapeList.length)]); next(); }, 3500 + Math.random() * 7000); }; next(); };
})(FS);
