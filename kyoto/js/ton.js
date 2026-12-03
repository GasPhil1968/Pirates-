/* ton.js — Klang ohne Dateien: jedes Viertel hat eigene Geräusche (Shimogyō: Stimmen, abgesetztes Geschirr;
   Kamigyō: Wind, Vögel, ferne Baustelle; Kamo: Wasser, Wind in Stoffbahnen; Nacht: Grillen; Regen auf Holz),
   dazu gezupfte Laute (Karplus-Strong), Tempelglocke und Kampfgeräusche. */
(function (K) {
'use strict';
const T = {}; K.Ton = T;
let ac = null, master, musikG, fxG, ambG, rauschen = null, ortAkt = null, wetterAkt = null, plan = [];
function ok() { return !!ac; }
T.start = function () {
  if (ac) { if (ac.state === 'suspended') ac.resume(); return; }
  try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { ac = null; return; }
  master = ac.createGain(); master.connect(ac.destination);
  musikG = ac.createGain(); musikG.connect(master);
  fxG = ac.createGain(); fxG.connect(master);
  ambG = ac.createGain(); ambG.connect(fxG);
  const n = ac.sampleRate * 2; rauschen = ac.createBuffer(1, n, ac.sampleRate); const d = rauschen.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
  T.lautstaerke();
  setInterval(planer, 250);
  if (ortAkt) T.ort(ortAkt, wetterAkt, true);
};
T.lautstaerke = function () { if (!ac) return; musikG.gain.value = K.EINST.musik * 0.5; fxG.gain.value = K.EINST.ton; };
function rausch(dauer, typ, freq, q, laut, wann, ziel) {
  const s = ac.createBufferSource(); s.buffer = rauschen; s.loop = true;
  const f = ac.createBiquadFilter(); f.type = typ; f.frequency.value = freq; f.Q.value = q || 1;
  const g = ac.createGain(); const t = wann || ac.currentTime;
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(laut, t + Math.min(0.02, dauer / 3)); g.gain.exponentialRampToValueAtTime(0.0001, t + dauer);
  s.connect(f); f.connect(g); g.connect(ziel || fxG); s.start(t, Math.random()); s.stop(t + dauer + 0.05);
  return f;
}
function ton(freq, dauer, typ, laut, wann, ziel, glide) {
  const o = ac.createOscillator(); o.type = typ || 'sine'; const t = wann || ac.currentTime; o.frequency.setValueAtTime(freq, t);
  if (glide) o.frequency.exponentialRampToValueAtTime(glide, t + dauer);
  const g = ac.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(laut, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dauer);
  o.connect(g); g.connect(ziel || fxG); o.start(t); o.stop(t + dauer + 0.05);
}
// Gezupfte Saite (Biwa/Koto) – Karplus-Strong in einem Puffer
const SAITEN = {};
function saite(freq, dauer, laut, wann, ziel, sawari) {
  const key = Math.round(freq) + (sawari ? 's' : '');
  let buf = SAITEN[key];
  if (!buf) {
    const sr = ac.sampleRate, n = Math.floor(sr * 2.2); buf = ac.createBuffer(1, n, sr); const d = buf.getChannelData(0);
    const p = Math.floor(sr / freq); const ring = new Float32Array(p); for (let i = 0; i < p; i++) ring[i] = Math.random() * 2 - 1;
    let idx = 0;
    for (let i = 0; i < n; i++) { const a = ring[idx], b = ring[(idx + 1) % p]; let v = (a + b) * 0.4985; if (sawari && i < sr * 0.6) v += Math.sign(v) * 0.004 * Math.random(); ring[idx] = v; d[i] = a; idx = (idx + 1) % p; }
    SAITEN[key] = buf;
  }
  const s = ac.createBufferSource(); s.buffer = buf; const g = ac.createGain(); const t = wann || ac.currentTime;
  g.gain.setValueAtTime(laut, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dauer);
  s.connect(g); g.connect(ziel || musikG); s.start(t); s.stop(t + dauer + 0.05);
}
// ------------------------------------------------------------ Orte
let dauerQuellen = [];
function dauerStop() { dauerQuellen.forEach(function (q) { try { q.g.gain.setTargetAtTime(0.0001, ac.currentTime, 0.4); q.s.stop(ac.currentTime + 1.6); } catch (e) { /* schon weg */ } }); dauerQuellen = []; }
function dauerRausch(typ, freq, q, laut, mod, modTiefe) {
  const s = ac.createBufferSource(); s.buffer = rauschen; s.loop = true;
  const f = ac.createBiquadFilter(); f.type = typ; f.frequency.value = freq; f.Q.value = q;
  const g = ac.createGain(); g.gain.value = 0.0001; g.gain.setTargetAtTime(laut, ac.currentTime, 0.8);
  s.connect(f); f.connect(g); g.connect(ambG); s.start();
  if (mod) { const o = ac.createOscillator(); o.frequency.value = mod; const og = ac.createGain(); og.gain.value = modTiefe; o.connect(og); og.connect(f.frequency); o.start(); dauerQuellen.push({ s: o, g: og }); }
  dauerQuellen.push({ s: s, g: g });
}
T.ort = function (ort, wetter, neu) {
  if (!neu && ort === ortAkt && wetter === wetterAkt) return;
  ortAkt = ort; wetterAkt = wetter;
  if (!ac) return;
  dauerStop();
  if (ort === 'shimogyo') { dauerRausch('bandpass', 520, 0.7, 0.03, 0.13, 180); }
  else if (ort === 'kamigyo') { dauerRausch('lowpass', 380, 0.5, 0.04, 0.07, 160); }
  else if (ort === 'ufer') { dauerRausch('lowpass', 900, 0.6, 0.06, 0.6, 300); dauerRausch('bandpass', 2200, 1.2, 0.012, 0.3, 600); }
  else if (ort === 'ufernacht') { dauerRausch('lowpass', 700, 0.6, 0.05, 0.5, 200); }
  else if (ort === 'innen') { dauerRausch('lowpass', 220, 0.5, 0.015, 0.05, 40); }
  else if (ort === 'masuya') { dauerRausch('bandpass', 260, 4, 0.02, 3, 60); }
  if (wetter === 'regen') { dauerRausch('highpass', 1800, 0.5, 0.05, 0.2, 400); dauerRausch('bandpass', 600, 0.8, 0.03, 0, 0); }
};
// zufällige Einzelgeräusche je Ort
let naechstes = 0;
function planer() {
  if (!ac || K.pause) return;
  const t = ac.currentTime; if (t < naechstes) return;
  naechstes = t + 0.8 + Math.random() * 2.5;
  const o = ortAkt;
  if (o === 'shimogyo') {
    const r = Math.random();
    if (r < 0.35) { ton(1600 + Math.random() * 700, 0.25, 'sine', 0.025, t, ambG); rausch(0.05, 'highpass', 2500, 1, 0.03, t, ambG); } // Geschirr wird abgesetzt
    else if (r < 0.6) { for (let i = 0; i < 3; i++) { const f = rausch(0.18, 'bandpass', 500 + Math.random() * 500, 6, 0.02, t + i * 0.2, ambG); f.frequency.linearRampToValueAtTime(700 + Math.random() * 400, t + i * 0.2 + 0.18); } } // ferne Stimmen
    else if (r < 0.7) rausch(0.4, 'bandpass', 1200, 0.6, 0.015, t, ambG); // Stoff am Vordach
  } else if (o === 'kamigyo') {
    const r = Math.random();
    if (r < 0.35) { const f0 = 2600 + Math.random() * 1500; ton(f0, 0.08, 'sine', 0.02, t, ambG, f0 * 1.3); ton(f0 * 1.1, 0.07, 'sine', 0.018, t + 0.12, ambG, f0 * 0.9); }
    else if (r < 0.6) { for (let i = 0; i < 3; i++) { ton(90, 0.12, 'sine', 0.05, t + i * 0.55, ambG, 60); rausch(0.05, 'lowpass', 400, 1, 0.03, t + i * 0.55, ambG); } } // Baustelle
  } else if (o === 'ufer') {
    if (Math.random() < 0.4) { const f = rausch(0.6, 'bandpass', 900, 1.5, 0.03, t, ambG); f.frequency.linearRampToValueAtTime(1400, t + 0.3); } // Wind in Stoffbahnen
  } else if (o === 'ufernacht') {
    for (let i = 0; i < 6; i++) ton(4400 + Math.random() * 200, 0.05, 'sine', 0.008, t + i * 0.09, ambG); // Grillen
  } else if (o === 'innen') {
    if (Math.random() < 0.15) rausch(0.1, 'bandpass', 300, 3, 0.02, t, ambG); // Holz knackt
  }
  if (wetterAkt === 'regen' && Math.random() < 0.8) { for (let i = 0; i < 3; i++) { ton(900 + Math.random() * 900, 0.06, 'triangle', 0.012, t + Math.random() * 0.6, ambG); } }
  // gelegentlich ein paar gezupfte Töne (Musik)
  if (K.EINST.musik > 0 && Math.random() < 0.12 && !K.inSkript()) motiv(o);
}
const SKALA = [146.8, 164.8, 196, 220, 246.9, 293.7, 329.6, 392, 440];
function motiv(o) {
  const t = ac.currentTime + 0.05, n = 3 + Math.floor(Math.random() * 4); let i = Math.floor(Math.random() * 5);
  for (let k = 0; k < n; k++) { i = K.clamp(i + Math.floor(Math.random() * 5) - 2, 0, SKALA.length - 1); saite(SKALA[i] * (o === 'kamigyo' ? 1 : o === 'ufernacht' ? 0.5 : 1), 1.6, 0.18, t + k * (0.35 + Math.random() * 0.4), musikG, o !== 'kamigyo'); }
}
// ------------------------------------------------------------ Effekte
T.effekt = function (art) {
  if (!ac) return; const t = ac.currentTime;
  if (art === 'nehmen') { rausch(0.08, 'bandpass', 1800, 2, 0.05, t); ton(880, 0.12, 'sine', 0.03, t + 0.02); }
  else if (art === 'beweis') { ton(660, 0.5, 'sine', 0.05, t); ton(990, 0.6, 'sine', 0.03, t + 0.08); rausch(0.12, 'bandpass', 3000, 1, 0.03, t); }
  else if (art === 'gong') { [110, 221, 332, 467].forEach(function (f, i) { ton(f, 4 - i * 0.6, 'sine', 0.12 / (i + 1), t); }); }
  else if (art === 'klack') { rausch(0.04, 'highpass', 2000, 1, 0.08, t); ton(1200, 0.05, 'square', 0.02, t); }
  else if (art === 'schlag') { rausch(0.12, 'lowpass', 900, 1, 0.25, t); ton(120, 0.15, 'sine', 0.2, t, null, 60); }
  else if (art === 'schwert') { ton(2400, 0.9, 'triangle', 0.06, t, null, 2300); ton(3700, 0.6, 'sine', 0.04, t); rausch(0.05, 'highpass', 4000, 1, 0.1, t); }
  else if (art === 'zisch') { rausch(0.25, 'bandpass', 2500, 0.8, 0.06, t); }
  else if (art === 'fall') { rausch(0.35, 'lowpass', 300, 1, 0.3, t); ton(70, 0.3, 'sine', 0.25, t, null, 40); }
  else if (art === 'trommel') { ton(80, 0.4, 'sine', 0.3, t, null, 50); rausch(0.08, 'lowpass', 600, 1, 0.1, t); }
  else if (art === 'whoosh') { const f = rausch(0.28, 'bandpass', 900, 1.4, 0.1, t); f.frequency.exponentialRampToValueAtTime(3800, t + 0.22); }
  else if (art === 'herz') { ton(55, 0.18, 'sine', 0.35, t, null, 40); ton(52, 0.18, 'sine', 0.28, t + 0.26, null, 38); }
  else if (art === 'platsch') { rausch(0.6, 'lowpass', 1200, 0.8, 0.25, t); rausch(0.3, 'bandpass', 3000, 1, 0.08, t + 0.05); }
  else if (art === 'holz') { rausch(0.1, 'bandpass', 700, 3, 0.3, t); ton(180, 0.12, 'square', 0.06, t, null, 90); }
  else if (art === 'klirr') { ton(3100, 0.5, 'triangle', 0.07, t, null, 2900); ton(4700, 0.3, 'sine', 0.05, t + 0.02); rausch(0.08, 'highpass', 5000, 1, 0.12, t); }
  else if (art === 'stille') { }
  else if (art === 'falsch') { ton(330, 0.15, 'triangle', 0.06, t); ton(262, 0.25, 'triangle', 0.06, t + 0.12); }
  else if (art === 'richtig') { ton(523, 0.2, 'sine', 0.05, t); ton(784, 0.4, 'sine', 0.05, t + 0.1); }
  else if (art === 'papier') { rausch(0.25, 'bandpass', 4000, 0.7, 0.04, t); }
  else if (art === 'tuer') { rausch(0.45, 'bandpass', 500, 2, 0.06, t); }
  // Hyōshigi: zwei Klapphölzer, dann der beschleunigende Wirbel wie vor einem Akt im Kabuki
  else if (art === 'hyoshigi') { [0, 0.55, 1.0, 1.3, 1.52, 1.68, 1.8, 1.89, 1.96, 2.02].forEach(function (d, i) { rausch(0.05, 'bandpass', 2400, 4, i < 2 ? 0.35 : 0.2, t + d); ton(1800, 0.04, 'square', i < 2 ? 0.05 : 0.025, t + d); }); }
  else if (art === 'feuerglocke') { for (let i = 0; i < 7; i++) { const w = t + i * 0.33; [900, 1430, 2350].forEach(function (f, k) { ton(f, 0.7 - k * 0.15, 'triangle', 0.05 / (k + 1), w); }); } }
  else if (art === 'tempelglocke') { [[82, 7, 0.16], [83.2, 7, 0.1], [166, 5, 0.06], [227, 4, 0.04], [347, 3, 0.03]].forEach(function (q) { ton(q[0], q[1], 'sine', q[2], t); }); rausch(0.15, 'lowpass', 400, 1, 0.1, t); }
  else if (art === 'perfekt') { T.effekt('klirr'); ton(1320, 0.8, 'sine', 0.04, t + 0.03); ton(1980, 0.9, 'sine', 0.025, t + 0.06); }
  else if (art === 'kiai') { const f = rausch(0.22, 'bandpass', 700, 2.5, 0.18, t); f.frequency.linearRampToValueAtTime(450, t + 0.2); }
};
// Shakuhachi-artige Flöte für Zwischensequenzen: Atemgeräusch, Tonhöhe von unten angeblasen, leichtes Vibrato
T.floete = function (noten) {
  if (!ac) return; let t = ac.currentTime + 0.05;
  (noten || [[392, 2.4], [349, 1.6], [294, 3.2]]).forEach(function (n) {
    const o = ac.createOscillator(), g = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(n[0] * 0.94, t); o.frequency.linearRampToValueAtTime(n[0], t + 0.28);
    l.frequency.value = 5; lg.gain.value = n[0] * 0.01; l.connect(lg); lg.connect(o.frequency);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.06, t + 0.2); g.gain.setValueAtTime(0.06, t + Math.max(0.3, n[1] - 0.35)); g.gain.linearRampToValueAtTime(0.0001, t + n[1]);
    o.connect(g); g.connect(musikG); o.start(t); l.start(t); o.stop(t + n[1] + 0.05); l.stop(t + n[1] + 0.05);
    rausch(n[1], 'bandpass', n[0] * 2, 3, 0.018, t, musikG);
    t += n[1] * 0.94;
  });
};
// Genshichis Lied: Phrasen mit Saitenklang (Biwa, mit Sawari-Schnarren)
T.biwa = function (phrase) {
  if (!ac) return; const t = ac.currentTime + 0.05;
  const P = { a: [0, 2, 4, 3, 2], b: [4, 5, 7, 5, 4, 2], c: [7, 6, 4, 2, 0], abbruch: [3, 2] }[phrase] || [0, 2];
  P.forEach(function (i, k) { saite(SKALA[i] * 0.5, 2, 0.32, t + k * 0.42, musikG, true); if (k === 0) saite(SKALA[i] * 0.25, 2.5, 0.25, t, musikG, true); });
  if (phrase === 'abbruch') rausch(0.15, 'highpass', 3000, 1, 0.05, t + 0.9);
};
T.stimme = function () { };
T.besen = function (n) { if (!ac) return; const t = ac.currentTime; for (let i = 0; i < (n || 6); i++) { const f = rausch(0.32, 'bandpass', 2600, 0.9, 0.07, t + i * 0.55, fxG); f.frequency.linearRampToValueAtTime(1500, t + i * 0.55 + 0.3); } };
T.kampfMusik = function (an) {
  if (!ac) return;
  if (T._km) { clearInterval(T._km); T._km = null; }
  if (!an) return;
  let n = 0;
  T._km = setInterval(function () { const t = ac.currentTime; if (n % 4 === 0) T.effekt('trommel'); if (n % 8 === 6) saite(SKALA[Math.floor(Math.random() * 4)] * 0.5, 1.2, 0.2, t, musikG, true); n++; }, 280);
};
})(K);
