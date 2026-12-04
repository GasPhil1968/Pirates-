// Kino im Hauptmenü („Zwischensequenzen“): Liste, Standbilder, alles von Anfang an frei, Abspielen und Rückkehr, Kette mit „Alle beenden“,
// dazu derselbe Weg aus „Innehalten“ im laufenden Spiel. Alles nur über die Oberfläche.
const { open } = require('./driver');
const TAG = process.env.TAG || 'kino';
(async () => {
  const D = await open({ device: process.env.DEV || undefined }); const p = D.p;
  const tip = sel => { const l = p.locator(sel).first(); return D.touch ? l.tap() : l.click(); };
  const st = () => p.evaluate(() => FSDBG.state());
  const warte = async (fn, max = 15000, was = 'Bedingung') => { const t0 = Date.now(); for (;;) { if (await fn()) return; if (Date.now() - t0 > max) throw new Error('Zeitüberschreitung: ' + was); await p.waitForTimeout(100); } };
  const offen = () => p.locator('#modal .panel.kino').count();
  try {
    if (await p.locator('#rotgo').isVisible().catch(() => false)) await p.locator('#rotgo').click();
    // 1. Titelbild → Zwischensequenzen
    await tip('#title .bbtn:has-text("Zwischensequenzen")'); await p.waitForTimeout(300);
    const n = await p.locator('#modal .krow').count(), gr = await p.locator('#modal .kgrp').count();
    const reihe = await p.locator('#modal .krow').evaluateAll(l => l.map(e => e.dataset.k));
    console.log('Liste:', n, 'Einträge in', gr, 'Akten:', reihe.join(' '));
    await warte(async () => (await p.locator('#modal .krow .kimg[src], #modal .krow .kimg.none').count()) >= n, 20000, 'Standbilder');
    const ohne = await p.locator('#modal .krow .kimg.none').count();
    console.log('Standbilder fertig, ohne Bild:', ohne, '| Knöpfe:', (await p.locator('#modal .row .act').allTextContents()).join(' / '));
    await D.shot(TAG + '_liste');
    // Alles von Anfang an frei: nichts gedämpft, nichts als „noch nicht erreicht“ beschriftet, nichts gesperrt
    const zu = await p.locator('#modal .krow.neu, #modal .krow:disabled').count(), txt = (await p.locator('#modal .panel.kino').textContent()) || '';
    console.log('Frisches Spiel, nichts gesehen: gedämpft/gesperrt', zu, '| „noch nicht erreicht“ im Text', txt.includes('noch nicht erreicht'), '| Einleitung:', await p.locator('#modal .kintro').textContent().catch(() => '–'));
    // 2. Film aus Akt III (im Spiel noch nicht erreicht) → startet sofort ohne Rückfrage → überspringen → zurück in der Liste
    await tip('#modal .krow[data-k="hanazawa"]');
    await warte(async () => (await st()).mode === 'cine', 5000, 'Film startet ohne Rückfrage');
    console.log('Rückfrage vor dem Film:', (await p.locator('#modal .panel').count()) ? await p.locator('#modal .panel h2').textContent() : 'keine');
    await p.waitForTimeout(1600); await D.shot(TAG + '_film');
    console.log('Film läuft:', (await st()).cine, '| „Alle beenden“ sichtbar:', await p.locator('#c-stop').isVisible());
    await tip('#c-skip');
    await warte(async () => (await offen()) > 0, 8000, 'zurück in der Liste');
    console.log('Nach dem Film: Modus', (await st()).mode, '| Liste offen, zuletzt gesehen markiert:', await p.locator('#modal .krow.last').getAttribute('data-k'));
    // 3. Kampf aus Akt V einzeln: startet sofort, Esc überspringt, am Ende zurück in der Liste
    await tip('#modal .krow[data-k="k5"]');
    await warte(async () => (await st()).mode === 'fight', 5000, 'Kampf startet ohne Rückfrage');
    await p.waitForTimeout(2500); await D.shot(TAG + '_kampf');
    // Esc im Kino-Kampf: überspringt (kein Innehalten-Menü), am Ende führt Esc zurück in die Liste
    await p.keyboard.press('Escape'); await p.waitForTimeout(300);
    const pauseImKampf = await p.locator('#modal .panel.pause').count();
    await warte(() => p.locator('#f-go').isVisible(), 20000, '„Weiter“ am Kampfende');
    console.log('Esc im Kampf: übersprungen, „Noch einmal“/„Weiter“ da, Innehalten offen', pauseImKampf > 0);
    await D.shot(TAG + '_kampfende');
    await p.keyboard.press('Escape');
    await warte(async () => (await offen()) > 0, 8000, 'zurück nach dem Kampf');
    console.log('Nach dem Kampf (Esc): Liste offen, markiert', await p.locator('#modal .krow.last').getAttribute('data-k'));
    // derselbe Kampf noch einmal, diesmal mit „Weiter“
    await tip('#modal .krow[data-k="k5"]'); await warte(async () => (await st()).mode === 'fight', 5000, 'Kampf startet erneut');
    await tip('#f-skip'); await warte(() => p.locator('#f-go').isVisible(), 20000, '„Weiter“ am Kampfende'); await tip('#f-go');
    await warte(async () => (await offen()) > 0, 8000, 'zurück nach „Weiter“');
    console.log('Nach dem Kampf („Weiter“): Liste offen', (await offen()) > 0);
    // 4. Alle der Reihe nach: erster Film, überspringen → nächster (Kampf, läuft von selbst weiter) → „Alle beenden“
    await tip('#modal .row .act:has-text("Alle der Reihe nach")');
    await warte(async () => (await st()).mode === 'cine', 5000, 'Kette startet');
    const erst = (await st()).cine; await p.waitForTimeout(800); await tip('#c-skip');
    await warte(async () => (await st()).mode === 'fight', 8000, 'zweiter Eintrag (Kampf)');
    console.log('Kette: erst', erst, '→ dann Kampf', (await st()).fight, '| „Alle beenden“ sichtbar:', await p.locator('#f-stop').isVisible());
    await tip('#f-skip');
    await warte(async () => (await st()).mode === 'cine', 12000, 'Kampf geht in der Kette von selbst weiter');
    console.log('Kette: Kampf von selbst weiter zu', (await st()).cine);
    await tip('#c-stop');
    await warte(async () => (await offen()) > 0, 8000, 'zurück nach „Alle beenden“');
    console.log('Nach „Alle beenden“: Modus', (await st()).mode, '| markiert', await p.locator('#modal .krow.last').getAttribute('data-k'), '| Titel sichtbar', await p.locator('#title.on').count() > 0);
    await tip('#modal .row .act:has-text("Zurück")'); await p.waitForTimeout(300);
    console.log('Zurück: Liste zu', !(await offen()), '| Titelmenü da', await p.locator('#title .bbtn').count() > 0);
    // 5. Im laufenden Spiel über „Innehalten“: Akt I starten, Menü, Zwischensequenzen, Film, zurück; Spielstand unverändert
    await D.menuBtn('Neues Spiel'); await D.idle();
    const vor = await p.evaluate(() => JSON.stringify({ f: FS.GS.flags, inv: FS.GS.inv, seen: FS.GS.seen, fs: FS.GS.fightsSeen }));
    await p.keyboard.press('Escape'); await p.waitForTimeout(300);
    await tip('#modal .entry:has-text("Zwischensequenzen")'); await p.waitForTimeout(300);
    await tip('#modal .krow[data-k="flutnacht"]'); await p.waitForTimeout(250);
    await warte(async () => (await st()).mode === 'cine', 5000, 'Film im Spiel');
    await tip('#c-skip'); await warte(async () => (await offen()) > 0, 8000, 'Liste im Spiel');
    await tip('#modal .row .act:has-text("Zurück")'); await p.waitForTimeout(300);
    const pause = await p.locator('#modal .panel.pause').count();
    const nach = await p.evaluate(() => JSON.stringify({ f: FS.GS.flags, inv: FS.GS.inv, seen: FS.GS.seen, fs: FS.GS.fightsSeen }));
    console.log('Im Spiel: zurück im Innehalten-Menü', pause > 0, '| Spielstand unverändert', vor === nach, '| Modus', (await st()).mode, 'Raum', (await st()).room);
    // 6. Mitten im Gespräch: Innehalten → Zwischensequenzen zeigt einen Hinweis, nichts lässt sich abspielen; das Gespräch geht danach weiter
    await tip('#modal .entry:has-text("Weiterspielen")'); await p.waitForTimeout(250);
    const h = await p.evaluate(() => FSDBG.hot('katze')); const [hx, hy] = await D.canvasPt(h.fx, h.fy); await D.tapAt(hx, hy); await p.waitForTimeout(200);
    if (await p.locator('.menu button[data-h="katze"]').count()) { await tip('.menu button[data-h="katze"]'); await p.waitForTimeout(120); }
    await tip('.menu button[data-v="rede"]');
    await warte(async () => (await st()).busy, 4000, 'Gespräch läuft'); await p.waitForTimeout(300);
    const imGespraech = (await st()).busy;
    await p.keyboard.press('Escape'); await p.waitForTimeout(300);
    await tip('#modal .entry:has-text("Zwischensequenzen")'); await p.waitForTimeout(300);
    const hw = await p.locator('#modal .panel.kino .kwarn').textContent().catch(() => null);
    const gesperrt = await p.locator('#modal .krow:disabled').count(), alleZu = await p.locator('#modal .row button').first().isDisabled();
    await p.locator('#modal .krow[data-k="flutnacht"]').click({ force: true }).catch(() => {}); await p.waitForTimeout(400);
    await D.shot(TAG + '_gesperrt');
    console.log('Mitten im Gespräch (busy ' + imGespraech + '): Hinweis', JSON.stringify(hw), '| gesperrt', gesperrt + '/' + n, '| „Alle der Reihe nach“ gesperrt', alleZu, '| Modus nach Antippen', (await st()).mode);
    await tip('#modal .row .act:has-text("Zurück")'); await p.waitForTimeout(250);
    await tip('#modal .entry:has-text("Weiterspielen")'); await D.idle();
    console.log('Gespräch zu Ende: busy', (await st()).busy, '| Modus', (await st()).mode);
  } catch (e) { console.log('FEHLER', e.message.slice(0, 600)); await D.shot(TAG + '_fehler'); }
  console.log(D.errs.join('\n') || 'keine Konsolenfehler', JSON.stringify(await p.evaluate(() => FS.ERRORS.slice(0, 3))));
  await D.b.close();
})();
