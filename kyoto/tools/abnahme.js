/* abnahme.js — Bilder der drei Abnahmeansichten und aller Räume in tatsächlicher Spielgröße (iPad quer und Desktop).
   Nur für Bildschirmfotos: setzt Zustände direkt. node tools/abnahme.js <ordner> [geraet] */
const { chromium, devices } = require('playwright');
const out = process.argv[2] || '/tmp/abnahme'; require('fs').mkdirSync(out, { recursive: true });
(async () => {
  const b = await chromium.launch();
  const ctx = process.argv[3] ? await b.newContext(devices[process.argv[3]]) : await b.newContext({ viewport: { width: 1180, height: 820 } });
  const p = await ctx.newPage();
  p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.goto('http://localhost:8833/index.html'); await p.waitForTimeout(500);
  await p.screenshot({ path: out + '/00_titel.png' });
  await p.evaluate(() => { document.getElementById('titel').classList.remove('offen'); K.Ton.start = function () {}; });
  const raeume = [
    ['01_ofumi_laden_tag', 2, 'gasse', 360, 186, {}],
    ['02_residenz_regen', 5, 'innenhof', 160, 196, { anhoerungLaeuft: true }],
    ['03_brandhof', 1, 'brandhof', 300, 190, { intro: true, hofFrei: true, nuiDa: true }],
    ['04_kontor', 2, 'kontor', 300, 190, {}],
    ['05_studier', 2, 'studier', 300, 196, { studierBesucht: true }],
    ['06_yanagiya', 3, 'yanagiya', 300, 190, {}],
    ['07_aburaya', 2, 'aburaya', 300, 200, {}],
    ['08_ufer_morgen', 2, 'ufer', 300, 190, { uferBesucht: true }],
    ['09_ufer_nacht', 3, 'ufernacht', 330, 186, { kampf2: true }],
    ['10_kamigasse', 3, 'kamigasse', 300, 190, {}],
    ['11_vordach', 3, 'vordach', 150, 186, { soanVordach: true }],
    ['12_kueche', 3, 'kueche', 300, 190, {}],
    ['13_masuya_hof', 4, 'masuyaHof', 300, 186, {}],
    ['14_teeraum', 4, 'chashitsu', 300, 196, { teeGesehen: true }],
    ['15_mizuya', 4, 'mizuya', 100, 196, {}]
  ];
  for (const r of raeume) {
    await p.evaluate(async (r) => { K.GS = K.neuesSpiel(); K.GS.akt = r[1]; Object.assign(K.GS.flags, r[5]); K.GS.inv = ['zeichnungen', 'schadensliste', 'vorschuss', 'widerruf']; K.UI.tuchAktualisieren(); Object.keys(K.AKT).forEach(k => delete K.AKT[k]); await K.betreten(r[2], r[3], r[4], 'r', true); K.blendeSofort(0); }, r);
    await p.waitForTimeout(3600);
    await p.screenshot({ path: out + '/' + r[0] + '.png' });
  }
  // Abnahmeansicht 3: Unterseite der achten Schale in Jūbeis Hand
  await p.evaluate(() => { K.UI.nahansicht('fussAchte'); });
  await p.waitForTimeout(400);
  await p.click('.nahPunkt[data-id="bogen"]'); await p.waitForTimeout(200);
  await p.screenshot({ path: out + '/16_fuss_achte_schale.png' });
  await p.evaluate(() => { document.querySelectorAll('.modal').forEach(m => m.remove()); K.UI.nahansicht('tagesuhr'); });
  await p.waitForTimeout(300); await p.screenshot({ path: out + '/17_tagesuhr.png' });
  await p.evaluate(() => { document.querySelectorAll('.modal').forEach(m => m.remove()); ['diktat', 'kistenUnterTisch', 'nuiZeichnungen', 'keinMinoFuss', 'fuesseUeberstehen'].forEach(x => K.beweis(x, true)); K.Buch.oeffnen(); });
  await p.waitForTimeout(300); await p.click('.bEintrag'); await p.waitForTimeout(200); await p.screenshot({ path: out + '/18_beweisbuch.png' });
  await p.evaluate(() => { document.querySelectorAll('.modal').forEach(m => m.remove()); K.UI.karte(); });
  await p.waitForTimeout(300); await p.screenshot({ path: out + '/19_stadtplan.png' });
  await b.close();
})();
