// cine_shots.js — QA: jede Einstellung jeder Zwischensequenz zur Hälfte aufnehmen (springt per Engine, nur Bildprüfung).
const { open } = require('./driver');
const ONLY = process.env.CINES ? process.env.CINES.split(',') : null;
(async () => {
  const D = await open(process.env.DEV ? { device: process.env.DEV } : {}); const p = D.p;
  if (await p.locator('#rotgo').isVisible()) await p.locator('#rotgo').click();
  const ids = await p.evaluate(() => Object.keys(FS.CINES));
  for (const id of ids) {
    if (ONLY && ONLY.indexOf(id) < 0) continue;
    const shots = await p.evaluate(i => FS.CINES[i].shots.map(s => s.dur), id);
    await p.evaluate(i => { document.getElementById('title').classList.remove('on'); FS.UI.layout(); FS.G.playCineGallery(i); }, id);
    for (let k = 0; k < shots.length; k++) {
      await p.waitForTimeout(Math.round(shots[k] * 520));
      await D.shot('cine_' + id + '_' + String(k).padStart(2, '0'));
      const st = await p.evaluate(() => FS.G.state().cine); if (!st) break;
      await p.evaluate(() => FS.G.cineNext()); await p.waitForTimeout(120);
    }
    await p.evaluate(() => FS.G.cineSkip()); await p.waitForTimeout(500);
  }
  console.log(D.errs.join('\n') || 'keine Fehler'); console.log(JSON.stringify(await p.evaluate(() => FS.ERRORS.slice(0, 3))));
  await D.b.close();
})().catch(e => { console.error(e); process.exit(1); });
