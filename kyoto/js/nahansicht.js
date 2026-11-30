/* nahansicht.js — Detailansichten: große Pixelbilder mit antippbaren Stellen (nie nur ein Pixel: jede Stelle hat eine
   Mindestgröße), Drehen, Markieren, Vergleichen. Auch Karten-Rätsel (Tagesuhr, Zuordnung) laufen hier. */
(function (K) {
'use strict';
K.NAH = {};
const UI = K.UI;
UI.nahansicht = function (id, param) {
  const def = K.NAH[id]; if (!def) { console.warn('Nahansicht fehlt', id); return Promise.resolve(); }
  return new Promise(function (res) {
    const st = def.start ? def.start(K.GS, param) || {} : {};
    st.param = param;
    const box = UI.el('div', 'nahBox');
    let fl = null, cv = null, g = null;
    const w = def.w || 288, h = def.h || 162;
    if (def.malen) {
      fl = UI.el('div', 'nahFlaeche'); cv = K.leinwand(w, h); g = K.maler(cv); fl.appendChild(cv); box.appendChild(fl);
    }
    const dom = UI.el('div', 'nahDom'); box.appendChild(dom);
    const zeile = UI.el('div', 'nahZeile'); box.appendChild(zeile);
    const kn = UI.el('div', 'nahKnoepfe'); box.appendChild(kn);
    let fertig = false;
    const fe = UI.fenster('nah ' + (def.cls || ''), typeof def.titel === 'function' ? def.titel(st) : def.titel, box, { nurKnopf: true, zu: function () { if (!fertig) { fertig = true; if (def.zu) def.zu(K.GS, st); res(st.ergebnis); } } });
    const api = {
      st: st,
      text: function (s) { zeile.innerHTML = s ? K.esc(s).replace(/\*([^*]+)\*/g, '<em>$1</em>') : ''; },
      neu: function () { zeichnen(); },
      ende: function (r) { st.ergebnis = r; fertig = true; if (def.zu) def.zu(K.GS, st); UI.fensterZu(fe.m); res(r); },
      sag: function (wer, t, o) { return K.UI.sag(wer, t, o || {}); },
      richtig: function () { K.Ton && K.Ton.effekt('richtig'); },
      falsch: function () { K.Ton && K.Ton.effekt('falsch'); },
      fenster: fe
    };
    let gesperrt = false;
    api.sperren = function (s) { gesperrt = s; };
    function groesse() {
      if (!fl) return;
      const maxW = Math.min(window.innerWidth * 0.94, 1060), maxH = window.innerHeight * (def.dom ? 0.5 : 0.62);
      let sw = maxW, sh = sw * h / w; if (sh > maxH) { sh = maxH; sw = sh * w / h; }
      fl.style.width = Math.floor(sw) + 'px'; fl.style.height = Math.floor(sh) + 'px';
    }
    function zeichnen() {
      if (g) { g.x.clearRect(0, 0, w, h); def.malen(g, st, K.GS); }
      // Punkte als Schaltflächen über dem Bild
      if (fl) {
        fl.querySelectorAll('.nahPunkt').forEach(function (e) { e.remove(); });
        (def.punkte ? def.punkte(st, K.GS) : []).forEach(function (p) {
          if (p.wenn && !p.wenn(st, K.GS)) return;
          const b = UI.el('button', 'nahPunkt' + (p.markiert ? ' markiert' : ''));
          // Mindestgröße 18×18 Pixel im Bild
          let r = p.r.slice(); if (r[2] < 18) { r[0] -= (18 - r[2]) / 2; r[2] = 18; } if (r[3] < 18) { r[1] -= (18 - r[3]) / 2; r[3] = 18; }
          b.style.left = (r[0] / w * 100) + '%'; b.style.top = (r[1] / h * 100) + '%'; b.style.width = (r[2] / w * 100) + '%'; b.style.height = (r[3] / h * 100) + '%';
          b.setAttribute('aria-label', p.name || 'Stelle'); b.dataset.id = p.id;
          b.appendChild(UI.el('span', 'nahLabel', K.esc(p.name || '')));
          b.onclick = async function (e) { e.stopPropagation(); if (gesperrt) return; gesperrt = true; try { await p.tippen(st, api, K.GS); } finally { gesperrt = false; } if (!fertig) zeichnen(); };
          fl.appendChild(b);
        });
      }
      if (def.dom) { dom.innerHTML = ''; def.dom(dom, st, api, K.GS); }
      kn.innerHTML = '';
      (def.knoepfe ? def.knoepfe(st, K.GS) : []).forEach(function (k) {
        if (k.wenn && !k.wenn(st, K.GS)) return;
        const b = UI.el('button', 'knopf' + (k.an ? ' an' : '') + (k.hell ? ' hell' : ''), K.esc(k.t));
        b.onclick = async function () { if (gesperrt) return; gesperrt = true; try { await k.f(st, api, K.GS); } finally { gesperrt = false; } if (!fertig) zeichnen(); };
        kn.appendChild(b);
      });
      const zb = UI.el('button', 'knopf hell', 'Stellen zeigen'); zb.onclick = function () { fe.m.classList.add('zeigt'); setTimeout(function () { fe.m.classList.remove('zeigt'); }, 2200); };
      if (def.punkte) kn.insertBefore(zb, kn.firstChild);
    }
    groesse(); zeichnen();
    api.text(def.text ? (typeof def.text === 'function' ? def.text(st, K.GS) : def.text) : '');
    if (def.beimOeffnen) def.beimOeffnen(st, api, K.GS);
  });
};
})(K);
