/* bildnisse.js — Brustbilder für die Gesprächsleiste (48×48 Pixel). Gesichtszüge, Haartracht, Alter und kleine
   Eigenheiten: Jūbeis Stoppeln, Nuis Tuschefleck, Genshichis geschlossene Augen, Sōans Eboshi, Chiyos Stirnband. */
(function (K) {
'use strict';
const S = 48;
const EXTRA = {
  jubei: { gesicht: 'lang', stoppeln: true, falten: 1, augen: 'schmal', hinter: 'n5' },
  soan: { gesicht: 'lang', falten: 2, augen: 'ruhig', hinter: 'y4', schlaefeGrau: true },
  nui: { gesicht: 'oval', tusche: true, augen: 'gross', hinter: 'p3' },
  ofumi: { gesicht: 'rund', wangen: true, falten: 1, augen: 'wach', hinter: 'c5' },
  chiyo: { gesicht: 'oval', augen: 'wach', hinter: 'm4' },
  genshichi: { gesicht: 'lang', falten: 2, augen: 'zu', hinter: 'g4' },
  kihei: { gesicht: 'rund', augen: 'schmal', falten: 1, hinter: 'w5' },
  matsu: { gesicht: 'rund', augen: 'gross', jung: true, hinter: 'k3' },
  kanbei: { gesicht: 'kantig', augen: 'ruhig', hinter: 'm4' },
  gonroku: { gesicht: 'kantig', stoppeln: true, augen: 'wach', hinter: 'c4' },
  masuya: { gesicht: 'rund', falten: 2, augen: 'schmal', hinter: 't3' },
  okiku: { gesicht: 'rund', wangen: true, augen: 'wach', hinter: 'g5' },
  yanagiya: { gesicht: 'rund', falten: 1, augen: 'schmal', hinter: 'y3' },
  osen: { gesicht: 'oval', falten: 2, augen: 'ruhig', hinter: 'g4' },
  sumiya: { gesicht: 'kantig', stoppeln: true, augen: 'wach', russ: true, hinter: 'g3' },
  orin: { gesicht: 'oval', augen: 'gross', hinter: 'm5' },
  tota: { gesicht: 'kantig', stoppeln: true, narbe: true, augen: 'schmal', hinter: 'r4' },
  gonza: { gesicht: 'kantig', augen: 'schmal', hinter: 'g3' }
};
const CACHE = {};
K.bildnis = function (id, stimmung) {
  const key = id + '|' + (stimmung || '');
  if (!CACHE[key]) CACHE[key] = malen(id, stimmung);
  const c = K.leinwand(40, 40); c.getContext('2d').drawImage(CACHE[key], 4, 4, 40, 40, 0, 0, 40, 40); return c;
};
function malen(id, stimmung) {
  const sp = K.BES[id] || K.BES.kunde, ex = EXTRA[id] || { gesicht: 'oval', augen: 'wach', hinter: 'g5' };
  const cv = K.leinwand(S, S), g = K.maler(cv);
  const haut = sp.haut || 's3', hS = K.stufe(haut, -1), hD = K.stufe(haut, -2), hL = K.stufe(haut, 1);
  const haar = sp.haar || 'i1', haarL = K.stufe(haar, 2);
  // Hintergrund: Papier mit Farbhauch
  g.verlauf(0, 0, S, S, [ex.hinter, K.stufe(ex.hinter, 1), 'g6']);
  // Biwa hinter Genshichi
  if (id === 'genshichi') { g.ell(38, 34, 9, 13, 'c2'); g.ell(38, 34, 7, 11, 'c3'); g.line(36, 20, 42, 2, 'w2', 2); }
  if (sp.traegt === 'buendel') { g.rect(32, 30, 14, 14, sp.buendelFarbe || 'n4'); g.line(32, 30, 44, 44, K.stufe(sp.buendelFarbe || 'n4', -1)); }
  // Schultern und Gewand
  const rc = sp.ueber ? (sp.ueberFarbe || 't1') : (sp.farbe || 'n3'), rS = K.stufe(rc, -1), rL = K.stufe(rc, 1);
  const breit = (sp.breite || 1) > 1.15 ? 3 : 0;
  g.poly([[1 - breit, 48], [47 + breit, 48], [44 + breit, 40], [34, 35], [14, 35], [4 - breit, 40]], rc);
  if (sp.ueber === 'kataginu') { g.poly([[0, 37], [48, 37], [46, 41], [2, 41]], rc); g.hl(0, 47, 37, rL); if (sp.mon) { g.ell(9, 43, 2, 2, sp.mon); g.ell(39, 43, 2, 2, sp.mon); } }
  // inneres Gewand sichtbar
  const inn = sp.farbe || 'n3';
  g.poly([[17, 35], [31, 35], [27, 48], [21, 48]], inn);
  if (sp.muster === 'punkte') for (let y = 38; y < 48; y += 3) for (let x = 2; x < 46; x += 4) g.px(x + ((y / 3) & 1) * 2, y, sp.musterFarbe || rL);
  if (sp.muster === 'streifen') for (let x = 3; x < 46; x += 3) g.vl(x, 40, 47, sp.musterFarbe || rS);
  // Kragen „y“
  const kr = sp.kragen || 'g6';
  g.line(29, 35, 19, 48, kr, 2); g.line(19, 35, 24, 42, kr, 2); g.line(31, 36, 21, 48, rS);
  g.line(4 - breit, 40, 14, 35, rL); g.line(44 + breit, 40, 34, 35, rS);
  // Hals
  g.rect(20, 29, 9, 7, hS); g.rect(21, 29, 7, 4, haut);
  // Gesicht
  const fx = 24, fy = 21;
  let rx = 9, ry = 11;
  if (ex.gesicht === 'rund') { rx = 10; ry = 10; } if (ex.gesicht === 'lang') { rx = 8; ry = 12; } if (ex.gesicht === 'kantig') { rx = 9; ry = 11; }
  if (ex.jung) { rx = 9; ry = 9; }
  g.ell(fx, fy, rx, ry, haut);
  if (ex.gesicht === 'kantig') { g.rect(fx - rx + 1, fy + 2, rx * 2 - 1, 6, haut); g.rect(fx - rx + 3, fy + 8, rx * 2 - 5, 3, haut); }
  // Schatten rechts und unter dem Kinn
  for (let y = -ry + 3; y < ry; y++) { const w = Math.round(rx * Math.sqrt(Math.max(0, 1 - (y * y) / ((ry + 0.3) * (ry + 0.3))))); g.px(fx + w, fy + y, hS); if (y > 3) g.px(fx + w - 1, fy + y, hS); }
  g.hl(fx - 4, fx + 4, fy + ry, hS);
  // Ohren
  g.rect(fx - rx - 2, fy - 1, 2, 5, haut); g.px(fx - rx - 1, fy + 1, hS); g.rect(fx + rx + 1, fy - 1, 2, 5, hS);
  // Augen
  const ey = fy - 1, el = fx - 5, er = fx + 3;
  function auge(x, rechts) {
    if (ex.augen === 'zu') { g.hl(x, x + 2, ey + 1, hD); g.px(rechts ? x + 3 : x - 1, ey, hD); return; }
    if (stimmung === 'zu') { g.hl(x, x + 2, ey + 1, hD); return; }
    g.hl(x - 1, x + 3, ey - 1, hD);
    if (ex.augen === 'gross') { g.rect(x, ey, 3, 2, 'i0'); g.px(x + 1, ey, 'g6'); }
    else if (ex.augen === 'schmal') { g.hl(x, x + 2, ey, 'i0'); g.px(x + (rechts ? 0 : 2), ey + 1, hS); }
    else { g.rect(x, ey, 3, 2, 'i0'); g.px(x + (rechts ? 0 : 2), ey + 1, 'i1'); g.px(x + 1, ey, 'i1'); }
  }
  auge(el, false); auge(er, true);
  // Brauen
  const bc = ex.schlaefeGrau ? 'g3' : (sp.braue || haar);
  const zorn = stimmung === 'ernst' || stimmung === 'zorn';
  g.hl(el - 1, el + 2, ey - 4 + (zorn ? 1 : 0), bc); g.px(el + 3, ey - 4 + (zorn ? 2 : 0), bc);
  g.hl(er, er + 3, ey - 4 + (zorn ? 1 : 0), bc); g.px(er - 1, ey - 4 + (zorn ? 2 : 0), bc);
  // Nase
  g.vl(fx, ey + 1, ey + 5, hS); g.px(fx + 1, ey + 6, hD); g.px(fx - 1, ey + 6, hS);
  // Mund
  const my = fy + 7;
  if (stimmung === 'laecheln') { g.hl(fx - 3, fx + 3, my, hD); g.px(fx - 4, my - 1, hD); g.px(fx + 4, my - 1, hD); }
  else if (stimmung === 'erschrocken') { g.rect(fx - 1, my - 1, 3, 3, 'r0'); }
  else if (stimmung === 'zorn') { g.hl(fx - 3, fx + 3, my, 'r0'); g.px(fx - 4, my + 1, hD); g.px(fx + 4, my + 1, hD); }
  else { g.hl(fx - 3, fx + 2, my, hD); g.px(fx + 3, my - (ex.gesicht === 'rund' ? 0 : 0), hS); }
  g.hl(fx - 2, fx + 1, my + 2, hL);
  // Falten, Wangen, Stoppeln, Narbe, Tusche, Ruß
  if (ex.falten >= 1) { g.px(el - 2, ey + 1, hS); g.px(er + 4, ey + 1, hS); g.line(fx - 5, my - 3, fx - 4, my, hS); }
  if (ex.falten >= 2) { g.hl(fx - 3, fx + 2, ey - 7, hS); g.line(fx + 5, my - 3, fx + 4, my, hS); g.px(el - 2, ey + 3, hS); }
  if (ex.wangen) { g.dith(el - 2, ey + 3, 4, 2, null, 'r4', 'h'); g.dith(er + 1, ey + 3, 4, 2, null, 'r4', 'h'); }
  if (ex.stoppeln) { for (let y = my - 3; y < fy + ry; y++) for (let x = fx - rx + 1; x <= fx + rx - 1; x++) { const dx = (x - fx) / rx, dy = (y - fy) / ry; if (dx * dx + dy * dy < 1 && (y > my - 1 || Math.abs(x - fx) > 4) && ((x + y) % 2 === 0)) g.px(x, y, hD); } g.hl(fx - 3, fx + 2, my, hD); }
  if (ex.narbe) { g.line(er + 3, ey - 5, er + 1, ey + 4, hL); }
  if (ex.tusche) { g.rect(fx + 5, my - 2, 2, 1, 'i2'); g.px(fx + 6, my - 1, 'i3'); }
  if (ex.russ) { g.dith(fx - 6, my - 1, 6, 3, null, 'g1', 'q'); }
  // Haare
  haarMalen(g, sp, ex, fx, fy, rx, ry, haar, haarL, haut);
  K.figurShader(cv);
  return cv;
}
function haarMalen(g, sp, ex, fx, fy, rx, ry, haar, haarL, haut) {
  const st = sp.frisur, top = fy - ry;
  const pate = sp.glatze || K.stufe(haut, 1), kap = sp.kappe || 'i1', kapL = K.stufe(kap, 2);
  if (st === 'chasen') {
    g.ell(fx, top + 4, rx + 1, 6, haar); g.rect(fx - rx - 1, top + 4, 3, 12, haar); g.rect(fx + rx - 1, top + 4, 3, 12, haar);
    g.hl(fx - rx + 2, fx + rx - 2, top + 8, haar); g.px(fx - 3, top + 9, haar); g.px(fx + 2, top + 9, haar);
    // herausgewachsene Stirn: dünnes, ungleichmäßiges Haar
    g.dith(fx - 5, top + 2, 10, 5, null, haarL, 'q');
    // Schopf mit Band, nach hinten oben
    g.rect(fx - 2, top - 5, 5, 6, haar); g.rect(fx - 1, top - 7, 4, 3, haar); g.hl(fx - 2, fx + 2, top - 1, 'g5'); g.px(fx + 2, top - 7, haarL);
    g.px(fx - rx, top + 16, haar); g.px(fx + rx + 1, top + 15, haar);
  } else if (st === 'sakayaki' || st === 'junge') {
    g.ell(fx, top + 3, rx - 1, 5, pate); g.dith(fx - 6, top + 1, 12, 5, null, K.stufe(haut, -1), 'e');
    g.rect(fx - rx - 1, top + 5, 3, 9, haar); g.rect(fx + rx - 1, top + 5, 3, 9, haar); g.hl(fx - rx, fx - rx + 3, top + 5, haar); g.hl(fx + rx - 3, fx + rx, top + 5, haar);
    g.rect(fx - 1, top - 2, 2, 7, haar); g.rect(fx - 1, top - 3, 3, 2, haar); g.px(fx, top - 3, haarL);
    if (st === 'junge') { g.rect(fx - 6, top + 4, 12, 5, haar); g.rect(fx - 3, top + 8, 6, 2, haar); }
  } else if (st === 'eboshi') {
    g.rect(fx - rx - 1, top + 4, 3, 11, haar); g.rect(fx + rx - 1, top + 4, 3, 11, haar);
    g.poly([[fx - rx, top + 7], [fx + rx, top + 7], [fx + rx - 1, top - 4], [fx + 4, top - 14], [fx - 2, top - 16], [fx - rx + 1, top - 6]], kap);
    g.line(fx - 3, top - 12, fx - 6, top + 4, kapL); g.line(fx + 2, top - 10, fx + 1, top + 4, kapL);
    g.hl(fx - rx, fx + rx, top + 7, K.stufe(kap, 1));
    g.line(fx - rx + 1, top + 9, fx - rx + 3, fy + 10, 'i1');
  } else if (st === 'kahl') {
    g.ell(fx, top + 4, rx, 6, pate); g.dith(fx - 4, top + 1, 6, 3, null, K.stufe(haut, 2), 'q');
  } else if (st === 'frau' || st === 'witwe') {
    const lang = st === 'frau';
    g.ell(fx, top + 4, rx + 2, 7, haar);
    g.rect(fx - rx - 2, top + 4, 4, lang ? 30 : 17, haar); g.rect(fx + rx - 1, top + 4, 4, lang ? 30 : 17, haar);
    g.vl(fx, top - 2, top + 3, haarL); g.line(fx, top + 3, fx - 6, top + 8, haar); g.line(fx, top + 3, fx + 6, top + 8, haar);
    g.px(fx - 2, top + 1, haarL); g.px(fx + 3, top + 2, haarL);
    if (lang) { g.rect(fx - rx - 2, top + 26, 4, 2, 'g5'); }
  } else if (st === 'tuch') {
    g.ell(fx, top + 3, rx + 2, 7, kap); g.rect(fx - rx - 2, top + 3, rx * 2 + 5, 6, kap); g.hl(fx - rx - 2, fx + rx + 2, top + 9, K.stufe(kap, -1));
    g.line(fx - rx + 1, top, fx + 4, top - 3, kapL); g.rect(fx - rx - 2, top + 9, 3, 6, haar); g.rect(fx + rx, top + 9, 3, 6, haar);
    g.rect(fx + rx + 2, top + 2, 4, 3, kap); g.rect(fx + rx + 4, top + 4, 3, 3, K.stufe(kap, -1));
  } else if (st === 'chiyo') {
    g.ell(fx, top + 4, rx + 1, 6, haar); g.rect(fx - rx - 1, top + 3, rx * 2 + 3, 3, kap); g.hl(fx - rx - 1, fx + rx + 1, top + 3, kapL);
    g.rect(fx + rx + 1, top + 3, 5, 2, kap); g.rect(fx + rx + 3, top + 5, 3, 4, kap);
    g.rect(fx - rx - 1, top + 6, 3, 9, haar); g.rect(fx + rx - 1, top + 6, 3, 7, haar); g.rect(fx - 5, top + 6, 3, 3, haar); g.rect(fx + 2, top + 6, 2, 2, haar);
    g.rect(fx + 4, top - 4, 6, 4, haar); g.rect(fx + 8, top - 2, 4, 6, haar);
  } else if (st === 'traeger') {
    g.ell(fx, top + 3, rx + 1, 6, haar); g.rect(fx - rx - 1, top + 5, rx * 2 + 3, 3, kap); g.hl(fx - rx - 1, fx + rx + 1, top + 5, kapL);
    g.rect(fx - rx - 1, top + 8, 3, 6, haar); g.rect(fx + rx - 1, top + 8, 3, 6, haar); g.rect(fx + rx, top + 4, 4, 3, kap);
  } else if (st === 'zottel') {
    g.ell(fx, top + 3, rx + 2, 7, haar); for (let i = -rx - 2; i <= rx + 2; i += 2) g.vl(fx + i, top - 2 + ((i * 7) & 3), top + 3, haar);
    g.rect(fx - rx - 2, top + 3, 4, 15, haar); g.rect(fx + rx - 1, top + 3, 4, 13, haar); for (let i = -6; i < 6; i += 3) g.vl(fx + i, top + 6, top + 9 + (i & 1), haar);
  }
  if (st === 'vermummt') { g.ell(fx, fy, rx + 2, ry + 2, kap); g.rect(fx - rx - 2, top + 2, rx * 2 + 5, ry * 2 + 2, kap); g.rect(fx - rx + 1, fy - 4, rx * 2 - 1, 5, haut); g.rect(fx - 5, fy - 2, 3, 2, 'i0'); g.rect(fx + 3, fy - 2, 3, 2, 'i0'); g.hl(fx - 6, fx - 2, fy - 4, K.stufe(haut, -2)); g.hl(fx + 2, fx + 6, fy - 4, K.stufe(haut, -2)); g.line(fx - rx, top + 3, fx + 3, top - 1, kapL); g.rect(fx + rx + 2, top + 4, 4, 2, kap); g.rect(fx + rx + 4, top + 6, 3, 5, kap); }
  if (sp.hut === 'kasa') { g.poly([[fx - 18, top + 6], [fx + 18, top + 6], [fx + 2, top - 10], [fx - 2, top - 10]], sp.kasaFarbe || 'c4'); g.hl(fx - 18, fx + 18, top + 6, K.stufe(sp.kasaFarbe || 'c4', -1)); }
}
})(K);
