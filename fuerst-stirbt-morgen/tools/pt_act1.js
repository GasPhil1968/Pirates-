const { open } = require('./driver');
async function act1(D) {
    await D.menuBtn('Neues Spiel'); await D.idle();
    await D.shot('a1_laden');
    await D.hot('tada', 'rede'); await D.say('woher'); await D.say('kennen'); await D.say('ende');
    await D.hot('rolle'); await D.closeModal(); await D.idle();
    await D.hot('maske', 'nimm');
    await D.itemAction('maske_alt', 'Ansehen');   // öffnet die Nahansicht
    await D.shot('a1_maskenah');
    // falsche Reihenfolge zuerst: links Welle (0), Mitte Mond(1), rechts Kiefer(2) — Start ist [1,2,0]
    for (const [i, n] of [[0, 2], [1, 2], [2, 2]]) for (let k = 0; k < n; k++) await D.hot('pflock' + i, 'benutze');
    console.log('nach falsch', JSON.stringify((await D.st()).flags));
    // richtige: rechts Welle(0), Mitte Mond(1), links Kiefer(2): aktuell [0,1,2] -> links +2, rechts +1
    await D.hot('pflock0', 'benutze'); await D.hot('pflock0', 'benutze'); await D.hot('pflock2', 'benutze');
    await D.expect(await D.flag('p0.geloest'), 'Pflöcke gelöst');
    await D.shot('a1_maskeGeloest');
    await D.closeNah();
    await D.itemAction('maske_alt', 'Benutzen');
    await D.expect(await D.flag('p0.teeWeg'), 'Tada ist Tee holen');
    await D.itemAction('maske_alt', 'Benutzen');
    await D.idle(); await D.shot('a1_buehne');
    console.log('Raum', (await D.st()).room);
    await D.hot('kotaro', 'rede'); await D.say('sicht'); await D.say('ende');
    await D.hot('wagen', 'schiebe');
    await D.hot('spalt', 'schau');
    await D.idle(); await D.say('verneig');
    await D.shot('a1_umbau');
    await D.hot('kotaro', 'rede'); await D.say('drehen'); await D.say('umbau'); await D.say('ende');
    await D.hot('wagen', 'schiebe');
    await D.hot('spalt', 'schau');
    await D.fight(!!process.env.SKIP);
    await D.shot('a1_nachkampf');
    await D.hot('ritze', 'nimm');
    await D.hot('altar', 'nimm');
    await D.shot('nachAltar'); console.log('inv', (await D.st()).inv, JSON.stringify(await D.p.evaluate(()=>[FSDBG.hot('altar'), FSDBG.ren(), FSDBG.hots()])));
    await D.useOn('staebchen', 'ritze');
    await D.idle();
    console.log('Akt', (await D.st()).act, 'inv', (await D.st()).inv);
    await D.shot('a1_ende');
}
module.exports = { act1 };
if (require.main === module) (async () => {
  const D = await open({ device: process.env.DEV || undefined }); try { await act1(D); if (process.env.MIT2) { const { act2 } = require('./pt_act2'); await act2(D); console.log('Akt II fertig', (await D.st()).act); } } catch (e) { console.log('FEHLER', e.message); await D.shot('fehler'); }
  console.log('Zwischensequenzen:', [...D.seenCine].join(', ') || '–', '| Kämpfe:', D.fights.join(', ') || '–', '| Kreuzverhöre:', D.vhCount);
  console.log(D.errs.join('\n') || 'keine Konsolenfehler'); await D.b.close();
})();
