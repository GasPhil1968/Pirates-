// ui_shots2.js — weitere Prüfbilder: Altersabfrage, Abend, Nacht mit Dialog, Nahansicht, große Entscheidung, Kampf.
const { open } = require('./driver');
const DEV = process.env.DEV || '';
(async () => {
  const D = await open(DEV ? { device: DEV } : {}); const p = D.p; const n = (DEV || 'desk').replace(/\W/g, '');
  if (await p.locator('#rotgo').isVisible()) { await p.locator('#rotgo').click(); await p.waitForTimeout(300); }
  await p.evaluate(() => { localStorage.setItem('fsm.settings', JSON.stringify({ ageOk: false, tempo: 0.12, music: 0, sfx: 0 })); }); await p.reload(); await p.waitForTimeout(1200);
  if (await p.locator('#rotgo').isVisible()) { await p.locator('#rotgo').click(); await p.waitForTimeout(300); }
  await D.shot(n + '_alter'); await p.locator('#modal .act').first().click(); await p.waitForTimeout(300);
  const go = async (act, room) => { await p.evaluate(([a, r]) => { document.getElementById('title').classList.remove('on'); if (FS.G.mode() === 'title') FS.G.startNew(+a); }, [act, room]); await D.idle().catch(() => {}); await p.evaluate(([a, r]) => { FS.GS.act = +a; FS.G.gotoRoom(r, null, { noSave: true }); }, [act, room]); await p.waitForTimeout(1200); await D.idle(8000).catch(() => {}); await p.evaluate(() => document.querySelectorAll('.loccard').forEach(e => e.remove())); };
  // Abend: Bühne im Burghof, Akt I
  await go(1, 'buehne'); await p.evaluate(() => FS.UI.speech('Die Laternen brennen schon. Hinter dem Wandschirm schabt etwas am Holz.', { narr: true, dur: 60000 })); await p.waitForTimeout(500); await D.shot(n + '_abend');
  await p.evaluate(() => FS.UI.skipSpeech()); await p.waitForTimeout(300);
  // Nacht: Galerie, Akt IV, mit Dialog
  await go(4, 'galerie'); await p.evaluate(() => FS.UI.speech('Zwei Wachen. Eine schläft im Stehen, die andere zählt die Laternen. Wir haben genau so lange, wie sie zum Zählen braucht.', { id: 'ayame', name: 'Ayame', dur: 60000 })); await p.waitForTimeout(500); await D.shot(n + '_nacht');
  await p.evaluate(() => FS.UI.skipSpeech()); await p.waitForTimeout(300);
  // Große Entscheidung (nur Darstellung)
  p.evaluate(() => FS.UI.bigChoice('Was rettest du?', [{ k: 'zeugen', t: 'Die Zeugen', d: 'Kotarō und Bunzō werden aussagen. Die Urkunde verbrennt halb.' }, { k: 'urkunde', t: 'Die Urkunde', d: 'Mit Siegel. Aber Bunzō wird verschleppt.' }], 'Das Feuer frisst sich durch das Archiv. Für beides reicht die Zeit nicht.'));
  await p.waitForTimeout(500); await D.shot(n + '_entscheidung'); await p.locator('#modal .opt2[data-k="zeugen"]').click(); await p.waitForTimeout(300);
  // Kampf (Galerie-Abspielung)
  await p.evaluate(() => { localStorage.setItem('fsm.galerie', JSON.stringify({ k4: 1 })); FS.G.playFightGallery('k4'); }); await p.waitForTimeout(9000); await D.shot(n + '_kampf');
  await p.locator('#f-skip').click().catch(() => {}); await p.waitForTimeout(500); await D.shot(n + '_kampf_ende'); await p.locator('#f-go').click().catch(() => {}); await p.waitForTimeout(800);
  console.log(D.errs.join('\n') || 'keine Fehler'); await D.b.close();
})().catch(e => { console.error(e); process.exit(1); });
