// ui_shots.js — Bildschirmfotos der wichtigsten Ansichten auf mehreren Geräten (nur Oberfläche bedienen).
const { open } = require('./driver');
const DEV = process.env.DEV || '';
(async () => {
  const D = await open(DEV ? { device: DEV } : {}); const p = D.p; const n = (DEV || 'desk').replace(/\W/g, '');
  await p.waitForTimeout(1200); if (await p.locator('#rotgo').isVisible()) { await D.shot(n + '_rotate'); await p.locator('#rotgo').click(); await p.waitForTimeout(400); } await D.shot(n + '_title');
  await D.menuBtn('Neues Spiel'); await p.waitForTimeout(800);
  for (let i = 0; i < 40; i++) { const s = await D.st(); if (s.speaking) break; if (await p.locator('.card').count()) await p.locator('.card').first().click({ force: true }).catch(() => {}); await p.waitForTimeout(150); }
  await p.waitForTimeout(400); await D.shot(n + '_dialog');
  await D.idle(); await p.waitForTimeout(300); await D.shot(n + '_play');
  await p.keyboard.press('h'); await p.waitForTimeout(700); await D.shot(n + '_marks');
  await p.locator('#b-buch').click(); await p.waitForTimeout(500); await D.shot(n + '_book');
  for (const t of ['personen', 'orte', 'spuren']) { await p.locator('.tab[data-tab="' + t + '"]').click(); await p.waitForTimeout(300); await D.shot(n + '_book_' + t); }
  await p.locator('.nbclose').click(); await p.waitForTimeout(200);
  await p.locator('#b-menu').click(); await p.waitForTimeout(500); await D.shot(n + '_pause');
  await D.closeModal();
  console.log(D.errs.join('\n') || 'keine Fehler'); await D.b.close();
})().catch(e => { console.error(e); process.exit(1); });
