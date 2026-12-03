/* fahrer.js — bedient das Spiel ausschließlich über die Oberfläche (Klicks oder Touch-Tipps auf Szene, Menüs,
   Tragetuch, Beweisbuch, Nahansichten). window.KYO liefert nur Positionen und Zustände zum Prüfen. */
const { chromium, devices } = require('playwright');
class Fahrer {
  constructor(p, opt) { this.p = p; this.touch = !!opt.touch; this.log = []; this.schritte = 0; this.fehler = []; }
  async tipp(x, y) { if (this.touch) await this.p.touchscreen.tap(x, y); else await this.p.mouse.click(x, y); await this.p.waitForTimeout(40); }
  async tippEl(sel) { const e = await this.p.waitForSelector(sel, { state: 'visible', timeout: 8000 }); await e.scrollIntoViewIfNeeded(); await this.p.waitForTimeout(30); const b = await e.boundingBox(); if (!b) throw new Error('unsichtbar: ' + sel); await this.tipp(b.x + b.width / 2, b.y + b.height / 2); }
  async zustand() { return this.p.evaluate(() => ({ raum: KYO.raum(), skript: KYO.skript(), akt: KYO.gs().akt, flags: KYO.gs().flags, beweise: KYO.gs().beweise, inv: KYO.gs().inv, gespr: document.getElementById('gespraech').classList.contains('offen'), duell: !!document.getElementById('duell'), film: !!document.querySelector('#film.offen'), wahl: document.getElementById('gespraech').classList.contains('wahl'), modal: !!document.querySelector('.modal.offen'), kampf: !!document.getElementById('kampfSkip') })); }
  // Gesprächstext weitertippen, bis eine Wahl, ein Fenster oder Ruhe kommt
  async weiter(max) {
    for (let i = 0; i < (max || 400); i++) {
      const z = await this.zustand();
      if (z.film) { await this.tippEl('#filmSkip'); this.log.push('Zwischensequenz übersprungen'); await this.p.waitForTimeout(500); continue; }
      if (z.kampf) {
        if (this.kampfModus === 'skip') { await this.tippEl('#kampfSkip'); this.log.push('Kampf übersprungen'); }
        else if (this.kampfModus === 'kaempfen' && z.duell) await this.kaempfe();
        else await this.p.waitForTimeout(200);
        continue;
      }
      if (z.wahl) return 'wahl';
      if (z.gespr) { const b = await this.p.$('#gespraech'); const bb = await b.boundingBox(); if (bb) await this.tipp(bb.x + 5, bb.y + bb.height - 5); else await this.p.waitForTimeout(30); continue; }
      if (z.modal) return 'modal';
      if (!z.skript) { await this.p.waitForTimeout(60); const z2 = await this.zustand(); if (!z2.skript && !z2.gespr && !z2.modal) return 'ruhe'; }
      await this.p.waitForTimeout(50);
    }
    throw new Error('weiter: hängt');
  }
  // Selbst kämpfen: liest die verlangte Antwort und tippt den passenden Knopf (wie ein Spieler, der richtig liest)
  async kaempfe() {
    for (let i = 0; i < 3000; i++) {
      const d = await this.p.evaluate(() => KYO.duell());
      if (!d) return;
      if (d.verloren) { this.log.push('Kampf verloren – noch einmal'); this.niederlagen = (this.niederlagen || 0) + 1; await this.tippEl('#duell .dEnde button[data-e="nochmal"]'); await this.p.waitForTimeout(300); return; }
      if (d.erwartet) { const e = await this.p.$('#duell button[data-z="' + d.erwartet + '"]'); const bb = e && await e.boundingBox(); if (bb) await this.tipp(bb.x + bb.width / 2, bb.y + bb.height / 2); this.kampfEingaben = (this.kampfEingaben || 0) + 1; await this.p.waitForTimeout(120); }
      else await this.p.waitForTimeout(35);
    }
  }
  async waehle(teil) {
    await this.weiter();
    const btns = await this.p.$$('#gespraech .antwort');
    for (const b of btns) { const t = await b.textContent(); if (t.indexOf(teil) >= 0) { await b.scrollIntoViewIfNeeded(); const bb = await b.boundingBox(); await this.tipp(bb.x + bb.width / 2, bb.y + bb.height / 2); this.log.push('Antwort: ' + teil); return; } }
    const alle = []; for (const b of btns) alle.push(await b.textContent());
    throw new Error('Antwort fehlt: ' + teil + ' | da: ' + alle.join(' / '));
  }
  async abschied() { const w = await this.weiter(); if (w !== 'wahl') return; const ende = await this.p.$$('#gEnde .antwort'); const btns = ende.length ? ende : await this.p.$$('#gWahl .antwort'); const b = btns[btns.length - 1]; if (!b) return; await b.scrollIntoViewIfNeeded(); const bb = await b.boundingBox(); await this.tipp(bb.x + bb.width / 2, bb.y + bb.height / 2); await this.weiter(); }
  async rahmen() { return this.p.evaluate(() => { const r = document.getElementById('szeneRahmen').getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom, w: r.width, h: r.height }; }); }
  async hsPos(id) { const l = await this.p.evaluate(() => KYO.hotspots()); return l.find(h => h.id === id); }
  // Hotspot ins Bild holen (Kamera folgt Jūbei)
  async insBild(id) {
    for (let k = 0; k < 6; k++) {
      const h = await this.hsPos(id); if (!h) throw new Error('Hotspot fehlt: ' + id + ' in ' + (await this.zustand()).raum);
      const r = await this.rahmen();
      if (h.x > r.l + 20 && h.x < r.r - 20) return h;
      const x = h.x < r.l ? r.l + 30 : r.r - 30; const y = r.t + r.h * 0.975;
      await this.p.waitForTimeout(300);
      await this.tipp(x, y); await this.p.waitForTimeout(1500);
    }
    return this.hsPos(id);
  }
  async hs(id, verb) {
    await this.weiter();
    for (let versuch = 0; versuch < 4; versuch++) {
      let h = await this.insBild(id);
      // warten, bis das Ziel stillsteht (nach Kämpfen und Übergängen laufen Figuren noch an ihren Platz)
      for (let k = 0; k < 20; k++) { await this.p.waitForTimeout(120); const h2 = await this.hsPos(id); const ruhig = !(await this.p.evaluate(() => KYO.skript())); if (h2 && Math.abs(h2.x - h.x) < 1 && Math.abs(h2.y - h.y) < 1 && ruhig) { h = h2; break; } h = h2 || h; }
      if (process.env.KYO_DEBUG === id) { const info = await this.p.evaluate(() => ({ kam: K.kamera(), raum: KYO.raum(), j: [K.AKT.jubei.x, K.AKT.jubei.y], skript: KYO.skript(), gespr: document.getElementById('gespraech').className, modal: !!document.querySelector('.modal.offen') })); console.log('DEBUG', id, JSON.stringify(h), JSON.stringify(info)); await this.p.screenshot({ path: (process.env.KYO_DEBUG_PFAD || '/tmp') + '/debug_' + id + '_' + versuch + '.png' }); }
      await this.p.waitForTimeout(300);
      await this.tipp(h.x, h.y);
      await this.p.waitForTimeout(80);
      const menu = await this.p.$('#kontext.offen');
      if (process.env.KYO_DEBUG === id) console.log('DEBUG Menü offen:', !!menu, await this.p.evaluate(() => (document.querySelector('#kontext .kTitel') || {}).textContent || ''));
      if (menu) {
        // Stimmt der Zettel? Sonst hat der Tipp eine andere Figur getroffen: schließen und noch einmal
        const titel = await this.p.evaluate(() => (document.querySelector('#kontext .kTitel') || {}).textContent || '');
        if (h.name && titel && titel !== h.name) { this.log.push('Tipp traf ' + titel + ' statt ' + h.name + ' – noch einmal'); await this.p.keyboard.press('Escape'); await this.p.waitForTimeout(400); continue; }
        const btns = await this.p.$$('#kontext .kVerb'); let ok = false;
        for (const b of btns) { const t = await b.textContent(); if (t.indexOf(verb || 'Ansehen') >= 0) { const bb = await b.boundingBox(); await this.tipp(bb.x + bb.width / 2, bb.y + bb.height / 2); ok = true; break; } }
        if (!ok) { const alle = []; for (const b of btns) alle.push(await b.textContent()); throw new Error('Verb fehlt: ' + verb + ' bei ' + id + ' | ' + alle.join('/')); }
      }
      break;
    }
    this.log.push('Tipp: ' + id + ' ' + (verb || ''));
    this.schritte++;
    await this.p.waitForTimeout(100);
  }
  async rede(id) { await this.hs(id, 'Sprechen'); }
  async geh(id) { await this.hs(id); await this.weiter(); await this.p.waitForTimeout(200); await this.weiter(); }
  // Nahansicht
  async punkt(id) { await this.tippEl('.nahPunkt[data-id="' + id + '"]'); await this.p.waitForTimeout(60); }
  async knopf(teil) {
    const bs = (await this.p.$$('.modal.offen .knopf')).concat(await this.p.$$('.modal.offen .karte, .modal.offen .kOrt, .modal.offen .slot, .modal.offen button'));
    for (const b of bs) { const t = (await b.textContent()) || ''; if (t.indexOf(teil) >= 0 && await b.isVisible()) { await b.scrollIntoViewIfNeeded(); const bb = await b.boundingBox(); await this.tipp(bb.x + bb.width / 2, bb.y + bb.height / 2); await this.p.waitForTimeout(60); return; } }
    throw new Error('Knopf fehlt: ' + teil);
  }
  async slot(reihe, i) { const s = await this.p.$$('.modal.offen .slots'); const b = (await s[reihe].$$('.slot'))[i]; await b.scrollIntoViewIfNeeded(); const bb = await b.boundingBox(); await this.tipp(bb.x + bb.width / 2, bb.y + bb.height / 2); await this.p.waitForTimeout(60); }
  async fensterZu() { const z = await this.p.$('.modal.offen .fZu'); if (z) { const bb = await z.boundingBox(); await this.tipp(bb.x + bb.width / 2, bb.y + bb.height / 2); } await this.p.waitForTimeout(100); }
  // Tragetuch
  async ding(id, aktion) {
    await this.weiter();
    await this.tuchAuf();
    await this.tippEl('.ding[data-ding="' + id + '"]');
    await this.p.waitForTimeout(80);
    const btns = await this.p.$$('#dingMenue .kVerb');
    for (const b of btns) { const t = await b.textContent(); if (t.indexOf(aktion || 'Ansehen') >= 0) { const bb = await b.boundingBox(); await this.tipp(bb.x + bb.width / 2, bb.y + bb.height / 2); return; } }
    throw new Error('Dingmenü: ' + aktion);
  }
  async tuchAuf() { const offen = await this.p.evaluate(() => document.body.classList.contains('tuchOffen')); if (!offen) { await this.tippEl('#knTuch'); await this.p.waitForTimeout(400); } }
  async dingAuf(id, ziel) { await this.weiter(); await this.insBild(ziel); await this.ding(id, 'Benutzen mit'); const h = await this.hsPos(ziel); await this.p.waitForTimeout(300); await this.tipp(h.x, h.y); await this.weiter(); }
  async ziehen(id, ziel) { // echtes Ziehen aus dem Tragetuch (nur Maus)
    const h0 = await this.insBild(ziel); await this.tuchAuf();
    const e = await this.p.$('.ding[data-ding="' + id + '"]'); const bb = await e.boundingBox(); const h = await this.insBild(ziel);
    await this.p.mouse.move(bb.x + bb.width / 2, bb.y + bb.height / 2); await this.p.mouse.down(); await this.p.mouse.move(bb.x + 40, bb.y - 40, { steps: 5 }); await this.p.mouse.move(h.x, h.y, { steps: 10 }); await this.p.mouse.up(); await this.weiter();
  }
  // Beweisbuch
  async buchEintrag(titelTeil) {
    const es = await this.p.$$('.modal.offen .bEintrag');
    for (const e of es) { const t = await e.textContent(); if (t.indexOf(titelTeil) >= 0) { await e.scrollIntoViewIfNeeded(); const bb = await e.boundingBox(); await this.tipp(bb.x + bb.width / 2, bb.y + bb.height / 2); await this.p.waitForTimeout(60); return; } }
    throw new Error('Eintrag fehlt: ' + titelTeil);
  }
  async gegen(a, b) {
    await this.weiter();
    await this.tippEl('#knBuch'); await this.p.waitForTimeout(150);
    await this.buchEintrag(a); await this.knopf('Gegenüberstellen'); await this.buchEintrag(b);
    await this.weiter(); this.log.push('Gegenüber: ' + a + ' ↔ ' + b);
  }
  async vorlegen(titelTeil) { await this.weiter(); await this.p.waitForSelector('.buch.vorlegen', { timeout: 8000 }); await this.buchEintrag(titelTeil); await this.knopf('Diesen Beleg vorlegen'); await this.p.waitForTimeout(80); this.log.push('Vorgelegt: ' + titelTeil); }
  async buchReiter(name) { await this.weiter(); await this.tippEl('#knBuch'); await this.p.waitForTimeout(150); await this.knopf(name); await this.p.waitForTimeout(200); }
  async karte(ort) { await this.weiter(); await this.tippEl('#knMenue'); await this.p.waitForTimeout(250); await this.knopf('Stadtplan'); await this.p.waitForTimeout(300); await this.knopf(ort); await this.p.waitForTimeout(300); await this.weiter(); }
  async hat(b) { return (await this.zustand()).beweise.indexOf(b) >= 0; }
  async pruefe(bed, text) { if (!bed) { this.fehler.push(text); console.log('FEHLER:', text); } else console.log('ok:', text); }
  async bild(pfad) { await this.p.screenshot({ path: pfad }); }
}
async function starte(opt) {
  const b = await chromium.launch();
  let ctx;
  if (opt.geraet) ctx = await b.newContext(Object.assign({}, devices[opt.geraet]));
  else ctx = await b.newContext({ viewport: { width: opt.w || 1280, height: opt.h || 800 } });
  const p = await ctx.newPage();
  const fehler = [];
  p.on('pageerror', e => { fehler.push(e.message); console.log('PAGEERR', e.message); });
  p.on('console', m => { if (m.type() === 'error' && m.text().indexOf('404') < 0) { fehler.push(m.text()); console.log('CONSOLE', m.text()); } });
  await p.goto((opt.url || 'http://localhost:8833/') + 'index.html');
  await p.waitForTimeout(600);
  const f = new Fahrer(p, { touch: !!opt.geraet });
  f.seitenFehler = fehler; f.browser = b;
  return f;
}
module.exports = { starte, Fahrer };
