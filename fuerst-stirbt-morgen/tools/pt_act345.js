const { open } = require('./driver');
const { startAct, plan } = require('./pt_act2');
const ENDE = process.env.ENDE || 'ganz,kaede,bleiben';
const WAHL4 = process.env.WAHL4 || 'zeugen';
module.exports = {};
async function act3(D) {
  await D.idle(); await D.say('du');
  await plan(D, 'garderobe'); await D.hot('suzu', 'rede'); await D.say('hilfe'); await D.say('sach'); await D.say('ende');
  await plan(D, 'schreibstube'); await D.shot('a3_schreib');
  await D.hot('gedichtHot', 'nimm');
  await D.hot('kroete', 'nimm');
  await plan(D, 'garderobe'); await D.useOn('spielverbot', 'suzu');
  await plan(D, 'schreibstube'); await D.hot('suzu', 'rede'); await D.say('jetzt');
  await D.hot('gedichtHot', 'nimm'); await D.useOn('gedicht', 'ueberwurf');
  await plan(D, 'duellhof'); await D.hot('daigo', 'rede'); await D.say('los');
  await D.fight(!!process.env.SKIP); await D.idle(); await D.say('ja');
  await D.hot('daigo', 'rede'); await D.say('los');
  await plan(D, 'garderobe'); await D.idle(); const o = await D.opts(); if (o.includes('jetzt')) await D.say('jetzt'); await D.idle(); const o2 = await D.opts(); if (o2.includes('nein')) await D.say(process.env.NACHT ? 'ja' : 'nein');
  await D.hot('plan'); await D.hot('ort_nacht', 'benutze');
}
async function act4(D) {
  await D.idle(); await D.say('fuchs'); await D.say('kranich'); await D.say('faust');
  await D.idle(); await D.shot('a4_galerie');
  await D.hot('lampe', 'benutze'); await D.say('fuchs');
  await D.hot('lampe', 'schiebe');
  await D.hot('tuer', 'oeffne');
  if (process.env.FLIRT) { await D.hot('ayame', 'rede'); await D.say('flirt'); await D.say('ende'); }
  await D.itemAction('maske', 'Benutzen');
  await D.hot('ayame', 'rede'); await D.say('umdrehen');
  await D.itemAction('maske', 'Benutzen');
  await D.idle(); await D.shot('a4_laden');
  await D.hot('hinten', 'benutze');
  await D.hot('maske', 'nimm'); await D.closeModal(); await D.idle();
  await D.hot('hinten', 'benutze');
  await D.hot('schalter', 'benutze');
  await D.hot('wolle', 'nimm');
  await D.useOn('wolle', 'katze');
  await D.hot('hinten', 'benutze');
  await D.idle(); await D.shot('a4_archiv');
  await D.hot('tadamasa', 'rede'); await D.say('wie'); await D.say('warum'); await D.say('ende');
  await D.hot('truhe', 'oeffne'); await D.closeModal(); await D.idle(); await D.say('hand');
  await D.idle(); await D.choice(WAHL4);
  await D.fight(!!process.env.SKIP);
  await D.idle(); const o = await D.opts(); await D.say(process.env.LETZTE && o.includes(process.env.LETZTE) ? process.env.LETZTE : 'allein');
  await D.idle(); const o2 = await D.opts(); if (o2.includes('ja')) await D.say('ja');
}
async function act5(D) {
  await D.idle(); await D.shot('a5_tor');
  const s = await D.st();
  if (WAHL4 === 'zeugen') { await D.hot('tome', 'rede'); await D.hot('shinkichi', 'rede'); await D.say('tome'); }
  else { await D.hot('bunzo', 'rede'); await D.say('los'); await D.useOn('urkunde', 'shinkichi'); }
  await D.say('satz');
  await D.hot('daigo', 'rede'); await D.say('los');
  await D.fight(!!process.env.SKIP); await D.idle(); await D.shot('a5_nachduell');
  await D.hot('daigo', 'rede'); await D.say('ochse');
  if (!(await D.st()).inv.includes('spiegel')) { await D.hot('suzu', 'rede'); await D.say('spiegel'); }
  await D.useOn('spiegel', 'sugino');
  await D.hot('gong', 'benutze');
  await D.hot('gonsuke', 'rede');
  await D.idle(); if (!(await D.flag('a5.entlarvt'))) { await D.hot('suzu', 'rede'); await D.say('herold'); }
  if ((await D.st()).mode === 'fight') await D.fight(!!process.env.SKIP);
  await D.idle(); console.log('Anschlag', await D.flag('a5.anschlag'));
  await D.useOn('staebchen', 'bahre');
  // Kreuzverhör vor dem Hof: Suginos vier Aussagen widerlegen (einmal nachhaken, einmal daneben)
  await D.vhPress(0); await D.vhPresent(1, 'c:mantel'); await D.shot('a5_verhoer');
  await D.verhoer({ 0: 'c:plan', 1: ['c:knoten', 'i:sackfaden', 'c:zettel'], 2: ['c:bestellbuch', 'i:bestellung'], 3: ['c:erlass', 'i:urkunde', 'i:halburkunde'] });
  console.log('Verhör Akt V', await D.flag('a5.verhoer'));
  const [z, r, t] = ENDE.split(',');
  await D.idle(); await D.choice(z);
  if (z !== 'still') { await D.choice(process.env.DAIGO || 'halten'); if ((await D.st()).mode === 'fight') { await D.fight(!!process.env.SKIP); await D.idle(); } }
  await D.choice(r);
  await D.choice(process.env.KAI || 'ren'); if ((await D.st()).mode === 'fight') { await D.fight(!!process.env.SKIP); await D.idle(); }
  await D.shot('a5_vorzeit');
  if (process.env.EPISHOT) { await D.p.locator('#modal .opt2[data-k="' + t + '"]').click(); for (let i = 0; i < 70; i++) { await D.p.waitForTimeout(700); if (i % 3 === 0) await D.shot('epi_' + String(i).padStart(2, '0')); const c = D.p.locator('.card'); if (i % 3 === 2 && await c.count()) await c.first().click({ force: true }).catch(() => {}); if ((await D.st()).mode === 'title') break; } }
  else await D.choice(t);
  for (let i = 0; i < 400; i++) { const st = await D.st(); if (st.mode === 'title') break; if (st.dlg) { const o = await D.opts(); await D.say(o[0]); } if (i % 12 === 0) await D.shot('epi_' + i); await D.p.keyboard.press('Space'); const c = D.p.locator('.card'); if (await c.count()) { if (i % 10 === 0) await D.shot('ende_' + i); await c.first().click({ force: true }).catch(() => {}); } await D.p.waitForTimeout(150); }
}
module.exports = { act3, act4, act5 };
if (require.main === module) (async () => {
  const D = await open({ device: process.env.DEV || undefined });
  try {
    const from = +(process.env.FROM || 3);
    await startAct(D, from);
    if (from <= 3) { await act3(D); console.log('-> Akt', (await D.st()).act); }
    if (from <= 4) { await act4(D); console.log('-> Akt', (await D.st()).act, 'wahl4', WAHL4); }
    await act5(D);
    const st = await D.st(); console.log('Ende erreicht, Modus', st.mode, 'Ende', st.ending, 'Nächte', JSON.stringify(st.night), 'Herzen', JSON.stringify(st.heart), 'Zeugnis', st.zeugnis, 'Daigo tot', !!st.flags.daigoTot, 'Urteil', !!st.flags['a5.urteil'], 'Reis', st.reis, 'Zeit', st.zeit);
  } catch (e) { console.log('FEHLER', e.message.slice(0, 700)); await D.shot('fehler'); }
  console.log('Zwischensequenzen:', [...D.seenCine].join(', ') || '–', '| Kämpfe:', D.fights.join(', ') || '–', '| Kreuzverhöre:', D.vhCount);
  console.log(D.errs.join('\n') || 'keine Konsolenfehler');
  await D.b.close();
})();
