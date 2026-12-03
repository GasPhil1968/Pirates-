/* start.js — Start, Offline-Speicher, Spielanleitung. */
(function (K) {
'use strict';
K.VERSION = K.VERSION || '1.0.0';
K.ANLEITUNG_HTML = [
  '<h3>Worum es geht</h3><p>Kyōto, Herbst 1586. Ein Lager in Shimogyō ist abgebrannt, acht schwarze Teeschalen sollen verbrannt sein, und der Schätzer, der sie prüfen sollte, ist tot. Du bist Mizuno Jūbei, Rōnin und früherer Bestandsverwalter. Der Tote war dein Lehrer.</p>',
  '<h3>Bedienung</h3><ul>',
  '<li><b>Tippen/Klicken auf den Boden:</b> Jūbei geht hin.</li>',
  '<li><b>Tippen auf eine Person oder ein Ding:</b> ein Menü mit dem, was dort möglich ist – Ansehen, Sprechen, Nehmen, Genau untersuchen. Jūbei geht hin, wendet sich zu und handelt.</li>',
  '<li><b>Tragetuch (Reiter oben links, Taste I):</b> das Tuch entrollt sich. Gegenstand antippen → er liegt groß vor dir, mit Ansehen, Genau untersuchen oder „Benutzen mit …“ und dann das Ziel antippen. Oder den Gegenstand auf eine Person, ein Ding oder einen anderen Gegenstand ziehen. Jede Ziehbewegung hat diese Tipp-Alternative.</li>',
  '<li><b>Gespräche:</b> Antwort antippen. Ein rotes Siegel markiert neue, wichtige Fragen. Weiter mit einem Tipp ins Gespräch (oder Leertaste). Lange Texte lassen sich darin rollen (Wischen, Mausrad, Pfeiltasten). Der <b>Gesprächsverlauf</b> („Verlauf“ am Gespräch oder Taste L) zeigt alles Gesagte.</li>',
  '<li><b>Am Bildrand</b> stehen nur zwei Reiter: Notizbuch (N) und Tragetuch (I). <b>Alle Stellen zeigen:</b> lange auf die Szene drücken oder Tab. <b>Innehalten</b> (Esc oder die kleine Lasche oben rechts) enthält Stadtplan, Hilfe, Sichern, Laden, Einstellungen und Gesprächsverlauf.</li></ul>',
  '<h3>Das Notizbuch</h3><p>Alles Wichtige landet im Notizbuch, getrennt nach <b>selbst gesehen</b>, <b>von jemandem gehört</b> und <b>daraus geschlossen</b>. Wähle einen Eintrag und tippe „Gegenüberstellen …“, dann einen zweiten: Passen beide zusammen, entsteht ein Schluss. Passen sie nicht, sagt Jūbei, warum. Falsche Schlüsse kosten nichts; sie stehen danach durchgestrichen unter „Theorien“. Unter „Personen“ steht, was du über jemanden weißt, unter „Orte“, wo du gewesen bist, unter „Offene Fragen“, was ansteht – dort gibt es zu jeder Aufgabe auch drei Stufen Hilfe.</p>',
  '<p>Die <b>Tagesuhr</b>: Niemand in diesem Kyōto nennt eine Uhrzeit. Zeit erschließt sich aus Alltagshandlungen – Reis wartet, Lampen werden angezündet, Brei wird gegessen, Schalen werden gespült. Lege sie in die richtige Reihenfolge, und Widersprüche werden sichtbar.</p>',
  '<h3>Hilfe und Aufgaben</h3><p>„Aufgaben“ zeigt, was ansteht. „Hilfe“ gibt zu jeder offenen Aufgabe drei Stufen: einen Schubs, einen deutlichen Hinweis, zuletzt die Lösung.</p>',
  '<h3>Kämpfe</h3><p>Du kämpfst selbst. Der Gegner verrät seinen Angriff durch seine Haltung: Waffe über dem Kopf → <b>Oben</b> (↑, nach oben wischen), tief in den Knien → <b>Unten</b> (↓, springen), Spitze zurückgezogen oder Griff in den Ärmel → <b>Seite</b> (← →, ausweichen). Hebt er die Waffe und zögert, ist es eine Finte: nichts tun. Wer spät und richtig liest, pariert vollkommen und kann mit <b>Schlag</b> (Leertaste, kurz tippen) kontern. Wer alle Haltung verliert, kann es noch einmal versuchen, den Kampf als Film ansehen oder einfach weitergehen. In den Einstellungen: selbst kämpfen, als Film, überspringen; leicht, normal, schwer. Sōans Ende bleibt eine inszenierte Szene.</p><p><b>Hinweis:</b> Das Spiel zeigt Blut, Tote und eine Enthauptung. Menü → „Blut und Härte: aus“ entfernt Blut und blendet die Seppuku-Szene vor dem Schnitt ab.</p>',
  '<h3>Speichern</h3><p>Bei jedem Ortswechsel wird automatisch gesichert. Im Menü gibt es drei weitere Speicherplätze. Nach dem ersten vollständigen Laden läuft die Netlify-Fassung auch ohne Netz.</p>',
  '<h3>Ton</h3><p>Jedes Viertel klingt anders. Alles Hörbare, auch das Lied des Lautenspielers, steht zusätzlich als Text im Bild – das Spiel ist ohne Ton vollständig lösbar.</p>'
].join('');
function start() {
  K.init(); K.UI.init();
  K.UI.titel();
  if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0 && !window.KYO_ARTEFAKT) {
    navigator.serviceWorker.register('sw.js').then(function () {
      navigator.serviceWorker.addEventListener('message', function (e) { if (e.data === 'offline-bereit') document.getElementById('offline').textContent = 'Offline bereit ✓'; });
      if (navigator.serviceWorker.controller) navigator.serviceWorker.controller.postMessage('pruefen');
    }).catch(function () { /* ohne Offline-Speicher */ });
  }
  // Test-Zugang: liefert nur Positionen und Zustände, ändert nichts
  window.KYO = { duell: function () { return K.Kampf.duellZustand ? K.Kampf.duellZustand() : null; },
    gs: function () { return K.GS; },
    raum: function () { const r = K.raumAktuell(); return r && r.id; },
    hotspots: function () { return K.hotspotsAktiv().map(function (h) { const r = K.hsRect(h); const p = K.bildschirmPunkt(r[0] + r[2] / 2, h.figur ? r[1] + r[3] * 0.45 : r[1] + r[3] / 2); return { id: h.id, name: K.hotspotName(h), x: p[0], y: p[1], ausgang: !!h.ausgang }; }); },
    punkt: function (x, y) { return K.bildschirmPunkt(x, y); },
    skript: function () { return K.inSkript(); },
    kamera: function () { return K.kamera(); },
    schnell: function (v) { K.schnell = v; }
  };
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})(K);
