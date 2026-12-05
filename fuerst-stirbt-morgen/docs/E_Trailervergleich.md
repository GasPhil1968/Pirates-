# E – Vergleich mit zwei Adventure-Videos (Fassung 2.2)

Ziel: an fremdem Material ablesen, **woran man eine gestalterische Entscheidung im Bild erkennt**, **was sie beim Spielen bewirkt** und **wie wir dieselbe Wirkung mit unseren Schauplätzen, Figuren und Assets erreichen** – ohne Aussehen, Figuren oder Material der fremden Spiele zu übernehmen. Unsere Art Direction bleibt: Indigo, Anthrazit, gebrochenes Weiß, dunkles Holz, sparsames Zinnoberrot; Dialog, Beutel und Notizbuch bleiben als drei verschiedene Dinge lesbar, die Kulisse steht im Mittelpunkt.

## 0. Material und Methode

| | Video A | Video B |
| --- | --- | --- |
| Art | Trailer, Montage aus Spielszenen | Spielmitschnitt eines anderen Detektiv-Adventures, durchgehend gespielt |
| Länge, Bild | 40,5 s, 1920 × 1080, 30 fps | 8:39 min, 640 × 360, 25 fps |
| Ton | **keine Tonspur** | **keine Tonspur** |
| Inhalt | 0–25,8 s Spielszenen (Schnitt alle 2–3 s), 26–40,5 s Titelkarte und Logos | Büro, Waldhütte (Verstecken, Schlüssel benutzen), Dach, Flur mit Visitenkarte, langes Gespräch an einer Tür |

- Video A ganz angesehen, dann Szenenwechsel automatisch erkannt, Kontaktbögen alle 0,5 s, Einzelbilder an Übergängen (Textwechsel bei 5,633 s, Knien bei 8,73–8,85 s), Farbwerte aus Pixeln gemessen.
- Video B: Kontaktbögen alle 5 s über die ganze Länge, dann **sekundengenau** die drei Abläufe, die unsere Fragen beantworten: Hütte 0:56–1:43, Visitenkarte 3:40–4:27, Fragen per Notizbuch 5:00–5:15.
- **Video B habe ich erst spät gesehen.** Es kam als zweite Fassung desselben Auftrags, während ich schon an der Umsetzung war. Ausgewertet sind nur diese Abschnitte und die Übersicht, nicht jede Sekunde.
- Gameplay oder nicht: In A sind Cursor und Hotspot-Name nur in einzelnen Einstellungen zu sehen (12,3–15,8 s, 17,6–21,6 s). Die übrigen Einstellungen können Spiel oder vorbereitete Szene sein, deshalb sind Aussagen dazu als **Vermutung** markiert. B ist durchgehend gespielt: Der Mauszeiger bewegt sich, das Inventar wird geöffnet.
- **Ton:** Beide Dateien haben keine Tonspur. Zu Musik, Geräuschen und akustischer Rückmeldung lässt sich daher nichts belegen. Für diesen Teil wäre ein Mitschnitt mit Ton nötig, am besten derselbe Spielabschnitt.
- Unser Spiel: Laden in Akt I über den normalen Spielstart gespielt („Neues Spiel“), am Desktop (1280 × 800, Maus) und als iPhone 13 quer (Touch), jeweils alte Fassung 2.1.1 und neue Fassung 2.2 im selben Zustand. Die Bilder liegen bei den Prüfbildern (siehe D_Pruefbericht).

## 1. Schauplätze und Bildaufbau

| Beobachtung (Zeit) | Woran erkennbar | Wirkung | Bei uns |
| --- | --- | --- | --- |
| A 10,1–12,3 s Hotelhalle, A 19,7–21,6 s Taverne | Sofa, Tisch, Wagen bzw. Lampen und Möbel im Vordergrund, vom Bildrand angeschnitten und fast schwarz; Mittelgrund beleuchtet, Hintergrund hell | drei klar getrennte Tiefenebenen; das Auge springt sofort in den Mittelgrund, wo gespielt wird | Laden: Tresen und Regale im Mittelgrund, kaum dunkler Vordergrund. **Empfehlung**, nicht umgesetzt: je Raum ein dunkles, angeschnittenes Vordergrundstück (Pfosten, Noren-Rand, Laternenschirm) als Silhouette |
| A 17,63–19,6 s Höhle | heller, glatter Boden als begehbare Fläche, Ausgänge als dunkle Öffnungen | man sieht ohne Probieren, wo Ren gehen kann und wo es weitergeht | Unsere Böden sind dunkles Holz mit Maserung, die Gehfläche liest sich schwächer. **Empfehlung:** die Gehfläche ein bis zwei Stufen heller als die Wände, Ausgänge dunkler |
| A 7,83–10,1 s Hotelzimmer | Spuren (Bruchstücke, Buch, Blut) frei auf dem Boden, Diagonalen führen zum Körper | Spuren ohne Suchbild, das Rätsel ist die Deutung | Die Maske liegt auf dem Tresen, gut sichtbar. Durch die Glättung „Bild: gemalt“ werden kleine Gegenstände auf dem Tresen weich. **Empfehlung:** Hotspot-Gegenstände von der Glättung ausnehmen |
| A 12,3–15,8 s Kardinal im dunklen Bogen | rote Figur vor schwarzer Öffnung | maximaler Figur-Grund-Kontrast, man findet die Figur auch im kleinen Bild | Ren in Indigo vor hellem Shōji: guter Kontrast. Tada in Braun vor dunklem Holz: schwach. **Empfehlung:** Sprechstellen der Figuren vor helle Flächen legen |
| B 0:56–1:43 Hütte | warmes Fensterlicht von hinten, Blutfleck als einziger gesättigter Rotton | ein Farbakzent = eine Spur | deckt sich mit unserer Regel „sparsames Zinnoberrot“ |

## 2. Figuren und Animation

| Beobachtung (Zeit) | Wirkung | Bei uns |
| --- | --- | --- |
| A: Figuren etwa 22–28 % der Bildhöhe (Totale 0–2,9 s: 6 %); B im Innenraum etwa ein Drittel (geschätzt) | genug Raum über den Köpfen für Text, die Kulisse bleibt groß | Ren und Tada etwa 40 % der Welthöhe, darüber ist Platz für zwei bis vier Zeilen |
| A 8,73–8,85 s: Die Figur geht zum Körper und **kniet**; genau dann verschwindet die obere Leiste | Untersuchen ist eine sichtbare Handlung, kein Menüeintrag | Vorher: „Ansehen“ ließ Ren unverändert stehen. **Jetzt:** Ren beugt sich (Ding in Brusthöhe) oder hockt sich hin (Ding am Boden), solange der Satz läuft (`lookPose`) |
| B 1:08–1:27: Die Spielerin duckt sich hinter das Sofa und ist halb verdeckt | Verdeckung als Spielhandlung, Tiefe wird glaubhaft | vorhanden: Figuren hinter Tresen und Vordergrund (Raum-Maßstab, Kontaktschatten) |
| A 3,0–7,8 s: Der Sprecher bewegt den Mund, die Hauptfigur ist zu den anderen gedreht | man sieht, wer spricht | Gesten beim Sprechen sind vorhanden; **jetzt** zeigt auch der Zipfel der Sprechzeile auf den Sprecher |

## 3. Cursor, Hotspots und Touch – eine Interaktion vom Hinweis bis zur Rückmeldung

**Video B, 4:11–4:25, Karte in den Briefschlitz** (sekundengenau):
1. 4:11: Mauszeiger auf dem Schlitz. Der Zeiger färbt sich, daneben steht klein „Mail Slot“.
2. 4:16: Der Zeiger geht an den unteren Rand und die Inventarleiste fährt auf. Über dem Zeiger erscheint „Eileen's Card“.
3. 4:17: Klick, die Karte hängt am Zeiger. **Auf allen Stellen im Raum erscheinen kleine Rauten.**
4. 4:18: Über dem Schlitz steht der ganze Satz „Use Eileen's Card on Mail Slot“.
5. 4:19: Klick. Leiste und Rauten verschwinden, die Figur greift zur Tür.
6. 4:25: Die Figur spricht die Bewohnerin darauf an: „I dropped my card in your mailbox“.

**Video A:** Fadenkreuz in Orange, an Ausgängen ein „>“ (17,63 s), der Name der Stelle unten in der Mitte (Höhle, „door“). Abseits einer Stelle steht kein Name (Taverne 19,7 s).

**Bei uns vorher:**
- Mit der Maus gibt es einen Pinselkreis und das Namensschild am Zeiger.
- Mit einem Gegenstand in der Hand steht „Alte Maske → Tada-san“ am Zeiger.
- **Auf Touch gibt es kein Hover.** Langes Drücken zeigt nur Kreise ohne Namen. Mit dem Gegenstand in der Hand stand nur „→ worauf?“ da, die Ziele musste man raten.

**Jetzt:**
- Jede Markierung trägt ihren Namen, auf kleinem dunklem Schild, damit mehrere zugleich die Kulisse nicht zudecken.
- **Solange ein Gegenstand in der Hand ist, bleiben alle möglichen Ziele markiert und benannt.** Ausgänge sind ausgenommen. Die Marken folgen der Kamera, treten zurück, solange gesprochen wird, und verschwinden, sobald der Gegenstand benutzt oder abgelegt ist.
- Ergebnis: Touch bekommt dieselbe Auskunft wie die Maus, nur auf einmal statt nacheinander.
- Kleinigkeit: Das Namensschild unter dem Handlungszettel wurde halb verdeckt; es tritt jetzt zurück, solange der Zettel offen ist, denn der Zettel trägt den Namen selbst.

## 4. Inventar

- **Video A zeigt kein Inventar.** Es zeigt kein Öffnen, Auswählen, Benutzen oder Kombinieren.
  - Zu sehen ist nur eine schmale dunkelbraune Leiste oben (etwa 15 px, oranger Rand, zwei kleine Griffe links und rechts).
  - Sie steht in einigen Einstellungen (7,833–8,800 s, 12,3–15,8 s) und fehlt in anderen.
  - Dass sich daraus Inventar oder Menü herunterziehen, ist eine **Vermutung**.
- **Video B zeigt den ganzen Ablauf:**
  - Unten links liegt ständig ein blasses Taschensymbol.
  - Zeigt man an den unteren Rand, fährt eine dunkle Leiste mit Gegenständen auf (0:59–1:00, 3:49). Über dem Gegenstand unter dem Zeiger steht sein Name.
  - Betrachten: Die Leiste bleibt offen, die Spielerin beschreibt den Gegenstand im Textband oben (3:50–3:54).
  - Daraus folgt ein Notizbuch-Eintrag (3:55). Das Notizbuch öffnet sich, die Zeile wird **sichtbar geschrieben** und blendet dann aus (3:59–4:02).
  - Benutzen: siehe Abschnitt 3.
  - Kombinieren ist im ausgewerteten Teil nicht zu sehen.
- **Bei uns:**
  - Der Beutel liegt am Desktop unter dem Bild, auf dem Handy hinter dem Register „Beutel“.
  - Antippen öffnet die Detailansicht mit „Betrachten / Benutzen / Benutzen mit … / Kombinieren“.
  - Mit „Benutzen mit …“ nimmt Ren den Gegenstand in die Hand.
  - Neue Gegenstände melden sich mit der Karte „In den Beutel“.
  - Das deckt sich mit B. Die Lücke war der Schritt „in der Hand → Ziel finden“ auf Touch, er ist jetzt geschlossen.
  - Die Karte „In den Beutel“ lag genau dort, wo jetzt die Sprechzeile steht. Sie weicht jetzt auf den Boden aus, wenn sich beide überlagern würden.

## 5. Dialoge und Text

| Beobachtung (Zeit) | Wirkung |
| --- | --- |
| A 3,0–7,8 s: Text **ohne Kasten über dem Kopf** des Sprechers, höchstens 3 Zeilen, etwa 53 % der Bildbreite, 1 px dunkle Kontur; Wechsel ohne Überblendung (5,633 s) | Blick bleibt in der Szene, Sprecher und Satz sind eins |
| A: **Stimmfarbe** je Figur: Hauptfigur Orange rgb(224,128,0) – dieselbe Farbe wie Cursor und Hotspot-Name; Nebenfigur gedecktes Braun rgb(120,80,50) (3,0 s), Detektiv Hellgrau rgb(150,150,155) (10,1 s), Frau Flieder rgb(144,96,160) (15,8 s) | man erkennt den Sprecher, ohne hinzusehen, wer den Mund bewegt |
| B: Textband **oben**, dunkel und halbdurchsichtig, mit Porträt-Medaillon: links die Spielerin, rechts das Gegenüber, Mimik wechselt (5:12–5:15) | Sprecher durch Seite und Gesicht, die untere Kante bleibt für das Inventar frei |
| B 3:35–4:40: Stimme **hinter der Tür** steht ohne Porträt über der Tür bzw. Figur in der Szene | Text sitzt dort, wo der Ton herkommt |
| B 5:06: „Fragen“ heißt Notizbuch öffnen und ein Thema (Person, Ort) antippen; dazu Auswahlliste unten mitten im Bild (7:25, 8:35) | was man weiß, wird zur Frage |

**Gemeinsamer Nenner beider Videos:**
- Gesprochenes steht **im Bild**, nicht in einem eigenen Feld unter dem Bild.
- Die Bedienung **tritt zurück**, während gesprochen wird.
- Ein Satz bleibt kurz: höchstens drei Zeilen und etwa die halbe Bildbreite.

**Bei uns vorher:** Jeder Satz stand im Washi-Streifen mit Porträt, am Desktop unter dem Bild, auf dem Handy über dem unteren Fünftel der Welt. Das sind 92 % der Breite, über Füßen und Boden.

**Lange deutsche Sätze:** In unseren 747 gesprochenen Zeilen liegt der Median bei 78 Zeichen, P90 bei 145, P95 bei 166 und das Maximum bei 264. 81 % passen in 120 Zeichen.

**Jetzt:**
- **Gesprochenes steht über dem Kopf des Sprechers, in seiner Stimmfarbe.** Der Kasten ist dunkel und schmal (höchstens 25 em bzw. halbe Bildbreite) und hat einen Zipfel zum Kopf. Er folgt der Figur, bleibt im Bild und verzichtet auf den Zipfel, wenn oben kein Platz ist.
- Zu lange Sätze werden an Satzgrenzen in Stücke von höchstens vier Zeilen geteilt, nötigenfalls an Komma oder Gedankenstrich. Ein „›“ zeigt, dass es weitergeht. Antippen blättert weiter.
- Auf dem Handy quer passen auch 158 Zeichen in ein Stück (Rens erster Satz).
- Antworten zur Wahl, Erzähler und Kreuzverhör bleiben im Streifen mit Porträt, ebenso Stimmen ohne sichtbare Figur. Dort ist der Streifen das richtige Werkzeug: Man liest, vergleicht und entscheidet.
- Der Gesprächsverlauf enthält alles wie bisher.
- Wer lieber alles im Streifen liest: **Einstellungen → Gespräche → „im Streifen“**.
- Tadas Stimmfarbe war fast dieselbe wie Rens (Creme gegen gebrochenes Weiß). Sie ist jetzt ein kühles Hellblau-Grau. Rot und Orange bleiben für Gefahr und Spuren reserviert.
- **Noch offen:** Bunzō (`#d8d2c0`) und Ochika (`#d2c8a0`) liegen ebenfalls nah an Rens `#e9e4d2`, Bunzō steht in Akt III und IV mit Ren im Bild. Kaede (`#c8d2e6`) und Tada liegen nah beieinander, begegnen sich aber nie (Vergangenheit gegen Gegenwart). Nicht geändert, weil die betroffenen Szenen in diesem Versuch nicht einzeln angesehen wurden.

## 6. Atmosphäre und Rückmeldung

- **Ton:** Beide Videos sind stumm (siehe 0). Die Musik eines Trailers ist ohnehin Montage und keine Spielrückmeldung.
- **Bildliche Rückmeldung in B:**
  - Der Zeiger färbt sich über Stellen.
  - Während die Figur geht oder handelt, wird der Zeiger rund (1:05, 4:13).
  - Ein kleines Notizbuch-Symbol blinkt links auf, wenn ein Eintrag dazukommt (3:47).
  - Der Name einer Stelle ändert sich mit dem Wissen: „Sofa“ (1:03) wird zu „Bloody Sofa“ (1:38).
- **Bei uns:** Klangeffekte für Aufnehmen und Fehlgriff, die Karte „In den Beutel“, das Register „Notizbuch“ mit rotem Punkt und die Notiz-Zeile am unteren Bildrand.
  - **Empfehlung:** Stellen nach dem Untersuchen umbenennen („Tresen“ → „Tresen mit Kratzspur“). Dafür hat die Engine schon `name` als Funktion; es ist Inhaltsarbeit je Raum.

## 7. Vergleichstabelle

| Zeitstempel und Beobachtung | Wirkung beim Spielen | Aktueller Stand in unserem Spiel | Konkrete Änderung | Betroffene Szene, Datei oder Asset |
| --- | --- | --- | --- | --- |
| A 3,0–7,8 s, 10,1 s, 15,8 s: Text über dem Kopf, ohne Kasten, ≤ 3 Zeilen, Stimmfarbe je Figur; B 3:35: Stimme hinter der Tür in der Szene | Sprecher und Satz eins, Blick bleibt im Bild | vorher: alles im Washi-Streifen unter bzw. über dem Bild | **umgesetzt:** Sprechzeile über dem Kopf in Stimmfarbe, Zipfel, folgt der Figur, Stücke an Satzgrenzen; Antworten, Erzähler und Kreuzverhör im Streifen; Einstellung „Gespräche“ | `ui.js` (`worldLine`, `sayChunks`, `placeSay`), `engine.js` (`say` → `sid`, `G.speakerPos`), `game.css` (`#say`), `index.html`; alle Räume |
| A 8,73 s: Leiste verschwindet beim Knien; B 0:59, 4:19: Inventar nur auf Zeigen, Taschensymbol blass | Kulisse ganz frei, solange erzählt wird | Register und Fächer immer gleich hell | **umgesetzt:** Während gesprochen wird, dimmen Register und Fächer am Desktop auf 40 % und verschwinden auf dem Handy; der Ortsname tritt zurück | `ui.js` (`hudQuiet`), `game.css` (`#wrap.spricht`) |
| B 4:17–4:18: Gegenstand am Zeiger, Rauten auf allen Zielen, Satz „Use … on …“ | man sieht alle Möglichkeiten, Touch braucht kein Hover | Maus: „Alte Maske → Tada-san“ am Zeiger; Touch: nur „→ worauf?“, Ziele raten; Markierungen ohne Namen | **umgesetzt:** Gegenstand in der Hand → alle Ziele markiert und benannt, bis benutzt oder abgelegt; Markierungen tragen Namen | `ui.js` (`heldMarks`, `drawMarks`, `showMarks`), `game.css` (`.mlab`) |
| A: keine Einblendung über Gesichtern; B 3:59–4:02: Notizbuch öffnet sich neben der Figur und blendet aus | Einblendungen stören nicht beim Lesen | Ortskarte bei 34 % Höhe quer über den Köpfen; Karte „In den Beutel“ dort, wo jetzt Sprechzeilen stehen; Namensschild unter dem Handlungszettel halb verdeckt | **umgesetzt:** Ortskarte oben (8 %) und weicht der ersten Sprechzeile; „In den Beutel“ weicht auf den Boden aus; Schild tritt beim Zettel zurück; erster Hinweis wartet, bis niemand spricht | `game.css` (`.loccard`), `ui.js` (`clueDodge`, `verbMenu`, `firstHint`) |
| A 8,73–8,85 s Knien am Körper; B 1:10 Ducken, 4:19 Griff zur Tür | Untersuchen ist Handlung | Ren steht beim Ansehen still | **umgesetzt:** Ren beugt sich oder hockt sich beim Ansehen, je nach Höhe des Dings, 1,3 s | `engine.js` (`lookPose`, `walkActor`); Posen aus `figure.js` |
| A: jede Figur eigene Textfarbe | Sprecher ohne Hinsehen erkennbar | Tada `#e0d0b0` fast wie Ren `#e9e4d2` | **umgesetzt:** Tada `#b7c3dd`; Regel: keine zwei Stimmen gleicher Helligkeit und gleichen Tons in einem Raum | `cast.js` |
| A 10,1 s / 19,7 s: dunkle, angeschnittene Vordergrund-Silhouetten | drei Tiefenebenen, Blick in den Mittelgrund | wenig Vordergrund | Empfehlung: je Raum ein Vordergrundstück als Silhouette | `scenery.js` / `world.js`, Räume mit Tiefe (Laden, Garderobe, Archiv) |
| A 17,63 s: heller Boden, dunkle Ausgänge, Zeiger „>“ an Ausgängen | Wege ohne Probieren | Holzböden dunkel; Ausgänge mit graublauer Markierung | Empfehlung: Gehfläche heller als die Wände; eigenes Ausgangs-Zeichen am Mauszeiger | `world.js` (Bodenfarben), `ui.js` (Hover) |
| A 7,83 s: Spuren klar auf freiem Boden | Spuren ohne Suchbild | Glättung „Bild: gemalt“ macht kleine Dinge weich | Empfehlung: Hotspot-Dinge nach der Glättung scharf darüberzeichnen | `world.js` (`bgSmooth`), Gegenstände der Räume |
| B 1:03 → 1:38: „Sofa“ wird „Bloody Sofa“ | Wissen sichtbar im Bild | Namen fest | Empfehlung: Namen nach dem Untersuchen ändern (Engine kann es schon) | `act1.js` … `act5.js` |
| B 3:55–4:02: Notizbuch-Eintrag sichtbar geschrieben | was Ren lernt, landet sichtbar im Notizbuch | Notiz-Zeile unten und roter Punkt am Register | Empfehlung: neuen Eintrag beim nächsten Öffnen kurz „nachschreiben“ (Strich für Strich) | `book.js` |
| B 5:06: Fragen über Themen im Notizbuch | Wissen wird zur Frage | feste Antwortlisten je Figur, Beweise im Kreuzverhör | nicht übernehmen: unsere Antwortlisten sind kuratiert und die Kreuzverhöre nutzen das Notizbuch schon | – |
| B: Textband oben mit Porträt-Medaillons | Sprecher durch Gesicht und Seite | Porträts im Streifen | bewusst nicht übernommen: über dem Kopf ist auf dem Handy quer näher am Sprecher; Porträts bleiben für Wahl und Kreuzverhör | – |

## 8. Die fünf wichtigsten Änderungen und warum in dieser Reihenfolge

1. **Sprechzeile im Bild, in Stimmfarbe.**
   - Sie wirkt in jeder Szene und bei fast jedem der 747 Sätze.
   - Sie behebt die größte Abweichung von beiden Videos: Der Text war vom Sprecher getrennt und lag auf dem Handy über einem Fünftel der Kulisse.
   - Alles andere baut darauf auf.
2. **Bedienung tritt zurück, solange gesprochen wird.**
   - Erst damit gehört das Bild der Szene, wie in A (Leiste weg beim Knien) und B (Inventar nur auf Zeigen).
   - Billig, und eine direkte Folge von 1.
3. **Ziele mit Namen, solange ein Gegenstand in der Hand ist.**
   - Schließt die eine echte Lücke für Touch im Kern-Kreislauf: Gegenstand benutzen, Figur darauf ansprechen.
   - Steht hinter 1 und 2, weil es nur die Gegenstands-Momente betrifft, nicht jeden Satz.
4. **Einblendungen weichen Gesichtern und Text aus.**
   - Ohne diese Regel erzeugt 1 neue Überlagerungen: Ortskarte über Rens erstem Satz, „In den Beutel“ hinter Tadas Antwort.
   - Eine Folgepflicht von 1, aber im Spiel seltener.
5. **Untersuchen sichtbar.**
   - Verbessert Gefühl und Lesbarkeit von „Ansehen“, löst aber kein Bedienproblem. Deshalb zuletzt.

Danach folgen die Empfehlungen ohne Umsetzung in diesem Versuch: Gehfläche heller und Vordergrund-Silhouetten (Raumkunst, je Raum), scharfe Hotspot-Dinge trotz Glättung, Namen nach dem Untersuchen, Notizbuch-Eintrag sichtbar nachschreiben.

## 9. Was sich auf das ganze Spiel übertragen lässt

- **Regel Text:**
  - Wer im Bild steht und spricht, spricht über dem eigenen Kopf, in eigener Farbe.
  - Wer wählt, vergleicht oder verhört, liest im Streifen.
  - Die Engine entscheidet das bereits für alle Räume, Akte und Figuren. Es braucht keine Änderung am Inhalt.
- **Regel Stimmfarben:** Jede neue Figur bekommt eine Stimmfarbe, die sich in Ton **und** Helligkeit von Rens gebrochenem Weiß und von den anderen Figuren im selben Raum unterscheidet. Rot und Orange bleiben Gefahr und Spuren vorbehalten.
- **Regel Bedienung:** Solange erzählt wird, tritt jede Bedienung zurück. Sie kommt mit der Kontrolle wieder, ohne zwischen zwei Sätzen zu flackern.
- **Regel Einblendungen:** Ortskarte, Fundkarte, Hinweise und Zettel weichen Gesichtern und Sprechzeilen aus. Wichtiges steht oben oder auf dem Boden, nie quer über den Köpfen.
- **Regel Touch:** Alles, was die Maus beim Überfahren erfährt (Namen, mögliche Ziele), muss auf Touch ohne Überfahren sichtbar werden: Markierungen mit Namen, Ziele beim Gegenstand in der Hand.
- **Regel Raumkunst** (noch umzusetzen):
  - Gehfläche heller als die Wände.
  - Ein dunkles, angeschnittenes Vordergrundstück je Raum.
  - Spuren und Hotspot-Dinge scharf, die Kulisse darf weich sein.
  - Sprechstellen der Figuren vor ruhige, helle Flächen.
