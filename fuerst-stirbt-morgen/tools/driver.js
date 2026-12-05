// driver.js — bedient das Spiel nur über die Oberfläche (Maus/Touch auf Canvas und Knöpfe).
const { chromium, devices } = require('playwright');
const SHOT = process.env.SHOT || '/tmp/claude-0/-home-user-Pirates-/d2f1fe84-de7b-5f16-b32e-e5f37d0998fb/scratchpad/pt';
async function open(opts = {}) {
  const b = await chromium.launch();
  const ctxOpts = opts.device ? { ...devices[opts.device] } : { viewport: { width: 1280, height: 800 } };
  const ctx = await b.newContext(ctxOpts);
  const p = await ctx.newPage();
  const errs = [];
  p.on('pageerror', e => { if (errs.length < 5) errs.push('PAGE ' + e.message); });
  p.on('console', m => { if (m.type() === 'error' && errs.length < 5 && !/404/.test(m.text())) errs.push('CON ' + m.text().slice(0, 400)); });
  await p.goto(opts.url || 'http://localhost:8822/index.html');
  if (!opts.keepStorage) await p.evaluate(() => { localStorage.clear(); localStorage.setItem('fsm.settings', JSON.stringify({ ageOk: true, tempo: 0.12, music: 0, sfx: 0 })); });
  await p.reload(); await p.waitForTimeout(600);
  const touch = !!opts.device;
  const D = {
    b, ctx, p, errs, touch, seenCine: new Set(), fights: [], vhCount: 0,
    async tapAt(x, y) { if (touch) await p.touchscreen.tap(x, y); else { await p.mouse.move(x, y); await p.mouse.down(); await p.waitForTimeout(30); await p.mouse.up(); } await p.waitForTimeout(80); },
    async closeTray() { if (await p.locator('#tray.on').count()) { await p.locator('#b-beutel').click(); await p.waitForTimeout(200); } },
    // Bildpunkt (Anteil an Breite/Höhe der Welt) → Bildschirmpunkt; im gedrehten Hochkant-Bild liegt die Welt um 90° gedreht
    async canvasPt(fx, fy) { const r = await p.locator('#world').boundingBox(); const rot = await p.evaluate(() => document.getElementById('wrap').classList.contains('rotated')); return rot ? [r.x + r.width * (1 - fy), r.y + r.height * fx] : [r.x + fx * r.width, r.y + fy * r.height]; },
    async st() { return p.evaluate(() => FSDBG.state()); },
    async idle(max = 60000) {
      const t0 = Date.now();
      for (;;) {
        if (Date.now() - t0 > max) throw new Error('Zeitüberschreitung: ' + JSON.stringify(await D.st()).slice(0, 300));
        const s = await D.st();
        if (s.errors.length) throw new Error('Spielfehler: ' + s.errors[0]);
        if (s.mode === 'cine') { D.seenCine.add(String(s.cine).split(':')[0]); await D.skipCine(); continue; }
        const card = await p.locator('.card').count();
        if (card) { await p.locator('.card').first().click({ force: true }).catch(() => {}); await p.waitForTimeout(150); continue; }
        if (s.modal && !s.dlg && (await p.locator('#modal .panel.doc').count())) { await p.locator('#modal .panel.doc .act').first().click(); await p.waitForTimeout(120); continue; }
        if (s.dlg || s.modal) return s;
        if (s.mode === 'fight') return s;
        if (!s.busy && !s.speaking) { await p.waitForTimeout(120); const s2 = await D.st(); if (!s2.busy && !s2.speaking && !(await p.locator('.card').count())) return s2; continue; }
        if (s.speaking) await p.keyboard.press('Space');
        await p.waitForTimeout(90);
        if (Date.now() - t0 > max) throw new Error('Zeitüberschreitung beim Warten');
      }
    },
    async hot(id, verb) {
      if (process.env.LOG) console.log('  hot', id, verb || '');
      await D.idle();
      let h = await p.evaluate(i => FSDBG.hot(i), id);
      if (!h) throw new Error('Hotspot nicht da: ' + id + ' in ' + JSON.stringify(await p.evaluate(() => FSDBG.hots())));
      for (let k = 0; k < 4 && (h.fx < 0.03 || h.fx > 0.97); k++) { const r = await p.evaluate(() => FSDBG.ren()); await D.walk(Math.max(10, Math.min(h.rx, r.x + (h.fx > 0.5 ? 150 : -150))), r.y); h = await p.evaluate(i => FSDBG.hot(i), id); if (!h) return D.idle(); }
      await D.closeTray(); const [x, y] = await D.canvasPt(h.fx, h.fy); await D.tapAt(x, y); await p.waitForTimeout(150);
      const which = p.locator('.menu button[data-h="' + id + '"]'); if (await which.count()) { await which.first().click(); await p.waitForTimeout(120); }
      if (verb) { const b = p.locator('.menu button[data-v="' + verb + '"]'); if (await b.count()) await b.first().click(); else if (await p.locator('.menu').count()) throw new Error('Verb fehlt: ' + verb + ' bei ' + id); }
      await p.waitForTimeout(150); return D.idle();
    },
    async walk(x, y) { await D.idle(); await D.closeTray(); const f = await p.evaluate(([a, b]) => FSDBG.floor(a, b), [x, y]); const [sx, sy] = await D.canvasPt(Math.max(0.02, Math.min(0.98, f.fx)), Math.min(0.97, f.fy)); await D.tapAt(sx, sy); await p.waitForTimeout(1500); return D.idle(); },
    async say(k) { await D.idle(); const b = p.locator('#dlg button[data-k="' + k + '"]'); if (!(await b.count())) throw new Error('Option fehlt: ' + k + ' / vorhanden: ' + (await p.locator('#dlg button').allTextContents()).join(' | ')); await b.first().click(); await p.waitForTimeout(120); return D.idle(); },
    async opts() { return p.locator('#dlg button').evaluateAll(bs => bs.map(b => b.dataset.k)); },
    async vis(id) { let h = await p.evaluate(i => FSDBG.hot(i), id); if (!h) throw new Error('Hotspot fehlt: ' + id); for (let k = 0; k < 4 && (h.fx < 0.03 || h.fx > 0.97); k++) { const r = await p.evaluate(() => FSDBG.ren()); await D.walk(Math.max(10, Math.min(h.rx, r.x + (h.fx > 0.5 ? 150 : -150))), r.y); h = await p.evaluate(i => FSDBG.hot(i), id); } return h; },
    async useOn(item, id, drag) {
      if (process.env.LOG) console.log('  use', item, '->', id, drag ? '(ziehen)' : '');
      await D.idle(); if (!id.startsWith('item:')) await D.vis(id);
      const slot = await D.findSlot(item);
      const bb = await slot.boundingBox(); if (!bb) throw new Error('Gegenstand fehlt: ' + item);
      if (drag) {
        const h = id.startsWith('item:') ? null : await p.evaluate(i => FSDBG.hot(i), id);
        let tx, ty; if (h) { [tx, ty] = await D.canvasPt(h.fx, h.fy); } else { const t = await p.locator('.slot[data-item="' + id.slice(5) + '"]').boundingBox(); tx = t.x + t.width / 2; ty = t.y + t.height / 2; }
        if (touch) { // Touch-Ziehen über CDP
          const cdp = await ctx.newCDPSession(p); const pt = (x, y) => [{ x, y }];
          await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: pt(bb.x + bb.width / 2, bb.y + bb.height / 2) });
          for (let k = 1; k <= 12; k++) { await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: pt(bb.x + bb.width / 2 + (tx - bb.x - bb.width / 2) * k / 12, bb.y + bb.height / 2 + (ty - bb.y - bb.height / 2) * k / 12) }); await p.waitForTimeout(16); }
          await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
        } else {
          await p.mouse.move(bb.x + bb.width / 2, bb.y + bb.height / 2); await p.mouse.down(); await p.mouse.move(tx, ty, { steps: 12 }); await p.mouse.up();
        }
      } else {
        await D.tapAt(bb.x + bb.width / 2, bb.y + bb.height / 2); await p.waitForTimeout(150);   // Fassung 2.3: Antippen = in die Hand
        if (id.startsWith('item:')) { const t = p.locator('.slot[data-item="' + id.slice(5) + '"]'); const tb = await t.boundingBox(); await D.tapAt(tb.x + tb.width / 2, tb.y + tb.height / 2); }
        else { const h = await p.evaluate(i => FSDBG.hot(i), id); if (!h) throw new Error('Hotspot fehlt: ' + id); const [x, y] = await D.canvasPt(h.fx, h.fy); await D.tapAt(x, y); }
      }
      await p.waitForTimeout(200);
      const which = p.locator('.menu button[data-h="' + id + '"]'); if (await which.count()) await which.first().click();
      return D.idle();
    },
    async findSlot(item) { if (await p.locator('#b-beutel').isVisible() && !(await p.locator('#tray.on').count())) { await p.locator('#b-beutel').click(); await p.waitForTimeout(250); } const slot = p.locator('.slot[data-item="' + item + '"]'); for (let i = 0; i < 4 && !(await slot.count()); i++) await p.locator('#inv-l').click().catch(() => {}); for (let i = 0; i < 4 && !(await slot.count()); i++) await p.locator('#inv-r').click().catch(() => {}); return slot; },
    // Fassung 2.3: Antippen legt den Gegenstand in die Hand; Ansehen/Benutzen stehen am Schild „in der Hand“
    async itemAction(item, label) { await D.idle(); const slot = await D.findSlot(item); const bb = await slot.boundingBox(); await D.tapAt(bb.x + bb.width / 2, bb.y + bb.height / 2); await p.waitForTimeout(150); const v = ({ Betrachten: 'Ansehen', Betrachte: 'Ansehen' }[label] || label); if (v !== 'Benutzen mit …') await p.locator('#held button[data-v="' + v + '"]').click(); await p.waitForTimeout(150); return D.idle(); },
    async fight(skip) {
      for (let i = 0; i < 300; i++) { const s = await D.st(); if (s.mode === 'fight') break; if (s.mode === 'cine') { D.seenCine.add(String(s.cine).split(':')[0]); await D.skipCine(); } else if (s.speaking) await p.keyboard.press('Space'); await p.waitForTimeout(100); }
      D.fights.push((await D.st()).fight);
      // Kino-Knöpfe gehören nicht in die Geschichte: „Alle beenden“ und „Weiter“ wären hier ein Fehler
      const kino = await p.evaluate(() => !!(FS.G.kinoOn && FS.G.kinoOn()));
      if (!kino && await p.locator('#f-stop').isVisible()) D.errs.push('„Alle beenden“ im Story-Kampf sichtbar: ' + D.fights[D.fights.length - 1]);
      if (skip) await p.locator('#f-skip').click().catch(() => {});
      // In der Geschichte läuft ein Kampf als Zwischensequenz von selbst weiter; „Weiter“ gibt es nur in der Galerie
      for (let i = 0; i < 1300; i++) { const s = await D.st(); if (s.mode !== 'fight') break; if (i === 25) await D.shot('kampf_' + Date.now() % 100000); if (await p.locator('#f-go').isVisible()) { if (!kino) D.errs.push('„Weiter“ im Story-Kampf sichtbar: ' + D.fights[D.fights.length - 1]); await p.locator('#f-go').click(); break; } await p.waitForTimeout(100); }
      await p.waitForTimeout(200); return D.idle();
    },
    loc(sel) { const l = p.locator(sel); l.tip = function () { return touch ? l.tap() : l.click(); }; return l; },
    async skipCine() { if (await p.locator('#c-stop').isVisible() && !(await p.evaluate(() => !!(FS.G.kinoOn && FS.G.kinoOn())))) D.errs.push('„Alle beenden“ im Story-Film sichtbar'); const b = p.locator('#c-skip'); if (await b.isVisible()) await b.click().catch(() => {}); else await p.keyboard.press('Escape'); await p.waitForTimeout(250); },
    // Kreuzverhör: map = { Aussagenummer (ab 0): Beweis-ID ('i:…' Beutel, 'c:…' Notizbuch) }
    async vhState() { if (!(await p.locator('#dbox.vh').count())) return null; const h = await p.locator('#vhbar .vh-info .n').first().textContent(); const m = h.match(/(\d+)\s*\/\s*(\d+)/); return { i: +m[1] - 1, n: +m[2], done: (await p.locator('#dtext .vh-t.done').count()) > 0 }; },
    async vhGo(i) { for (let k = 0; k < 12; k++) { await D.idle(); const v = await D.vhState(); if (!v) throw new Error('kein Kreuzverhör offen'); if (v.i === i) return v; await D.loc('#vhbar button[data-k="next"]').tip(); await p.waitForTimeout(150); } throw new Error('Aussage nicht erreicht: ' + i); },
    async vhPress(i) { await D.vhGo(i); await D.loc('#vhbar button[data-k="press"]').tip(); await p.waitForTimeout(200); return D.idle(); },
    async vhPresent(i, ev) { await D.vhGo(i); await D.loc('#vhbar button[data-k="present"]').tip(); await p.waitForTimeout(250); const da = await D.loc('.ev').evaluateAll(l => l.map(e => e.dataset.ev)); const pick = [].concat(ev).find(x => da.includes(x)); if (!pick) throw new Error('Beweis fehlt: ' + [].concat(ev).join('|') + ' / da: ' + da.join(' ')); if (pick !== [].concat(ev)[0]) console.log('Kreuzverhör: statt ' + [].concat(ev)[0] + ' vorgelegt: ' + pick); const c = D.loc('.ev[data-ev="' + pick + '"]'); await c.tip(); await p.waitForTimeout(100); await D.loc('#modal button[data-k="vorlegen"]').tip(); await p.waitForTimeout(300); return D.idle(); },
    async verhoer(map) {
      D.vhCount++;
      for (let n = 0; n < 40; n++) {
        await D.idle(); const v = await D.vhState(); if (!v) return D.idle();
        const ev = map[v.i];
        if (ev && !v.done) await D.vhPresent(v.i, ev); else { await D.loc('#vhbar button[data-k="next"]').tip(); await p.waitForTimeout(150); }
      }
      throw new Error('Kreuzverhör endet nicht');
    },
    // Meister Jōuns Kästchen: Wandschirm ansehen, einmal falsch drücken, dann Schildkröte, Vogel, Tiger, Drache; Deckel; Inhalt nehmen
    async kasten() {
      await D.hot('byobu', 'schau'); await D.hot('tafel0', 'schau'); await D.closeNah();
      await D.hot('kaestchen', 'benutze'); await D.hot('deckel', 'schau');
      await D.hot('feld0', 'benutze');
      for (const f of ['feld2', 'feld3', 'feld0', 'feld1']) await D.hot(f, 'benutze');
      await D.hot('deckel', 'benutze'); await D.hot('innen', 'nimm');
      return D.closeNah();
    },
    async closeNah() { await D.idle(); if (await p.locator('#nahzu').isVisible()) { await p.locator('#nahzu').click(); await p.waitForTimeout(600); } return D.idle(); },
    async closeModal() { const b = p.locator('#modal button', { hasText: /Schließen|Weiterspielen/ }); if (await b.count()) await b.first().click(); await p.waitForTimeout(150); },
    async choice(k) { await p.locator('#modal .opt2[data-k="' + k + '"]').click(); await p.waitForTimeout(200); return D.idle(); },
    async shot(n) { await p.screenshot({ path: SHOT + '_' + n + '.png' }); },
    async flag(k) { return (await D.st()).flags[k]; },
    async expect(cond, msg) { if (!cond) throw new Error('Erwartung verletzt: ' + msg); },
    async menuBtn(text) { const wasTitle = (await D.st()).mode === 'title'; await p.locator('.bbtn', { hasText: text }).first().click(); await p.waitForTimeout(250); if (wasTitle && /Neues Spiel|Fortsetzen/.test(text)) for (let i = 0; i < 40 && (await D.st()).mode === 'title'; i++) await p.waitForTimeout(100); }
  };
  return D;
}
module.exports = { open };
