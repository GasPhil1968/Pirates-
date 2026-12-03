/* bildnis_svg.js — illustrierte Brustbilder im Stil eines Farbholzschnitts: flache Farbflächen, kräftige Tuschelinie,
   Papierkorn. Jede Figur hat eigene Haartracht, Gewandschichten, Alter und Eigenheiten; Ausdrücke: ruhig, ernst,
   zornig, lächelnd, erschrocken, nachdenklich, misstrauisch. Wird in Gespräch, Protokoll und Notizbuch verwendet. */
(function (K) {
'use strict';
const T = '#1b1714';
// Haut- und Stofftöne gedämpft, wie Pflanzenfarben auf Papier
const HAUT = { s1: '#b98a66', s2: '#c99a74', s3: '#d8ad86', s4: '#e4bf9c', s5: '#eccfb2' };
function farbe(k) { const p = K.PAL[k]; if (!p) return k; // etwas entsättigen und aufhellen
  const r = parseInt(p.substr(1, 2), 16), g = parseInt(p.substr(3, 2), 16), b = parseInt(p.substr(5, 2), 16), L = (r + g + b) / 3;
  const m = function (c) { return Math.round(c * 0.82 + L * 0.18 + 10); }; return 'rgb(' + m(r) + ',' + m(g) + ',' + m(b) + ')'; }
const ZUSATZ = {
  jubei: { alter: 1, bart: true, kinn: 'kantig', augen: 'schmal' },
  ryosai: { alter: 2, kinn: 'lang', augen: 'ruhig', graueSchlaefe: true },
  soan: { alter: 2, kinn: 'lang', augen: 'ruhig', graueSchlaefe: true },
  soanWeiss: { alter: 2, kinn: 'lang', augen: 'ruhig' },
  nui: { kinn: 'oval', augen: 'gross', tusche: true },
  ofumi: { alter: 1, kinn: 'rund', augen: 'wach', wangen: true },
  chiyo: { kinn: 'oval', augen: 'wach' },
  genshichi: { alter: 2, kinn: 'lang', augen: 'blind' },
  kihei: { alter: 1, kinn: 'rund', augen: 'schmal' },
  matsu: { kinn: 'rund', augen: 'gross', jung: true },
  kanbei: { kinn: 'kantig', augen: 'ruhig' },
  gonroku: { kinn: 'kantig', augen: 'wach', bart: true },
  masuya: { alter: 2, kinn: 'rund', augen: 'schmal' },
  okiku: { alter: 1, kinn: 'rund', augen: 'wach', wangen: true },
  yanagiya: { alter: 1, kinn: 'rund', augen: 'schmal' },
  osen: { alter: 2, kinn: 'oval', augen: 'ruhig' },
  sumiya: { kinn: 'kantig', augen: 'wach', bart: true, russ: true },
  orin: { kinn: 'oval', augen: 'gross' },
  tota: { kinn: 'kantig', augen: 'schmal', bart: true, narbe: true },
  gonza: { kinn: 'kantig', augen: 'schmal' },
  fuyuno: { kinn: 'lang', augen: 'ruhig' },
  beamter: { kinn: 'lang', augen: 'ruhig' }
};
const AUSDRUCK = { ernst: 'ernst', zorn: 'zorn', laecheln: 'laecheln', erschrocken: 'erschrocken', denken: 'denken', misstrauisch: 'misstrauisch' };
let nr = 0;
K.bildnisSVG = function (id, stimmung, opt) {
  opt = opt || {};
  const sp = K.BES[id] || K.BES.kunde, z = ZUSATZ[id] || { kinn: 'oval', augen: 'wach' }, aus = AUSDRUCK[stimmung] || 'ruhig';
  const u = 'b' + (nr++);
  const haut = HAUT[sp.haut] || HAUT.s3, hautS = 'rgba(120,70,40,0.22)';
  const haar = sp.haar === 'g4' || sp.haar === 'g3' ? '#8f8a86' : '#1f1b1a';
  const kleid = farbe(sp.farbe || 'n3'), ueber = sp.ueber ? farbe(sp.ueberFarbe || 't1') : null, kragen = sp.kragen ? farbe(sp.kragen) : '#f2ece0';
  const muster = sp.muster;
  const s = [];
  s.push('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 110" class="bildnis-svg' + (opt.tusche ? ' tusche' : '') + '" role="img" aria-label="' + (sp.name || '') + '">');
  s.push('<defs><filter id="' + u + 'k"><feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves="2" seed="' + (id.length * 7) + '"/><feColorMatrix values="0 0 0 0 .25 0 0 0 0 .27 0 0 0 0 .31 0 0 0 .16 0"/><feComposite in2="SourceGraphic" operator="in"/></filter>');
  s.push('<pattern id="' + u + 'm" width="6" height="6" patternUnits="userSpaceOnUse">' + (muster === 'streifen' ? '<rect width="2" height="6" fill="rgba(0,0,0,.18)"/>' : muster === 'karo' ? '<path d="M0 3H6M3 0V6" stroke="rgba(0,0,0,.18)" stroke-width="1"/>' : '<circle cx="3" cy="3" r="1" fill="rgba(255,255,255,.35)"/>') + '</pattern></defs>');
  // Rücken: Biwa, Bündel
  if (sp.traegt === 'biwa') s.push('<path d="M74 40 C92 44 96 78 84 104 L62 104 C60 80 62 50 74 40Z" fill="#8a5a36" stroke="' + T + '" stroke-width="1.4"/><path d="M78 40 L90 4" stroke="' + T + '" stroke-width="3"/>');
  if (sp.traegt === 'buendel') s.push('<path d="M66 54 L90 50 L94 80 L68 84Z" fill="' + farbe(sp.buendelFarbe || 'n4') + '" stroke="' + T + '" stroke-width="1.3"/><path d="M66 54 L94 80" stroke="' + T + '" stroke-width=".8"/>');
  // Haare hinten (lang)
  if (sp.frisur === 'frau') s.push('<path d="M30 30 C26 60 24 84 28 104 L72 104 C76 84 74 60 70 30Z" fill="' + haar + '"/>');
  if (sp.frisur === 'witwe') s.push('<path d="M31 32 C28 50 28 60 31 70 L69 70 C72 60 72 50 69 32Z" fill="' + haar + '"/>');
  // Schultern und Gewand
  const breit = (sp.breite || 1) > 1.15 ? 4 : 0;
  s.push('<path d="M' + (6 - breit) + ' 110 C' + (8 - breit) + ' 86 22 76 38 72 L62 72 C78 76 ' + (92 + breit) + ' 86 ' + (94 + breit) + ' 110Z" fill="' + kleid + '" stroke="' + T + '" stroke-width="1.6" stroke-linejoin="round"/>');
  if (muster) s.push('<path d="M' + (6 - breit) + ' 110 C' + (8 - breit) + ' 86 22 76 38 72 L62 72 C78 76 ' + (92 + breit) + ' 86 ' + (94 + breit) + ' 110Z" fill="url(#' + u + 'm)"/>');
  if (sp.ueber === 'kataginu') s.push('<path d="M2 82 L36 74 L44 110 L0 110Z M98 82 L64 74 L56 110 L100 110Z" fill="' + ueber + '" stroke="' + T + '" stroke-width="1.5" stroke-linejoin="round"/>' + (sp.mon ? '<circle cx="18" cy="92" r="3.5" fill="' + farbe(sp.mon) + '" stroke="' + T + '" stroke-width=".8"/><circle cx="82" cy="92" r="3.5" fill="' + farbe(sp.mon) + '" stroke="' + T + '" stroke-width=".8"/>' : ''));
  if (sp.ueber === 'dobuku') s.push('<path d="M4 110 C6 88 20 78 36 74 L46 110Z M96 110 C94 88 80 78 64 74 L54 110Z" fill="' + ueber + '" stroke="' + T + '" stroke-width="1.5" stroke-linejoin="round"/>');
  // Kragen „y“: inneres weißes Untergewand, darüber die linke Seite über der rechten
  s.push('<path d="M40 72 L50 96 L60 72" fill="none" stroke="' + kragen + '" stroke-width="6" stroke-linejoin="round"/><path d="M40 72 L50 96 L60 72" fill="none" stroke="' + T + '" stroke-width="1"/>');
  s.push('<path d="M60 72 L44 110" stroke="' + T + '" stroke-width="1.3"/>');
  // Hals
  s.push('<path d="M43 58 L43 74 L57 74 L57 58Z" fill="' + haut + '" stroke="' + T + '" stroke-width="1.2"/><path d="M43 66 Q50 70 57 66" fill="none" stroke="' + hautS + '" stroke-width="3"/>');
  // Kopf
  const kinn = z.kinn === 'rund' ? 'M30 36 C30 58 38 66 50 66 C62 66 70 58 70 36' : z.kinn === 'kantig' ? 'M31 36 C31 54 36 64 44 66 L56 66 C64 64 69 54 69 36' : z.kinn === 'lang' ? 'M32 36 C32 58 40 68 50 68 C60 68 68 58 68 36' : 'M31 36 C31 56 39 66 50 66 C61 66 69 56 69 36';
  const jung = z.jung ? ' transform="translate(50 46) scale(.94) translate(-50 -46)"' : '';
  s.push('<g' + jung + '>');
  s.push('<path d="' + kinn + ' C69 22 62 14 50 14 C38 14 31 22 31 36Z" fill="' + haut + '" stroke="' + T + '" stroke-width="1.6"/>');
  s.push('<path d="M29 38 C26 38 26 46 30 47 M71 38 C74 38 74 46 70 47" fill="' + haut + '" stroke="' + T + '" stroke-width="1.3"/>');
  // Wangenschatten
  s.push('<path d="M60 50 C64 52 66 48 67 42" fill="none" stroke="' + hautS + '" stroke-width="4" stroke-linecap="round"/>');
  if (z.wangen) s.push('<ellipse cx="38" cy="50" rx="4" ry="2.4" fill="rgba(200,90,70,.25)"/><ellipse cx="62" cy="50" rx="4" ry="2.4" fill="rgba(200,90,70,.25)"/>');
  if (z.bart) s.push('<path d="' + kinn + ' C66 50 60 56 50 56 C40 56 34 50 33 40" fill="rgba(40,30,30,.18)" stroke="none"/>');
  if (z.russ) s.push('<path d="M36 52 C40 56 44 55 46 52" stroke="rgba(30,25,25,.4)" stroke-width="3" fill="none"/>');
  // Augenbrauen nach Ausdruck
  const bw = { ruhig: [0, 0], ernst: [2, -1], zorn: [4, -2], laecheln: [-1, 1], erschrocken: [-3, 2], denken: [1, 0], misstrauisch: [3, -1] }[aus];
  const by = 33;
  s.push('<path d="M36 ' + (by + bw[0] * 0.3) + ' Q41 ' + (by - 2 - bw[1]) + ' 46 ' + (by + bw[0]) + '" stroke="' + (z.graueSchlaefe ? '#6d6560' : haar) + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>');
  s.push('<path d="M54 ' + (by + bw[0]) + ' Q59 ' + (by - 2 - (aus === 'misstrauisch' ? -1 : bw[1])) + ' 64 ' + (by + bw[0] * 0.3 + (aus === 'misstrauisch' ? -2 : 0)) + '" stroke="' + (z.graueSchlaefe ? '#6d6560' : haar) + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>');
  // Augen
  const ey = 39, offen = aus === 'erschrocken' ? 2.6 : (z.augen === 'gross' ? 2.1 : z.augen === 'schmal' || aus === 'misstrauisch' ? 1 : 1.5);
  if (z.augen === 'blind' || stimmung === 'zu') { s.push('<path d="M37 ' + ey + ' Q41 ' + (ey + 2) + ' 45 ' + ey + ' M55 ' + ey + ' Q59 ' + (ey + 2) + ' 63 ' + ey + '" stroke="' + T + '" stroke-width="1.4" fill="none" stroke-linecap="round"/>'); }
  else {
    [[41, 1], [59, -1]].forEach(function (a) {
      const cx = a[0], lach = aus === 'laecheln';
      s.push('<path d="M' + (cx - 5) + ' ' + ey + ' Q' + cx + ' ' + (ey - offen * (lach ? 0.6 : 1.6)) + ' ' + (cx + 5) + ' ' + ey + ' Q' + cx + ' ' + (ey + offen * (lach ? 0.2 : 0.9)) + ' ' + (cx - 5) + ' ' + ey + 'Z" fill="#f7f1e6" stroke="' + T + '" stroke-width="1.2"/>');
      const pv = aus === 'misstrauisch' ? a[1] * 1.5 : aus === 'denken' ? 1.4 : 0;
      s.push('<circle cx="' + (cx + pv) + '" cy="' + (ey - (lach ? 0.2 : 0)) + '" r="' + (Math.min(1.9, offen + 0.4)) + '" fill="' + T + '"/>');
      s.push('<path d="M' + (cx - 5.5) + ' ' + (ey - 0.4) + ' Q' + cx + ' ' + (ey - offen * 1.8 - 0.6) + ' ' + (cx + 5.5) + ' ' + (ey - 0.4) + '" stroke="' + T + '" stroke-width="1.8" fill="none" stroke-linecap="round"/>');
    });
  }
  // Nase
  s.push('<path d="M50 38 C49 44 47 47 46 49 C48 50.5 51 50.5 53 49.5" fill="none" stroke="' + T + '" stroke-width="1.2" stroke-linecap="round"/>');
  // Mund
  const mund = { ruhig: 'M45 56 Q50 57 55 56', ernst: 'M45 57 Q50 56 55 57', zorn: 'M44 57.5 Q50 55 56 57.5', laecheln: 'M44 55 Q50 59 56 55', erschrocken: 'M47 56 Q50 53 53 56 Q50 60 47 56Z', denken: 'M46 56.5 Q51 57 55 55.5', misstrauisch: 'M45 56.5 Q50 57 56 55' }[aus];
  s.push('<path d="' + mund + '" fill="' + (aus === 'erschrocken' ? '#5e2416' : 'none') + '" stroke="#6a3020" stroke-width="1.5" stroke-linecap="round"/>');
  // Alter, Eigenheiten
  if (z.alter >= 1) s.push('<path d="M35 44 Q37 46 39 45 M61 45 Q63 46 65 44" stroke="rgba(80,50,30,.5)" stroke-width=".9" fill="none"/>');
  if (z.alter >= 2) s.push('<path d="M41 24 Q50 22 59 24 M42 27 Q50 25.5 58 27 M44 51 Q42 55 43 58 M56 51 Q58 55 57 58" stroke="rgba(80,50,30,.5)" stroke-width=".9" fill="none"/>');
  if (z.narbe) s.push('<path d="M62 30 L57 44" stroke="#f0d6c0" stroke-width="1.6"/><path d="M62 30 L57 44" stroke="rgba(120,40,30,.6)" stroke-width=".6"/>');
  if (z.tusche) s.push('<path d="M58 53 q3 -1 4 1" stroke="' + T + '" stroke-width="1.6" fill="none" stroke-linecap="round"/>');
  // Haartracht
  s.push(haarSVG(sp, haar, haut, u));
  s.push('</g>');
  // Papierkorn über allem
  s.push('<rect width="100" height="110" fill="#000" filter="url(#' + u + 'k)" opacity=".9" style="mix-blend-mode:multiply"/>');
  s.push('</svg>');
  return s.join('');
};
function haarSVG(sp, haar, haut, u) {
  const st = sp.frisur, kap = sp.kappe ? farbe(sp.kappe) : '#1f1b1a', o = 'stroke="' + T + '" stroke-width="1.6" stroke-linejoin="round"';
  const pate = 'rgba(160,170,180,.55)';
  if (st === 'chasen') return '<path d="M30 38 C28 20 38 11 50 11 C62 11 72 20 70 38 C66 30 66 24 60 22 C54 26 46 26 40 22 C34 25 34 30 30 38Z" fill="' + haar + '" ' + o + '/><path d="M42 22 C46 18 54 18 58 22" stroke="rgba(255,255,255,.12)" stroke-width="2" fill="none"/><path d="M46 12 C44 4 48 -1 56 0 C58 4 56 9 54 12Z" fill="' + haar + '" ' + o + '/><path d="M45 11 L55 11" stroke="#efe7d6" stroke-width="2"/>';
  if (st === 'sakayaki' || st === 'junge') return '<path d="M30 38 C28 26 31 20 34 18 L36 30 Z M70 38 C72 26 69 20 66 18 L64 30Z" fill="' + haar + '" ' + o + '/><path d="M36 30 C36 18 42 13 50 13 C58 13 64 18 64 30 C58 26 42 26 36 30Z" fill="' + pate + '" stroke="none"/><path d="M48 10 L52 10 L53 28 L47 28Z" fill="' + haar + '" ' + o + '/>' + (st === 'junge' ? '<path d="M38 30 C42 24 58 24 62 30 C58 34 54 33 50 30 C46 33 42 34 38 30Z" fill="' + haar + '" ' + o + '/>' : '');
  if (st === 'eboshi') return '<path d="M30 40 C28 30 30 24 34 22 L36 34Z M70 40 C72 30 70 24 66 22 L64 34Z" fill="' + haar + '" ' + o + '/><path d="M33 30 C32 18 36 4 48 -2 C58 -6 66 2 68 12 C70 20 68 26 67 31 C56 27 44 27 33 30Z" fill="' + kap + '" ' + o + '/><path d="M44 4 C42 12 42 20 44 27 M56 -1 C58 8 58 18 57 27" stroke="rgba(255,255,255,.12)" stroke-width="1.5" fill="none"/>';
  if (st === 'kahl') return '<path d="M31 36 C31 22 38 14 50 14 C62 14 69 22 69 36" fill="none" stroke="rgba(255,255,255,.25)" stroke-width="2"/><path d="M36 22 C40 17 46 16 50 16" stroke="rgba(255,255,255,.35)" stroke-width="2" fill="none"/>';
  if (st === 'frau') return '<path d="M30 46 C26 26 34 11 50 11 C66 11 74 26 70 46 C68 38 66 30 62 25 C58 22 53 21 50 22 C47 21 42 22 38 25 C34 30 32 38 30 46Z" fill="' + haar + '" ' + o + '/><path d="M50 12 L50 22" stroke="rgba(255,255,255,.15)" stroke-width="1.2"/><path d="M28 80 L34 80" stroke="#efe7d6" stroke-width="3"/>';
  if (st === 'witwe') return '<path d="M30 50 C27 26 35 12 50 12 C65 12 73 26 70 50 C68 40 66 30 61 25 C56 22 44 22 39 25 C34 30 32 40 30 50Z" fill="' + haar + '" ' + o + '/>';
  if (st === 'tuch') return '<path d="M28 38 C24 20 36 8 50 8 C64 8 76 20 72 38 C66 30 60 27 50 27 C40 27 34 30 28 38Z" fill="' + kap + '" ' + o + '/><path d="M70 26 C78 24 84 28 86 34 C80 36 74 34 70 30Z" fill="' + kap + '" ' + o + '/><path d="M34 22 C42 16 58 16 66 22" stroke="rgba(255,255,255,.18)" stroke-width="2" fill="none"/><path d="M31 38 C30 44 30 48 32 50 M69 38 C70 44 70 48 68 50" stroke="' + haar + '" stroke-width="3" fill="none"/>';
  if (st === 'chiyo') return '<path d="M30 42 C27 22 36 11 50 11 C64 11 73 22 70 42 C66 34 62 30 50 29 C38 30 34 34 30 42Z" fill="' + haar + '" ' + o + '/><path d="M30 28 C38 22 62 22 70 28 L70 32 C62 27 38 27 30 32Z" fill="' + kap + '" ' + o + '/><path d="M70 30 L82 28 L80 34Z" fill="' + kap + '" ' + o + '/><path d="M66 14 C76 10 84 16 82 26 C78 22 72 20 66 20Z" fill="' + haar + '" ' + o + '/>';
  if (st === 'traeger') return '<path d="M30 38 C28 20 38 12 50 12 C62 12 72 20 70 38 C64 32 58 30 50 30 C42 30 36 32 30 38Z" fill="' + haar + '" ' + o + '/><path d="M29 30 C38 25 62 25 71 30 L71 35 C62 30 38 30 29 35Z" fill="' + kap + '" ' + o + '/><path d="M70 31 L80 27 L80 35Z" fill="' + kap + '" ' + o + '/>';
  if (st === 'zottel') return '<path d="M28 42 C22 24 32 8 50 8 C68 8 78 24 72 42 C70 34 68 28 64 26 L62 32 L58 24 L54 30 L50 23 L46 30 L42 24 L38 32 L36 26 C32 28 30 34 28 42Z" fill="' + haar + '" ' + o + '/><path d="M40 6 L44 0 M52 6 L54 -1 M60 8 L66 2" stroke="' + haar + '" stroke-width="3"/>';
  if (st === 'vermummt') return '<path d="M27 46 C22 22 34 8 50 8 C66 8 78 22 73 46 C72 54 70 62 66 68 L34 68 C30 62 28 54 27 46Z" fill="' + kap + '" ' + o + '/><path d="M33 34 L67 34 L67 44 L33 44Z" fill="' + haut + '" stroke="' + T + '" stroke-width="1"/><path d="M37 39 Q41 37 45 39 Q41 41 37 39Z M55 39 Q59 37 63 39 Q59 41 55 39Z" fill="' + T + '"/><path d="M36 36 Q41 34 46 36 M54 36 Q59 34 64 36" stroke="' + T + '" stroke-width="1.6" fill="none"/><path d="M72 30 L86 34 L80 40Z" fill="' + kap + '" ' + o + '/>';
  return '';
}
// Kompatibilität: DOM-Element für die Gesprächsleiste
K.bildnisElement = function (id, stimmung, opt) { const d = document.createElement('div'); d.className = 'bildnis'; d.innerHTML = K.bildnisSVG(id, stimmung, opt); return d; };
})(K);
