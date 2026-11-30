// Offline-Neustart: erst online laden, bis der Service Worker alles im Cache hat, dann offline neu laden und spielen.
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 1280, height: 800 } }); const p = await ctx.newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('http://localhost:8822/index.html');
  await p.evaluate(() => { localStorage.clear(); localStorage.setItem('fsm.settings', JSON.stringify({ ageOk: true, tempo: 0.12, music: 0, sfx: 0 })); });
  await p.reload();
  let ok = false; for (let i = 0; i < 60; i++) { const t = await p.locator('#offmark').textContent().catch(() => ''); if (/Offline bereit/.test(t || '')) { ok = true; break; } await p.waitForTimeout(500); }
  console.log('„Offline bereit“ angezeigt:', ok);
  const n = await p.evaluate(async () => { const ks = await caches.keys(); const c = await caches.open(ks[0]); return [ks[0], (await c.keys()).length]; });
  console.log('Cache', n[0], 'Einträge', n[1]);
  await ctx.setOffline(true);
  await p.reload(); await p.waitForTimeout(1500);
  const title = await p.locator('#title .t1').textContent().catch(() => null);
  console.log('Offline neu geladen, Titel:', title);
  await p.locator('.bbtn', { hasText: 'Neues Spiel' }).click(); await p.waitForTimeout(800);
  for (let i = 0; i < 60; i++) { await p.keyboard.press('Space'); const c = p.locator('.card'); if (await c.count()) await c.click({ force: true }).catch(() => {}); await p.waitForTimeout(150); }
  const st = await p.evaluate(() => FSDBG.state());
  console.log('Offline gespielt: Raum', st.room, 'Modus', st.mode, 'Fehler', st.errors.length);
  await p.screenshot({ path: '/tmp/claude-0/-home-user-Pirates-/d2f1fe84-de7b-5f16-b32e-e5f37d0998fb/scratchpad/pt_offline.png' });
  console.log(errs.join('\n') || 'keine Seitenfehler'); await b.close();
})();
