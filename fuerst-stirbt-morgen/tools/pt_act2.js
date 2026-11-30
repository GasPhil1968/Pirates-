const { open } = require('./driver');
async function startAct(D, n) { await D.menuBtn('Akt wählen'); await D.p.locator('.slotrow[data-act="' + n + '"]').click(); await D.p.waitForTimeout(300); return D.idle(); }
async function plan(D, ort) { const hs = await D.p.evaluate(() => FSDBG.hots()); await D.hot(hs.includes('plan') ? 'plan' : 'ausgangR'); await D.idle(); await D.hot('ort_' + ort); return D.idle(); }
async function act2(D) {
    await act2(D);
}
module.exports = { startAct, plan, act2 };
if (require.main === module) (async () => {
  const D = await open({ device: process.env.DEV || undefined });
  try {
    await startAct(D, 2);
    console.log('Raum', (await D.st()).room);
    await act2(D);
    const s = await D.st(); console.log('Akt', s.act, 'Raum', s.room, 'Flags beweis/mantel/rep', s.flags['a2.beweis'], s.flags['a2.mantel'], s.flags['maskeRepariert']);
    await D.shot('a2_ende');
  } catch (e) { console.log('FEHLER', e.message.slice(0, 600)); await D.shot('fehler'); }
  console.log(D.errs.join('\n') || 'keine Konsolenfehler');
  await D.b.close();
})();
