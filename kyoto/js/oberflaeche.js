/* oberflaeche.js — alles, was man liest und antippt: Gesprächsleiste mit Bildnis, Antworten, Kontextmenü, Tragetuch
   (Inventar) mit Ziehen und Tipp-Alternative, Ortsname, Hinweise, Zeigen, Aufgaben, gestufte Hilfe, Menü, Spielstände,
   Kapitelkarten, Titelbild. Die Szene darunter ist ein Pixelbild; Text bleibt scharf und auf dem iPad lesbar. */
(function (K) {
'use strict';
const UI = {}; K.UI = UI;
const $ = function (id) { return document.getElementById(id); };
function el(tag, cls, html) { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
UI.el = el;

// ------------------------------------------------------------ Layout: die Szene ist ein gerahmtes Bild, so groß wie möglich
let szeneW = 0, szeneH = 0;
UI.layout = function () {
  const vw = window.innerWidth, vh = window.innerHeight, R = document.documentElement.style;
  let w = Math.floor(Math.min(vw, vh * 16 / 9)), h = Math.floor(w * 9 / 16);
  szeneW = w; szeneH = h;
  const sx = Math.floor((vw - w) / 2), unten = vh - h;
  // Ist unten viel Platz (Tablet hochkant), sitzt die Szene oben und das Gespräch darunter; sonst mittig
  const viel = unten > 240, sy = viel ? Math.max(0, Math.floor(unten * 0.18)) : Math.floor(unten / 2);
  const klein = vh <= 500;
  const fs = K.clamp(Math.round(Math.min(w / 56, vh / 31)), 14, 22) * (K.EINST.textgroesse || 1);
  R.setProperty('--fs', fs + 'px'); R.setProperty('--sx', sx + 'px'); R.setProperty('--sy', sy + 'px');
  R.setProperty('--szeneW', w + 'px'); R.setProperty('--szeneH', h + 'px');
  // Gesprächshöhe fest begrenzt: auf Telefonen höchstens 22 % der Bildschirmhöhe, sonst etwa ein Viertel der Szene
  // Gespräch: höchstens ein Fünftel der Bildschirmhöhe, Antwortlisten höchstens ein Viertel – längerer Inhalt rollt innen
  const gH = Math.max(Math.round(fs * 4.3), Math.round(vh * 0.2));
  R.setProperty('--gH', gH + 'px'); R.setProperty('--gHw', Math.max(gH, Math.round(vh * 0.25)) + 'px');
  const gUnten = viel ? Math.max(10, vh - (sy + h) - gH - 30) : Math.max(8, vh - (sy + h) + 10);
  R.setProperty('--gUnten', gUnten + 'px');
  R.setProperty('--hud', (klein ? 44 : K.clamp(Math.round(fs * 2.4), 44, 52)) + 'px');
  document.body.classList.toggle('klein', klein);
  document.body.classList.toggle('voll', sx < 2 && sy < 2);
};
UI.szeneMass = function () { return [szeneW, szeneH]; };

// ------------------------------------------------------------ Sperren während Skripten
let gesperrt = false;
UI.sperren = function (s) { gesperrt = s; document.body.classList.toggle('gesperrt', s); };
UI.modal = function () { return !!document.querySelector('.modal.offen') || $('gespraech').classList.contains('offen'); };

// ------------------------------------------------------------ Gespräch: feste Höhe, scrollt innen, Protokoll
let sagAufloesen = null, tippVoll = null;
const NAMEN = function (wer) { if (!wer) return ''; const a = K.AKT[wer]; if (a && a.name) return a.name; const b = K.BES[wer]; return b ? b.name : wer; };
const WICHTIG = { soan: 1, soanWeiss: 1, nui: 1, ofumi: 1, chiyo: 1, genshichi: 1, kihei: 1, kanbei: 1, gonroku: 1, masuya: 1, fuyuno: 1 };
UI.LOG = [];
function logEintrag(e) { UI.LOG.push(e); if (UI.LOG.length > 400) UI.LOG.shift(); }
let folgt = true; // automatisch nach unten scrollen, solange der Spieler nicht selbst hochgescrollt hat
function mehrPruefen() {
  const r = $('gRechts'), g = $('gespraech');
  const unten = r.scrollHeight - r.scrollTop - r.clientHeight < 4;
  g.classList.toggle('mehr', !unten && r.scrollHeight > r.clientHeight + 4);
  g.classList.toggle('hoch', r.scrollTop > 3);
  return unten;
}
function nachUnten() { const r = $('gRechts'); if (folgt) r.scrollTop = r.scrollHeight; mehrPruefen(); }
function bildnisSetzen(wer, stimmung) {
  const bild = $('gBild'); bild.innerHTML = '';
  if (!wer) return;
  if (K.bildnisElement && K.BES[wer]) bild.appendChild(K.bildnisElement(wer, stimmung));
  else { const b = K.bildnis ? K.bildnis(wer, stimmung) : null; if (b) { const d = el('div', 'bildnis'); d.appendChild(b); bild.appendChild(d); } }
}
UI.sag = function (wer, text, opt) {
  opt = opt || {};
  return new Promise(function (res) {
    const g = $('gespraech');
    g.classList.add('offen'); g.classList.remove('wahl', 'mehr');
    g.classList.toggle('erzaehler', !wer);
    g.classList.toggle('wichtig', !!WICHTIG[wer]);
    bildnisSetzen(wer, opt.stimmung);
    const name = opt.name || NAMEN(wer);
    $('gName').textContent = name;
    const t = $('gText'); t.innerHTML = ''; $('gWahl').innerHTML = ''; $('gEnde').innerHTML = '';
    $('gRechts').scrollTop = 0; folgt = true;
    const a = wer ? K.AKT[wer] : null; if (a) a.redet = true;
    K.Ton && wer && K.Ton.stimme(wer, text.length);
    logEintrag({ wer: wer, stimmung: opt.stimmung, name: name, text: String(text) });
    // Text Zeichen für Zeichen, Antippen zeigt alles
    const voll = String(text); let n = 0; const tempo = 28 * (K.EINST.tempo || 1);
    const zeig = function (s) { t.innerHTML = K.esc(s).replace(/\*([^*]+)\*/g, '<em>$1</em>'); nachUnten(); };
    let fertig = false, iv = null;
    const ende = function () { fertig = true; if (iv) clearInterval(iv); zeig(voll); $('gWeiter').classList.add('da'); if (a) a.redet = false; };
    if (K.schnell) ende(); else iv = setInterval(function () { n += Math.max(1, Math.round(tempo / 30)); if (n >= voll.length) ende(); else zeig(voll.substr(0, n)); }, 33);
    $('gWeiter').classList.remove('da');
    tippVoll = function () {
      if (!fertig) { ende(); return; }
      // Ist noch Text unter dem Rand verborgen, rollt der erste Tipp ihn ins Bild
      const r = $('gRechts'); if (!K.schnell && !mehrPruefen()) { folgt = true; r.scrollTo({ top: r.scrollHeight, behavior: 'smooth' }); setTimeout(mehrPruefen, 260); return; }
      tippVoll = null; sagAufloesen = null; if (a) a.redet = false; g.classList.remove('offen'); UI.gesprZu = performance.now(); res();
    };
    sagAufloesen = tippVoll;
    if (K.schnell) setTimeout(function () { if (tippVoll) tippVoll(); }, 5);
  });
};
UI.frage = function (opts, wer) {
  return new Promise(function (res) {
    const g = $('gespraech'); g.classList.add('offen', 'wahl'); g.classList.remove('erzaehler', 'mehr', 'wichtig');
    bildnisSetzen(wer || 'jubei', 'denken');
    $('gName').textContent = NAMEN(wer || 'jubei'); $('gText').innerHTML = ''; $('gWeiter').classList.remove('da');
    const w = $('gWahl'), we = $('gEnde'); w.innerHTML = ''; we.innerHTML = ''; $('gRechts').scrollTop = 0; folgt = false;
    opts.forEach(function (o) {
      const k = el('button', 'antwort' + (o.neu ? ' neu' : '') + (o.gelesen ? ' gelesen' : ''), K.esc(o.t));
      k.dataset.id = o.id;
      k.addEventListener('click', function (e) { e.stopPropagation(); if (zugBewegt) { zugBewegt = false; return; } g.classList.remove('offen', 'wahl'); w.innerHTML = ''; we.innerHTML = ''; tippVoll = null; UI.gesprZu = performance.now(); logEintrag({ wahl: true, wer: wer || 'jubei', name: NAMEN(wer || 'jubei'), text: o.t }); res(o.id); });
      (o.id === '_ende' ? we : w).appendChild(k);
    });
    tippVoll = null;
    setTimeout(mehrPruefen, 0);
  });
};
// Wischen im Text scrollt, ohne weiterzuschalten
let zugStart = null, zugBewegt = false;
function gesprRunter(e) { zugStart = [e.clientX, e.clientY]; zugBewegt = false; }
function gesprZug(e) { if (zugStart && (e.pointerType !== 'mouse' || e.buttons) && Math.hypot(e.clientX - zugStart[0], e.clientY - zugStart[1]) > 8) zugBewegt = true; }
function gesprTipp(e) { const bew = zugBewegt; zugStart = null; if (e.target.closest('.antwort') || e.target.closest('#gLog') || e.target.closest('#gEnde')) return; zugBewegt = false; if (bew) return; if (tippVoll) tippVoll(); }
UI.protokoll = function () {
  const d = el('div', 'protokollListe');
  if (!UI.LOG.length) d.appendChild(el('p', 'klein', 'Noch kein Gespräch.'));
  UI.LOG.forEach(function (e) {
    const z = el('div', 'pZeile' + (!e.wer ? ' erz' : '') + (e.wahl ? ' wahl' : ''));
    if (e.wer) { const b = K.bildnisElement && K.BES[e.wer] ? K.bildnisElement(e.wer, e.stimmung) : el('div', 'bildnis'); z.appendChild(b); }
    z.appendChild(el('div', null, (e.wer ? '<b>' + K.esc(e.name) + (e.wahl ? ' · gefragt' : '') + '</b>' : '') + K.esc(e.text).replace(/\*([^*]+)\*/g, '<em>$1</em>')));
    d.appendChild(z);
  });
  const f = UI.fenster('protokoll oben', 'Gesprächsverlauf', d);
  setTimeout(function () { f.b.scrollTop = f.b.scrollHeight; }, 0);
};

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
    const b = el('button', 'kVerb', K.esc(K.VERB[v])); b.dataset.v = v;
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
  const sw = s.offsetWidth; s.style.left = K.clamp(x + 18, 4, window.innerWidth - sw - 4) + 'px'; s.style.top = (y + 16) + 'px';
};
UI.tippMarke = function (x, y) { const m = el('div', 'tippMarke'); m.style.left = x + 'px'; m.style.top = y + 'px'; document.body.appendChild(m); setTimeout(function () { m.remove(); }, 450); };

// ------------------------------------------------------------ Tragetuch (Inventar): Indigotuch, das sich aufschlägt
UI.benutzeMit = null;
UI.tuch = function (auf) {
  const offen = auf == null ? !document.body.classList.contains('tuchOffen') : !!auf;
  document.body.classList.toggle('tuchOffen', offen);
  if (offen) K.Ton && K.Ton.effekt && K.Ton.effekt('papier');
  if (offen) setTimeout(function () { const tu = $('tuch'); document.body.classList.toggle('tuchVoll', tu.scrollWidth > tu.clientWidth + 4); }, 340);
};
UI.benutzeMitStart = function (d) { UI.benutzeMit = d; UI.tuch(false); document.body.classList.add('mitModus'); const k = document.querySelector('.ding[data-ding="' + d + '"]'); if (k) k.classList.add('mit'); $('mitHinweis').innerHTML = '<span>' + K.esc(K.DINGE[d].name) + ' benutzen mit …</span><button id="mitAbbruch">Abbrechen</button>'; $('mitHinweis').classList.add('da'); $('mitAbbruch').onclick = function (e) { e.stopPropagation(); UI.benutzeMitEnde(); }; };
UI.benutzeMitEnde = function () { UI.benutzeMit = null; document.body.classList.remove('mitModus'); document.querySelectorAll('.ding.mit').forEach(function (x) { x.classList.remove('mit'); }); $('mitHinweis').classList.remove('da'); };
let tuchZuT = null;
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
  const kt = $('knTuch'); if (kt) kt.dataset.n = '';
  // Neues Ding: das Tuch schlägt sich kurz auf und zeigt es
  if (neu && !document.body.classList.contains('tuchOffen') && !K.schnell) { UI.tuch(true); clearTimeout(tuchZuT); tuchZuT = setTimeout(function () { if (!UI.benutzeMit) UI.tuch(false); }, 2400); }
  setTimeout(function () { const tu = $('tuch'); document.body.classList.toggle('tuchVoll', tu.scrollWidth > tu.clientWidth + 4); if (neu) { const e = t.querySelector('.ding.neu'); if (e) e.scrollIntoView({ inline: 'nearest', block: 'nearest' }); } }, 0);
};
// Ding ansehen: groß auf Stoff, kurzer Text, Handlungen
function dingMenue(d, k) {
  clearTimeout(tuchZuT);
  const m = $('dingMenue'); m.innerHTML = '';
  const def = K.DINGE[d];
  document.querySelectorAll('.ding.gewaehlt').forEach(function (x) { x.classList.remove('gewaehlt'); }); k.classList.add('gewaehlt');
  const karte = el('div', 'iKarte');
  const bild = el('div', 'iBild'); const ic = K.dingIcon ? K.dingIcon(d) : null; if (ic) bild.appendChild(ic); karte.appendChild(bild);
  karte.appendChild(el('div', 'iName', K.esc(def.name)));
  karte.appendChild(el('div', 'iText', K.esc(def.text || '')));
  const kn = el('div', 'iKnoepfe');
  const zu = function () { m.classList.remove('offen'); k.classList.remove('gewaehlt'); };
  const opts = [['Ansehen', 'schau', function () { K.dingAnsehen(d); }], ['Benutzen mit …', 'mit', function () { UI.benutzeMitStart(d); }]];
  if (def.nah) opts.splice(1, 0, ['Genau untersuchen', 'nah', function () { K.skript(function () { return UI.nahansicht(def.nah); }); }]);
  opts.forEach(function (o) { const b = el('button', 'kVerb', o[0]); b.dataset.v = o[1]; b.addEventListener('click', function (e) { e.stopPropagation(); zu(); o[2](); }); kn.appendChild(b); });
  const z = el('button', 'kVerb zurueck', 'Zurück'); z.addEventListener('click', function (e) { e.stopPropagation(); zu(); }); kn.appendChild(z);
  karte.appendChild(kn);
  m.appendChild(karte);
  m.onpointerup = function (e) { if (e.target === m) zu(); };
  m.style.left = ''; m.style.top = '';
  m.classList.add('offen');
  K.Ton && K.Ton.effekt && K.Ton.effekt('papier');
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
const TAGESZEIT = { morgen: 'Morgen', abend: 'Abend', nacht: 'Nacht', regen: 'Regen', tag: 'Tag' };
const ortGesehen = {};
UI.ortsname = function (n, teil) {
  const r = K.raumAktuell && K.raumAktuell();
  const innen = r && (r.ton === 'innen' || r.ton === 'masuya') && !r.breite;
  const viertel = teil ? teil.split(',').pop().replace(/–.*$/, '').trim() : '';
  const zeit = innen ? '' : TAGESZEIT[(r && r.licht) || 'tag'];
  const o = $('ortsname'); o.innerHTML = '<b>' + K.esc(n) + '</b>' + (viertel || zeit ? '<span>' + K.esc([viertel, zeit].filter(Boolean).join(' · ')) + '</span>' : '');
  const schl = (r ? r.id : n) + '/' + (K.GS ? K.GS.akt : 0);
  o.classList.toggle('gross', !ortGesehen[schl]); ortGesehen[schl] = 1;
  o.classList.remove('da'); void o.offsetWidth; o.classList.add('da');
  // einmalig: wie man ohne Knopfleiste zurechtkommt
  let gezeigt = false; try { gezeigt = !!localStorage.getItem('kyoto.hinweisReiter'); } catch (e) { gezeigt = true; }
  if (!gezeigt && !K.schnell && !UI._hinweis) { UI._hinweis = true; try { localStorage.setItem('kyoto.hinweisReiter', '1'); } catch (e) { /* egal */ } const touch = matchMedia('(pointer: coarse)').matches;
    setTimeout(function () { UI.toast(touch ? 'Lange auf die Szene drücken zeigt alle Stellen. Die Lasche oben rechts hält das Spiel an.' : 'Tab zeigt alle Stellen, Esc hält das Spiel an. N Notizbuch · I Tragetuch · L Gesprächsverlauf.'); }, 3600); }
};
// Neue Spur: ein kurzer Pinselstrich mit Namen, kein Fenster
UI.spur = function (titel, art) {
  const s = $('spur'); s.innerHTML = '<span class="sK">' + (art === 'geschlossen' ? 'Neuer Schluss' : 'Neue Spur') + '</span><span class="sT">' + K.esc(titel) + '</span>';
  s.classList.remove('da'); void s.offsetWidth; s.classList.add('da');
};
// Übergang zwischen Orten: Tusche breitet sich aus (zu) und weicht (auf)
UI.tusche = function (zu) {
  const u = $('uebergang');
  return new Promise(function (res) {
    if (K.schnell) { u.className = ''; res(); return; }
    u.className = ''; void u.offsetWidth; u.className = zu ? 'zu' : 'auf';
    setTimeout(function () { if (!zu) u.className = ''; res(); }, zu ? 300 : 420);
  });
};
// Kino: Balken oben und unten, leichte Annäherung – nur für Schlüsselmomente
UI.kino = function (an) { document.body.classList.toggle('kino', !!an); };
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
UI.alleFensterZu = function () { document.querySelectorAll('.modal').forEach(function (m) { m.remove(); }); K.pause = false; };

// ------------------------------------------------------------ Aufgaben und Hilfe
K.AUFGABEN = []; // {id, akt, t, fertig(S), sichtbar(S), hilfe:[3 Stufen]}
K.aufgaben = function (l) { l.forEach(function (a) { K.AUFGABEN.push(a); }); };
function offeneAufgaben() { const S = K.GS; return K.AUFGABEN.filter(function (a) { return a.akt === S.akt && (!a.sichtbar || a.sichtbar(S)) && !a.fertig(S); }); }
UI.offeneAufgaben = offeneAufgaben;
UI.aufgabenAktualisieren = function () {
  const nb = K.GS.beweise.filter(function (b) { return K.GS.neueBeweise[b]; }).length; const kb = $('knBuch'); if (kb) kb.dataset.n = nb || '';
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
  if (!offen.length) { d.innerHTML = '<p>Gerade steht nichts an, wobei ich dir helfen müsste. Schau ins Notizbuch oder geh weiter.</p>'; UI.fenster('fHilfe', 'Hilfe', d); return; }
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
// Innehalten: die Szene bleibt dahinter schwach sichtbar
UI.menueZeigen = function () {
  if (document.querySelector('.modal.pause')) return;
  K.pause = true;
  const d = el('div', 'pListe');
  let fe = null;
  const eintrag = function (t, f, leise) { const b = el('button', 'pEintrag' + (leise ? ' leise' : ''), t); b.onclick = f; d.appendChild(b); return b; };
  const zuUnd = function (f) { return function () { UI.fensterZu(fe.m); f(); }; };
  const trenner = function () { d.appendChild(el('div', 'pTrenner')); };
  eintrag('Weiterspielen', function () { UI.fensterZu(fe.m); });
  eintrag('Notizbuch', zuUnd(function () { K.Buch.oeffnen(); }));
  eintrag('Tragetuch', zuUnd(function () { UI.tuch(true); }));
  if (K.F('karte')) eintrag('Stadtplan', zuUnd(function () { K.skript(function () { return UI.karte(); }); }));
  eintrag('Stellen zeigen', zuUnd(function () { setTimeout(function () { K.zeigen(); }, 120); }));
  eintrag('Hilfe', function () { UI.hilfeZeigen(); });
  trenner();
  eintrag('Spiel sichern', function () { UI.spielstaende('sichern'); }, true);
  eintrag('Spiel laden', function () { UI.spielstaende('laden'); }, true);
  eintrag('Einstellungen', function () { UI.einstellungenZeigen(); }, true);
  eintrag('Gesprächsverlauf', function () { UI.protokoll(); }, true);
  eintrag('Spielanleitung', function () { UI.anleitung(); }, true);
  eintrag(document.fullscreenElement ? 'Vollbild beenden' : 'Vollbild', function () { try { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen(); } catch (e) { /* nicht verfügbar */ } UI.alleFensterZu(); K.pause = false; }, true);
  eintrag('Hauptmenü', function () { K.autoSichern(); UI.alleFensterZu(); K.pause = false; UI.titel(); }, true);
  const fuss = el('p', 'klein pFuss', 'Spielzeit ' + zeitText(K.GS.spielMs) + ' · Hilfen ' + K.GS.hilfeGenutzt + ' · Fassung ' + K.VERSION);
  const box = el('div'); box.appendChild(d); box.appendChild(fuss);
  fe = UI.fenster('pause', 'Innehalten', box, { zu: function () { K.pause = false; } });
};
UI.einstellungenZeigen = function () { UI.fenster('fEinst', 'Einstellungen', einstellungen()); };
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
  zeile('Kämpfe', [['selbst kämpfen', 'kaempfen'], ['als Film', 'film'], ['überspringen', 'aus']], function () { return K.Kampf.modus(); }, function (v) { K.EINST.kampfModus = v; K.EINST.kampfAuto = v === 'aus'; });
  zeile('Schwierigkeit', [['leicht', 'leicht'], ['normal', 'normal'], ['schwer', 'schwer']], function () { return K.EINST.kampfStufe || 'normal'; }, function (v) { K.EINST.kampfStufe = v; });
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
    if (K.AKT_ZEICHEN) box.appendChild(el('div', 'akKanji', K.AKT_ZEICHEN[n]));
    box.appendChild(el('div', 'akNr', 'Akt ' + ['', 'I', 'II', 'III', 'IV', 'V'][n]));
    box.appendChild(el('div', 'akTitel', K.esc(a.titel)));
    if (a.zeile) box.appendChild(el('div', 'akZeile', K.esc(a.zeile)));
    if (K.AKT_HAIKU && K.AKT_HAIKU[n]) box.appendChild(el('div', 'akHaiku', K.esc(K.AKT_HAIKU[n]).replace(/\n/g, '<br>')));
    box.appendChild(el('div', 'akWeiter', 'Antippen zum Weiterspielen'));
    m.appendChild(box); $('modals').appendChild(m);
    K.Ton && K.Ton.effekt('hyoshigi');
    const zu = function () { m.remove(); res(); };
    if (K.schnell) setTimeout(zu, 5); else setTimeout(function () { m.addEventListener('pointerup', zu); }, 600);
  });
};

// ------------------------------------------------------------ Titelbild: Kyōto in der Dämmerung, bewegt
UI.titel = function () {
  const t = $('titel'); t.classList.add('offen');
  UI.alleFensterZu(); $('gespraech').classList.remove('offen'); UI.tuch(false);
  if (K.Titelbild) K.Titelbild.start($('titelBild'));
  const k = $('titelKnoepfe'); k.innerHTML = '';
  const knopf = function (txt, f, cls) { const b = el('button', 'knopf ' + (cls || ''), txt); b.onclick = f; k.appendChild(b); return b; };
  const weg = function () { t.classList.remove('offen'); if (K.Titelbild) K.Titelbild.stop(); };
  const auto = K.speicherInfo('auto');
  if (auto) knopf('Fortsetzen', async function () { weg(); K.Ton && K.Ton.start(); await K.laden('auto'); }, 'haupt');
  knopf('Neues Spiel', function () { weg(); K.Ton && K.Ton.start(); K.neuesSpielStarten(); }, auto ? '' : 'haupt');
  knopf('Laden', function () { UI.spielstaende('laden'); });
  knopf('Einstellungen', function () { UI.einstellungenZeigen(); });
  knopf('Zwischensequenzen', function () { UI.filmGalerie(); }, 'leise');
  knopf('Spielanleitung', function () { UI.anleitung(); }, 'leise');
  knopf('Mitwirkende', function () { UI.mitwirkende(); }, 'leise');
  $('titelFassung').textContent = 'Fassung ' + K.VERSION;
};
// Zwischensequenzen ansehen: jede erscheint, sobald man sie im Spiel gesehen hat (zwei verraten den Täter)
const FILMLISTE = [['prolog', 3, 'vor Akt I'], ['fuss', 1, 'vor Akt II'], ['markt', 1, 'vor Akt III'], ['soan', 2, 'in Akt V'], ['epilog', 0, 'am Ende']];
UI.filmGalerie = function () {
  const d = el('div', 'galerie'), gesehen = K.Film.liste(), frei = [];
  const raster = el('div', 'gRaster');
  FILMLISTE.forEach(function (z, i) {
    const id = z[0], offen = !!gesehen[id];
    const b = el('button', 'gEintrag' + (offen ? '' : ' zu'));
    b.dataset.film = id;
    const cv = document.createElement('canvas'); cv.width = 320; cv.height = 180;
    if (offen) { try { K.Film.vorschau(id, cv, z[1]); } catch (e) { /* Standbild ist Zier */ } frei.push(id); }
    b.appendChild(cv);
    b.appendChild(el('span', 'gText', '<b>' + (offen ? K.esc(K.Film.titel(id)) : 'Noch nicht gesehen') + '</b><i>' + ['Erste', 'Zweite', 'Dritte', 'Vierte', 'Fünfte'][i] + ' Zwischensequenz · ' + K.esc(z[2]) + '</i>'));
    if (offen) b.onclick = function () { K.Ton && K.Ton.start && K.Ton.start(); K.Film.ausMenue(id); };
    else b.disabled = true;
    raster.appendChild(b);
  });
  d.appendChild(raster);
  d.appendChild(el('p', 'klein gHinweis', frei.length ? frei.length + ' von ' + FILMLISTE.length + ' gesehen. Eine Zwischensequenz erscheint hier, sobald du sie im Spiel gesehen hast; der Epilog in der Fassung deines letzten Endes.' : 'Noch keine gesehen. Eine Zwischensequenz erscheint hier, sobald du sie im Spiel gesehen hast.'));
  if (frei.length > 1) { const alle = el('button', 'knopf an', 'Alle nacheinander ansehen'); alle.onclick = async function () { K.Ton && K.Ton.start && K.Ton.start(); for (const id of frei) await K.Film.ausMenue(id); }; d.appendChild(alle); }
  UI.fenster('fFilme', 'Zwischensequenzen', d);
};
UI.mitwirkende = function () {
  UI.fenster('fMit', 'Mitwirkende', '<div class="mitwirkende"><h3>Die achte Schale von Kyōto</h3><p>Ein Detektivadventure im Herbst 1586</p>' +
    '<h3>Geschichte, Rätsel, Bild und Klang</h3><p>Entstanden mit Claude Code im Auftrag des Herausgebers</p>' +
    '<h3>Schriften</h3><p>Zen Old Mincho (Yoshimichi Ohira) · Atkinson Hyperlegible (Braille Institute)<br>beide unter der SIL Open Font License</p>' +
    '<h3>Klang</h3><p>Alle Geräusche und die Biwa entstehen beim Spielen im Browser</p>' +
    '<h3>Vorbilder</h3><p>Farbholzschnitt, Tuschmalerei und die Stadtschirme „Rakuchū rakugai zu“</p></div>');
};

// ------------------------------------------------------------ Knöpfe der Leiste
UI.init = function () {
  UI.layout();
  window.addEventListener('resize', UI.layout);
  const g = $('gespraech');
  g.addEventListener('pointerdown', gesprRunter); g.addEventListener('pointermove', gesprZug); g.addEventListener('pointerup', gesprTipp);
  $('gRechts').addEventListener('scroll', function () { const unten = mehrPruefen(); folgt = unten; }, { passive: true });
  $('gLog').addEventListener('pointerup', function (e) { e.stopPropagation(); });
  $('gLog').onclick = function (e) { e.stopPropagation(); UI.protokoll(); };
  $('tuchL').onclick = function () { $('tuch').scrollBy({ left: -240, behavior: 'smooth' }); };
  $('tuchR').onclick = function () { $('tuch').scrollBy({ left: 240, behavior: 'smooth' }); };
  window.addEventListener('resize', function () { UI.tuchAktualisieren(); });
  $('knTuch').onclick = function () { clearTimeout(tuchZuT); UI.tuch(); };
  $('knBuch').onclick = function () { if (!gesperrt) K.Buch.oeffnen(); };
  $('knMenue').onclick = function () { if (!UI.modal() || !gesperrt) UI.menueZeigen(); };
  document.addEventListener('keydown', function (e) {
    if (K.Film && K.Film.aktiv && K.Film.aktiv()) return;
    if ($('titel').classList.contains('offen') && !document.querySelector('.modal.offen')) return;
    const k = e.key.toLowerCase();
    if (e.key === 'Escape') {
      const m = document.querySelector('.modal.offen:last-child');
      if ($('kontext').classList.contains('offen')) { UI.menueZu(); return; }
      if ($('dingMenue').classList.contains('offen')) $('dingMenue').classList.remove('offen');
      else if (m && !m.classList.contains('aktKarte')) UI.fensterZu(m);
      else if (UI.benutzeMit) UI.benutzeMitEnde();
      else if (document.body.classList.contains('tuchOffen')) UI.tuch(false);
      else if (!$('gespraech').classList.contains('offen') && !K.Kampf.aktiv) UI.menueZeigen();
      UI.menueZu(); return;
    }
    if (e.key === ' ' || e.key === 'Enter') { if (tippVoll) { e.preventDefault(); tippVoll(); } return; }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'PageDown' || e.key === 'PageUp') { if ($('gespraech').classList.contains('offen')) { e.preventDefault(); const r = $('gRechts'); r.scrollBy({ top: (e.key.indexOf('Up') >= 0 ? -1 : 1) * r.clientHeight * (e.key.indexOf('Page') === 0 ? 0.9 : 0.4), behavior: 'smooth' }); } return; }
    if (k === 'l') { if (!document.querySelector('.protokoll')) UI.protokoll(); return; }
    if (e.key === 'Tab' && !UI.modal()) { e.preventDefault(); K.zeigen(); return; }
    if (UI.modal() || gesperrt) return;
    if (k === 'n' || k === 'j') K.Buch.oeffnen();
    else if (k === 'i') UI.tuch();
    else if (k === 'h') UI.hilfeZeigen();
    else if (k === 'a') UI.aufgabenZeigen();
    else if (k === 'k' && K.F('karte')) K.skript(function () { return UI.karte(); });
  });
  document.addEventListener('pointerdown', function (e) { if (!e.target.closest('#kontext') && !e.target.closest('#dingMenue') && !e.target.closest('.ding')) { $('kontext').classList.remove('offen'); if (e.target.id !== 'szene') K.markiert = null; } });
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
