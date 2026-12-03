/* raetsel2.js — Charakterentwicklung und zwei neue Rätsel.
   · Jūbeis Weg: Entscheidungen zählen als Mitgefühl (jin), Pflicht (gi) oder Wahrhaftigkeit (makoto) und färben
     Kämpfe, Notizen und den Epilog. Nuis Vertrauen wächst mit Taten, nicht mit Worten.
   · Ryōsais Geheimkästchen (Akt II): vier Leisten mit geschnitzten Zeichen; die Reihenfolge stammt aus der
     Erinnerung „Der Fuß zuerst“. Darin: ein Brief, der nie abgeschickt wurde.
   · Kintsugi (Epilog): der weggeschliffene Ausbruch der achten Schale wird mit dem passenden Scherben, Lack und
     Gold gefüllt – man muss den richtigen Scherben nach Nuis Zeichnung wählen und richtig drehen.
   · Notizbuch: Eindrücke von Personen, die sich ändern (Überholtes wird durchgestrichen), und Begriffe. */
(function (K) {
'use strict';
const sag = function (w, t, o) { return K.sag(w, t, o); };
K.weg = function (art) { const S = K.GS; S.weg = S.weg || {}; S.weg[art] = (S.weg[art] || 0) + 1; };
K.vertrauen = function (grund) { const S = K.GS; S.vertrauenGruende = S.vertrauenGruende || {}; if (S.vertrauenGruende[grund]) return; S.vertrauenGruende[grund] = 1; S.nuiVertrauen = (S.nuiVertrauen || 0) + 1; };

// ---------------------------------------------------------------- Ryōsai: Erscheinung für Brustbild und Notizbuch
K.BES.ryosai = { name: 'Ryōsai', haut: 's4', haar: 'g4', frisur: 'chasen', kleid: 'lang', farbe: 'g1', ueber: 'dobuku', ueberFarbe: 'n1', obi: 'i2', schuh: 'tabi', gross: 0.96, breite: 0.95, alt: true };

// ---------------------------------------------------------------- Dinge und Beleg
K.DINGE.kaestchen = { name: 'Ryōsais Geheimkästchen', kurz: 'Kästchen', akk: 'das Kästchen', icon: 'kaestchen', nah: 'kaestchen', text: 'Kaum größer als eine Hand, aus Holz mit eingelegten Mustern, ohne Schloss. Vorn vier schmale Leisten, in jede ist ein Zeichen geschnitten. Auf dem Deckel mein Name, in seiner Hand.' };
K.beweise({
  ryosaiBrief: { titel: 'Ryōsais Brief an mich', art: 'gesehen', quelle: 'sein Geheimkästchen', thema: 'Ryōsai und mich', ikon: 'brief',
    text: 'Nie abgeschickt. Die Tusche ist kaum ein paar Tage alt. Er schreibt, dass ich mit dem Stück auf dem Markt recht hatte – und dass er es drei Tage später wusste. <span class="hand">„Verzeih mir nicht zu schnell. Aber sieh weiter hin.“</span>' }
});
K.IKON.kaestchen = function (g) { g.poly([[3, 9], [7, 5], [21, 5], [17, 9]], 'w5'); g.rect(3, 9, 14, 11, 'w3'); g.poly([[17, 9], [21, 5], [21, 16], [17, 20]], 'w2'); for (let i = 0; i < 4; i++) g.rect(5 + i * 3, 11, 2, 7, i % 2 ? 'w5' : 'w4'); g.px(6, 13, 'i1'); g.px(9, 15, 'i1'); g.px(12, 12, 'i1'); g.px(15, 16, 'i1'); g.hl(3, 16, 9, 'n3'); };
K.IKON.brief = function (g) { g.rect(5, 4, 14, 16, 'g6'); g.rect(5, 4, 14, 1, 'g4'); for (let i = 0; i < 5; i++) g.hl(7, 16, 7 + i * 2, 'i2'); g.rect(13, 16, 4, 3, 'v2'); };

// ---------------------------------------------------------------- Geheimkästchen
const ZEICHEN = { fuss: 'Ring mit Kerbe', leib: 'Bauchlinie', rand: 'Lippe', glasur: 'drei Tropfen' };
const LAGE = ['rand', 'glasur', 'fuss', 'leib'];           // so sitzen die Leisten von links nach rechts
const RICHTIG = ['fuss', 'leib', 'rand', 'glasur'];        // Erst der Fuß. Dann der Leib. Dann der Rand. Zuletzt die Glasur.
function leisteMalen(g, x, y, art, oben) {
  const dy = oben ? -10 : 0;
  if (oben) g.rect(x, y + 62, 22, 3, 'i1');
  g.rect(x, y + dy, 22, 62, 'w5'); g.rect(x, y + dy, 22, 2, 'w6'); g.rect(x + 21, y + dy, 1, 62, 'w3');
  const cx = x + 11, cy = y + dy + 31;
  if (art === 'fuss') { g.ell(cx, cy, 8, 4, 'w1'); g.ell(cx, cy, 6, 2, 'w5'); g.rect(cx + 4, cy - 4, 3, 3, 'w5'); }
  if (art === 'leib') { for (let i = -7; i <= 7; i++) { const yy = Math.round(cy - 6 + (i * i) / 6); g.px(cx + i, yy, 'w1'); g.px(cx + i, yy + 1, 'w1'); } }
  if (art === 'rand') { g.rect(cx - 8, cy - 1, 16, 2, 'w1'); g.rect(cx - 9, cy - 3, 2, 3, 'w1'); g.rect(cx + 7, cy - 3, 2, 3, 'w1'); }
  if (art === 'glasur') { [-5, 0, 5].forEach(function (o) { g.rect(cx + o - 1, cy - 6 + Math.abs(o) / 2, 2, 6, 'w1'); g.ell(cx + o, cy + 1 + Math.abs(o) / 2, 2, 2, 'w1'); }); }
}
K.NAH.kaestchen = {
  titel: 'Ryōsais Geheimkästchen', w: 288, h: 162,
  start: function (S) { return { folge: [], fehler: 0, offen: !!S.flags.kaestchenOffen, gelesen: false }; },
  text: function (st) { return st.offen ? 'Unten springt eine flache Lade auf. Darin ein gefaltetes Blatt und ein gepresstes Ahornblatt.' : 'Vier Leisten, jede mit einem geschnitzten Zeichen. Eine lässt sich ein Stück nach oben schieben – aber nur die richtige.'; },
  malen: function (g, st) {
    g.rect(0, 0, 288, 162, 'n0'); g.rect(0, 130, 288, 32, 'n1');
    g.poly([[60, 40], [82, 22], [250, 22], [228, 40]], 'w4'); g.poly([[228, 40], [250, 22], [250, 118], [228, 136]], 'w2');
    g.rect(60, 40, 168, 96, 'w3');
    for (let i = 0; i < 21; i++) { const x = 62 + i * 8; g.poly([[x, 50], [x + 4, 44], [x + 8, 50]], i % 3 === 0 ? 'n3' : i % 3 === 1 ? 'w6' : 'w1'); g.poly([[x, 126], [x + 4, 132], [x + 8, 126]], i % 3 === 1 ? 'n3' : i % 3 === 2 ? 'w6' : 'w1'); }
    for (let i = 0; i < 4; i++) leisteMalen(g, 78 + i * 36, 58, LAGE[i], st.offen || st.folge.indexOf(LAGE[i]) >= 0);
    if (st.offen) { g.rect(98, 132, 92, 26, 'w2'); g.rect(98, 132, 92, 2, 'w4'); g.rect(108, 138, 40, 16, 'g6'); g.hl(112, 144, 142, 'i2'); g.hl(112, 144, 146, 'i2'); g.rect(140, 149, 5, 4, 'v2'); g.poly([[160, 150], [168, 138], [176, 146], [172, 152], [164, 154]], 'r3'); g.line(168, 152, 162, 157, 'r2'); }
  },
  punkte: function (st) { if (st.offen) return []; return LAGE.map(function (art, i) { return { id: art, name: 'Leiste: ' + ZEICHEN[art], r: [78 + i * 36, 52, 22, 70], tippen: async function (st, api) {
    if (st.folge.indexOf(art) >= 0) return;
    const soll = RICHTIG[st.folge.length];
    if (art === soll) {
      st.folge.push(art); K.Ton && K.Ton.effekt('holz'); api.neu();
      if (st.folge.length === 4) { st.offen = true; K.GS.flags.kaestchenOffen = true; K.Ton && K.Ton.effekt('richtig'); api.neu(); api.text('Unten springt eine flache Lade auf. Darin ein gefaltetes Blatt und ein gepresstes Ahornblatt.'); }
      else api.text('Die Leiste gleitet nach oben und bleibt stehen. Ein leises Klicken im Inneren.');
    } else {
      st.folge = []; st.fehler++; K.Ton && K.Ton.effekt('klack'); api.neu();
      api.text(st.fehler >= 2 ? '*Alles springt zurück. Er hat mir die Reihenfolge einmal gesagt, in seinem Arbeitszimmer. Wie man eine Schale ansieht.*' : 'Ein Klacken – alle Leisten springen zurück. Nicht diese, nicht jetzt.');
    }
  } }; }); },
  dom: function (d, st) { if (!st.gelesen) return; const b = K.UI.el('div', 'brief'); b.innerHTML = '<p>Jūbei,</p><p>du hattest recht mit dem Stück auf dem Markt. Drei Tage später habe ich es noch einmal angesehen – den Fuß zuerst, wie ich es dir beigebracht habe. Dann wusste ich es.</p><p>Ich habe es niemandem gesagt. Nicht deinem Herrn, nicht dir. Ein Schätzer, der sich irrt, ist ein Mensch. Einer, der es zugibt, hat keine Kunden mehr. So habe ich gedacht, dreizehn Jahre lang.</p><p>Wenn du das liest, habe ich es endlich gesagt. Oder ich bin nicht mehr dazu gekommen.</p><p>Verzeih mir nicht zu schnell. Aber sieh weiter hin.</p><p class="unterschrift">Tsuji Ryōsai</p>'; d.appendChild(b); },
  knoepfe: function (st) {
    if (!st.offen) return [];
    if (!st.gelesen) return [{ t: 'Den Brief lesen', an: true, f: function (st, api) { st.gelesen = true; K.Ton && K.Ton.effekt('papier'); api.text(''); } }];
    return [{ t: 'Weiter', an: true, f: async function (st, api) {
      await api.sag('jubei', '*Die Tusche ist kaum ein paar Tage alt. Er hat das geschrieben, als er schon wusste, was mit den Schalen war.*');
      await api.sag('jubei', '*Dreizehn Jahre. Und ich habe nie gefragt.*');
      const w = await K.frage([{ t: '„Nui soll ihn lesen. Es ist auch ihr Vater.“', id: 'makoto' }, { t: '„Das bleibt zwischen ihm und mir.“', id: 'jin' }], 'jubei');
      K.weg(w); K.GS.flags.briefWahl = w;
      if (w === 'makoto') await api.sag('jubei', '*Ich gebe ihn ihr, wenn ich sie das nächste Mal sehe.*');
      else await api.sag('jubei', '*Sie trägt schon genug von ihm. Das hier trage ich.*');
      api.ende('offen');
    } }];
  },
  zu: function (S, st) { if (st.offen) { S.flags.kaestchenOffen = true; K.weg_ && K.hat('kaestchen') && K.weg_('kaestchen'); K.beweis('ryosaiBrief'); } }
};
K.aufgaben([{ id: 'a2_kaestchen', akt: 2, t: 'Ryōsais Geheimkästchen öffnen (freiwillig).', sichtbar: function (S) { return K.hat('kaestchen') || !!S.flags.kaestchenOffen; }, fertig: function (S) { return !!S.flags.kaestchenOffen; },
  hilfe: ['Vier Leisten, vier Zeichen. Er hat dir einmal gesagt, in welcher Reihenfolge man eine Schale ansieht.', 'Die Erinnerung vor Akt II: „Erst der Fuß. Dann der Leib. Dann der Rand. Zuletzt das Licht auf der Glasur.“ Welches Zeichen gehört zu welchem Teil?', 'Schiebe in dieser Reihenfolge: Ring mit Kerbe (Fuß, der Standring), Bauchlinie (Leib), Lippe (Rand), drei Tropfen (Glasur).'] }]);

// ---------------------------------------------------------------- Kintsugi: der Ausbruch der achten Schale
const SCHERBEN = [
  { farbe: 'c3', r: 9, name: 'rötlicher Scherben', falsch: 'Rot gebrannt. Nuis Zeichnung zeigt einen grauen Scherben.' },
  { farbe: 'g4', r: 6, name: 'kleiner grauer Scherben', falsch: 'Zu klein. Er fiele in die Lücke wie ein Kiesel in einen Brunnen.' },
  { farbe: 'g4', r: 9, name: 'grauer Scherben' },
  { farbe: 'i2', r: 9, glasur: true, name: 'schwarz glasierter Scherben', falsch: 'Glasiert. Der Standring einer Mino-Schale bleibt unglasiert – sonst klebte sie im Ofen fest.' },
  { farbe: 'g4', r: 12, name: 'großer grauer Scherben', falsch: 'Zu groß. Er ragte über den Ring hinaus.' }
];
const RING = { x: 92, y: 84, R: 40, r: 30 }, LUECKE = 7, ZIEL = 3; // Lücke rechts oben (315°), die Rundung muss zur Mitte zeigen (135°)
function halbscheibe(g, cx, cy, r, stufe, col, rand) {
  const a = stufe * Math.PI / 4, dx = Math.cos(a), dy = Math.sin(a);
  for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { const d = x * x + y * y; if (d > r * r || x * dx + y * dy < 0) continue; const am = d > (r - 1.2) * (r - 1.2) || Math.abs(x * dx + y * dy) < 0.8; g.px(Math.round(cx + x), Math.round(cy + y), rand && am ? rand : col); }
}
function lueckeMitte() { const a = LUECKE * Math.PI / 4; return [RING.x + Math.cos(a) * RING.R, RING.y + Math.sin(a) * RING.R]; }
K.NAH.kintsugi = {
  titel: 'Kintsugi', w: 288, h: 162,
  start: function () { return { wahl: null, dreh: 6, fertig: false }; },
  text: 'Links der Fuß der achten Schale, von unten. Wo der Ausbruch war, fehlt ein Stück Standring. Rechts O-Fumis Scherben, oben Nuis Zeichnung des Fußes.',
  malen: function (g, st) {
    g.rect(0, 0, 288, 162, 'n0');
    g.ell(RING.x, RING.y, 58, 58, 'i1'); g.ell(RING.x, RING.y, RING.R, RING.R, 'g4'); g.ell(RING.x, RING.y, RING.r, RING.r, 'i2');
    g.korn(RING.x - RING.R, RING.y - RING.R, RING.R * 2, RING.R * 2, ['g3', 'g5'], 0.05, 9);
    g.ell(RING.x, RING.y, RING.r, RING.r, 'i2');
    const m = lueckeMitte();
    if (!st.fertig) halbscheibe(g, m[0], m[1], 9, ZIEL, 'i1');
    else { const s = SCHERBEN[st.wahl]; halbscheibe(g, m[0], m[1], s.r, ZIEL, s.farbe, 'y4'); }
    // Nuis Zeichnung: Ring in Tusche, Farbprobe, Maß der Lücke
    g.rect(176, 8, 104, 46, 'g6'); g.ell(200, 31, 15, 15, 'i2'); g.ell(200, 31, 11, 11, 'g6'); halbscheibe(g, 211, 20, 4, ZIEL, 'g6'); g.rect(224, 18, 10, 10, 'g4'); g.hl(240, 272, 23, 'i3'); g.hl(240, 266, 29, 'i3'); g.rect(224, 34, 10, 2, 'i2'); g.rect(224, 38, 18, 2, 'v2');
    // Scherbenschale
    g.rect(170, 62, 112, 92, 'w2'); g.rect(170, 62, 112, 2, 'w4');
    SCHERBEN.forEach(function (s, i) { const x = 190 + (i % 3) * 36, y = 86 + Math.floor(i / 3) * 40; if (st.fertig && i === st.wahl) return; const d = st.wahl === i ? st.dreh : 6; halbscheibe(g, x, y, s.r, d, s.farbe, s.glasur ? 'i3' : null); if (st.wahl === i) { g.hl(x - 12, x + 12, y + 15, 'v2'); } });
  },
  punkte: function (st) { if (st.fertig) return []; return SCHERBEN.map(function (s, i) { return { id: 's' + i, name: s.name, r: [176 + (i % 3) * 36, 72 + Math.floor(i / 3) * 40, 28, 30], markiert: st.wahl === i, tippen: function (st, api) { st.wahl = i; st.dreh = 6; K.Ton && K.Ton.effekt('klack'); api.text('Gewählt: ' + s.name + '. Drehen, dann einsetzen.'); } }; }); },
  knoepfe: function (st) {
    if (st.fertig) return [{ t: 'Fertig', an: true, f: function (st, api) { api.ende(true); } }];
    return [
      { t: 'nach links drehen', wenn: function (st) { return st.wahl !== null; }, f: function (st) { st.dreh = (st.dreh + 7) % 8; K.Ton && K.Ton.effekt('papier'); } },
      { t: 'nach rechts drehen', wenn: function (st) { return st.wahl !== null; }, f: function (st) { st.dreh = (st.dreh + 1) % 8; K.Ton && K.Ton.effekt('papier'); } },
      { t: 'Einsetzen', an: true, wenn: function (st) { return st.wahl !== null; }, f: async function (st, api) {
        const s = SCHERBEN[st.wahl];
        if (s.falsch) { api.falsch(); api.text(s.falsch); return; }
        if (st.dreh !== ZIEL) { api.falsch(); api.text('Der richtige Scherben. Aber seine Rundung muss zur Mitte des Rings zeigen, wie die Lücke.'); return; }
        st.fertig = true; api.richtig(); K.Ton && K.Ton.effekt('tempelglocke');
        api.text('Lack in die Fuge, dann Gold darauf. Der Bruch bleibt sichtbar. Das ist der Sinn.');
      } }
    ];
  }
};

// ---------------------------------------------------------------- Eindrücke im Notizbuch: was ich über jemanden denke
const v = function (n) { return function (S) { return (S.nuiVertrauen || 0) >= n; }; };
const f = function (k) { return function (S) { return !!S.flags[k]; }; };
const b = function (id) { return function () { return K.hatB(id); }; };
K.NOTIZEN = {
  jubei: [
    { t: 'Ich zähle Kisten für Leute, die mir nicht zuhören. Das genügt mir.', bis: f('erinnerungFuss') },
    { t: 'Er hat mir beigebracht, den Fuß zuerst anzusehen. Vergessen habe ich es nicht. Ich habe es nur nicht mehr für ihn getan.', wenn: f('erinnerungFuss'), bis: f('erinnerungMarkt') },
    { t: 'Ich hatte recht mit dem Stück. Ob ich recht hatte, ihn vor allen bloßzustellen, habe ich mich dreizehn Jahre nicht gefragt.', wenn: f('erinnerungMarkt'), bis: f('kaestchenOffen') },
    { t: 'Er hat es gewusst und aufgeschrieben. Abgeschickt hat er es nicht. Gefragt habe ich auch nicht.', wenn: f('kaestchenOffen') },
    { t: 'Ich habe Tōta laufen lassen. Wer für ein paar Kupferstücke zusticht, ist noch kein verlorener Mann.', wenn: function (S) { return S.flags.wegTota === 'jin'; } },
    { t: 'Ich habe nach der Wache gerufen. Sie kam nicht. Gerufen habe ich trotzdem.', wenn: function (S) { return S.flags.wegTota === 'gi'; } },
    { t: 'Ich wollte von Tōta die Wahrheit. Er hat mir gesagt, was alle sagen: einer, der zahlt.', wenn: function (S) { return S.flags.wegTota === 'makoto'; } },
    { t: 'Zum ersten Mal seit meinem Amt habe ich die Klinge gezogen. Nicht für einen Herrn. Für einen Träger.', wenn: f('kampf4') }
  ],
  ryosai: [
    { t: 'Mein Lehrer. Seit Jahren kein Wort.', bis: f('erinnerungFuss') },
    { t: 'Er sah zuerst den Fuß an. „Wer zuerst die Glasur bewundert, hat schon verloren.“', wenn: f('erinnerungFuss'), bis: b('gutachtenbuch') },
    { t: 'Er hat eine Liste gesiegelt, die er nicht geprüft hatte. Mein alter Vorwurf – nur später.', wenn: b('gutachtenbuch'), bis: b('widerrufEntwurf') },
    { t: 'Er wollte sein Siegel zurückziehen. Dafür ist er gestorben.', wenn: b('widerrufEntwurf') }
  ],
  nui: [
    { t: 'Sie hält mich für den Mann, der ihren Vater bloßgestellt hat. Sie hat nicht unrecht.', bis: v(1) },
    { t: 'Sie traut mir, solange ich nichts verspreche, was ich nicht halten kann.', wenn: v(1), bis: v(2) },
    { t: 'Sie zeichnet, was sie sieht, nicht was man sehen will. Wie er. Ich arbeite gern mit ihr.', wenn: v(2) }
  ],
  soan: [
    { t: 'Ein Verwalter, der sein Haus über alles stellt. Höflich wie eine geschlossene Tür.', bis: f('gestaendnis') },
    { t: 'Er hat sein Haus über alles gestellt. Auch über einen Menschen.', wenn: f('gestaendnis'), bis: function (S) { return !!S.ende; } },
    { t: 'Dreißig Jahre Treue, am Ende ein Kistendeckel. Ich verstehe ihn. Das macht es nicht besser.', wenn: function (S) { return !!S.ende; } }
  ],
  tota: [
    { t: 'Kiheis Schläger. Ein Messer, keine Haltung.', bis: f('wegTota') },
    { t: 'Ich habe ihn laufen lassen. Am Kamo stand er zwischen den Booten und hat nicht gekämpft.', wenn: function (S) { return S.flags.wegTota === 'jin' && S.flags.kampf2; } },
    { t: 'Am Kamo kam er wieder. Diesmal hielt er das Messer fester.', wenn: function (S) { return S.flags.wegTota && S.flags.wegTota !== 'jin' && S.flags.kampf2; } }
  ],
  chiyo: [
    { t: 'Eine Botin, die mehr sieht, als sie sagt.', bis: b('chiyoSahSoan') },
    { t: 'Sie hat gesagt, was sie gesehen hat, obwohl es sie ihre Stellung kosten kann.', wenn: b('chiyoSahSoan') }
  ],
  ofumi: [{ t: 'Sie verkauft Scherben und hält ihr Wort. Ihr Wort ist mehr wert als die Scherben.' }],
  genshichi: [{ t: 'Blind, und er hört mehr als alle anderen. Er sagt genau, was er gehört hat – nicht mehr.' }],
  kanbei: [
    { t: 'Ein Samurai, der seinem Herrn dient, ohne unehrenhaft zu werden. Er weiß noch nicht, dass das bald zweierlei ist.', bis: function (S) { return !!S.ende; } },
    { t: 'Am Ende hat er getan, worum man ihn bat. Seine Klinge hat nicht gezittert.', wenn: function (S) { return !!S.ende; } }
  ],
  gonroku: [
    { t: 'Ein Träger, der wegläuft. „Wer nichts genommen hat, rennt nicht“, sagt Nui.', bis: b('gonrokuUnterschlug') },
    { t: 'Er hat zwei Pfänder genommen – und kam in der Nacht zurück, um eines davon wiederzubringen.', wenn: b('gonrokuUnterschlug') }
  ],
  kihei: [{ t: 'Er schreibt, was man ihm diktiert, und verdient an dem, was man ihm nicht diktiert.' }],
  matsu: [{ t: 'Dreizehn, kehrt den Hof und hört vom Dachboden aus mehr, als Kihei lieb ist.' }],
  masuya: [{ t: 'Er hat eine Schale in schlechtem Glauben gekauft und ihren Fuß glattschleifen lassen. Den Bruch wollte er nicht sehen.', wenn: function (S) { return S.akt >= 4; } }]
};
K.notizen = function (id) { const S = K.GS; return (K.NOTIZEN[id] || []).filter(function (n) { return !n.wenn || n.wenn(S); }).map(function (n) { return { t: n.t, alt: !!(n.bis && n.bis(S)) }; }); };

// ---------------------------------------------------------------- Begriffe
K.BEGRIFFE = [
  ['Rōnin', 'Ein Samurai ohne Herrn: ohne Lohn, ohne Haus, mit zwei Schwertern und zu viel Zeit.'],
  ['Mekiki', 'Ein Schätzer für Teegerät und Kunst. Sein Siegel unter einem Gutachten macht aus einem Gefäß einen Wert.'],
  ['Keishi', 'Der Verwalter eines Adelshauses: Vorräte, Löhne, Schulden – und das Siegel des Hauses.'],
  ['Kamigyō und Shimogyō', 'Die Oberstadt mit Palästen und Residenzen und die Unterstadt der Händler. Zwei Stadtkerne, verbunden über die Muromachi-Straße.'],
  ['Kamo', 'Der Fluss im Osten. An seinem Kiesbett wird gehandelt, gewaschen, gespielt – und nachts gekämpft.'],
  ['Machiya', 'Das Stadthaus der Händler: schmal zur Straße, tief nach hinten, vorn der Laden mit Gitter und Noren.'],
  ['Noren', 'Stoffbahnen vor dem Eingang, meist mit dem Zeichen des Hauses. Hängt der Noren draußen, ist geöffnet.'],
  ['Chanoyu', 'Der Weg des Tees. Wer eine berühmte Schale besitzt, zeigt sie seinen Gästen – und gewinnt Ansehen.'],
  ['Mino', 'Töpfergegend östlich von Kyōto. Ihre schwarzen Teeschalen sind in diesen Jahren begehrt.'],
  ['Standring', 'Der Fuß einer Schale. Er bleibt unglasiert und zeigt den Scherben – wer ihn lesen kann, erkennt die Schale.'],
  ['Siegel', 'Ein Stempel ersetzt die Unterschrift. Wer sein Siegel zurückzieht, nimmt sein Wort zurück.'],
  ['Shinobi', 'Kundschafter und Boten im Dienst von Häusern und Händlern. Sie kämpfen, wenn es sein muss – lieber werfen sie.'],
  ['Kamae', 'Die Haltung vor dem Schlag. Wer sie lesen kann, weiß, was kommt. Darum täuschen gute Fechter an.'],
  ['Seppuku', 'Der Freitod eines Samurai, um Ehre zu wahren oder eine Strafe selbst zu tragen. Ein Sekundant, der Kaishakunin, beendet ihn mit einem Streich.'],
  ['Kintsugi', 'Zerbrochenes Geschirr wird mit Lack gefügt, die Naht mit Gold bestreut. Der Bruch wird nicht versteckt, er gehört zum Stück.'],
  ['Geheimkästchen', 'Ein Kästchen ohne Schloss, das sich nur öffnet, wenn man seine Leisten in der richtigen Reihenfolge schiebt. Ryōsai hat seines selbst gebaut; berühmt werden solche Kästchen erst zweihundert Jahre später.'],
  ['Hyōshigi', 'Zwei Klapphölzer. Später kündigen sie im Kabuki an, dass sich der Vorhang hebt – hier kündigen sie einen Akt an.'],
  ['Tenshō', 'Die Jahresdevise dieser Zeit. Das vierzehnte Jahr Tenshō ist das Jahr 1586.'],
  ['Mon', 'Die kleine Kupfermünze. Hundert davon auf einer Schnur sind ein ordentlicher Vorschuss.']
];

// ---------------------------------------------------------------- Akte: Zeichen und Haiku
const KANJI = ['', '第一幕', '第二幕', '第三幕', '第四幕', '第五幕'];
const HAIKU = ['',
  'Asche im Morgen –\nacht Kästen, leicht wie ein Hauch.\nDer Besen kehrt fort.',
  'Sieben Schalen ruhn\nbei fremden Gläubigern, stumm.\nDie achte fehlt noch.',
  'Die Laute verstummt\nmitten im Vers. Die Glocke\nzählt, was keiner sah.',
  'Ahorn im Teeraum –\nein Fuß, glatt wie ein Gebet.\nWas schliff man hinweg?',
  'Regen auf dem Hof –\ner nimmt sein Siegel zurück.\nDann nur noch Stille.'];
K.AKT_ZEICHEN = KANJI; K.AKT_HAIKU = HAIKU;
})(K);
