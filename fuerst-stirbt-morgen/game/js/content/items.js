/* items.js — alle Gegenstände mit Beschreibung, Fehlversuchen und Kombinationen. */
(function (FS) {
'use strict';
FS.items({
  maske_alt: { name: 'Alte Maske', look: async function (A) { await A.sag('Weißes Holz, nachgedunkelt. Ein Flussgott mit halb geschlossenen Augen. Innen drei eingelegte Holzpflöcke über einem alten Riss.'); if (A.f('p0.geloest')) await A.sag('Mond über drei Wellen. Das Zeichen meines Herrn. Ich hab es drei Jahre lang nicht gesehen und es trotzdem jede Nacht vor mir gehabt.'); } },
  maske: { name: function (G) { return G.flags.maskeRepariert ? 'Flussgott-Maske (repariert)' : 'Flussgott-Maske'; },
    look: async function (A) {
      if (A.f('maskeRepariert')) { await A.sag('Jetzt sieht sie aus wie die Maske in Tada-sans Laden. Bis auf das Alter. Welle, Mond, Kiefer. Kiris Pflöcke sitzen, als wären sie schon immer da gewesen.'); return; }
      await A.sag('Dieselbe Maske wie im Laden. Nur jünger. Der Riss ist frisch, und innen fehlen die drei Pflöcke. Die Reparatur, die ich vor einer Stunde gesehen habe, hat noch niemand gemacht.');
      if (A.erstmals('maske.look2')) await A.sag('Eine Maske kann nicht zweimal existieren. Sagt der Verstand. Der Verstand war noch nie im Theater.');
    },
    use: async function (A) {
      if (A.G.act >= 4 && A.room && A.room.maskUse) return A.room.maskUse(A);
      await A.sag('Aufsetzen? Hier sieht mich mindestens eine Person. Oder ein Vogel. Und wenn nicht – ich will nicht wissen, wo ich lande, bevor ich weiß, wo ich bin.');
    },
    fail: 'Die Maske ist kein Werkzeug. Sie ist ein Gesicht. Man benutzt sie nicht an Dingen.' },
  staebchen: { name: 'Totenstäbchen', look: 'Zwei Essstäbchen aus der Reisschale auf dem Totenaltar. Man steckt sie senkrecht in den Reis, für den Verstorbenen. Der Verstorbene hat sich beschwert, dass sie schief stecken.', fail: 'Mit Stäbchen kann man vieles greifen. Das hier nicht.' },
  futter: { name: 'Ärmelfutter', look: async function (A) { await A.sag('Ein Fetzen Seidenfutter, nachtblau, aus einem Männerärmel gerissen. Darauf gestickt: ein goldener Mond über drei Wellen. Das Abzeichen der alten Torwache.'); await A.sag('Unser Abzeichen. Wir trugen es innen, am Herzen, weil der alte Fürst Prunk nicht leiden konnte. Wer trägt es heute noch?'); } },
  kissen: { name: 'Sitzkissen', look: 'Ein rotes Sitzkissen vom Zuschauerplatz. Platt gesessen von Leuten, die drei Stunden lang einem Fürsten beim Totsein zusehen mussten.', fail: 'Das Kissen gehört auf den Boden. Auf einen bestimmten Fleck am Boden.' },
  zettel: { name: 'Lieferzettel', look: async function (A) { await A.doku('Lieferzettel', 'Speicher Ost, Reis, vierzig Ballen.\nAusgegeben am 9. Tag des 10. Monats (Vorjahr).\nEmpfänger: Kumazō vom Ostdorf, Familie Ryōhei, Witwe des Tōbei.\nÜbergabe per Fähre über den Fluss.\n\nGezeichnet mit dem Siegel der Speicherverwaltung.'); await A.sag('Kumazō ist in der ersten Flut ertrunken. Ich habe ihn selbst noch rufen hören. Er bekommt Reis wie ein Lebender.'); if (A.f('wasserzeichen')) await A.sag('Und das Papier trägt das Wasserzeichen „Mondhase“.'); },
    use: async function (A) { await A.sag('Gegen das Licht halten? Dazu brauche ich eine Lampe, die mehr hergibt als dieser trübe Himmel.'); } },
  schriftprobe: { name: 'Schriftprobe', look: 'Ein Übungsblatt aus Bunzōs Schreibstube. Zwölfmal dasselbe Zeichen für „Trauer“, jedes besser als das davor. Beim elften hat er geweint, man sieht den Fleck.' },
  bestellung: { name: 'Abschrift Bestellbuch', look: async function (A) { await A.doku('Aus Ayames Bestellbuch (Abschrift)', 'Mondhase-Papier, neue Schöpfung, erste Bütte: Frühling dieses Jahres.\nAbnehmer: Schreibstube des Kanzlers – zweihundert Bogen, dazu Zinnober.\nVermerk Ayame: „Kauft kein Trauerpapier. Weint aber ständig.“'); } },
  knotenschnur: { name: 'Knotenschnur', look: async function (A) { await A.sag('Tomes Pegeltagebuch. Ein Knoten pro Tag, je dicker, desto höher das Wasser. Ein roter Faden markiert das Laternenfest, den 15. Tag des 7. Monats.'); if (!A.f('pegelGezaehlt')) await A.sag('Ich müsste vom roten Faden aus bis zum dicksten Knoten zählen. Am besten in Ruhe, nicht im Boot.'); else await A.sag('Vom Laternenfest bis zum dicksten Knoten: Der höchste Pegel war am 9. Tag des 10. Monats. Da fuhr keine Fähre. Da fuhr nicht mal ein Fisch freiwillig.'); },
    use: async function (A) { if (A.f('pegelGezaehlt')) return A.sag('Ich habe schon gezählt: 9. Tag des 10. Monats, höchster Pegel.'); await A.sag('Also. Roter Faden: Laternenfest, 15. Tag des 7. Monats. Dann Knoten für Knoten …'); await A.wait(400); await A.sag('Sieben Monat hat dreißig Tage, … der achte, der neunte … der dicke Knoten, dick wie eine Faust: der 9. Tag des 10. Monats.'); A.set('pegelGezaehlt'); A.notiz('Pegel: Höchstes Hochwasser am 9. Tag des 10. Monats im Vorjahr (Tomes Knotenschnur). Keine Fähre möglich.'); A.aufgabe(); } },
  sackfaden: { name: 'Knotenfaden', look: 'Ein Stück Sackschnur mit einem merkwürdigen Knoten: zweimal umschlungen, dann durch sich selbst gesteckt. Hält wie verheiratet, geht aber mit einem Zug am richtigen Ende auf.', use: 'Ich zupfe am kurzen Ende. Der Knoten fällt auseinander, als hätte er nur darauf gewartet. Ich binde ihn wieder. Den Trick vergesse ich nicht mehr.' },
  reisball: { name: 'Reisbällchen', look: 'Ein Reisbällchen, in ein Blatt gewickelt. Tome hat es mir mitgegeben, ohne ein Wort. Wie die Schale.', use: 'Ich habe Hunger. Aber am Hof im Wasser haben Kinder mehr Hunger als ich.' },
  trommelhaut: { name: 'Alte Trommelhaut', look: 'Eine gerissene Hirschhaut von Suzus alter Schultertrommel. Gut genug, um daraus Leim zu kochen. Zu schade zum Wegwerfen, sagt Suzu. Zu laut zum Behalten, sagen die Nachbarn.' },
  leim: { name: 'Hautleim', look: 'Nikawa, aus Hirschhaut gekocht. Riecht wie ein nasser Hund, der in einer Tempelküche geschlafen hat. Hält Holz zusammen, das Jahrhunderte halten soll.' },
  gedicht: { name: 'Siegesgedicht', look: async function (A) { await A.doku('Siegesgedicht (Abschrift, noch ungelesen)', '„Am Tor, das er verließ,\nkehrt Ren zurück, die Klinge hell –\nder Fluss hat ihn gewaschen,\nund wer ihn Feigling nannte,\nverneigt sich vor dem Sieger.“\n\n– geschrieben am Morgen, vor dem Duell'); await A.sag('Ein Siegesgedicht auf mich. Für ein Duell, das noch nicht stattgefunden hat. Jemand ist sehr zuversichtlich. Ich bin es nicht.'); } },
  spielverbot: { name: 'Spielverbot', look: async function (A) { await A.doku('Verfügung des Kanzlers', 'Der Schauspielerin Suzu vom Fluss ist das Auftreten in der Burgstadt untersagt, bis sie sich für die unerhörte Darbietung „Der Fürst und sein Spiegel“ öffentlich entschuldigt.\n\nDie Verfügung erlischt, wenn das Original vernichtet wird.\n\nGez. Sugino Ukon, Kanzler'); await A.sag('„Erlischt, wenn das Original vernichtet wird.“ Und das Original liegt in Bunzōs Schreibstube, unter einem Briefbeschwerer in Form einer Kröte.'); } },
  spiegel: { name: 'Bronzespiegel', look: 'Suzus Handspiegel aus poliertem Bronze. Sie sagt, er lügt freundlicher als jeder Höfling. In der Sonne wirft er einen Lichtfleck, so hell wie ein Ruf.' },
  wolle: { name: 'Wollknäuel', look: 'Rosa Wolle. Tada-san strickt. Natürlich strickt er.' },
  teeschale: { name: 'Teeschale', look: 'Tada-sans Teeschale. Noch warm. Gras-grüner Tee, so stark, dass er widerspricht.' },
  urkunde: { name: 'Erlass des alten Fürsten', look: async function (A) { await A.doku('Erlass des Fürsten Mizuhara Tadaoki', 'In der Nacht des Hochwassers befehle ich:\n\nDie Speicher sind zu öffnen, der Reis an die Familien am Fluss zu geben.\nDer Wächter Hayami Ren verlässt das Tor auf meinen Befehl, um die Kinder aus dem Wasser zu holen.\nDer Kanzler Sugino Ukon hat Reis an fremde Heere verkauft. Ich stelle ihn heute Nacht am Tor zur Rede.\n\nMit meinem Siegel. Mond über drei Wellen.'); await A.sag('Mein Name. Mein Befehl. Drei Jahre lang lag die Wahrheit in einer Schublade.'); } },
  halburkunde: { name: 'Halbe Urkunde', look: async function (A) { await A.doku('Erlass des Fürsten Mizuhara Tadaoki (angesengt)', 'In der Nacht des Hochwassers befehle ich:\n\nDie Speicher sind zu öffnen …\nDer Wächter Hayami Ren verlässt das Tor auf meinen Befehl …\nDer Kanzler Sugino Ukon hat Reis an fremde … [verbrannt]\n\n[Das Siegel ist verbrannt.]'); await A.sag('Ohne Siegel ist es ein Brief. Mit Zeugen ist es eine Geschichte. Ich habe beides halb.'); } }
});
FS.combos({
  'zettel+knotenschnur': async function (A) { if (!A.f('pegelGezaehlt')) return A.sag('Erst muss ich wissen, an welchem Tag der dickste Knoten war. Zählen hilft.'); await A.sag('Zettel: Fähre am 9. Tag des 10. Monats. Schnur: höchster Pegel am 9. Tag des 10. Monats. Eine Fähre im Hochwasser ist so wahrscheinlich wie ein ehrlicher Kanzler.'); A.set('widerspruchFluss'); A.notiz('Widerspruch: Der Zettel nennt eine Fährfahrt am Tag des höchsten Hochwassers.'); },
  'zettel+bestellung': async function (A) { if (!A.f('wasserzeichen')) return A.sag('Ich weiß noch nicht, auf welchem Papier der Zettel steht.'); await A.sag('Mondhase-Papier gibt es erst seit diesem Frühling. Der Zettel ist auf das Vorjahr datiert. Er wurde nachträglich geschrieben.'); A.set('widerspruchPapier'); A.notiz('Widerspruch: Der Zettel ist auf Papier geschrieben, das es am angegebenen Tag noch nicht gab.'); },
  'trommelhaut+leim': 'Aus dem Leim wird keine Trommel mehr. Leider.',
  'maske+leim': 'Leim allein reicht nicht. Kiri soll das machen. Wenn ich das selbst klebe, sieht der Flussgott hinterher aus wie mein Onkel.',
  'futter+maske': 'Das Futter und die Maske tragen dasselbe Zeichen. Mond über drei Wellen. Zwei Dinge aus derselben Nacht.',
  'staebchen+maske': 'Ich stochere nicht mit Totenstäbchen in einem Gott herum.',
  'wolle+teeschale': 'Wolle in den Tee. Das wäre ein Verbrechen gegen beides.'
});
})(FS);
// Kurzbeschreibungen für die Detailansicht im Beutel (die ausführliche Betrachtung bleibt beim Ansehen)
FS.ITEM_KURZ = {
  maske_alt: 'Weißes Holz, nachgedunkelt. Ein Flussgott mit halb geschlossenen Augen, innen drei eingelegte Pflöcke über einem alten Riss.',
  maske: 'Dieselbe Maske wie in Tada-sans Laden – nur jünger. Ein Gesicht, das man nur ungesehen trägt.',
  futter: 'Ein Fetzen Ärmelfutter, im Kampf abgerissen. Eingestickt: das Zeichen der Torwache.',
  zettel: 'Ein Lieferzettel: vierzig Ballen Reis für eine Witwe am Fluss. Gutes Papier, zu gut für eine Speicherliste.',
  bestellung: 'Eine Seite aus Ayames Bestellbuch: wer wann welches Papier gekauft hat.',
  knotenschnur: 'Tomes Pegelschnur. Ein Knoten pro Tag, dick bei hohem Wasser, ein roter Faden fürs Laternenfest.',
  gedicht: 'Ein Siegesgedicht in schöner Schrift, bezahlt und fertig zum Vorlesen.',
  spielverbot: 'Das Original von Suzus Spielverbot, mit dem Siegel der Schreibstube.',
  urkunde: 'Der Erlass der Flutnacht, mit dem Siegel des alten Fürsten. Was darin steht, kann einen Kanzler stürzen.',
  halburkunde: 'Eine halb verbrannte Urkunde. Der Text ist zu lesen, das Siegel fehlt.'
};
