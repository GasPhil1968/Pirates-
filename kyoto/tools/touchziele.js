/* touchziele.js — misst auf emulierten Geräten Touchziele (Mindestmaß 44×44 CSS-Pixel), Schriftgrößen und ob die
   Szene vollständig sichtbar ist. node tools/touchziele.js */
const { chromium, devices } = require('playwright');
(async () => {
  const b = await chromium.launch();
  for (const name of ['iPad Pro 11 landscape', 'iPad (gen 7) landscape', 'iPad Mini landscape', 'Desktop 1280x800']) {
    const ctx = name.startsWith('Desktop') ? await b.newContext({ viewport: { width: 1280, height: 800 } }) : await b.newContext(devices[name]);
    const p = await ctx.newPage();
    await p.goto('http://localhost:8833/index.html'); await p.waitForTimeout(400);
    await p.evaluate(async () => { document.getElementById('titel').classList.remove('offen'); K.GS = K.neuesSpiel(); K.GS.akt = 2; K.GS.flags.karte = true; K.GS.inv = ['zeichnungen', 'schadensliste', 'vorschuss', 'widerruf', 'gebuehrenbuch', 'krug', 'pfandmarken', 'schale8']; K.UI.tuchAktualisieren(); K.UI.aufgabenAktualisieren(); await K.betreten('gasse', 360, 186, 'r', true); K.blendeSofort(0); });
    await p.waitForTimeout(500);
    const r = await p.evaluate(() => {
      const sel = ['.lk', '.ding', '.tuchPfeil'];
      const klein = [];
      sel.forEach(s => document.querySelectorAll(s).forEach(e => { const b = e.getBoundingClientRect(); if (b.width && (b.width < 44 || b.height < 44)) klein.push(s + ' ' + Math.round(b.width) + '×' + Math.round(b.height)); }));
      const sz = document.getElementById('szeneRahmen').getBoundingClientRect();
      return { klein, fs: getComputedStyle(document.body).fontSize, szene: Math.round(sz.width) + '×' + Math.round(sz.height), fenster: innerWidth + '×' + innerHeight };
    });
    // Kontextmenü und Gesprächsantworten messen
    await p.evaluate(() => { K.handle(K.RAEUME.gasse.hotspots[0], 'rede'); });
    await p.waitForTimeout(300);
    const a = await p.evaluate(() => Array.from(document.querySelectorAll('.antwort')).map(e => Math.round(e.getBoundingClientRect().height)));
    console.log(name, '| Fenster', r.fenster, '| Szene', r.szene, '| Grundschrift', r.fs, '| Antwort-Höhen', a.join(','), '| zu kleine Ziele:', r.klein.length ? r.klein.join('; ') : 'keine');
    await ctx.close();
  }
  await b.close();
})();
