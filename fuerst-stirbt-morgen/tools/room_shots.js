// room_shots.js — QA: jeden Raum in seinem Akt aufnehmen (springt per Engine, nur für Bildprüfung).
const { open } = require('./driver');
const LIST = (process.env.ROOMS || '1:laden,1:buehne,2:buehne,2:garderobe,2:werkstatt,2:papier,2:steg,2:faehre,2:hof,2:kueche,2:tor,2:karte,3:schreibstube,3:duellhof,4:galerie,4:laden,4:archiv,5:tor').split(',');
(async () => {
  const D = await open(process.env.DEV ? { device: process.env.DEV } : {}); const p = D.p;
  for (const e of LIST) {
    const [act, id] = e.split(':');
    if (await p.evaluate(() => FS.G.mode() === 'title')) { await p.evaluate(a => { document.getElementById('title').classList.remove('on'); FS.G.startNew(+a); }, act); await D.idle().catch(() => {}); }
    await p.evaluate(([a, r]) => { FS.GS.act = +a; FS.G.gotoRoom(r, null, { noSave: true }); }, [act, id]);
    await p.waitForTimeout(900); await D.idle(8000).catch(() => {}); await p.evaluate(() => { document.querySelectorAll('.loccard,.card').forEach(e => e.remove()); FS.UI.skipSpeech(); });
    for (let i = 0; i < 20 && await p.evaluate(() => FS.UI.speaking()); i++) { await p.keyboard.press('Space'); await p.waitForTimeout(120); }
    await p.evaluate(() => FS.UI.closeModal()); await p.waitForTimeout(300);
    await D.shot('room_' + act + '_' + id);
  }
  console.log(D.errs.join('\n') || 'keine Fehler'); await D.b.close();
})().catch(e => { console.error(e); process.exit(1); });
