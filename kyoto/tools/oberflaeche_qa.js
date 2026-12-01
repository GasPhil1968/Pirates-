/* oberflaeche_qa.js — Bildschirmfotos aller Oberflächen auf einem Gerät: Titel, Gespräch (kurz/lang), Antworten,
   Kontextmenü, Tragetuch, Ding ansehen, Notizbuch (Spuren, Personen, Theorien), Innehalten, Protokoll, Ortskarte.
   node tools/oberflaeche_qa.js <ordner> [geraet="iPhone 13 landscape"] [w=1280 h=800]  — misst die Gesprächshöhe. */
const { starte } = require('./fahrer');
const fs = require('fs');
const arg = {}; process.argv.slice(3).forEach(a => { const i = a.indexOf('='); arg[a.substr(0, i)] = a.substr(i + 1); });
const out = process.argv[2]; fs.mkdirSync(out, { recursive: true });
(async () => {
  const f = await starte({ geraet: arg.geraet, w: +arg.w || 1280, h: +arg.h || 800 });
  const p = f.p; f.kampfModus = 'skip';
  const hoehen = [];
  const miss = async (n) => { const r = await p.evaluate(() => { const g = document.getElementById('gespraech'); return g.classList.contains('offen') ? [g.getBoundingClientRect().height, window.innerHeight] : null; }); if (r) hoehen.push(n + ': ' + Math.round(r[0]) + '/' + r[1] + ' = ' + Math.round(r[0] / r[1] * 100) + '%'); };
  const gTipp = async () => { const b = await (await p.$('#gespraech')).boundingBox(); if (b) await f.tipp(b.x + 6, b.y + b.height - 6); };
  try {
    await p.waitForTimeout(1200); await f.bild(out + '/01_titel.png');
    await f.tippEl('#titelKnoepfe .knopf.haupt'); await p.waitForTimeout(1200);
    const vp = p.viewportSize(); await f.tipp(vp.width / 2, vp.height / 2); await p.waitForTimeout(1500);
    await f.bild(out + '/02_erzaehler.png'); await miss('Erzähler');
    let n = 0;
    for (let i = 0; i < 40; i++) {
      const z = await f.zustand();
      if (z.wahl) break;
      if (z.gespr) { await p.waitForTimeout(700); n++; if (n === 3 || n === 6) { await f.bild(out + '/03_gespraech_' + n + '.png'); await miss('Gespräch ' + n); } await gTipp(); await p.waitForTimeout(120); await gTipp(); }
      else await p.waitForTimeout(300);
    }
    await p.evaluate(() => KYO.schnell(true)); await f.weiter(); await p.evaluate(() => KYO.schnell(false));
    await f.bild(out + '/04_szene.png');
    const h = await f.insBild('matsu'); await f.tipp(h.x, h.y); await p.waitForTimeout(300); await f.bild(out + '/05_kontext.png');
    for (const x of await p.$$('#kontext .kVerb')) { if ((await x.textContent()).indexOf('Sprechen') >= 0) { const bb = await x.boundingBox(); await f.tipp(bb.x + 10, bb.y + 10); break; } }
    for (let i = 0; i < 16; i++) { const z = await f.zustand(); if (z.wahl) break; if (z.gespr) { await gTipp(); await p.waitForTimeout(150); await gTipp(); } await p.waitForTimeout(300); }
    await p.waitForTimeout(400); await f.bild(out + '/06_antworten.png'); await miss('Antworten');
    await p.evaluate(() => KYO.schnell(true));
    await f.waehle('Lass den Haufen'); await f.weiter(); await p.evaluate(() => KYO.schnell(false));
    await p.evaluate(() => { K.skript(() => K.sag('soan', 'Ein langer Satz zur Probe der Höhe: ' + 'Die Lampe stand nicht auf dem Tisch, sondern am Regal, und wer behauptet, er habe sie dort gesehen, der hat sie gesehen, bevor der Rauch kam, denn danach sah niemand mehr irgendetwas. '.repeat(3), { stimmung: 'ernst' })); });
    await p.waitForTimeout(400); await gTipp(); await p.waitForTimeout(500);
    await f.bild(out + '/07_lang.png'); await miss('Langer Text');
    await f.tippEl('#gLog'); await p.waitForTimeout(400); await f.bild(out + '/08_protokoll.png'); await f.fensterZu();
    await p.evaluate(() => KYO.schnell(true)); await f.weiter(); await p.evaluate(() => KYO.schnell(false));
    await p.evaluate(() => { K.GS.inv.push('krugfuss', 'oelscherbe', 'beschlag', 'vorschuss'); K.UI.tuchAktualisieren(); });
    await f.tuchAuf(); await p.waitForTimeout(400); await f.bild(out + '/09_tuch.png');
    await f.tippEl('.ding[data-ding="krugfuss"]'); await p.waitForTimeout(400); await f.bild(out + '/10_ding.png');
    await f.tippEl('#dingMenue .zurueck');
    await p.evaluate(() => { const weg = ['krugfuss', 'oelscherbe', 'beschlag', 'vorschuss']; K.GS.inv = K.GS.inv.filter(d => weg.indexOf(d) < 0); K.UI.tuchAktualisieren(); K.UI.tuch(false); });
    await f.tippEl('#knBuch'); await p.waitForTimeout(400);
    const e = await p.$('.modal.offen .bEintrag'); if (e) { const bb = await e.boundingBox(); await f.tipp(bb.x + 20, bb.y + 10); }
    await p.waitForTimeout(300); await f.bild(out + '/11_buch_spuren.png');
    await f.knopf('Personen'); await p.waitForTimeout(200);
    const pe = await p.$('.modal.offen .bPerson'); if (pe) { const bb = await pe.boundingBox(); await f.tipp(bb.x + 20, bb.y + 10); }
    await p.waitForTimeout(300); await f.bild(out + '/12_buch_personen.png');
    await f.knopf('Theorien'); await p.waitForTimeout(300); await f.bild(out + '/13_buch_theorien.png');
    await f.fensterZu();
    await f.tippEl('#knMenue'); await p.waitForTimeout(400); await f.bild(out + '/14_innehalten.png');
    await f.knopf('Einstellungen'); await p.waitForTimeout(300); await f.bild(out + '/15_einstellungen.png'); await f.fensterZu(); await f.fensterZu();
    await f.hs('zumHof'); await p.waitForTimeout(1100); await f.bild(out + '/16_ortskarte.png');
  } catch (err) { console.log('ABBRUCH', err.message); await f.bild(out + '/abbruch.png'); }
  console.log('Gesprächshöhen:\n  ' + hoehen.join('\n  '));
  console.log('Seitenfehler:', f.seitenFehler.length, f.seitenFehler.join(' | '));
  await f.browser.close();
})();
