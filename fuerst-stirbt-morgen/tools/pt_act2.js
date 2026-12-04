const { open } = require('./driver');
async function startAct(D, n) { await D.menuBtn('Akt wählen'); await D.p.locator('.slotrow[data-act="' + n + '"]').click(); await D.p.waitForTimeout(300); return D.idle(); }
async function plan(D, ort) { const hs = await D.p.evaluate(() => FSDBG.hots()); await D.hot(hs.includes('plan') ? 'plan' : 'ausgangR'); await D.idle(); await D.hot('ort_' + ort); return D.idle(); }
async function act2(D) {
    // Augenzeuge
    await D.hot('matsuzo', 'rede'); await D.say('wo'); await D.say('was'); await D.say('ende');
    await D.hot('abdruck1', 'sitz');
    await D.hot('schirmLiegt', 'schiebe');
    await D.hot('kissenstapel', 'nimm');
    await D.useOn('kissen', 'abdruck3');
    await D.useOn('kissen', 'abdruck1', true);
    await D.hot('abdruck1', 'sitz'); await D.shot('a2_zeugensicht'); await D.closeNah();
    await D.hot('matsuzo', 'rede'); await D.say('mantel'); await D.say('ende');
    // Kiri
    await plan(D, 'werkstatt'); await D.shot('a2_werkstatt');
    await D.useOn('maske', 'kiri');
    // Meister Jōuns Kästchen (Wandschirm, Gedicht, Reihenfolge), Pflöcke und Brief an Kiri – mit Rückblende
    await D.kasten(); await D.useOn('pfloecke', 'kiri');
    console.log('Kästchen offen', await D.flag('a2.kastenOffen'), 'Pflöcke bei Kiri', await D.flag('a2.pfloeckeDa'));
    // Suzu: Trommelhaut
    await plan(D, 'garderobe'); await D.shot('a2_garderobe');
    await D.hot('suzu', 'rede'); await D.say('sugino'); await D.say('trommel'); await D.say('ende');
    // Kaede
    await plan(D, 'kueche'); await D.shot('a2_kueche');
    await D.useOn('futter', 'kaede');
    await D.useOn('trommelhaut', 'herd'); await D.say('sach');
    // Kiri: Leim + Reihenfolge (erst falsch)
    await plan(D, 'werkstatt');
    await D.useOn('leim', 'kiri');
    await D.hot('kiri', 'rede'); await D.say('ordnung'); await D.say('k'); await D.say('m'); await D.say('w');
    await D.say('ordnung'); await D.say('w'); await D.say('m'); await D.say('k');
    await D.idle(); const o = await D.opts(); if (o.includes('ende')) await D.say('ende');
    console.log('repariert', await D.flag('maskeRepariert'));
    // Papier
    await plan(D, 'papier'); await D.shot('a2_papier');
    await D.useOn('zettel', 'laterne');
    await D.hot('ayame', 'rede'); await D.say('buch'); await D.say('sach'); await D.say('ende');
    // Steg: Bunzō weglocken, Korb
    await plan(D, 'steg'); await D.shot('a2_steg');
    await D.hot('korb', 'nimm');
    await D.hot('bunzo', 'rede'); await D.say('trick');
    await D.hot('korb', 'nimm');
    await D.hot('ballen', 'nimm');
    await plan(D, 'papier'); await D.useOn('schriftprobe', 'ayame');
    // Fluss
    await plan(D, 'faehre'); await D.shot('a2_faehre');
    await D.hot('schnur', 'nimm');
    await D.hot('schale', 'benutze');
    await D.hot('schnur', 'nimm');
    await D.hot('boot', 'benutze'); await D.shot('a2_hof');
    await D.hot('ochika', 'rede'); await D.say('liste'); await D.say('ende');
    await D.useOn('reisball', 'kind1');
    await D.hot('zurueck', 'benutze');
    await D.itemAction('knotenschnur', 'Benutzen');
    // Tor (Begegnung)
    await plan(D, 'tor'); await D.shot('a2_tor');
    // Nachweis bei Kaede (erst falsch)
    await plan(D, 'kueche');
    await D.useOn('zettel', 'kaede');
    await D.vhPress(0);                      // nachhaken
    await D.vhPresent(0, 'i:maske');          // falscher Beweis: kostet Geduld
    await D.shot('a2_verhoer');
    await D.verhoer({ 0: 'i:bestellung', 1: 'c:pegel' });
    await D.idle();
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
  console.log('Zwischensequenzen:', [...D.seenCine].join(', ') || '–', '| Kämpfe:', D.fights.join(', ') || '–', '| Kreuzverhöre:', D.vhCount);
  console.log(D.errs.join('\n') || 'keine Konsolenfehler');
  await D.b.close();
})();
