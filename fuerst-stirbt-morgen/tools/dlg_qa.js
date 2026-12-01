// dlg_qa.js — Dialog-Prüfung: kurze/lange/sehr lange Texte, mit/ohne Porträt, Auswahl, Verlauf, Scrollen (Rad + Wischen).
const { open } = require('./driver');
(async () => {
  const DEV = process.env.DEV || ''; const D = await open(DEV ? { device: DEV } : {}); const p = D.p; const n = 'dlg_' + (DEV || 'desk').replace(/\W/g, '');
  if (await p.locator('#rotgo').isVisible()) await p.locator('#rotgo').click();
  await p.evaluate(() => { localStorage.setItem('fsm.settings', JSON.stringify({ ageOk: true, tempo: 3, music: 0, sfx: 0 })); });
  await D.menuBtn('Neues Spiel'); await D.idle();
  const long = 'Der Regen hatte aufgehört, aber das Wasser lief noch immer in dünnen Fäden vom Vordach. '.repeat(6);
  const res = {};
  const vh = await p.evaluate(() => { const L = FS.UI.layout(); return L.rot ? L.W : window.innerHeight; });
  const box = async () => p.evaluate(() => { const r = document.getElementById('dbox').getBoundingClientRect(); const L = FS.UI.layout(); return { h: L.rot ? r.width : r.height, W: L.H }; });
  for (const [k, txt, o] of [['kurz', 'Ja.', { id: 'tada', name: 'Tada-san' }], ['mittel', 'Aufsetzen nur, wenn keiner hinsieht. Sagt man jedenfalls. Ich sage nichts.', { id: 'tada', name: 'Tada-san' }], ['lang', long, { id: 'ren' }], ['erz', long, { narr: true }]]) {
    await D.idle(); p.evaluate(([t, oo]) => { oo.dur = 60000; FS.UI.speech(t, oo); }, [txt, o]); await p.waitForTimeout(500);
    const b = await box(); res[k] = { hoehe: Math.round(b.h), anteil: +(b.h / b.W).toFixed(3), mehr: await p.evaluate(() => document.getElementById('dbox').classList.contains('more')) };
    await D.shot(n + '_' + k);
    if (k === 'lang') { const t0 = await p.evaluate(() => document.getElementById('dtext').scrollTop); const r = await p.locator('#dtext').boundingBox(); await p.mouse.move(r.x + r.width / 2, r.y + r.height / 2); await p.mouse.wheel(0, 120); await p.waitForTimeout(500); res.radScroll = (await p.evaluate(() => document.getElementById('dtext').scrollTop)) > t0; await D.shot(n + '_lang_gescrollt'); }
    await p.evaluate(() => FS.UI.skipSpeech()); await p.waitForTimeout(200); await p.evaluate(() => FS.UI.skipSpeech()); await p.waitForTimeout(200);
  }
  await D.idle(); p.evaluate(() => FS.UI.choices([{ t: 'Wo genau hast du gesessen?', k: 'a' }, { t: 'Was genau hast du gesehen? Erzähl es mir noch einmal, ganz langsam, Wort für Wort.', k: 'b' }, { t: 'Wer hatte während des Umbaus den Mantel in der Hand?', k: 'c' }, { t: 'Ich glaube dir, dass du ehrlich bist.', k: 'd', heart: true }, { t: 'Danke, Matsuzō.', k: 'e' }], { npc: 'tada' }));
  await p.waitForTimeout(400); await D.shot(n + '_wahl'); res.wahl = await box();
  const tb = await p.locator('#dlg button').first().boundingBox(); res.wahlTippHoehe = Math.round(Math.min(tb.width, tb.height));
  await p.locator('#dlg button[data-k="e"]').scrollIntoViewIfNeeded(); await p.locator('#dlg button[data-k="e"]').click(); await p.waitForTimeout(300);
  await p.keyboard.press('l'); await p.waitForTimeout(400); await D.shot(n + '_verlauf'); res.verlauf = await p.locator('#modal .log .line').count(); await D.closeModal();
  console.log(JSON.stringify(res)); console.log(D.errs.join('\n') || 'keine Fehler'); await D.b.close();
})().catch(e => { console.error(e); process.exit(1); });
