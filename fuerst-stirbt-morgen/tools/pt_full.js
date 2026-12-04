// Gesamtdurchlauf: Titelbild → Akt I–V → Abspann, ausschließlich über die Oberfläche.
const { open } = require('./driver');
const { act1 } = require('./pt_act1');
const { act2 } = require('./pt_act2');
const { act3, act4, act5 } = require('./pt_act345');
(async () => {
  const t0 = Date.now();
  const D = await open({ device: process.env.DEV || undefined });
  try {
    await act1(D); console.log('Akt I fertig', (await D.st()).act, Math.round((Date.now() - t0) / 1000) + 's');
    await act2(D); await D.idle(); console.log('Akt II fertig -> Akt', (await D.st()).act, Math.round((Date.now() - t0) / 1000) + 's');
    await act3(D); console.log('Akt III fertig -> Akt', (await D.st()).act);
    await act4(D); console.log('Akt IV fertig -> Akt', (await D.st()).act);
    await act5(D); const st = await D.st(); console.log('Abspann erreicht, Modus', st.mode, Math.round((Date.now() - t0) / 1000) + 's');
    const end = await D.p.evaluate(() => localStorage.getItem('fsm.enden')); console.log('Enden', end);
  } catch (e) { console.log('FEHLER', e.message.slice(0, 700)); await D.shot('fehler_full'); console.log(JSON.stringify(await D.st()).slice(0, 400)); }
  console.log('Zwischensequenzen:', [...D.seenCine].join(', ') || '–', '| Kämpfe:', D.fights.join(', ') || '–', '| Kreuzverhöre:', D.vhCount);
  console.log(D.errs.join('\n') || 'keine Konsolenfehler');
  await D.b.close();
})();
