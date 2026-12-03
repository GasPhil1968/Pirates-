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
  if (!still) { UI.spur(b.titel, b.art); K.Ton && K.Ton.effekt('beweis'); }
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

// ------------------------------------------------------------ Notizbuch: Doppelseite, Lesezeichen, Handschrift
const Buch = {}; K.Buch = Buch;
let reiter = 'alle', auswahl = null, zweit = null, modus = null, waehlenAufl = null, filterFn = null, aufforderung = '', person = null;
const SPUREN = { alle: 1, gesehen: 1, gehoert: 1, geschlossen: 1 };
Buch.oeffnen = function (opt) {
  opt = opt || {};
  modus = opt.modus || null; filterFn = opt.filter || null; aufforderung = opt.aufforderung || '';
  if (opt.reiter) reiter = opt.reiter;
  if (reiter === 'uhr' || reiter === 'tafel') reiter = 'alle';
  if (modus === 'waehlen') reiter = 'alle';
  zweit = null;
  const box = UI.el('div', 'bBox');
  const links = UI.el('div', 'bLinks seite'), rechts = UI.el('div', 'bRechts seite');
  const marken = UI.el('div', 'bMarken');
  box.appendChild(marken); box.appendChild(links); box.appendChild(rechts);
  const fe = UI.fenster('buch' + (modus ? ' vorlegen' : ''), modus === 'waehlen' ? (opt.titel || 'Beleg vorlegen') : 'Notizbuch', box, { zu: function () { if (waehlenAufl) { const r = waehlenAufl; waehlenAufl = null; r(null); } } });
  Buch._fe = fe; Buch._links = links; Buch._rechts = rechts; Buch._marken = marken;
  K.Ton && K.Ton.effekt && K.Ton.effekt('papier');
  alles();
};
Buch.waehlen = function (titel, aufford, filter) {
  return new Promise(function (r) { waehlenAufl = r; Buch.oeffnen({ modus: 'waehlen', titel: titel, aufforderung: aufford, filter: filter }); });
};
function alles() { zeichneMarken(); zeichneLinks(); zeichneRechts(); }
function abschnitt() { return SPUREN[reiter] ? 'spuren' : reiter; }
function zeichneMarken() {
  const M = Buch._marken; M.innerHTML = '';
  const l = [['spuren', 'Spuren']];
  if (!modus) { l.push(['personen', 'Personen'], ['orte', 'Orte'], ['fragen', 'Offene Fragen'], ['theorien', 'Theorien'], ['begriffe', 'Begriffe']); if (K.F('tagesuhr')) l.push(['uhr', 'Tagesuhr']); if (K.F('tafel')) l.push(['tafel', 'Acht Schalen']); }
  l.forEach(function (t) {
    const b = UI.el('button', 'bMarke' + (t[0] === abschnitt() ? ' an' : '') + (t[0] === 'uhr' || t[0] === 'tafel' ? ' tafel' : ''), t[1]);
    b.onclick = function () {
      if (t[0] === 'uhr') { UI.fensterZu(Buch._fe.m); K.skript(function () { return UI.nahansicht('tagesuhr'); }); return; }
      if (t[0] === 'tafel') { UI.fensterZu(Buch._fe.m); K.skript(function () { return UI.nahansicht('tafel'); }); return; }
      reiter = t[0] === 'spuren' ? 'alle' : t[0]; if (modus === 'gegen') modus = null; K.Ton && K.Ton.effekt && K.Ton.effekt('papier'); alles();
    };
    M.appendChild(b);
  });
}
function quelleVon(b) { return b.quelle ? (typeof b.quelle === 'function' ? b.quelle(K.GS) : b.quelle) : ''; }
function eintragKnopf(id) {
  const b = K.BEWEISE[id];
  const e = UI.el('button', 'bEintrag ' + b.art + (id === auswahl ? ' an' : '') + (id === zweit ? ' zweit' : ''));
  e.appendChild(UI.el('span', 'bZeichen', ''));
  e.appendChild(UI.el('span', 'bTitel', K.esc(b.titel) + (K.GS.neueBeweise[id] ? '<span class="neuP">neu</span>' : '') + '<span class="art">' + ART[b.art] + (quelleVon(b) ? ' · ' + K.esc(quelleVon(b)) : '') + '</span>'));
  e.onclick = function () {
    if (modus === 'gegen') { if (id === auswahl) return; zweit = id; zeichneLinks(); gegenueber(auswahl, id); return; }
    auswahl = id; delete K.GS.neueBeweise[id]; UI.aufgabenAktualisieren(); zeichneLinks(); zeichneRechts();
    if (window.innerWidth < 760) Buch._rechts.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  return e;
}
// Wer kommt in meinen Notizen vor? Personen, deren Name in Einträgen steht oder mit denen ich gesprochen habe
function personen() {
  const l = [];
  Object.keys(K.BES).forEach(function (id) {
    const sp = K.BES[id]; if (id === 'jubei' || !sp.name || /^(kunde|torknecht|magd|passantin|moench|wache|helfer|gast|soanWeiss|beamter)$/.test(id)) return;
    const n = sp.name; const bez = K.GS.beweise.filter(function (b) { const B = K.BEWEISE[b]; if (!B) return false; return (B.titel + ' ' + quelleVon(B) + ' ' + (typeof B.text === 'string' ? B.text : '')).indexOf(n) >= 0; });
    if (bez.length || K.GS.themen[id] || (id === 'ryosai')) l.push({ id: id, name: n, bez: bez });
  });
  if (K.notizen) l.unshift({ id: 'jubei', name: 'Ich – Mizuno Jūbei', bez: [] });
  return l;
}
function zeichneLinks() {
  const L = Buch._links; L.innerHTML = '';
  const ab = abschnitt();
  if (ab === 'spuren') {
    const f = UI.el('div', 'bFilter');
    [['alle', 'Alle'], ['gesehen', 'Gesehen'], ['gehoert', 'Gehört'], ['geschlossen', 'Geschlossen']].forEach(function (t) { const b = UI.el('button', t[0] === reiter ? 'an' : '', t[1]); b.onclick = function () { reiter = t[0]; zeichneLinks(); }; f.appendChild(b); });
    L.appendChild(f);
    const liste = UI.el('div', 'bListe');
    const ids = K.GS.beweise.slice().reverse().filter(function (id) { const b = K.BEWEISE[id]; return b && (reiter === 'alle' || b.art === reiter) && (!filterFn || filterFn(id)); });
    if (!ids.length) liste.appendChild(UI.el('div', 'bLeer', 'Noch nichts eingetragen.'));
    ids.forEach(function (id) { liste.appendChild(eintragKnopf(id)); });
    L.appendChild(liste);
  } else if (ab === 'personen') {
    const liste = UI.el('div', 'bListe bPersonen'); const P = personen();
    if (!P.length) liste.appendChild(UI.el('div', 'bLeer', 'Noch niemand.'));
    P.forEach(function (p) {
      const e = UI.el('button', 'bPerson' + (p.id === person ? ' an' : ''));
      if (K.bildnisElement) e.appendChild(K.bildnisElement(p.id, null));
      e.appendChild(UI.el('span', null, K.esc(p.name) + '<span class="art">' + (p.bez.length ? p.bez.length + (p.bez.length === 1 ? ' Eintrag' : ' Einträge') : 'gesprochen') + '</span>'));
      e.onclick = function () { person = p.id; zeichneLinks(); zeichneRechts(); };
      liste.appendChild(e);
    });
    L.appendChild(liste);
  } else if (ab === 'orte') {
    const liste = UI.el('div', 'bListe bOrte');
    const gruppen = {};
    Object.keys(K.GS.gesehen).forEach(function (id) { const r = K.RAEUME[id]; if (!r) return; const v = /Kamigyō/.test(r.ortsteil || '') ? 'Kamigyō – Oberstadt' : /Kamo|Shijō/.test(r.ortsteil || '') ? 'Am Kamo' : 'Shimogyō – Unterstadt'; (gruppen[v] = gruppen[v] || []).push(r); });
    Object.keys(gruppen).forEach(function (v) { liste.appendChild(UI.el('h4', null, K.esc(v))); gruppen[v].forEach(function (r) { liste.appendChild(UI.el('div', 'bOrt', '<b>' + K.esc(r.name) + '</b><span class="art">' + K.esc(r.ortsteil || '') + '</span>')); }); });
    L.appendChild(liste);
  } else if (ab === 'fragen') {
    const liste = UI.el('div', 'bListe bFragen');
    const offen = UI.offeneAufgaben();
    liste.appendChild(UI.el('h4', null, 'Was als Nächstes ansteht'));
    if (!offen.length) liste.appendChild(UI.el('div', 'bLeer', 'Gerade nichts Dringendes.'));
    offen.forEach(function (a) {
      const f = UI.el('div', 'bFrage', K.esc(a.t)); liste.appendChild(f);
      if (!a.hilfe || modus) return;
      const S = K.GS, stufe = S.hilfe[a.id] || 0;
      for (let i = 0; i < stufe; i++) f.appendChild(UI.el('div', 'bHilfeStufe s' + (i + 1), K.esc(typeof a.hilfe[i] === 'function' ? a.hilfe[i](S) : a.hilfe[i])));
      if (stufe < a.hilfe.length) { const b = UI.el('button', 'knopf', stufe === 0 ? 'ein Schubs' : stufe === 1 ? 'deutlicher' : 'die Lösung'); b.onclick = function () { S.hilfe[a.id] = stufe + 1; S.hilfeGenutzt++; zeichneLinks(); }; f.appendChild(UI.el('br')); f.appendChild(b); }
    });
    const fragen = K.GS.beweise.filter(function (id) { const b = K.BEWEISE[id]; return b && /\?\s*$/.test(b.titel); });
    if (fragen.length) { liste.appendChild(UI.el('h4', null, 'Fragen, die ich mir notiert habe')); fragen.forEach(function (id) { liste.appendChild(eintragKnopf(id)); }); }
    L.appendChild(liste);
  } else if (ab === 'begriffe') {
    const liste = UI.el('div', 'bListe bBegriffe');
    (K.BEGRIFFE || []).forEach(function (bg) { const e = UI.el('button', 'bPerson' + (bg[0] === person ? ' an' : ''), '<span>' + K.esc(bg[0]) + '</span>'); e.onclick = function () { person = bg[0]; zeichneLinks(); zeichneRechts(); }; liste.appendChild(e); });
    L.appendChild(liste);
  } else if (ab === 'theorien') {
    const liste = UI.el('div', 'bListe bTheorien');
    const schl = K.GS.beweise.filter(function (id) { const b = K.BEWEISE[id]; return b && b.art === 'geschlossen'; }).reverse();
    liste.appendChild(UI.el('h4', null, 'Was ich daraus schließe'));
    if (!schl.length) liste.appendChild(UI.el('div', 'bLeer', 'Noch keine Schlüsse. Stelle zwei Spuren einander gegenüber.'));
    schl.forEach(function (id) { liste.appendChild(eintragKnopf(id)); });
    const irr = K.GS.irrtuemer || [];
    if (irr.length) {
      liste.appendChild(UI.el('h4', null, 'Verworfen'));
      irr.slice().reverse().forEach(function (x) { const A = K.BEWEISE[x[0]], B = K.BEWEISE[x[1]]; if (A && B) liste.appendChild(UI.el('div', 'bVerworfen', '<s>„' + K.esc(A.titel) + '“ und „' + K.esc(B.titel) + '“</s>')); });
    }
    L.appendChild(liste);
  }
}
function zeichneRechts() {
  const R = Buch._rechts; R.innerHTML = '';
  const ab = abschnitt();
  if (ab === 'begriffe') {
    const bg = (K.BEGRIFFE || []).find(function (x) { return x[0] === person; });
    if (!bg) { R.appendChild(UI.el('div', 'bLeer', 'Wörter, die in diesem Kyōto jeder kennt. Tippe links auf eines.')); return; }
    R.appendChild(UI.el('h3', null, K.esc(bg[0]))); R.appendChild(UI.el('div', 'bText', K.esc(bg[1]))); return;
  }
  if (ab === 'personen') {
    const P = personen().find(function (p) { return p.id === person; });
    if (!P) { R.appendChild(UI.el('div', 'bLeer', 'Wen ich getroffen habe und was ich über sie weiß. Tippe links auf einen Namen.')); return; }
    const kopf = UI.el('div', 'bPKopf'); if (K.bildnisElement) kopf.appendChild(K.bildnisElement(P.id, null)); kopf.appendChild(UI.el('h3', null, K.esc(P.name))); R.appendChild(kopf);
    const no = K.notizen ? K.notizen(P.id) : [];
    if (no.length) { const nb = UI.el('div', 'bEindruck'); nb.appendChild(UI.el('h4', null, P.id === 'jubei' ? 'Was ich über mich weiß' : 'Mein Eindruck')); no.forEach(function (n) { nb.appendChild(UI.el('p', n.alt ? 'alt' : '', n.alt ? '<s>' + K.esc(n.t) + '</s>' : K.esc(n.t))); }); R.appendChild(nb); }
    if (P.id !== 'jubei' && !P.bez.length && !no.length) R.appendChild(UI.el('p', 'bText', 'Gesprochen, aber noch nichts eingetragen.'));
    if (P.bez.length) R.appendChild(UI.el('h4', 'bEintraegeKopf', 'Einträge'));
    P.bez.forEach(function (id) { const e = eintragKnopf(id); e.onclick = function () { reiter = 'alle'; auswahl = id; delete K.GS.neueBeweise[id]; UI.aufgabenAktualisieren(); alles(); }; R.appendChild(e); });
    return;
  }
  if (ab === 'orte') { R.appendChild(UI.el('div', 'bLeer', 'Wo ich gewesen bin. ' + (K.F('karte') ? 'Der Stadtplan zeigt, wie die Viertel zusammenhängen.' : ''))); if (K.F('karte')) { const k = UI.el('button', 'knopf', 'Stadtplan öffnen'); k.onclick = function () { UI.fensterZu(Buch._fe.m); K.skript(function () { return UI.karte(); }); }; R.appendChild(k); } return; }
  if (modus === 'waehlen' && aufforderung) R.appendChild(UI.el('div', 'bHinweis', K.esc(aufforderung)));
  if (modus === 'gegen') R.appendChild(UI.el('div', 'bHinweis', 'Wähle links den Eintrag, den du „' + K.esc(K.BEWEISE[auswahl].titel) + '“ gegenüberstellen willst.'));
  const b = auswahl && K.BEWEISE[auswahl];
  if (!b || !K.hatB(auswahl)) {
    if (!modus) R.appendChild(UI.el('div', 'bLeer', ab === 'fragen' ? 'Offene Aufgaben und Fragen. Wer nicht weiterweiß, findet unter „Hilfe“ drei Stufen.' : 'Tippe links auf einen Eintrag. Zwei Einträge kannst du einander gegenüberstellen: Wo sie sich berühren oder widersprechen, entsteht ein Schluss oder eine neue Frage.'));
    return;
  }
  R.appendChild(UI.el('h3', null, K.esc(b.titel)));
  R.appendChild(UI.el('span', 'bArt ' + b.art, ART[b.art]));
  const sk = skizze(b, b.skW || 160, b.skH || 90); if (sk) { const rahmen = UI.el('div', 'bSkizzeRahmen'); sk.className = 'bSkizze'; rahmen.appendChild(sk); R.appendChild(rahmen); }
  R.appendChild(UI.el('div', 'bText', textVon(b)));
  if (b.quelle) R.appendChild(UI.el('div', 'bQuelle', 'Quelle: ' + K.esc(quelleVon(b))));
  const ak = UI.el('div', 'bAktion');
  if (modus === 'waehlen') {
    const v = UI.el('button', 'knopf an', 'Diesen Beleg vorlegen'); v.onclick = function () { const r = waehlenAufl; waehlenAufl = null; UI.fensterZu(Buch._fe.m); modus = null; if (r) r(auswahl); }; ak.appendChild(v);
  } else if (modus === 'gegen') {
    const a = UI.el('button', 'knopf hell', 'Abbrechen'); a.onclick = function () { modus = null; zweit = null; zeichneLinks(); zeichneRechts(); }; ak.appendChild(a);
  } else {
    const gg = UI.el('button', 'knopf', 'Gegenüberstellen …'); gg.onclick = function () { modus = 'gegen'; zweit = null; if (!SPUREN[reiter]) reiter = 'alle'; alles(); }; ak.appendChild(gg);
    if (b.nah) { const n = UI.el('button', 'knopf hell', 'Genauer ansehen'); n.onclick = function () { UI.fensterZu(Buch._fe.m); K.skript(function () { return UI.nahansicht(b.nah); }); }; ak.appendChild(n); }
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
    const irr = K.GS.irrtuemer = K.GS.irrtuemer || [];
    if (!irr.some(function (x) { return (x[0] === a && x[1] === b) || (x[0] === b && x[1] === a); })) { irr.push([a, b]); if (irr.length > 12) irr.shift(); }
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
Buch.zuruecksetzen = function () { auswahl = null; zweit = null; modus = null; reiter = 'alle'; person = null; };
})(K);
