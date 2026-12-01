// Speichern/Laden nach einer folgenreichen Entscheidung (Akt IV: Urkunde) + manueller Platz + Weiterspielen bis Ende „andere Zeit“.
process.env.WAHL4 = 'urkunde'; process.env.SKIP = '1'; process.env.ENDE = process.env.ENDE || 'daigo,familien,gehen';
const { open } = require('./driver');
const { startAct } = require('./pt_act2');
const { act4, act5 } = require('./pt_act345');
(async () => {
  let D = await open();
  await D.p.waitForTimeout(100);
  try {
    await startAct(D, 4); await act4(D); await D.idle();
    let s = await D.st(); console.log('nach Akt IV:', 'Akt', s.act, 'wahl4', s.wahl4, 'inv', s.inv.join(','));
    // Seite neu laden (Spielstand bleibt im Browser) und „Fortsetzen“
    await D.p.reload(); await D.p.waitForTimeout(800);
    await D.menuBtn('Fortsetzen'); await D.idle();
    s = await D.st(); console.log('nach Neuladen/Fortsetzen:', 'Akt', s.act, 'Raum', s.room, 'wahl4', s.wahl4, 'inv', s.inv.join(','));
    if (s.wahl4 !== 'urkunde' || s.inv.indexOf('urkunde') < 0) throw new Error('Wahl/Inventar nicht gespeichert');
    // manuell auf Platz 2 speichern, etwas tun, Platz 2 laden
    await D.p.locator('#b-menu').click(); await D.p.waitForTimeout(300); await D.p.locator('#modal .bbtn', { hasText: 'Speichern' }).click(); await D.p.waitForTimeout(200); await D.p.locator('.slotrow[data-slot="2"]').click(); await D.p.waitForTimeout(400);
    await D.hot('bunzo', 'rede'); await D.say('los');
    const vor = await D.flag('a5.bunzoFrei');
    await D.p.locator('#b-menu').click(); await D.p.waitForTimeout(300); await D.p.locator('#modal .bbtn', { hasText: 'Laden' }).click(); await D.p.waitForTimeout(200); await D.p.locator('.slotrow[data-slot="2"]').click(); await D.p.waitForTimeout(900); await D.idle();
    const nach = await D.flag('a5.bunzoFrei'); console.log('Bunzō frei vor Laden:', vor, '/ nach Laden von Platz 2:', !!nach);
    await D.shot('saveload_menu');
    await act5(D);
    s = await D.st(); console.log('Ende:', s.mode, 'Zeugnis', s.zeugnis, 'Reis', s.reis, 'Zeit', s.zeit, 'Ende-ID', s.ending);
  } catch (e) { console.log('FEHLER', e.message.slice(0, 700)); await D.shot('fehler_sl'); }
  console.log(D.errs.join('\n') || 'keine Konsolenfehler'); await D.b.close();
})();
