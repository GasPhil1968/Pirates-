/* offline.js — lädt das Spiel einmal mit Netz, wartet auf „Offline bereit“, schaltet das Netz ab, lädt neu und
   startet ein neues Spiel. node tools/offline.js [url] */
const { chromium } = require('playwright');
(async () => {
  const url = process.argv[2] || 'http://localhost:8833/index.html';
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 1180, height: 820 } }); const p = await ctx.newPage();
  const fehler = []; p.on('pageerror', e => fehler.push(e.message));
  await p.goto(url);
  await p.waitForFunction(() => document.getElementById('offline').textContent.indexOf('Offline bereit') >= 0, null, { timeout: 20000 });
  console.log('Mit Netz: „Offline bereit ✓“ angezeigt.');
  await ctx.setOffline(true);
  await p.reload(); await p.waitForTimeout(800);
  await p.click('#titelKnoepfe .knopf.haupt'); await p.waitForTimeout(2500);
  const ok = await p.evaluate(() => KYO.raum());
  console.log('Ohne Netz neu geladen, Raum nach „Neues Spiel“:', ok, '· Seitenfehler:', fehler.length, fehler.join(' | '));
  await b.close(); process.exit(ok === 'brandhof' && !fehler.length ? 0 : 1);
})();
