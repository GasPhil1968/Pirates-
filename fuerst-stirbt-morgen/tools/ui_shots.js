// ui_shots.js — Bildschirmfotos aller wichtigen Ansichten auf einem Gerät (bedient nur die Oberfläche).
const { open } = require('./driver');
const { startAct } = require('./pt_act2');
const DEV = process.env.DEV || '';
(async () => {
  const D = await open(DEV ? { device: DEV } : {}); const p = D.p; const n = (DEV || 'desk').replace(/\W/g, '');
  await p.waitForTimeout(1200); if (await p.locator('#rotgo').isVisible()) { await D.shot(n + '_rotate'); await p.locator('#rotgo').click(); await p.waitForTimeout(400); }
  await D.shot(n + '_title');
  await startAct(D, 2); await p.waitForTimeout(600); await D.shot(n + '_play_aussen');
  // Gespräch mit Auswahl (Matsuzō im Zuschauerraum) und Verlauf
  await D.hot('matsuzo', 'rede'); await p.waitForTimeout(300); await D.shot(n + '_wahl');
  await D.say('wo'); await p.waitForTimeout(200);
  const o = await D.opts(); if (o.length) { await D.say(o[o.length - 1]); }
  await p.keyboard.press('l'); await p.waitForTimeout(400); await D.shot(n + '_verlauf'); await D.closeModal();
  // Beutel und Detailansicht
  const s = await D.findSlot('maske'); await D.shot(n + '_beutel'); const bb = await s.boundingBox(); await D.tapAt(bb.x + bb.width / 2, bb.y + bb.height / 2); await p.waitForTimeout(500); await D.shot(n + '_detail');
  await p.locator('#held button[data-v="ablegen"]').click(); await p.waitForTimeout(200); await D.closeTray();   // Fassung 2.3: Antippen legt in die Hand
  // Notizbuch
  await p.locator('#b-buch').click(); await p.waitForTimeout(500); await D.shot(n + '_book');
  for (const t of ['personen', 'orte', 'spuren']) { await p.locator('.tab[data-tab="' + t + '"]').click(); await p.waitForTimeout(300); await D.shot(n + '_book_' + t); }
  await p.locator('.nbclose').click(); await p.waitForTimeout(200);
  // Pause, Einstellungen
  await p.locator('#b-menu').click(); await p.waitForTimeout(500); await D.shot(n + '_pause');
  await p.locator('#modal .entry', { hasText: 'Einstellungen' }).click(); await p.waitForTimeout(400); await D.shot(n + '_settings');
  await p.keyboard.press('Escape'); await p.waitForTimeout(200);
  // Innenraum mit Dialogtext: Garderobe (Theaterviertel)
  await p.evaluate(() => { FS.G.gotoRoom('garderobe', 'plan'); }); await p.waitForTimeout(900); await D.idle(); await p.waitForTimeout(400); await D.shot(n + '_innen');
  await p.evaluate(() => { FS.UI.speech('Suzu legt den Fächer weg. „Du kommst spät, Rōnin. Die Probe beginnt ohne dich, und der Kanzler zählt jeden, der fehlt.“', { id: 'suzu', name: 'Suzu', dur: 60000 }); }); await p.waitForTimeout(500); await D.shot(n + '_dialog');
  await p.evaluate(() => FS.UI.skipSpeech()); await p.waitForTimeout(300);
  console.log(D.errs.join('\n') || 'keine Fehler'); await D.b.close();
})().catch(e => { console.error(e); process.exit(1); });
