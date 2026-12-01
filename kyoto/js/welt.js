/* welt.js — Tiefe und Viertelcharakter. Eine Vordergrundebene, die schneller als die Kamera gleitet (Parallaxe),
   je nach Viertel: Shimogyō dicht und geschäftig (Vordachpfosten, Fässer, Karrenrad, Fahnen „nobori“),
   Kamigyō ruhig und geordnet (Kiefernzweige, Steinlaterne, glatte Mauerkante), am Kamo Schilf und Weidenzweige,
   dazu ein treibendes Boot. Statische Ebenen werden einmal pro Raum gemalt; pro Bild bewegt sich nur Stoff und Schilf. */
(function (K) {
'use strict';
const W = 384, H = 216, FAKTOR = 1.35;
const Welt = {}; K.Welt = Welt;
// zusätzliche Leute auf den Straßen: Bote, Handwerker, Bauer mit Strohhut, Gefolgsmann eines Hauses der Oberstadt
Object.assign(K.BES, {
  bote: { name: 'Bote', haut: 's2', haar: 'i2', frisur: 'traeger', kappe: 'g5', kleid: 'kurz', farbe: 'w2', obi: 'n2', bein: 'g5', schuh: 'waraji', gross: 0.95, breite: 0.92, traegt: 'buendel', buendelFarbe: 'g4' },
  handwerker: { name: 'Zimmermann', haut: 's2', haar: 'i2', frisur: 'tuch', kappe: 'n4', kleid: 'kurz', farbe: 'n2', obi: 'w1', schuerze: 'w2', bein: 'n2', schuh: 'waraji', gross: 0.98, breite: 1.08 },
  bauer: { name: 'Bauer', haut: 's1', haar: 'i2', frisur: 'kasa', kleid: 'kurz', farbe: 't2', obi: 't0', bein: 't1', schuh: 'waraji', gross: 0.94, breite: 1.0, traegt: 'buendel', buendelFarbe: 't3' },
  gefolgsmann: { name: 'Gefolgsmann', haut: 's3', haar: 'i1', frisur: 'sakayaki', kleid: 'hakama', farbe: 'g1', hakama: 'g2', ueber: 'kataginu', ueberFarbe: 'n2', mon: 'g6', obi: 'i2', schwerter: 2, schuh: 'tabi', gross: 1.0, breite: 1.0 }
});
const VIERTEL = { gasse: 'shimo', yanagiya: 'shimo', masuyaHof: 'shimo', brandhof: 'brand', kamigasse: 'kami', kueche: 'kami', ufer: 'ufer', ufernacht: 'ufer' };
let ebene = null, raumId = null, fahnen = [], schilf = [], boot = null, weiden = [];
function px(g, x, y, w, h, c) { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); }
function malen(raum) {
  const art = VIERTEL[raum.id]; ebene = null; fahnen = []; schilf = []; boot = null; weiden = [];
  if (!art) return;
  const breite = Math.round(W + Math.max(0, raum.breite - W) * FAKTOR) + 40;
  const c = K.leinwand(breite, H), g = c.getContext('2d'), z = K.zufall(raum.id.length * 977 + 13);
  const dunkel = raum.licht === 'nacht' ? '#06070c' : raum.licht === 'regen' ? '#0d1016' : '#0e1016';
  const mittel = raum.licht === 'nacht' ? '#0d1120' : '#1d212b';
  if (art === 'shimo') {
    // Vordachpfosten mit Traufkante oben, dazwischen Fässer, Säcke, ein Karrenrad – nur an den Rändern des Bildes
    for (let x = 10 + z() * 30; x < breite - 20; x += 420 + z() * 160) {
      px(g, x, 0, 5, H, dunkel); px(g, x + 5, 0, 1, H, mittel);
      px(g, x - 26, 0, 60, 8, dunkel); for (let i = 0; i < 60; i += 5) px(g, x - 26 + i, 8, 3, 2, dunkel);
      if (z() < 0.6) { // Noren-Zipfel
        const nf = ['#202d4c', '#2c3e65', '#50241a'][Math.floor(z() * 3)];
        px(g, x + 8, 8, 22, 26, nf); px(g, x + 18, 8, 1, 26, dunkel); px(g, x + 8, 34, 22, 1, dunkel);
      }
      const r = z();
      if (r < 0.4) { px(g, x - 30, H - 22, 18, 22, dunkel); px(g, x - 30, H - 16, 18, 1, mittel); px(g, x - 30, H - 8, 18, 1, mittel); px(g, x - 10, H - 17, 15, 17, dunkel); }
      else if (r < 0.7) { g.strokeStyle = dunkel; g.lineWidth = 2; g.beginPath(); g.arc(x + 30, H + 2, 18, Math.PI, 2 * Math.PI); g.stroke(); for (let a = 0; a < 6; a++) { const w = Math.PI + a * Math.PI / 5; px(g, x + 30 + Math.cos(w) * 9, H + 2 + Math.sin(w) * 9, 2, 2, dunkel); } px(g, x + 28, H - 2, 4, 4, dunkel); }
      else { g.fillStyle = dunkel; g.beginPath(); g.ellipse(x - 14, H - 4, 16, 9, 0, 0, Math.PI * 2); g.fill(); }
    }
    // Fahnen (nobori) stehen in der Welt, nicht im Vordergrund; sie wehen
    const farben = [['#842a1e', '#e3e4e1'], ['#202d4c', '#e3e4e1'], ['#e3e4e1', '#15161a'], ['#445945', '#e3e4e1']];
    for (let x = 70 + z() * 50; x < raum.breite - 30; x += 150 + z() * 110) fahnen.push({ x: Math.round(x), y: 92 + Math.round(z() * 10), f: farben[Math.floor(z() * farben.length)], p: z() * 6 });
  } else if (art === 'brand') {
    for (let x = 20 + z() * 40; x < breite; x += 260 + z() * 100) { g.fillStyle = dunkel; g.save(); g.translate(x, H); g.rotate(-0.5 - z() * 0.4); g.fillRect(0, -4, 70, 6); g.restore(); px(g, x + 40, H - 9, 22, 9, '#0b0806'); }
  } else if (art === 'kami') {
    // Kiefernzweige von oben, eine Steinlaterne unten, sonst viel Luft
    for (let x = 40 + z() * 80; x < breite; x += 280 + z() * 140) {
      // geschnittener Busch (Tsutsuji) am unteren Bildrand
      g.fillStyle = dunkel; for (let i = 0; i < 4; i++) { g.beginPath(); g.ellipse(x + i * 9, H - 3 - (i % 2) * 3, 10, 7, 0, 0, Math.PI * 2); g.fill(); }
      g.fillStyle = mittel; for (let i = 0; i < 4; i++) px(g, x - 6 + i * 9, H - 11 - (i % 2) * 3, 8, 1, mittel);
      if (z() < 0.6) { const lx = x + 130; px(g, lx, H - 34, 14, 4, dunkel); px(g, lx + 2, H - 30, 10, 9, dunkel); px(g, lx + 5, H - 27, 4, 3, '#3b3f48'); px(g, lx - 2, H - 21, 18, 3, dunkel); px(g, lx + 4, H - 18, 6, 18, dunkel); px(g, lx, H - 3, 14, 3, dunkel); }
    }
  } else if (art === 'ufer') {
    for (let x = 0; x < breite; x += 3 + Math.floor(z() * 5)) { if ((x % 400) > 170) continue; schilf.push({ x: x, h: 8 + Math.round(z() * 18), p: z() * 6 }); }
    for (let x = 140 + z() * 100; x < breite; x += 360 + z() * 140) weiden.push({ x: Math.round(x), n: 7 + Math.floor(z() * 4), p: z() * 6 });
    boot = { x: raum.breite * 0.3, y: 128, v: raum.licht === 'nacht' ? 2.2 : 3.5 };
  }
  ebene = c;
}
Welt.betreten = function (raum) { raumId = raum.id; malen(raum); };
// in Weltkoordinaten (vor den Figuren hinten): Fahnen, Boot
Welt.zeichneHinten = function (ctx, jetzt, raum) {
  if (raum.id !== raumId) Welt.betreten(raum);
  const t = jetzt / 1000;
  fahnen.forEach(function (f) {
    px(ctx, f.x, f.y - 50, 1, 66, '#1f1b18');
    for (let i = 0; i < 9; i++) { const w = Math.round(Math.sin(t * 2.2 + f.p + i * 0.55) * (i / 9) * 2); px(ctx, f.x + 1 + w, f.y - 48 + i * 5, 7, 5, f.f[0]); }
    px(ctx, f.x + 1, f.y - 49, 9, 1, '#1f1b18');
    px(ctx, f.x + 4 + Math.round(Math.sin(t * 2.2 + f.p + 2) * 0.6), f.y - 42, 1, 4, f.f[1]); px(ctx, f.x + 3 + Math.round(Math.sin(t * 2.2 + f.p + 4) * 1.2), f.y - 32, 3, 1, f.f[1]); px(ctx, f.x + 4 + Math.round(Math.sin(t * 2.2 + f.p + 5) * 1.3), f.y - 30, 1, 5, f.f[1]);
  });
  if (boot) {
    boot.x += boot.v * 0.016; if (boot.x > raum.breite + 40) boot.x = -60;
    const bx = Math.round(boot.x), by = boot.y + Math.round(Math.sin(t * 1.3) * 0.6), n = raum.licht === 'nacht';
    const rumpf = n ? '#0a0c14' : '#1f1a17';
    px(ctx, bx, by, 34, 3, rumpf); px(ctx, bx + 2, by + 3, 30, 1, rumpf); px(ctx, bx - 2, by - 1, 4, 2, rumpf); px(ctx, bx + 32, by - 1, 4, 2, rumpf);
    px(ctx, bx + 22, by - 10, 3, 10, n ? '#11131c' : '#2d3036'); px(ctx, bx + 21, by - 13, 5, 3, n ? '#11131c' : '#5c5841'); // Fährmann mit Hut
    ctx.strokeStyle = rumpf; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(bx + 24, by - 8); ctx.lineTo(bx + 34 + Math.sin(t) * 2, by + 6); ctx.stroke();
    if (n) { px(ctx, bx + 6, by - 4, 2, 3, '#f0a040'); ctx.globalAlpha = 0.18; px(ctx, bx + 4, by + 4, 6, 10, '#f0a040'); ctx.globalAlpha = 1; }
    ctx.globalAlpha = 0.25; px(ctx, bx - 6, by + 4, 46, 1, n ? '#323d60' : '#c3d6d0'); ctx.globalAlpha = 1;
  }
};
// in Bildschirmkoordinaten (vor allem anderen): die Parallaxe-Ebene
Welt.zeichneVorne = function (ctx, jetzt, raum, kamX) {
  if (!ebene && !schilf.length && !weiden.length) return;
  const ox = -Math.round(kamX * FAKTOR) - 20, t = jetzt / 1000;
  if (ebene) ctx.drawImage(ebene, ox, 0);
  if (schilf.length) {
    const c = raum.licht === 'nacht' ? '#070910' : '#151a16', c2 = raum.licht === 'nacht' ? '#0e1220' : '#2a3326';
    schilf.forEach(function (s, i) { const x = s.x + ox; if (x < -4 || x > W + 4) return; const w = Math.sin(t * 1.4 + s.p) * 2; ctx.fillStyle = i % 3 ? c : c2; ctx.beginPath(); ctx.moveTo(x, H); ctx.lineTo(x + 2, H); ctx.lineTo(x + 1 + w, H - s.h); ctx.closePath(); ctx.fill(); });
  }
  weiden.forEach(function (wd) {
    const x0 = wd.x + ox; if (x0 < -60 || x0 > W + 60) return;
    ctx.fillStyle = raum.licht === 'nacht' ? '#06080d' : '#18201a';
    for (let i = 0; i < wd.n; i++) { const x = x0 + i * 6, l = 26 + (i % 3) * 10, w = Math.sin(t * 0.9 + wd.p + i * 0.4) * 3; ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + 2, 0); ctx.quadraticCurveTo(x + 2 + w * 0.5, l * 0.6, x + 1 + w, l); ctx.lineTo(x + w, l); ctx.quadraticCurveTo(x + w * 0.5, l * 0.6, x, 0); ctx.fill(); }
  });
};
})(K);
