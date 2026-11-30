// Prüfbilder: Kampf-Zwischenstände und intime Szene (direkt gerendert, ohne Spielzustand zu verändern)
const { chromium } = require('playwright');
const OUT = '/tmp/claude-0/-home-user-Pirates-/d2f1fe84-de7b-5f16-b32e-e5f37d0998fb/scratchpad/';
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 800 } });
  await p.goto('http://localhost:8822/index.html');
  await p.evaluate(() => { localStorage.setItem('fsm.settings', JSON.stringify({ ageOk: true, tempo: 0.5, music: 0, sfx: 0 })); });
  await p.reload(); await p.waitForTimeout(500);
  for (const [k, ts] of (process.env.FIGHTS ? JSON.parse(process.env.FIGHTS) : [['k3b', [4.2, 7.7]], ['k4', [7.05, 14]], ['k2', [3.2, 14]], ['k1', [5.8]]])) {
    await p.evaluate(() => localStorage.setItem('fsm.galerie', JSON.stringify({ k1: 1, k2: 1, k3a: 1, k3b: 1, k4: 1, k5: 1, k6: 1, k7: 1 })));
    await p.locator('#title .bbtn', { hasText: 'Kämpfe ansehen' }).click(); await p.waitForTimeout(200);
    const names = { k1: 'Schatten auf', k2: 'falsche Sieger', k3a: 'Vor den Zeugen', k3b: 'Durch den Rauch', k4: 'offenen Tor', k5: 'vom Dach', k6: 'Das Urteil', k7: 'letzter Gang' };
    await p.locator('#modal .slotrow', { hasText: names[k] }).click();
    let last = 0; for (const t of ts) { await p.waitForTimeout((t - last) * 1000); last = t; await p.screenshot({ path: OUT + 'f_' + k + '_' + t + '.png', clip: { x: 0, y: 0, width: 1280, height: 576 } }); }
    await p.locator('#f-skip').click().catch(() => {}); await p.waitForTimeout(200); await p.locator('#f-go').click(); await p.waitForTimeout(300);
  }
  if (!process.env.FIGHTS) for (const w of ['kiri', 'suzu', 'ayame', 'kaede']) {
    const url = await p.evaluate(w => { const f = new FS.Img(320, 144, 0); FS.drawNacht(w)(f, 4.5); return FS.toCanvas(f, 2).toDataURL(); }, w);
    require('fs').writeFileSync(OUT + 'nacht_' + w + '.png', Buffer.from(url.split(',')[1], 'base64'));
  }
  await b.close(); console.log('ok');
})();
