// Wiedereinstieg mitten in einer Szene: Akt V bis zum Kreuzverhör vor dem Hof spielen, eine Aussage widerlegen,
// Seite neu laden, „Fortsetzen“ – das Verhör muss vor dem Hof wieder beginnen (keine offene Bahre ohne Fortgang).
const { open } = require('./driver');
const { startAct } = require('./pt_act2');
const MAP = { 0: 'c:plan', 1: ['c:knoten', 'i:sackfaden', 'c:zettel'], 2: ['c:bestellbuch', 'i:bestellung'], 3: ['c:erlass', 'i:urkunde', 'i:halburkunde'] };
(async () => {
  const D = await open({ device: process.env.DEV || undefined });
  try {
    await startAct(D, 5); await D.idle();
    await D.hot('tome', 'rede'); await D.hot('shinkichi', 'rede'); await D.say('tome'); await D.say('satz');
    await D.hot('daigo', 'rede'); await D.say('los');
    await D.fight(true); await D.idle();
    await D.hot('daigo', 'rede'); await D.say('ochse');
    if (!(await D.st()).inv.includes('spiegel')) { await D.hot('suzu', 'rede'); await D.say('spiegel'); }
    await D.useOn('spiegel', 'sugino'); await D.hot('gong', 'benutze'); await D.hot('gonsuke', 'rede');
    await D.idle(); if (!(await D.flag('a5.entlarvt'))) { await D.hot('suzu', 'rede'); await D.say('herold'); }
    if ((await D.st()).mode === 'fight') await D.fight(true);
    await D.idle(); await D.useOn('staebchen', 'bahre');
    await D.vhPresent(0, MAP[0]);
    console.log('vor dem Neuladen: Aussage', JSON.stringify(await D.vhState()), 'Fortschritt', await D.p.evaluate(() => JSON.stringify(FS.GS.flags['vh.sugino'])));
    await D.p.reload(); await D.p.waitForTimeout(900);
    await D.menuBtn('Fortsetzen'); await D.idle();
    const v = await D.vhState(); const s = await D.st();
    console.log('nach Fortsetzen: Raum', s.room, 'Bahre offen', !!s.flags['a5.bahreOffen'], 'Kreuzverhör offen', !!v, JSON.stringify(v));
    if (!v) throw new Error('Kreuzverhör nach dem Laden nicht wieder aufgenommen');
    await D.verhoer(MAP);
    console.log('Verhör abgeschlossen', !!(await D.flag('a5.verhoer')));
    await D.idle();
    const ent = await D.p.locator('#modal .opt2[data-k="ganz"]').count();
    console.log('Entscheidung „Welches Zeugnis“ angeboten', ent > 0);
    await D.shot('resume_entscheidung');
  } catch (e) { console.log('FEHLER', e.message.slice(0, 700)); await D.shot('fehler_resume'); }
  console.log('Zwischensequenzen:', [...D.seenCine].join(', ') || '–', '| Kämpfe:', D.fights.join(', ') || '–', '| Kreuzverhöre:', D.vhCount);
  console.log(D.errs.join('\n') || 'keine Konsolenfehler'); await D.b.close();
})();
