// Finale Akt V: nach jedem automatischen Speicherpunkt neu laden und „Fortsetzen“ – es muss genau der nächste Schritt kommen.
const { open } = require('./driver');
const { startAct } = require('./pt_act2');
const MAP = { 0: 'c:plan', 1: ['c:knoten', 'i:sackfaden', 'c:zettel'], 2: ['c:bestellbuch', 'i:bestellung'], 3: ['c:erlass', 'i:urkunde', 'i:halburkunde'] };
(async () => {
  const D = await open({ device: process.env.DEV || undefined }); const p = D.p;
  const opts = async () => p.locator('#modal .opt2').evaluateAll(l => l.map(e => e.dataset.k));
  const fights0 = () => D.fights.length;
  const neu = async (was) => {
    const f = fights0();
    await p.reload(); await p.waitForTimeout(900);
    await D.menuBtn('Fortsetzen'); await D.idle();
    const o = await opts(); const s = await D.st();
    console.log('  nach Laden (' + was + '): Wahl', JSON.stringify(o), '| Kampf dazwischen', D.fights.length > f, '| Akt', s.act, 'Raum', s.room);
    return o;
  };
  const pruef = (o, k, was) => { if (!o.includes(k)) throw new Error(was + ': erwartet Wahl ' + k + ', da ist ' + JSON.stringify(o)); };
  try {
    await startAct(D, 5); await D.idle();
    await D.hot('tome', 'rede'); await D.hot('shinkichi', 'rede'); await D.say('tome'); await D.say('satz');
    await D.hot('daigo', 'rede'); await D.say('los');
    await D.fight(true); await D.idle();
    await D.hot('daigo', 'rede'); await D.say('ochse');
    if (!(await D.st()).inv.includes('spiegel')) { await D.hot('suzu', 'rede'); await D.say('spiegel'); }
    await D.useOn('spiegel', 'sugino'); await D.hot('gong', 'benutze'); await D.hot('gonsuke', 'rede');
    await D.idle(); if (!(await D.flag('a5.entlarvt'))) { await D.hot('suzu', 'rede'); await D.say('herold'); }
    // Stand direkt nach der Entlarvung: der Anschlag muss nach dem Laden noch kommen
    if ((await D.st()).mode === 'fight') {
      console.log('Anschlag läuft – Neuladen vor dem Kampf');
      await p.reload(); await p.waitForTimeout(900); await D.menuBtn('Fortsetzen');
      await D.idle(); const s = await D.st(); console.log('  nach Laden: Modus', s.mode, '(erwartet fight)');
      if (s.mode !== 'fight') throw new Error('Anschlag nach dem Laden nicht fortgesetzt');
      await D.fight(true);
    }
    await D.idle(); console.log('a5.anschlag', await D.flag('a5.anschlag'));
    await D.useOn('staebchen', 'bahre');
    await D.verhoer(MAP); await D.idle();
    let o = await opts(); console.log('Zeugnis-Wahl', JSON.stringify(o)); pruef(o, 'ganz', 'nach Verhör');
    o = await neu('Zeugnis'); pruef(o, 'ganz', 'Zeugnis');
    await D.choice('ganz');
    o = await opts(); console.log('Daigo-Wahl', JSON.stringify(o)); pruef(o, 'halten', 'nach Zeugnis');
    o = await neu('Daigo'); pruef(o, 'halten', 'Daigo');
    await D.choice('halten');
    o = await opts(); console.log('Reis-Wahl', JSON.stringify(o)); pruef(o, 'kaede', 'nach Daigo');
    o = await neu('Reis'); pruef(o, 'kaede', 'Reis');
    await D.choice('kaede');
    o = await opts(); console.log('Kaishaku-Wahl', JSON.stringify(o)); pruef(o, 'ren', 'nach Reis');
    o = await neu('Kaishaku'); pruef(o, 'ren', 'Kaishaku');
    await D.choice('ren');
    if ((await D.st()).mode === 'fight') await D.fight(true);
    await D.idle();
    o = await opts(); console.log('Zeit-Wahl', JSON.stringify(o)); pruef(o, 'bleiben', 'nach Urteil');
    o = await neu('Zeit'); pruef(o, 'bleiben', 'Zeit');
    await D.choice('bleiben');
    for (let i = 0; i < 60; i++) { const s = await D.st(); if (s.mode === 'title' || s.ending) break; await D.idle().catch(() => {}); await p.waitForTimeout(250); }
    const g = await p.evaluate(() => ({ act: FS.GS.act, ending: FS.GS.ending, zeugnis: FS.GS.zeugnis, daigo: FS.GS.daigoWahl, reis: FS.GS.reis, kai: FS.GS.kaishaku, zeit: FS.GS.zeit, gerettet: !!FS.GS.flags.daigoGerettet, tot: !!FS.GS.flags.daigoTot, urteil: !!FS.GS.flags['a5.urteil'] }));
    console.log('Ende:', JSON.stringify(g));
  } catch (e) { console.log('FEHLER', e.message.slice(0, 700)); await D.shot('fehler_finale'); }
  console.log('Zwischensequenzen:', [...D.seenCine].join(', ') || '–', '| Kämpfe:', D.fights.join(', ') || '–', '| Kreuzverhöre:', D.vhCount);
  console.log(D.errs.join('\n') || 'keine Konsolenfehler'); await D.b.close();
})();
