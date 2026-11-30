/* oberflaeche.js — alles, was man liest und antippt: Gesprächsleiste mit Bildnis, Antworten, Kontextmenü, Tragetuch
   (Inventar) mit Ziehen und Tipp-Alternative, Ortsname, Hinweise, Zeigen, Aufgaben, gestufte Hilfe, Menü, Spielstände,
   Kapitelkarten, Titelbild. Die Szene darunter ist ein Pixelbild; Text bleibt scharf und auf dem iPad lesbar. */
(function (K) {
'use strict';
const UI = {}; K.UI = UI;
const $ = function (id) { return document.getElementById(id); };
function el(tag, cls, html) { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
UI.el = el;

// ------------------------------------------------------------ Layout: Szene so groß wie möglich, darunter die Leiste
let szeneW = 0, szeneH = 0;
UI.layout = function () {
  const vw = window.innerWidth, vh = window.innerHeight;
  const minLeiste = vw < 700 ? 64 : 88;
  let w = Math.min(vw, (vh - minLeiste) * 16 / 9); let h = w * 9 / 16;
  w = Math.floor(w); h = Math.floor(h);
  szeneW = w; szeneH = h;
  const r = $('szeneRahmen'); r.style.width = w + 'px'; r.style.height = h + 'px'; r.style.left = Math.floor((vw - w) / 2) + 'px';
  const leiste = $('leiste'); leiste.style.top = h + 'px'; leiste.style.height = (vh - h) + 'px';
  const fs = K.clamp(Math.round(Math.min(w / 52, (vh) / 34)), 15, 24) * (K.EINST.textgroesse || 1);
  document.documentElement.style.setProperty('--fs', fs + 'px');
  document.documentElement.style.setProperty('--szeneH', h + 'px');
  document.documentElement.style.setProperty('--leisteH', (vh - h) + 'px');
  document.documentElement.style.setProperty('--szeneW', w + 'px');
  document.body.classList.toggle('flach', (vh - h) < 104);
};
UI.szeneMass = function () { return [szeneW, szeneH]; };

// ------------------------------------------------------------ Sperren während Skripten
let gesperrt = false;
UI.sperren = function (s) { gesperrt = s; document.body.classList.toggle('gesperrt', s); };
UI.modal = function () { return !!document.querySelector('.modal.offen') || $('gespraech').classList.contains('offen'); };

// ------------------------------------------------------------ Gesprächsleiste
let sagAufloesen = null, tippVoll = null;
const NAMEN = function (wer) { if (!wer) return ''; const a = K.AKT[wer]; if (a && a.name) return a.name; const b = K.BES[wer]; return b ? b.name : wer; };
UI.sag = function (wer, text, opt) {
  return new Promise(function (res) {
    const g = $('gespraech');
    g.classList.add('offen'); g.classList.remove('wahl');
    g.classList.toggle('erzaehler', !wer);
    const bild = $('gBild'); bild.innerHTML = '';
    if (wer) { const b = K.bildnis ? K.bildnis(wer, opt.stimmung) : null; if (b) bild.appendChild(b); }
    $('gName').textContent = opt.name || NAMEN(wer);
    const t = $('gText'); t.innerHTML = ''; $('gWahl').innerHTML = '';
    const a = wer ? K.AKT[wer] : null; if (a) a.redet = true;
    K.Ton && wer && K.Ton.stimme(wer, text.length);
    // Text Zeichen für Zeichen, Antippen zeigt alles
    const voll = String(text); let n = 0; const tempo = 28 * (K.EINST.tempo || 1);
    const zeig = function (s) { t.innerHTML = K.esc(s).replace(/\*([^*]+)\*/g, '<em>$1</em>'); };
    let fertig = false, iv = null;
    const ende = function () { fertig = true; if (iv) clearInterval(iv); zeig(voll); $('gWeiter').classList.add('da'); if (a) a.redet = false; };
    if (K.schnell) ende(); else iv = setInterval(function () { n += Math.max(1, Math.round(tempo / 30)); if (n >= voll.length) ende(); else zeig(voll.substr(0, n)); }, 33);
    $('gWeiter').classList.remove('da');
    tippVoll = function () { if (!fertig) { ende(); return; } tippVoll = null; sagAufloesen = null; if (a) a.redet = false; g.classList.remove('offen'); res(); };
    sagAufloesen = tippVoll;
    if (K.schnell) setTimeout(function () { if (tippVoll) tippVoll(); }, 5);
  });
};
UI.frage = function (opts, wer) {
  return new Promise(function (res) {
    const g = $('gespraech'); g.classList.add('offen', 'wahl'); g.classList.remove('erzaehler');
    const bild = $('gBild'); bild.innerHTML = ''; const b = K.bildnis ? K.bildnis(wer || 'jubei') : null; if (b) bild.appendChild(b);
    $('gName').textContent = NAMEN(wer || 'jubei'); $('gText').innerHTML = ''; $('gWeiter').classList.remove('da');
    const w = $('gWahl'); w.innerHTML = '';
    opts.forEach(function (o, i) {
      const k = el('button', 'antwort' + (o.neu ? ' neu' : '') + (o.gelesen ? ' gelesen' : ''), K.esc(o.t));
      k.dataset.id = o.id;
      k.addEventListener('click', function (e) { e.stopPropagation(); g.classList.remove('offen', 'wahl'); w.innerHTML = ''; tippVoll = null; res(o.id); });
      w.appendChild(k);
    });
    tippVoll = null;
  });
};
function gesprTipp(e) { if (e.target.closest('.antwort')) return; if (tippVoll) tippVoll(); }

// Gespräch mit Themen: jedes Thema verschwindet nicht, wird aber als gelesen markiert
UI.themenGespraech = async function (wer, themen, abschied) {
  for (;;) {
    const S = K.GS; S.themen[wer] = S.themen[wer] || {};
    const sicht = themen.filter(function (t) { return !t.wenn || t.wenn(S); });
    if (!sicht.length) return;
    const opts = sicht.map(function (t) { return { t: t.t, id: t.id, neu: !S.themen[wer][t.id] && t.wichtig, gelesen: !!S.themen[wer][t.id] }; });
    opts.push({ t: abschied || 'Das war alles.', id: '_ende' });
    const id = await UI.frage(opts, 'jubei');
    if (id === '_ende') return;
    const th = sicht.find(function (t) { return t.id === id; });
    S.themen[wer][id] = 1;
    const r = await th.f(S);
    if (r === 'ende') return;
  }
};

// ------------------------------------------------------------ Kontextmenü
UI.menue = function (h, verben, cx, cy) {
  const m = $('kontext'); m.innerHTML = '';
  m.appendChild(el('div', 'kTitel', K.esc(K.hotspotName(h))));
  verben.forEach(function (v) {
    const b = el('button', 'kVerb', K.esc(K.VERB[v]));
    b.addEventListener('click', function (e) { e.stopPropagation(); UI.menueZu(); K.handle(h, v); });
    m.appendChild(b);
  });
  m.classList.add('offen');
  const r = m.getBoundingClientRect(), vw = window.innerWidth, vh = window.innerHeight;
  m.style.left = K.clamp(cx - r.width / 2, 6, vw - r.width - 6) + 'px';
  m.style.top = K.clamp(cy - r.height - 14, 6, vh - r.height - 6) + 'px';
};
UI.menueZu = function () { $('kontext').classList.remove('offen'); K.markiert = null; $('dingMenue').classList.remove('offen'); };

// Name beim Überfahren (nur Maus)
UI.schwebe = function (h, x, y) {
  const s = $('schwebe');
  if (!h || UI.modal() || $('kontext').classList.contains('offen')) { s.style.display = 'none'; return; }
  s.textContent = (UI.benutzeMit ? (K.DINGE[UI.benutzeMit].name + ' → ') : '') + K.hotspotName(h); s.style.display = 'block';
  s.style.left = (x + 14) + 'px'; s.style.top = (y - 10) + 'px';
};
UI.tippMarke = function (x, y) { const m = el('div', 'tippMarke'); m.style.left = x + 'px'; m.style.top = y + 'px'; document.body.appendChild(m); setTimeout(function () { m.remove(); }, 450); };

// ------------------------------------------------------------ Tragetuch (Inventar)
UI.benutzeMit = null;
UI.benutzeMitStart = function (d) { UI.benutzeMit = d; document.body.classList.add('mitModus'); $('mitHinweis').innerHTML = K.esc(K.DINGE[d].name) + ' benutzen mit … <button id="mitAbbruch">Abbrechen</button>'; $('mitHinweis').classList.add('da'); $('mitAbbruch').onclick = function (e) { e.stopPropagation(); UI.benutzeMitEnde(); }; };
UI.benutzeMitEnde = function () { UI.benutzeMit = null; document.body.classList.remove('mitModus'); $('mitHinweis').classList.remove('da'); };
UI.tuchAktualisieren = function (neu) {
  const t = $('tuchDinge'); t.innerHTML = '';
  K.GS.inv.forEach(function (d) {
    const def = K.DINGE[d]; if (!def) return;
    const k = el('button', 'ding' + (d === neu ? ' neu' : ''));
    k.dataset.ding = d; k.setAttribute('aria-label', def.name);
    const ic = K.dingIcon ? K.dingIcon(d) : null; if (ic) k.appendChild(ic);
    k.appendChild(el('span', 'dingName', K.esc(def.kurz || def.name)));
    dingZiehen(k, d);
    t.appendChild(k);
  });
  $('tuchLeer').style.display = K.GS.inv.length ? 'none' : 'block';
  setTimeout(function () { const tu = $('tuch'); document.body.classList.toggle('tuchVoll', tu.scrollWidth > tu.clientWidth + 4); if (neu) { const e = t.querySelector('.ding.neu'); if (e) e.scrollIntoView({ inline: 'nearest', block: 'nearest' }); } }, 0);
};
function dingMenue(d, k) {
  const m = $('dingMenue'); m.innerHTML = '';
  const def = K.DINGE[d];
  m.appendChild(el('div', 'kTitel', K.esc(def.name)));
  const opts = [['Ansehen', function () { K.dingAnsehen(d); }], ['Benutzen mit …', function () { UI.benutzeMitStart(d); }]];
  if (def.nah) opts.splice(1, 0, ['Genau untersuchen', function () { K.skript(function () { return UI.nahansicht(def.nah); }); }]);
  opts.forEach(function (o) { const b = el('button', 'kVerb', o[0]); b.addEventListener('click', function (e) { e.stopPropagation(); m.classList.remove('offen'); o[1](); }); m.appendChild(b); });
  m.classList.add('offen');
  const r = k.getBoundingClientRect(), mr = m.getBoundingClientRect();
  m.style.left = K.clamp(r.left + r.width / 2 - mr.width / 2, 6, window.innerWidth - mr.width - 6) + 'px';
  m.style.top = Math.max(6, r.top - mr.height - 8) + 'px';
}
function dingZiehen(k, d) {
  let start = null, geist = null, gezogen = false;
  k.addEventListener('pointerdown', function (e) {
    if (gesperrt || UI.modal()) return;
    start = [e.clientX, e.clientY]; gezogen = false; k.setPointerCapture(e.pointerId);
  });
  k.addEventListener('pointermove', function (e) {
    if (!start) return;
    if (!gezogen && Math.hypot(e.clientX - start[0], e.clientY - start[1]) > 10) {
      gezogen = true; geist = el('div', 'geist'); const ic = K.dingIcon(d); geist.appendChild(ic); document.body.appendChild(geist); UI.menueZu();
    }
    if (geist) {
      geist.style.left = e.clientX + 'px'; geist.style.top = e.clientY + 'px';
      const ziel = zielUnter(e.clientX, e.clientY, d);
      geist.dataset.ziel = ziel ? ziel.name : '';
      $('schwebe').style.display = ziel ? 'block' : 'none';
      if (ziel) { $('schwebe').textContent = K.DINGE[d].name + ' → ' + ziel.name; $('schwebe').style.left = (e.clientX + 24) + 'px'; $('schwebe').style.top = (e.clientY - 40) + 'px'; }
    }
  });
  const ende = function (e) {
    if (!start) return; start = null;
    if (!gezogen) {
      if (gesperrt || UI.modal()) return;
      if (UI.benutzeMit && UI.benutzeMit !== d) { const a = UI.benutzeMit; UI.benutzeMitEnde(); K.kombinieren(a, d); return; }
      if (UI.benutzeMit === d) { UI.benutzeMitEnde(); return; }
      dingMenue(d, k); return;
    }
    if (geist) { geist.remove(); geist = null; }
    $('schwebe').style.display = 'none';
    const ziel = zielUnter(e.clientX, e.clientY, d);
    if (!ziel) return;
    if (ziel.ding) K.kombinieren(d, ziel.ding); else K.handle(ziel.h, null, d);
  };
  k.addEventListener('pointerup', ende);
  k.addEventListener('pointercancel', function () { start = null; if (geist) { geist.remove(); geist = null; } });
}
function zielUnter(x, y, d) {
  const e = document.elementFromPoint(x, y); if (!e) return null;
  const dk = e.closest && e.closest('.ding');
  if (dk && dk.dataset.ding !== d) return { ding: dk.dataset.ding, name: K.DINGE[dk.dataset.ding].name };
  if (e.id === 'szene' || (e.closest && e.closest('#szeneRahmen'))) {
    const p = K.szenePunkt({ clientX: x, clientY: y }); const h = K.hotspotBei(p[0], p[1], 8);
    if (h && !h.ausgang) return { h: h, name: K.hotspotName(h) };
  }
  return null;
}

// ------------------------------------------------------------ Hinweise, Ortsname, Zeigen
UI.toast = function (html, art) {
  const t = el('div', 'toast ' + (art || ''), html); $('toasts').appendChild(t);
  const alle = $('toasts').children; if (alle.length > 3) alle[0].remove();
  setTimeout(function () { t.classList.add('weg'); }, 3400); setTimeout(function () { t.remove(); }, 4200);
};
UI.ortsname = function (n, teil) { const o = $('ortsname'); o.innerHTML = '<b>' + K.esc(n) + '</b>' + (teil ? '<span>' + K.esc(teil) + '</span>' : ''); o.classList.remove('da'); void o.offsetWidth; o.classList.add('da'); };
UI.zeigenMarken = function () {
  const u = $('marken'); u.innerHTML = '';
  K.hotspotsAktiv().forEach(function (h) {
    const r = K.hsRect(h); if (!r) return;
    const p = K.bildschirmPunkt(r[0] + r[2] / 2, h.figur ? r[1] + 6 : r[1] + r[3] / 2);
    const rr = $('szeneRahmen').getBoundingClientRect();
    if (p[0] < rr.left || p[0] > rr.right) return;
    const m = el('div', 'marke' + (h.ausgang ? ' ausgang' : ''), K.esc(K.hotspotName(h)));
    m.style.left = (p[0] - rr.left) + 'px'; m.style.top = (p[1] - rr.top + 12) + 'px';
    u.appendChild(m);
  });
  u.classList.add('da'); clearTimeout(UI._mt); UI._mt = setTimeout(function () { u.classList.remove('da'); }, 2600);
};

// ------------------------------------------------------------ Modale Fenster (Grundgerüst)
UI.fenster = function (cls, titel, inhalt, opt) {
  opt = opt || {};
  const m = el('div', 'modal offen ' + (cls || ''));
  const f = el('div', 'fenster');
  if (titel) { const k = el('div', 'fKopf'); k.appendChild(el('h2', null, titel)); if (!opt.ohneZu) { const z = el('button', 'fZu', '✕'); z.setAttribute('aria-label', 'Schließen'); z.onclick = function () { UI.fensterZu(m); }; k.appendChild(z); } f.appendChild(k); }
  const b = el('div', 'fInhalt'); if (typeof inhalt === 'string') b.innerHTML = inhalt; else if (inhalt) b.appendChild(inhalt);
  f.appendChild(b); m.appendChild(f);
  const offenSeit = Date.now();
  m.addEventListener('pointerup', function (e) { if (e.target === m && !opt.ohneZu && !opt.nurKnopf && Date.now() - offenSeit > 400) UI.fensterZu(m); });
  $('modals').appendChild(m);
  m._zu = opt.zu;
  return { m: m, f: f, b: b };
};
UI.fensterZu = function (m) { if (!m) return; m.classList.remove('offen'); m.remove(); if (m._zu) m._zu(); };
UI.alleFensterZu = function () { document.querySelectorAll('.modal').forEach(function (m) { m.remove(); }); };

// ------------------------------------------------------------ Aufgaben und Hilfe
K.AUFGABEN = []; // {id, akt, t, fertig(S), sichtbar(S), hilfe:[3 Stufen]}
K.aufgaben = function (l) { l.forEach(function (a) { K.AUFGABEN.push(a); }); };
function offeneAufgaben() { const S = K.GS; return K.AUFGABEN.filter(function (a) { return a.akt === S.akt && (!a.sichtbar || a.sichtbar(S)) && !a.fertig(S); }); }
UI.offeneAufgaben = offeneAufgaben;
UI.aufgabenAktualisieren = function () {
  const n = offeneAufgaben().length; const k = $('knAufgaben'); if (k) k.dataset.n = n;
  const nb = K.GS.beweise.filter(function (b) { return K.GS.neueBeweise[b]; }).length; const kb = $('knBuch'); if (kb) kb.dataset.n = nb || '';
  const kk = $('knKarte'); if (kk) kk.style.display = K.F('karte') ? '' : 'none';
};
UI.aufgabenZeigen = function () {
  const S = K.GS, d = el('div', 'aufgaben');
  const akte = {}; K.AUFGABEN.forEach(function (a) { if (a.akt > S.akt) return; if (a.sichtbar && !a.sichtbar(S) && !a.fertig(S)) return; (akte[a.akt] = akte[a.akt] || []).push(a); });
  Object.keys(akte).sort(function (a, b) { return b - a; }).forEach(function (n) {
    d.appendChild(el('h3', null, K.AKTE[n] ? K.AKTE[n].titel : 'Akt ' + n));
    const ul = el('ul');
    akte[n].forEach(function (a) { const li = el('li', a.fertig(S) ? 'erledigt' : '', K.esc(a.t)); ul.appendChild(li); });
    d.appendChild(ul);
  });
  const nf = (K.NEBENFAELLE || []).filter(function (x) { return x.sichtbar(S); });
  if (nf.length) { d.appendChild(el('h3', null, 'Nebenfälle im Viertel')); const ul = el('ul'); nf.forEach(function (x) { ul.appendChild(el('li', x.fertig(S) ? 'erledigt' : '', K.esc(x.t))); }); d.appendChild(ul); }
  UI.fenster('fAufgaben', 'Aufgaben', d);
};
UI.hilfeZeigen = function () {
  const S = K.GS, d = el('div', 'hilfe');
  const offen = offeneAufgaben().filter(function (a) { return a.hilfe; });
  if (!offen.length) { d.innerHTML = '<p>Gerade steht nichts an, wobei ich dir helfen müsste. Schau ins Beweisbuch oder geh weiter.</p>'; UI.fenster('fHilfe', 'Hilfe', d); return; }
  d.appendChild(el('p', 'klein', 'Jede Aufgabe hat drei Stufen: ein Schubs, ein deutlicher Hinweis, zuletzt die Lösung.'));
  offen.forEach(function (a) {
    const box = el('div', 'hBox'); box.appendChild(el('h3', null, K.esc(a.t)));
    const stufe = S.hilfe[a.id] || 0;
    for (let i = 0; i < stufe; i++) box.appendChild(el('p', 'hStufe s' + (i + 1), K.esc(typeof a.hilfe[i] === 'function' ? a.hilfe[i](S) : a.hilfe[i])));
    if (stufe < a.hilfe.length) {
      const b = el('button', 'knopf', stufe === 0 ? 'Schubs' : stufe === 1 ? 'Deutlicher' : 'Lösung zeigen');
      b.onclick = function () { S.hilfe[a.id] = stufe + 1; S.hilfeGenutzt++; UI.fensterZu(b.closest('.modal')); UI.hilfeZeigen(); };
      box.appendChild(b);
    }
    d.appendChild(box);
  });
  UI.fenster('fHilfe', 'Hilfe', d);
};

// ------------------------------------------------------------ Menü, Spielstände, Einstellungen
function zeitText(ms) { const m = Math.floor(ms / 60000); return Math.floor(m / 60) + ' Std. ' + (m % 60) + ' Min.'; }
UI.zeitText = zeitText;
function platzZeile(n, modus, nachher) {
  const info = K.speicherInfo(n);
  const z = el('div', 'platz');
  const name = n === 'auto' ? 'Automatisch' : 'Platz ' + n;
  z.innerHTML = '<div><b>' + name + '</b><br><span class="klein">' + (info ? (K.AKTE[info.akt] ? K.esc(K.AKTE[info.akt].titel) : 'Akt ' + info.akt) + ' · ' + K.esc(info.raum) + '<br>' + zeitText(info.spielMs) + ' · ' + new Date(info.zeit).toLocaleString('de-DE', { dateStyle: 'short', timeStyle: 'short' }) : 'leer') + '</span></div>';
  if (modus === 'sichern' && n !== 'auto') { const b = el('button', 'knopf', info ? 'Überschreiben' : 'Sichern'); b.onclick = function () { K.sichern(n); UI.toast('Gesichert auf Platz ' + n + '.'); nachher(); }; z.appendChild(b); }
  if (modus === 'laden' && info) { const b = el('button', 'knopf', 'Laden'); b.onclick = async function () { UI.alleFensterZu(); $('titel').classList.remove('offen'); K.Ton && K.Ton.start(); await K.laden(n); UI.toast('Spielstand geladen.'); }; z.appendChild(b); }
  return z;
}
UI.spielstaende = function (modus) {
  const d = el('div', 'plaetze');
  const neu = function () { UI.fensterZu(d.closest('.modal')); UI.spielstaende(modus); };
  ['auto', 1, 2, 3].forEach(function (n) { if (modus === 'sichern' && n === 'auto') return; d.appendChild(platzZeile(n, modus, neu)); });
  UI.fenster('fPlaetze', modus === 'sichern' ? 'Spiel sichern' : 'Spiel laden', d);
};
UI.menueZeigen = function () {
  const d = el('div', 'menueListe');
  const knopf = function (t, f) { const b = el('button', 'knopf breit', t); b.onclick = f; d.appendChild(b); };
  knopf('Spiel sichern', function () { UI.spielstaende('sichern'); });
  knopf('Spiel laden', function () { UI.spielstaende('laden'); });
  d.appendChild(einstellungen());
  knopf(document.fullscreenElement ? 'Vollbild beenden' : 'Vollbild', function () { try { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen(); } catch (e) { /* nicht verfügbar */ } UI.alleFensterZu(); });
  knopf('Spielanleitung', function () { UI.anleitung(); });
  knopf('Zum Titelbild', function () { K.autoSichern(); UI.alleFensterZu(); UI.titel(); });
  d.appendChild(el('p', 'klein', 'Spielzeit: ' + zeitText(K.GS.spielMs) + ' · Hilfen genutzt: ' + K.GS.hilfeGenutzt + ' · Fassung ' + K.VERSION));
  UI.fenster('fMenue', 'Menü', d);
};
function einstellungen() {
  const d = el('div', 'einst');
  const zeile = function (t, werte, akt, f) {
    const z = el('div', 'eZeile'); z.appendChild(el('span', null, t));
    const g = el('div', 'eWahl');
    werte.forEach(function (w) { const b = el('button', 'knopf klein' + (w[1] === akt() ? ' an' : ''), w[0]); b.onclick = function () { f(w[1]); K.einstSichern(); g.querySelectorAll('button').forEach(function (x) { x.classList.remove('an'); }); b.classList.add('an'); }; g.appendChild(b); });
    z.appendChild(g); d.appendChild(z);
  };
  zeile('Textgröße', [['normal', 1], ['groß', 1.18], ['sehr groß', 1.36]], function () { return K.EINST.textgroesse; }, function (v) { K.EINST.textgroesse = v; UI.layout(); });
  zeile('Texttempo', [['ruhig', 0.6], ['normal', 1], ['sofort', 9]], function () { return K.EINST.tempo; }, function (v) { K.EINST.tempo = v; });
  zeile('Musik', [['aus', 0], ['leise', 0.35], ['normal', 0.6]], function () { return K.EINST.musik; }, function (v) { K.EINST.musik = v; K.Ton && K.Ton.lautstaerke(); });
  zeile('Geräusche', [['aus', 0], ['leise', 0.45], ['normal', 0.8]], function () { return K.EINST.ton; }, function (v) { K.EINST.ton = v; K.Ton && K.Ton.lautstaerke(); });
  zeile('Kampfszenen', [['ansehen', false], ['immer überspringen', true]], function () { return K.EINST.kampfAuto; }, function (v) { K.EINST.kampfAuto = v; });
  zeile('Blut und Härte', [['an', true], ['aus', false]], function () { return K.EINST.blut !== false; }, function (v) { K.EINST.blut = v; });
  return d;
}
UI.anleitung = function () {
  UI.fenster('fAnleitung', 'Spielanleitung', K.ANLEITUNG_HTML || '');
};

// ------------------------------------------------------------ Kapitelkarte (Akt-Titel)
UI.aktKarte = function (n) {
  return new Promise(function (res) {
    const a = K.AKTE[n]; const m = el('div', 'modal offen aktKarte');
    const cv = K.aktBild ? K.aktBild(n) : null;
    const box = el('div', 'akBox');
    if (cv) box.appendChild(cv);
    box.appendChild(el('div', 'akNr', 'Akt ' + ['', 'I', 'II', 'III', 'IV', 'V'][n]));
    box.appendChild(el('div', 'akTitel', K.esc(a.titel)));
    if (a.zeile) box.appendChild(el('div', 'akZeile', K.esc(a.zeile)));
    box.appendChild(el('div', 'akWeiter', 'Antippen zum Weiterspielen'));
    m.appendChild(box); $('modals').appendChild(m);
    K.Ton && K.Ton.effekt('gong');
    const zu = function () { m.remove(); res(); };
    if (K.schnell) setTimeout(zu, 5); else setTimeout(function () { m.addEventListener('pointerup', zu); }, 600);
  });
};

// ------------------------------------------------------------ Titelbild
UI.titel = function () {
  const t = $('titel'); t.classList.add('offen');
  const bild = $('titelBild'); bild.innerHTML = ''; if (K.titelBild) bild.appendChild(K.titelBild());
  const k = $('titelKnoepfe'); k.innerHTML = '';
  const knopf = function (txt, f, cls) { const b = el('button', 'knopf breit ' + (cls || ''), txt); b.onclick = f; k.appendChild(b); return b; };
  const auto = K.speicherInfo('auto');
  if (auto) knopf('Fortsetzen', async function () { t.classList.remove('offen'); K.Ton && K.Ton.start(); await K.laden('auto'); }, 'haupt');
  knopf('Neues Spiel', function () { t.classList.remove('offen'); K.Ton && K.Ton.start(); K.neuesSpielStarten(); }, auto ? '' : 'haupt');
  knopf('Spiel laden', function () { UI.spielstaende('laden'); });
  knopf('Spielanleitung', function () { UI.anleitung(); });
  $('titelFassung').textContent = 'Fassung ' + K.VERSION;
};

// ------------------------------------------------------------ Knöpfe der Leiste
UI.init = function () {
  UI.layout();
  window.addEventListener('resize', UI.layout);
  $('gespraech').addEventListener('pointerup', gesprTipp);
  $('tuchL').onclick = function () { $('tuch').scrollBy({ left: -240, behavior: 'smooth' }); };
  $('tuchR').onclick = function () { $('tuch').scrollBy({ left: 240, behavior: 'smooth' }); };
  window.addEventListener('resize', function () { UI.tuchAktualisieren(); });
  $('knBuch').onclick = function () { if (!gesperrt) K.Buch.oeffnen(); };
  $('knAufgaben').onclick = function () { if (!gesperrt) UI.aufgabenZeigen(); };
  $('knHilfe').onclick = function () { if (!gesperrt) UI.hilfeZeigen(); };
  $('knZeigen').onclick = function () { if (!gesperrt && !UI.modal()) K.zeigen(); };
  $('knKarte').onclick = function () { if (!gesperrt && !UI.modal()) K.skript(function () { return UI.karte(); }); };
  $('knMenue').onclick = function () { if (!UI.modal() || !gesperrt) UI.menueZeigen(); };
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { const m = document.querySelector('.modal.offen:last-child'); if (m && !m.classList.contains('aktKarte')) UI.fensterZu(m); UI.menueZu(); UI.benutzeMitEnde(); }
    if (e.key === ' ' || e.key === 'Enter') { if (tippVoll) { e.preventDefault(); tippVoll(); } }
    if (e.key === 'Tab' && !UI.modal()) { e.preventDefault(); K.zeigen(); }
  });
  document.addEventListener('pointerdown', function (e) { if (!e.target.closest('#kontext') && !e.target.closest('#dingMenue') && !e.target.closest('.ding')) { $('kontext').classList.remove('offen'); $('dingMenue').classList.remove('offen'); if (e.target.id !== 'szene') K.markiert = null; } });
  UI.tuchAktualisieren(); UI.aufgabenAktualisieren();
};
// Zurufe: kleine Sprechblase über einer Figur, blockiert nichts (z. B. Sōan diktiert weiter, während man spielt)
const barks = [];
UI.bark = function (wer, text, ms) {
  const e = el('div', 'bark', K.esc(text)); $('szeneRahmen').appendChild(e);
  barks.push({ e: e, wer: wer, bis: Date.now() + (ms || 3800) });
};
UI.takt = function () {
  const r = $('szeneRahmen').getBoundingClientRect();
  for (let i = barks.length - 1; i >= 0; i--) {
    const b = barks[i], a = K.AKT[b.wer];
    if (Date.now() > b.bis || !a || UI.modal()) { b.e.remove(); barks.splice(i, 1); continue; }
    const p = K.bildschirmPunkt(a.x, a.y - 62 * (a.sp.gross || 1));
    b.e.style.left = K.clamp(p[0] - r.left, 80, r.width - 80) + 'px'; b.e.style.top = Math.max(4, p[1] - r.top - b.e.offsetHeight) + 'px';
  }
};
})(K);
