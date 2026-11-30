/* beweisbuch.js — Jūbeis Beweisbuch: gefaltetes Papier mit Tuschezeichnungen und Korrekturen von seiner Hand.
   Drei Arten von Einträgen: selbst gesehen, von jemandem gehört, daraus geschlossen. Einträge lassen sich einander
   gegenüberstellen; ein passendes Paar ergibt einen Schluss oder eine neue Frage, ein falsches eine konkrete Erwiderung.
   Im Vorlege-Modus wählt der Spieler einen Beleg für ein Gespräch oder die Anklage. */
(function (K) {
'use strict';
const UI = K.UI;
K.BEWEISE = {}; K.SCHLUESSE = [];
K.beweise = function (o) { Object.keys(o).forEach(function (k) { o[k].id = k; K.BEWEISE[k] = o[k]; }); };
K.schluesse = function (l) { l.forEach(function (s) { K.SCHLUESSE.push(s); }); };
K.hatB = function (id) { return K.GS.beweise.indexOf(id) >= 0; };
K.beweis = function (id, still) {
  if (K.hatB(id)) return false;
  const b = K.BEWEISE[id]; if (!b) { console.warn('Beweis fehlt', id); return false; }
  K.GS.beweise.push(id); K.GS.neueBeweise[id] = 1;
  if (!still) { UI.toast('<b>Beweisbuch:</b> ' + K.esc(b.titel) + ' <i>(' + ART[b.art] + ')</i>', 'beweis'); K.Ton && K.Ton.effekt('beweis'); }
  UI.aufgabenAktualisieren();
  return true;
};
const ART = { gesehen: 'selbst gesehen', gehoert: 'gehört', geschlossen: 'geschlossen' };
K.ART = ART;
function textVon(b) { return typeof b.text === 'function' ? b.text(K.GS) : b.text; }
function skizze(b, w, h) {
  if (!b.skizze) return null;
  const c = K.leinwand(w, h), g = K.maler(c);
  g.rect(0, 0, w, h, 'g6');
  if (typeof b.skizze === 'function') b.skizze(g, w, h);
  else if (b.skizze.schale) K.schaleZeichnung(g, 0, 0, w, h, b.skizze.schale, b.skizze.teil || 'beide');
  return c;
}
function symbol(b) {
  const c = K.leinwand(24, 24), g = K.maler(c);
  g.rect(0, 0, 24, 24, b.art === 'gesehen' ? 'n5' : b.art === 'gehoert' ? 'm4' : 'r3');
  g.rect(2, 2, 20, 20, 'g6');
  if (b.ikon && K.IKON[b.ikon]) K.IKON[b.ikon](g);
  else if (b.art === 'gehoert') { g.ell(9, 11, 5, 4, 'm3'); g.poly([[7, 14], [6, 19], [11, 15]], 'm3'); g.hl(6, 12, 11, 'g6'); }
  else if (b.art === 'geschlossen') { g.rect(6, 6, 12, 2, 'r2'); g.rect(6, 11, 12, 2, 'r2'); g.rect(6, 16, 8, 2, 'r2'); }
  else { g.ell(12, 12, 7, 4, 'n3'); g.ell(12, 12, 3, 3, 'i1'); g.px(11, 11, 'g6'); }
  return c;
}

// ------------------------------------------------------------ Buch öffnen
const Buch = {}; K.Buch = Buch;
let reiter = 'alle', auswahl = null, zweit = null, modus = null, waehlenAufl = null, filterFn = null, aufforderung = '';
Buch.oeffnen = function (opt) {
  opt = opt || {};
  modus = opt.modus || null; filterFn = opt.filter || null; aufforderung = opt.aufforderung || '';
  if (opt.reiter) reiter = opt.reiter;
  if (reiter === 'uhr' || reiter === 'tafel') reiter = 'alle';
  if (modus === 'waehlen') reiter = 'alle';
  zweit = null;
  const box = UI.el('div', 'bBox'); box.style.display = 'contents';
  const links = UI.el('div', 'bLinks'), rechts = UI.el('div', 'bRechts');
  box.appendChild(links); box.appendChild(rechts);
  const fe = UI.fenster('buch' + (modus ? ' vorlegen' : ''), modus === 'waehlen' ? (opt.titel || 'Beleg vorlegen') : 'Beweisbuch', box, { zu: function () { if (waehlenAufl) { const r = waehlenAufl; waehlenAufl = null; r(null); } } });
  fe.b.style.display = 'flex'; fe.b.style.padding = '0';
  Buch._fe = fe; Buch._links = links; Buch._rechts = rechts;
  zeichneLinks(); zeichneRechts();
};
Buch.waehlen = function (titel, aufford, filter) {
  return new Promise(function (r) { waehlenAufl = r; Buch.oeffnen({ modus: 'waehlen', titel: titel, aufforderung: aufford, filter: filter }); });
};
function reiterListe() {
  const l = [['alle', 'Alle'], ['gesehen', 'Gesehen'], ['gehoert', 'Gehört'], ['geschlossen', 'Geschlossen']];
  if (!modus && K.F('tagesuhr')) l.push(['uhr', 'Tagesuhr']);
  if (!modus && K.F('tafel')) l.push(['tafel', 'Acht Schalen']);
  return l;
}
function zeichneLinks() {
  const L = Buch._links; L.innerHTML = '';
  const r = UI.el('div', 'bReiter');
  reiterListe().forEach(function (t) { const b = UI.el('button', t[0] === reiter ? 'an' : '', t[1]); b.onclick = function () { reiter = t[0]; if (t[0] === 'uhr') { UI.fensterZu(Buch._fe.m); K.skript(function () { return UI.nahansicht('tagesuhr'); }); return; } if (t[0] === 'tafel') { UI.fensterZu(Buch._fe.m); K.skript(function () { return UI.nahansicht('tafel'); }); return; } zeichneLinks(); }; r.appendChild(b); });
  L.appendChild(r);
  const liste = UI.el('div', 'bListe');
  const ids = K.GS.beweise.slice().reverse().filter(function (id) { const b = K.BEWEISE[id]; return b && (reiter === 'alle' || b.art === reiter) && (!filterFn || filterFn(id)); });
  if (!ids.length) liste.appendChild(UI.el('div', 'bLeer', 'Noch nichts eingetragen.'));
  ids.forEach(function (id) {
    const b = K.BEWEISE[id];
    const e = UI.el('button', 'bEintrag' + (id === auswahl ? ' an' : '') + (id === zweit ? ' zweit' : ''));
    e.appendChild(symbol(b));
    const t = UI.el('span', null, K.esc(b.titel) + (K.GS.neueBeweise[id] ? '<span class="neuP">neu</span>' : '') + '<span class="art">' + ART[b.art] + (b.quelle ? ' · ' + K.esc(typeof b.quelle === 'function' ? b.quelle(K.GS) : b.quelle) : '') + '</span>');
    e.appendChild(t);
    e.onclick = function () {
      if (modus === 'gegen') { if (id === auswahl) return; zweit = id; zeichneLinks(); gegenueber(auswahl, id); return; }
      auswahl = id; delete K.GS.neueBeweise[id]; UI.aufgabenAktualisieren(); zeichneLinks(); zeichneRechts();
    };
    liste.appendChild(e);
  });
  L.appendChild(liste);
}
function zeichneRechts() {
  const R = Buch._rechts; R.innerHTML = '';
  if (modus === 'waehlen' && aufforderung) R.appendChild(UI.el('div', 'bHinweis', K.esc(aufforderung)));
  if (modus === 'gegen') R.appendChild(UI.el('div', 'bHinweis', 'Wähle links den Eintrag, den du „' + K.esc(K.BEWEISE[auswahl].titel) + '“ gegenüberstellen willst.'));
  const b = auswahl && K.BEWEISE[auswahl];
  if (!b || !K.hatB(auswahl)) {
    if (!modus) R.appendChild(UI.el('div', 'bLeer', 'Tippe links auf einen Eintrag. Zwei Einträge kannst du einander gegenüberstellen: Wo sie sich berühren oder widersprechen, entsteht ein Schluss oder eine neue Frage.'));
    return;
  }
  R.appendChild(UI.el('h3', null, K.esc(b.titel)));
  R.appendChild(UI.el('span', 'bArt ' + b.art, ART[b.art]));
  const sk = skizze(b, b.skW || 160, b.skH || 90); if (sk) { sk.className = 'bSkizze'; R.appendChild(sk); }
  R.appendChild(UI.el('div', 'bText', textVon(b)));
  if (b.quelle) R.appendChild(UI.el('div', 'bQuelle', 'Quelle: ' + K.esc(typeof b.quelle === 'function' ? b.quelle(K.GS) : b.quelle)));
  const ak = UI.el('div', 'bAktion');
  if (modus === 'waehlen') {
    const v = UI.el('button', 'knopf an', 'Diesen Beleg vorlegen'); v.onclick = function () { const r = waehlenAufl; waehlenAufl = null; UI.fensterZu(Buch._fe.m); modus = null; if (r) r(auswahl); }; ak.appendChild(v);
  } else if (modus === 'gegen') {
    const a = UI.el('button', 'knopf hell', 'Abbrechen'); a.onclick = function () { modus = null; zweit = null; zeichneLinks(); zeichneRechts(); }; ak.appendChild(a);
  } else {
    const gg = UI.el('button', 'knopf', 'Gegenüberstellen …'); gg.onclick = function () { modus = 'gegen'; zweit = null; zeichneLinks(); zeichneRechts(); }; ak.appendChild(gg);
    if (b.nah) { const n = UI.el('button', 'knopf', 'Genauer ansehen'); n.onclick = function () { UI.fensterZu(Buch._fe.m); K.skript(function () { return UI.nahansicht(b.nah); }); }; ak.appendChild(n); }
  }
  R.appendChild(ak);
}
// ------------------------------------------------------------ Gegenüberstellen
function passt(s, a, b) { const l = s.a; return (l[0] === a && l[1] === b) || (l[0] === b && l[1] === a); }
function gegenueber(a, b) {
  const s = K.SCHLUESSE.find(function (x) { return passt(x, a, b) && (!x.wenn || x.wenn(K.GS)); });
  modus = null;
  UI.fensterZu(Buch._fe.m);
  K.skript(async function () {
    if (s) {
      if (s.ergebnis && K.hatB(s.ergebnis)) { await K.sag('jubei', 'Das habe ich schon so eingetragen: „' + K.BEWEISE[s.ergebnis].titel + '“.'); return; }
      if (s.erledigt && s.erledigt(K.GS)) { await K.sag('jubei', s.erledigtText || 'Das habe ich schon bedacht.'); return; }
      const zeilen = Array.isArray(s.text) ? s.text : [s.text];
      for (const z of zeilen) await K.sag('jubei', z);
      if (s.ergebnis) K.beweis(s.ergebnis);
      if (s.dann) await s.dann(K.GS);
      return;
    }
    await K.sag('jubei', erwiderung(a, b));
  });
}
// konkrete Erwiderung für Paare, die nichts ergeben
function erwiderung(a, b) {
  const A = K.BEWEISE[a], Bb = K.BEWEISE[b];
  const ea = (A.falsch && A.falsch[b]) || (Bb.falsch && Bb.falsch[a]);
  if (ea) return ea;
  const ta = A.thema || 'etwas anderes', tb = Bb.thema || 'etwas anderes';
  if (ta === tb) return '„' + A.titel + '“ und „' + Bb.titel + '“ sagen beide etwas über ' + ta + ' – aber dasselbe. Daraus folgt nichts Neues.';
  return '„' + A.titel + '“ betrifft ' + ta + ', „' + Bb.titel + '“ dagegen ' + tb + '. Das berührt sich nicht. Ich darf nicht verbinden, was nur nebeneinander liegt.';
}
Buch.zuruecksetzen = function () { auswahl = null; zweit = null; modus = null; reiter = 'alle'; };
})(K);
