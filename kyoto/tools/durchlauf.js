/* durchlauf.js — vollständiger Durchlauf über die Oberfläche.
   node tools/durchlauf.js <ausgabeordner> [weg=chiyo|nui] [kampf=skip|sehen] [geraet="iPad Pro 11 landscape"] [bis=1..5] [schnell=1]
   Prüft unterwegs: Fehlversuche mit konkreter Erwiderung, falsche Beschuldigungen, Speichern/Laden nach der Verzweigung,
   Überspringen der Kämpfe, Ende. */
const { starte } = require('./fahrer');
const fs = require('fs');
const arg = {}; process.argv.slice(3).forEach(a => { const i = a.indexOf('='); arg[a.substr(0, i)] = a.substr(i + 1); });
const out = process.argv[2] || '/tmp/durchlauf'; fs.mkdirSync(out, { recursive: true });
const WEG = arg.weg || 'nui', BIS = +(arg.bis || 9);
(async () => {
  const f = await starte({ geraet: arg.geraet, w: +arg.w || 1280, h: +arg.h || 800 });
  const p = f.p; f.kampfModus = arg.kampf || 'skip';
  const t0 = Date.now();
  try {
    if (arg.schnell !== '0') await p.evaluate(() => KYO.schnell(true));
    await p.evaluate((m) => { K.EINST.kampfModus = m; K.EINST.kampfStufe = 'normal'; }, f.kampfModus === 'sehen' ? 'film' : 'kaempfen');
    await f.tippEl('#titelKnoepfe .knopf.haupt');
    await f.weiter();
    await f.bild(out + '/a1_start.png');
    // ================================================================== AKT I
    await f.rede('matsu'); await f.waehle('Lass den Haufen'); await f.weiter();
    await f.hs('kehricht', 'Genau untersuchen'); await f.weiter();
    await f.punkt('kohle'); await f.punkt('krug'); await f.punkt('oel'); await f.punkt('besch');
    await f.bild(out + '/a1_kehricht.png'); await f.fensterZu(); await f.weiter();
    await f.rede('soan'); await f.waehle('Ihr habt nach mir'); await f.waehle('Abschrift'); await f.waehle('Von den Schalen fehlt'); await f.weiter();
    await f.pruefe((await f.zustand()).flags.hofFrei, 'Sōans Einwand gibt den Hof frei');
    await f.hs('tisch', 'Genau untersuchen'); await f.weiter();
    await f.punkt('r0'); await f.punkt('r1'); await f.punkt('r2'); await f.knopf('Beschlag an eine Ecke'); await f.punkt('r1');
    await f.bild(out + '/a1_tisch.png'); await f.fensterZu(); await f.weiter();
    await f.pruefe(await f.hat('kistenUnterTisch'), 'Kisten unter dem Tisch erkannt');
    await f.hs('regal'); await f.weiter(); await f.hs('fundort'); await f.weiter();
    // falsche Gegenüberstellung: konkrete Erwiderung
    await f.gegen('Wo Ryōsai lag', 'Kihei'.length ? 'Der tiefste Brand' : ''); await f.weiter();
    await f.geh('zurStrasse');
    await f.rede('ofumi'); await f.waehle('Was macht ein Feuer'); await f.waehle('Was kostet'); await f.abschied();
    // Nebenfall Fächer
    await f.hs('kunde'); await f.weiter(); await f.hs('faecher'); await f.weiter();
    await f.rede('faechermacherin'); await f.waehle('Worum geht'); await f.waehle('beide recht'); await f.waehle('Sie nimmt achtzig'); await f.weiter();
    await f.rede('faechermacherin'); await f.waehle('beide recht'); await f.waehle('Papierfächer'); await f.weiter(); await f.abschied().catch(() => {});
    await f.pruefe((await f.zustand()).flags.nf_faecher, 'Nebenfall Fächer gelöst (nach einem Fehlversuch)');
    await f.geh('zumHof');
    await f.rede('nui'); await f.waehle('Was tragt Ihr'); await f.waehle('Lasst mich'); await f.waehle('beweisen, dass Euer Vater'); await f.weiter();
    await f.rede('nui'); await f.waehle('Lasst mich'); await f.waehle('Ich will wissen, was hier stand'); await f.weiter();
    await f.knopf('Krugfuß'); await f.punkt('z4'); await f.knopf('keine der acht'); await f.knopf('Ölscherbe'); await f.knopf('keine der acht');
    await f.bild(out + '/a1_sortieren.png'); await f.fensterZu();
    await f.weiter();
    await f.waehle(WEG === 'nui' ? 'Lauf. Und such' : 'Matsu, hol die Wache');
    await f.pruefe(!!(await f.zustand()).flags.wegTota, 'Tōtas Schicksal entschieden (' + (WEG === 'nui' ? 'Mitgefühl' : 'Pflicht') + ')');
    await f.waehle('Sie gehören Nui'); await f.weiter();
    await f.pruefe((await f.zustand()).flags.kampf1, 'Kampf I erreicht und (' + f.kampfModus + ')');
    await f.rede('matsu'); await f.waehle('Der Mann mit dem Messer'); await f.abschied();
    await f.geh('zurStrasse');
    await f.rede('ofumi'); await f.waehle('Habt Ihr den Angreifer'); await f.abschied();
    await f.rede('faechermacherin'); await f.waehle('Habt Ihr den Mann'); await f.abschied();
    await f.gegen('O-Fumi: Der Angreifer', 'Matsu: Tōta');
    await f.gegen('Kein Fuß einer', 'Der Fuß überlebt');
    await f.gegen('Im Lager ist keine', 'Leere Kisten');
    await f.pruefe(await f.hat('wareFort'), 'Schluss: Die Ware war vor dem Brand fort');
    await f.geh('zumHof');
    await f.rede('nui'); await f.waehle('Ich weiß jetzt'); await f.weiter();
    await f.pruefe((await f.zustand()).akt === 2, 'Akt II beginnt');
    if (BIS <= 1) throw 'stop';
    // ================================================================== AKT II
    await f.bild(out + '/a2_start.png');
    await f.rede('ofumi'); await f.waehle('Wer nimmt schwarze'); await f.weiter();
    await f.punkt('s0'); await f.knopf('Umdrehen'); await f.knopf('Diese ist keine'); // Fehlversuch
    await f.punkt('s2'); await f.knopf('Umdrehen'); await f.bild(out + '/a2_probe.png'); await f.knopf('Diese ist keine'); await f.weiter(); await f.abschied().catch(() => {});
    await f.pruefe(await f.hat('ofumiGlaeubiger'), 'O-Fumis Probe bestanden');
    await f.karte('Ryōsais Haus');
    await f.rede('nui'); await f.waehle('Gutachtenbuch'); await f.waehle('Licht'); await f.waehle('zerrissen'); await f.waehle('nichts verschweigen'); await f.abschied();
    // Ryōsais Geheimkästchen: Reihenfolge aus der Erinnerung „Der Fuß zuerst“ – erst ein Fehlversuch, dann richtig
    await f.hs('kaesten'); await f.weiter();
    await f.rede('nui'); await f.waehle('Kästchen mit meinem Namen'); await f.abschied();
    await f.ding('kaestchen', 'Genau untersuchen'); await f.p.waitForTimeout(300);
    await f.punkt('leib'); await f.p.waitForTimeout(150);
    await f.punkt('fuss'); await f.punkt('leib'); await f.punkt('rand'); await f.punkt('glasur');
    await f.knopf('Den Brief lesen'); await f.bild(out + '/a2_brief.png'); await f.knopf('Weiter');
    await f.waehle(WEG === 'nui' ? 'Nui soll ihn lesen' : 'Das bleibt zwischen'); await f.weiter();
    await f.pruefe((await f.zustand()).beweise.indexOf('ryosaiBrief') >= 0, 'Geheimkästchen geöffnet, Brief gelesen');
    if (WEG === 'nui') { await f.rede('nui'); await f.waehle('Lest selbst'); await f.abschied(); }
    await f.ding('fetzen', 'Ansehen'); await f.weiter();
    // Fetzen sortieren: Ziel 0..5; Start [4,0,5,2,3,1]
    const ord = [4, 0, 5, 2, 3, 1];
    for (let i = 0; i < 6; i++) { const j = ord.indexOf(i); if (j !== i) { await f.punkt('p' + i); await f.punkt('p' + j); const t = ord[i]; ord[i] = ord[j]; ord[j] = t; } }
    await f.p.waitForTimeout(200); await f.weiter();
    await f.pruefe(await f.hat('widerrufEntwurf'), 'Widerruf zusammengesetzt');
    await f.gegen('Nui: Licht hängt', 'Sōans Diktat');
    await f.karte('Yanagiya');
    await f.rede('magd'); await f.waehle('Was ist Euch'); await f.abschied();
    await f.rede('yanagiya'); await f.waehle('im Auftrag'); await f.waehle('Ihr haltet'); await f.waehle('Stadtwache'); await f.weiter(); await f.waehle('Ihr haltet'); await f.waehle('verbrannt'); await f.weiter();
    await f.knopf('Nr. 2'); await f.knopf('Diese passt'); await f.knopf('Nr. 1'); await f.knopf('Diese passt'); await f.knopf('Nr. 4'); await f.knopf('Diese passt'); await f.weiter(); await f.abschied().catch(() => {});
    await f.pruefe(await f.hat('schalenYanagiya'), 'Yanagiyas Schalen bestimmt');
    await f.karte('Ölhandlung');
    await f.rede('osen'); await f.waehle('Ihr verwahrt'); await f.vorlegen('Sōans Diktat'); await f.weiter(); await f.vorlegen('Ryōsais Gutachtenbuch'); await f.weiter();
    await f.knopf('Nr. 2'); await f.knopf('Diese passt'); await f.weiter(); await f.abschied().catch(() => {});
    await f.pruefe(await f.hat('schaleOSen'), 'O-Sen: Besitz, Aufbewahrung, Begutachtung getrennt');
    await f.karte('Kamo-Ufer');
    await f.rede('traeger3'); await f.weiter();
    await f.rede('sumiya'); await f.waehle('Worüber streiten'); await f.abschied();
    await f.hs('kerbholz', 'Genau untersuchen'); await f.weiter();
    await f.punkt('k2'); await f.knopf('nachträglich'); await f.punkt('k2'); await f.punkt('k6'); await f.punkt('k11'); await f.knopf('nachträglich'); await f.weiter();
    await f.rede('sumiya'); await f.waehle('Ihr verwahrt drei'); await f.weiter();
    for (const n of [3, 5, 6]) { await f.knopf('Nr. ' + n); await f.knopf('Diese passt'); }
    await f.weiter(); await f.abschied().catch(() => {});
    await f.pruefe(await f.hat('schalenSumiya'), 'Sumiyas Schalen bestimmt');
    await f.karte('Geschäftsstraße');
    await f.rede('ofumi'); await f.waehle('Reisschale'); await f.abschied();
    await f.geh('zumKontor');
    await f.rede('matsu'); await f.waehle('Was zählst'); await f.abschied();
    await f.ding('lohnzettel', 'Ansehen'); await f.weiter(); await f.knopf('Es fehlen 36'); await f.knopf('Es fehlen 30'); await f.weiter();
    await f.rede('kihei'); await f.waehle('dreißig Mon'); await f.weiter(); await f.abschied().catch(() => {});
    await f.rede('matsu'); await f.waehle('andere Bücher'); await f.waehle('wirklich gehört'); await f.abschied();
    await f.rede('kihei'); await f.waehle('Öffnet die Truhe'); await f.vorlegen('Sōans Diktat'); await f.weiter(); await f.vorlegen('Matsu: Kihei hat ein zweites Buch'); await f.weiter();
    await f.knopf('Nr. 7'); await f.knopf('Diese passt'); await f.weiter(); await f.abschied();
    await f.pruefe(await f.hat('schaleKihei'), 'Kiheis Schale und Gebührenbuch');
    await f.karte('Yanagiya');
    await f.dingAuf('ersatzschale', 'magd'); await f.weiter();
    await f.pruefe((await f.zustand()).flags.nf_magd, 'Nebenfall Reisschale gelöst (Tipp-Alternative „Benutzen mit“)');
    await f.buchReiter('Acht Schalen');
    const halter = { 1: 'Yanagiya', 2: 'O-Sen', 3: 'Sumiya', 4: 'Yanagiya', 5: 'Sumiya', 6: 'Sumiya', 7: 'Kihei' };
    await f.punkt('s1'); await f.knopf('Sumiya'); await f.knopf('Tafel prüfen');
    for (let i = 1; i <= 7; i++) { await f.punkt('s' + i); await f.knopf(halter[i]); }
    await f.knopf('Tafel prüfen'); await f.bild(out + '/a2_tafel.png'); await f.fensterZu(); await f.weiter();
    await f.pruefe(await f.hat('siebenBeiGlaeubigern'), 'Zuordnungstafel: sieben bei Gläubigern');
    await f.karte('Geschäftsstraße'); await f.weiter();
    await f.rede('chiyo'); await f.weiter();
    await f.pruefe((await f.zustand()).akt === 3, 'Akt III beginnt');
    if (BIS <= 2) throw 'stop';
    // ================================================================== AKT III
    await f.rede('genshichi'); await f.waehle('Ihr sucht etwas'); await f.abschied();
    await f.geh('tor'); await f.weiter();
    await f.bild(out + '/a3_vordach.png');
    await f.rede('soan'); await f.waehle('verpfändet'); await f.waehle('Wo wart Ihr'); await f.weiter();
    await f.rede('okiku'); await f.waehle('Wie war der Abend'); await f.abschied();
    await f.rede('kanbei'); await f.waehle('angesetzt'); await f.abschied();
    await f.geh('gasse');
    await f.rede('genshichi'); await f.waehle('Sōan kam also'); await f.waehle('Was habt Ihr gehört'); await f.waehle('Kanntet Ihr'); await f.waehle('Wann habt Ihr die Feuerglocke'); await f.waehle('Spielt mir'); await f.weiter();
    for (let i = 0; i < 5; i++) await f.knopf(i === 0 ? 'Zuhören' : i < 4 ? 'Weiter zuhören' : 'Fertig');
    await f.weiter(); await f.abschied();
    await f.karte('Yanagiya');
    await f.rede('magd'); await f.waehle('Wie war der Abend'); await f.abschied();
    await f.rede('torknecht'); await f.waehle('Wer kam'); await f.waehle('Träger'); await f.abschied();
    await f.hs('matte'); await f.weiter();
    await f.buchReiter('Tagesuhr');
    const R = ['Reis wartet', 'Sōan geht', 'Lampen in der', 'verschobene Essen'], Y = ['Gast bestellt', 'Genshichi beginnt', 'Ein Herr kommt', 'Dienerschaft isst', 'Beim Spülen'];
    for (let i = 0; i < 4; i++) { await f.knopf(R[i]); await f.slot(0, i); }
    await f.knopf(Y[1]); await f.slot(1, 0); // falsch
    await f.knopf('Reihenfolge prüfen');
    for (let i = 0; i < 5; i++) { await f.knopf(Y[i]); await f.slot(1, i); }
    await f.knopf('Reihenfolge prüfen'); await f.bild(out + '/a3_uhr.png');
    await f.knopf('Lampen in der'); await f.knopf('Sōan geht'); await f.knopf('Dienerschaft isst'); await f.knopf('Ein Herr kommt');
    await f.weiter();
    await f.pruefe(await f.hat('alibiFalsch'), 'Tagesuhr: drei Fehler in Sōans Alibi');
    await f.karte('Kamigyō');
    await f.dingAuf('plektron', 'genshichi'); await f.weiter();
    await f.rede('genshichi'); await f.waehle('nach Hause begleiten'); await f.weiter();
    await f.pruefe((await f.zustand()).flags.kampf2, 'Kampf II erreicht');
    await f.rede('chiyo'); await f.weiter();
    await f.pruefe((await f.zustand()).akt === 4, 'Akt IV beginnt');
    if (BIS <= 3) throw 'stop';
    // ================================================================== AKT IV
    await f.geh('tee'); await f.weiter();
    await f.punkt('fenster'); await f.knopf('Drehen'); await f.knopf('Kurz auf den Boden'); await f.bild(out + '/a4_tee.png'); await f.knopf('Zurückgeben'); await f.weiter();
    await f.geh('raus'); await f.geh('mizuya');
    await f.rede('orin'); await f.waehle('Schöne Schalen'); await f.abschied();
    await f.hs('orin'); await f.weiter();
    await f.rede('orin'); await f.waehle('trocknet den Fuß'); await f.weiter();
    await f.knopf('Nr. 3'); await f.punkt('bogen'); await f.knopf('Nr. 3'); await f.knopf('Nr. 8'); await f.bild(out + '/a4_fuss.png'); await f.knopf('Zurückgeben'); await f.weiter(); await f.abschied().catch(() => {});
    await f.pruefe(await f.hat('schale8Erkannt'), 'Die achte Schale am Fuß erkannt');
    await f.geh('raus'); await f.geh('tee');
    await f.rede('masuya'); await f.waehle('Diese Schale ist Nr. 8');
    await f.waehle(WEG === 'chiyo' ? 'Chiyo bitten' : 'Nui hereinbitten');
    // Speichern direkt nach der Verzweigung
    await f.weiter();
    await f.pruefe(await f.hat('achteBeiMasuya'), 'Herkunft belegt (Weg: ' + WEG + ')');
    await f.pruefe(await f.hat('chiyoSahSoan'), 'Chiyos Beobachtung liegt vor (Weg: ' + WEG + ')');
    await f.pruefe((await f.zustand()).akt === 5, 'Akt V beginnt');
    if (BIS <= 4) throw 'stop';
    // Speichern/Laden nach der Verzweigung
    await f.tippEl('#knMenue'); await f.knopf('Spiel sichern'); await f.knopf('Sichern'); await f.fensterZu(); await f.fensterZu();
    const vorher = await f.zustand();
    await f.tippEl('#knMenue'); await f.knopf('Hauptmenü'); await f.p.waitForTimeout(300);
    await f.tippEl('#titelKnoepfe .knopf:nth-child(3)'); await f.knopf('Laden'); await f.p.waitForTimeout(600); await f.weiter();
    const nachher = await f.zustand();
    await f.pruefe(nachher.akt === 5 && nachher.flags['weg' + (WEG === 'chiyo' ? 'Chiyo' : 'Nui')] && nachher.beweise.length === vorher.beweise.length && nachher.raum === vorher.raum, 'Speichern und Laden nach der Verzweigung: Akt, Weg, Beweise, Ort erhalten');
    // ================================================================== AKT V
    await f.rede('ofumi'); await f.waehle('gehört er Gonroku'); await f.weiter();
    await f.ding('krug', 'Ansehen'); await f.weiter();
    await f.gegen('Was Gonroku vor der Öffnung', 'Leere Kisten');
    await f.geh('zumHof');
    await f.rede('nui'); await f.waehle('Ladeluke'); await f.abschied();
    await f.hs('luke', 'Genau untersuchen'); await f.weiter();
    for (const k of ['tisch', 'kisten', 'lampe', 'fundort', 'tor']) await f.punkt(k);
    await f.bild(out + '/a5_luke.png'); await f.fensterZu(); await f.weiter();
    await f.gegen('Gonroku sah ins Lager', 'Von der Ladeluke');
    await f.pruefe(await f.hat('gonrokuGlaubwuerdig'), 'Gonrokus Blickwinkel geprüft');
    await f.karte('Kamo-Ufer');
    await f.rede('gonroku'); await f.waehle('Wache'); await f.waehle('hundert Mon'); await f.waehle('Ich sage für dich aus'); await f.weiter();
    await f.pruefe((await f.zustand()).flags.gonrokuMit, 'Gonroku sagt aus');
    await f.karte('Kamigyō');
    await f.rede('kanbei'); await f.weiter();
    await f.geh('tor'); await f.weiter();
    await f.bild(out + '/a5_anhoerung.png');
    // falsche Beschuldigungen
    await f.waehle('Lagerhalter Kihei'); await f.waehle('Händler Masuya'); await f.waehle('Botin Chiyo'); await f.waehle('Verwalter Sōan'); await f.weiter();
    // Anklage 1
    await f.vorlegen('Chiyo sah Sōan'); await f.weiter(); await f.vorlegen('Die Ware war vor dem Brand fort'); await f.weiter(); await f.vorlegen('Sieben Schalen liegen'); await f.weiter();
    // Anklage 2
    await f.vorlegen('Ryōsais Gutachtenbuch'); await f.weiter(); await f.vorlegen('Ryōsais zerrissener Widerruf'); await f.weiter(); await f.vorlegen('Matsu hörte'); await f.weiter();
    // Kampf IV kommt vor Anklage 3
    await f.weiter();
    await f.pruefe((await f.zustand()).flags.kampf4, 'Kampf IV erreicht');
    await f.vorlegen('Gonroku: Der Schlag'); await f.weiter(); await f.vorlegen('Chiyo sah Sōan'); await f.weiter();
    // letzte Frage
    await f.vorlegen('Ryōsais zerrissener Widerruf'); await f.weiter(); await f.vorlegen('Sōans Diktat'); await f.weiter();
    await f.waehle('Habt Ihr Ryōsai getötet'); await f.waehle('Wer hat Euch von der Lampe'); await f.waehle('Wann habt Ihr die Lampe');
    await f.weiter();
    await f.pruefe((await f.zustand()).flags.gestaendnis, 'Geständnis nach der letzten Frage');
    await f.waehle(arg.epilog === 'eng' ? 'Im engen Kreis' : 'Öffentlich');
    await f.waehle('Zeigt her'); await f.p.waitForTimeout(400);
    await f.punkt('s0'); await f.knopf('Einsetzen');
    await f.punkt('s2'); await f.knopf('nach links drehen'); await f.knopf('nach links drehen'); await f.knopf('nach links drehen');
    await f.bild(out + '/a5_kintsugi.png'); await f.knopf('Einsetzen'); await f.knopf('Fertig'); await f.weiter();
    await f.pruefe(!!(await f.zustand()).flags.kintsugi, 'Kintsugi: Ausbruch mit dem richtigen Scherben gefüllt');
    await f.p.waitForSelector('.fEnde', { timeout: 10000 });
    await f.bild(out + '/a5_ende.png');
    await f.pruefe(true, 'Ende erreicht');
  } catch (e) {
    if (e !== 'stop') { console.log('ABBRUCH:', e.stack || e); f.fehler.push('Abbruch: ' + (e.message || e)); await f.bild(out + '/abbruch.png'); console.log((f.log.slice(-12)).join('\n')); }
  }
  const z = await f.zustand();
  console.log('\nZeit: ' + Math.round((Date.now() - t0) / 1000) + ' s · Schritte: ' + f.schritte + ' · Akt ' + z.akt + ' · Raum ' + z.raum + ' · Beweise ' + z.beweise.length);
  console.log('Seitenfehler: ' + f.seitenFehler.length + (f.seitenFehler.length ? ' – ' + f.seitenFehler.join(' | ') : ''));
  console.log('Prüffehler: ' + f.fehler.length);
  await f.browser.close();
  process.exit(f.fehler.length || f.seitenFehler.length ? 1 : 0);
})();
