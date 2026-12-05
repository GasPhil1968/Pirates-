# F – Inventar, Gespräche und Bild neu gestaltet (Fassung 2.3)

Vorbild war ein Spielmitschnitt von *Kathy Rain* (Datei `46bfb6c5-….mov`, 8:39 min, 640 × 360, 25 fps). Übernommen wurden Abläufe und Ordnungsprinzipien, keine Bilder, Figuren, Texte oder das Aussehen. Story, Rätsellogik, Gesprächszweige, Spielstände und alle deutschen Spielertexte sind unverändert. Neu sind nur Bedientexte wie „worauf?“, „Zeigen“ und „Ansehen“.

## 0. Material und Grenzen

- **Ausgabe:** Welche Ausgabe gezeigt wird (Original oder Director's Cut), lässt sich aus dem Mitschnitt nicht bestimmen. Es gibt keinen Titelbildschirm und kein Versions-Overlay. Alles hier bezieht sich nur auf das Gezeigte.
- **Spielszenen und Filmszenen:** Ausgewertet wurden nur Stellen mit sichtbarem Zeiger und Bedienelementen. Die Teile ohne Bedienung (Einstieg, Übergänge) dienten nur der Bildanalyse.
- **Nicht im Mitschnitt belegt, also nicht übernommen:**
  - ob eine bereits gewählte Antwort in der Antwortliste ausgegraut wird;
  - ob ein erschöpftes Thema durch eine neue Spur wieder „neu“ wird;
  - ob Gegenstände im Gespräch per Ziehen gezeigt werden.

  Für diese drei Punkte gibt es eine eigene Lösung (§ 3), keine Nachahmung.

## 1. Zeitmarken → Entscheidungen

| Zeit im Mitschnitt | Beobachtung (nur Spielszenen) | Entscheidung für *Der Fürst stirbt erst morgen* |
| --- | --- | --- |
| 0:20, 2:05 (außen) · 0:56, 1:38 (Hütte innen) · 3:51 (Flur) | Ein heller Blickpunkt pro Bild, Ausgänge als dunkle Öffnungen mit Lichtkante. Vordergrundteile rahmen das Bild. Figuren stehen auf deutlichem Boden mit Schatten. | Bühne: Totenaltar als Blickpunkt im Lichtkegel, Ausgänge links (Noren) und rechts (Mondspalt mit Trittsteinen), indigoblauer Vorhang im Vordergrund, Dielen vor dem Podium (§ 4) |
| 3:50–3:54 | Ein Gegenstand wird beschrieben, ohne dass sich ein Fenster über das Bild legt. Der Text steht im Band oben. | Kein Ansehen-Fenster mehr: Ren sagt den Satz, dazu kurz eine kleine Karte mit Symbol und Namen (`#itemcard`). Die Welt bleibt sichtbar. |
| 4:15–4:18 | Die Inventarleiste fährt in etwa 0,5 s hoch. Der gewählte Gegenstand hängt am Zeiger, die Zeile heißt „Benutze X mit Y“, Ziele bekommen Rauten. Die Leiste bleibt offen. | Antippen = in die Hand. Der Gegenstand folgt der Maus (`#heldcur`), oben steht „Totenstäbchen · worauf?“, Ziele sind markiert und benannt. Ein Tipp auf den Boden läuft hin und behält den Gegenstand. Kein „Benutzen mit …“-Zwischenschritt. |
| 5:03–5:08 | Themen werden mitten im Gespräch gewählt, ohne das Gespräch zu verlassen. | Gesprächstafel mit Knopf „Zeigen“ im Kopf. Ein Gegenstand aus dem Beutel wird direkt in der Tafel gezeigt, danach kehrt dieselbe Tafel zurück (`presentItem`). |
| 5:12–5:15 | Sprecherband oben mit Porträt; der Ausdruck wechselt mit der Zeile. | Sprechzeile über dem Kopf (aus 2.2), dazu jetzt ein Porträt für alle außer Ren, mit Ausdruck je nach Zeile (`portraitExpr`). Während des Zeigens steht der gezeigte Gegenstand als Chip am Porträt. |
| 5:52–5:54 | Notizbuch: gefragte Themen grau, neue hell. | Antworten sind „neu“ (Zinnober-Raute), „gefragt“ (hohle aschgraue Raute) oder „Ende“ (kursiv mit Pfeil). Gespeichert wird in `GS.seen` (`q:npc:k`), also auch über das Neuladen hinaus. |
| 7:27–8:37 | Die Antwortliste ist ein dunkler, durchscheinender Kasten nahe am Zeiger: ◆ vor jeder Zeile, „Zurück“ am Ende. Das Bild bleibt sichtbar. | `#wahl` ist eine dunkle Tafel **in** der Welt. Platziert wird sie so, dass Köpfe, Register und Ren frei bleiben (`placeChoice`). Die creme Tafel unter bzw. über der Welt ist entfernt. |

## 2. Inventar

**Ablauf:** öffnen → erkennen → wählen → Ziel sehen → benutzen.
- **Öffnen:** Am Desktop liegt der Beutel immer offen unter der Welt. Auf dem Handy öffnet ein Tipp auf „Beutel“ eine Leiste. Sie schließt sich von selbst, sobald ein Gegenstand gewählt oder in die Welt getippt wird; der Tipp geht dabei nicht verloren.
- **Erkennen:** Namen stehen immer unter dem Symbol, nicht nur beim Überfahren. Neu Gefundenes trägt eine kleine Zinnober-Raute.
- **Wählen:** Antippen nimmt den Gegenstand in die Hand. Oben erscheint ein Schild mit Symbol, Name, „worauf?“ sowie den Knöpfen „Ansehen“ und „×“. Der Platz im Beutel ist zinnoberrot getönt.
- **Ziel sehen:** Alle möglichen Stellen sind markiert und benannt; die Namen weichen einander aus. Die Welt bleibt bedienbar: Laufen, Kamera, Ausgänge. Kein Schließen von Hand nötig.
- **Benutzen:** Ziel antippen. Mehrere Stellen übereinander → kleine Auswahl.
- **Wechseln und Abbrechen:**
  - anderen Gegenstand antippen = kombinieren (misslingt es, bleibt der erste in der Hand);
  - denselben antippen, „×“ oder Rechtsklick = ablegen.
- **Ansehen:** Rechtsklick, langes Drücken (520 ms) oder „Ansehen“ im Schild.
- **Zeigen:** Gegenstand in der Hand auf eine Figur, oder im Gespräch über „Zeigen“.
- **Erfolg und Misserfolg:**
  - Erfolg: die Szene läuft, der Gegenstand verschwindet oder verwandelt sich.
  - Misserfolg: Ren sagt den Fehlsatz, das Schild schüttelt sich kurz, **der Gegenstand bleibt in der Hand**. Ein neuer Versuch kostet einen Tipp.
- **Symbol:** Die Totenstäbchen sahen im Beutel aus wie ein Pinsel. Jetzt sind es zwei helle Stäbchen mit Reiskörnern an den Spitzen, in denselben Farben wie auf dem Altar (Stilreferenz, Bild 4).
- **Kleiner und voller Beutel:** Klein: 2 Gegenstände in der Bühne (Abnahmetest). Voll: 17 Gegenstände, 15 davon für den Test per Skript eingesetzt. Der Streifen ist dann breiter als das Bild (Handy 898 statt 658 px). Wischen schiebt ihn, auch wenn das Wischen auf einem Gegenstand beginnt; am Desktop auch das Mausrad. Pfeile ‹ › stehen an den Seiten und dämpfen sich am Ende. Lange Namen werden mit „…“ gekürzt, der volle Name steht im Schild und beim Ansehen. Gemessen: Handy 6 Tipps (2 × hingehen, Beutel, wischen, Stäbchen, Kotarō) bis zur Reaktion, Desktop 5. Gefunden und behoben: Auf Touch ließ sich der volle Streifen nicht wischen, wenn der Finger auf einem Gegenstand aufsetzte.

## 3. Gespräche

- **Zeile:** Wer spricht, steht im dunklen Kasten über dem Kopf (aus 2.2), jetzt mit Porträt. Kurze Zeilen bleiben kurz: Der Kasten passt sich in Breite und Höhe dem Text an (`fitBox`), auch das Band für Erzähler und Kreuzverhör.
- **Antwortwahl:** Tafel `#wahl` in der Welt. Kopfzeile mit Porträt, Name und „Zeigen“, darunter die Antworten mit Rauten. Auf Touch ist jede Zeile mindestens 44 px hoch. Viele Antworten scrollen innerhalb der Tafel mit Hinweis „mehr“. Tasten 1–9 wählen.
- **Übergang:** Die Tafel erscheint erst, wenn die letzte Zeile fertig ist. Danach ist sie **320 ms lang taub** (`arming`, CSS `pointer-events: none`). Ein Tipp, der die letzte Zeile weiterklickt, kann also keine Antwort darunter treffen. Gemessen: ein früher Tipp wählt nichts (`null`), ein späterer wählt richtig.
- **Themen, Antworten, Beweise:**
  - Themen sind die Antworten der Tafel, mit Zustand „neu“, „gefragt“ und „Ende“.
  - Beweise sind Gegenstände aus dem Beutel, gezeigt über „Zeigen“ oder direkt aus der Hand.
  - Wird ein neuer Gegenstand gefunden, gelten Antworten, die davon abhängen, wieder als „neu“ (`t:npc` speichert den Beutelstand beim letzten Gespräch).
  - Das Notizbuch bleibt Nachschlagewerk, keine dritte Ablage.
- **Ein Weg statt drei Menüs:** Spur sehen → nehmen → zu der Figur → „Zeigen“ oder Gegenstand aus der Hand → Reaktion → zurück in dieselbe Tafel.
- **Gesicht bleibt sichtbar:** Die Tafel meidet Köpfe von Ren und Gesprächspartner. Während der entscheidenden Zeile stehen Porträt (mit Ausdruck), gezeigter Gegenstand und die Figur in der Welt gleichzeitig im Bild.
- **Randfälle (iPhone 13 quer, emuliert):**

  | Fall | Ergebnis |
  | --- | --- |
  | Längste deutsche Zeile | geteilt in Stücke ≤ 144 Zeichen, 13,8 % der Welt |
  | Kürzeste („Wer war hier?“) | 6,8 %, ohne Umbruch |
  | Erzählerband | 18,5 % |
  | Größte Antwortgruppe (10) | 27,6 % mit Scrollen; Ziele mindestens 44 px |

## 4. Bild: Bühne im Burghof

Analysiert wurden drei Einstellungen aus dem Mitschnitt: Hütte innen (0:56/1:38), Außenansicht (0:20/2:05) und Flur (3:51). Daraus abgeleitet und umgesetzt (`act1.js`, `world.js`, `icons.js`):
- **Blickpunkt:** Totenaltar mit weißer Reisschale, zwei hellen Stäbchen, Ahnentafel mit Goldlinie und Kerze. Ein Lichtkreis über Bahre und Altar hebt ihn von der Wand ab.
- **Ausgänge:**
  - links eine dunkle Öffnung mit indigo Noren und einem Lichtstreif am Boden;
  - rechts ein mondheller Spalt zwischen zwei Pfosten mit drei Trittsteinen.
- **Tiefe:** Bühnenvorhang (Indigo, drei weiße Mon-Ringe) im Vordergrund vor den Figuren. Dunkle Stufe und Dielen vor dem Podium, damit der Boden eine Kante hat.
- **Figuren:**
  - Gonsuke rückt an den Altar.
  - Vor dem Podium gilt die Lichtkurve der dunklen Seite (`figLut`), damit niemand im Dunkeln leuchtet.
  - Füße stehen auf einer klaren Kante mit Kontaktschatten.
  - Laufen ohne Rutschen bleibt wie in 2.2.
- **Glättung:** Die Hintergrundglättung verschluckte die dünnen Stäbchen. Neu ist die Raum-Option `smooth: 'fein'`: zwei schwächere Durchgänge statt drei.
- **Rätselobjekt:** Auf dem iPhone 13 quer (Skala 2,34) ist das Stäbchenpaar etwa 12 × 28 px groß, hell auf dunklem Lack, neben der roten Kerze. Im Beutel hat es dieselbe Form (Stilreferenz, Bilder 1 und 4).
- **Palette:** Indigo `#202b54`, Holzkohle `#14161a`, Nachtboden `#201f28`, Altweiß `#f4ece5`, dunkles Holz `#3f3131`, Zinnober `#d86244` sparsam. Alle ocker- und cremefarbenen Tafeln (Gesprächsstreifen, Ansehen-Fenster, Menüs, Namensschilder, Fundkarte) sind dunkel und durchscheinend.

**Was als Nächstes profitieren würde:**
- **Orte:**
  - Tadas Laden: Blickpunkt Maske im Fenster, Ausgang zur Gasse;
  - Burghof bei Tag;
  - Werkstatt von Meister Jōun: das Rätselkästchen als Lichtinsel;
  - Flussufer: Vordergrund-Schilf;
  - Gerichtshof in Akt V: Rahmen durch Vorhänge, wie hier.
- **Figuren:** Kontaktschatten und `figLut` für alle Räume mit starkem Hell-Dunkel; Porträt-Ausdrücke für Nebenfiguren, die bisher nur ein Gesicht haben.
- **Gegenstände:** Symbole, deren Szenenbild abweicht, nachzeichnen (z. B. Ärmelfutter, Wächterplättchen); dünne Gegenstände in Räumen mit starker Glättung auf `smooth: 'fein'` stellen.

## 5. Ausgangslage und Ergebnis (gleiche Lage, gleiche Auflösung)

Lage: Bühne im Burghof nach dem Kampf, Stäbchen im Beutel, Kotarō noch nicht befragt. Desktop 1280 × 800 (Welt 1280 × 576), iPhone 13 quer emuliert (Welt 750 × 338). Abdeckung = Anteil der Welt, der von Bedienung verdeckt ist (Rasterzählung). Klicks = bewusste Klicks ohne Laufen.

| Zustand | 2.2 Desktop | 2.3 Desktop | 2.2 Handy | 2.3 Handy |
| --- | --- | --- | --- | --- |
| Erkunden | 0 % | 0 % | 4,1 % | 4,1 % |
| Beutel offen | 0 % (unter der Welt) | 0 % | 24,8 % | 21,3 % |
| Gegenstand ansehen | **100 %** (Fenster) | Karte, ca. 2 % | **100 %** | Karte, ca. 5 % |
| Gegenstand in der Hand | 5,6 % | 5,3 % | 17,7 % | 17,6 % |
| Figur spricht | 2,0 % | 3,4 % (mit Porträt) | 4,4 % | 8,4 % |
| Antwortwahl | creme Streifen außerhalb der Welt, Köpfe weit weg vom Text | 10,7 %, Tafel in der Welt, Köpfe frei | 19,7 % (creme Streifen) | 28,8 %, Köpfe frei |
| **Klicks: Stäbchen Kotarō zeigen** | 3 (Stäbchen → „Benutzen mit …“ → Kotarō) | **2** | 4 (+ Beutel) | **3** |
| **Klicks: Stäbchen an der Ritze** | 3 | **2** (nach Fehlversuch: 1) | 4 | **2** (nach Fehlversuch: 1) |
| Erzwungenes Wegklicken | Ansehen-Fenster „Zurück“; Boden-Tipp mit Gegenstand → „ins Leere fuchteln“ und Gegenstand weg | keines | wie Desktop | keines |

Auf dem Handy deckt die Antworttafel mehr ab als der alte Streifen. Dafür liegt sie neben den Figuren statt über ihnen, und die Köpfe sind frei. Der alte Streifen schnitt die zweite Antwort ab und verdeckte Rens Beine und den Boden.

## 6. Testbericht

**Physische Geräte: keine.** Es stand kein echtes Telefon, Tablet und keine echte Maus an einem echten Bildschirm zur Verfügung. Alle Touch-Ergebnisse stammen aus der Browser-Emulation (Chromium über Playwright, Profil „iPhone 13 landscape“ mit `hasTouch`, Tipp-Ereignisse über die Oberfläche). Desktop heißt Chromium mit synthetischer Maus, 1280 × 800. Nicht geprüft: Safari/iOS, Firefox, echte Fingergröße und Verdeckung durch den Daumen, Ton, Menschen als Spieler.

| Prüfung | Umgebung | Ergebnis |
| --- | --- | --- |
| **Abnahmetest** (Hinweise aus, normale Spielansicht, Spielstand aus 2.2 über „Fortsetzen“): Spur sehen → Altar → Nehmen → Kotarō → Reden → Zeigen → Stäbchen → Reaktion → Antwort „Was hast du gesehen?“ → Stäbchen in die Hand → Ritze → Futter | Emulation iPhone 13 quer | 13 Tipps, bestanden. Keine Marken beim Start und beim Suchen. Reaktion „Die Totenstäbchen! Das bringt Unglück!“ mit Porträt **und** Stäbchen-Chip, Kotarōs Figur nicht verdeckt, danach dieselbe Tafel zurück. Akt 2 erreicht, keine Konsolenfehler ✓ |
| Abnahmetest | Desktop, Maus | 11 Klicks, bestanden, sonst wie oben. Stäbchenpaar 20 × 48 px ✓ |
| Spielstand aus 2.2 | beide | Mit 2.2 erzeugter Stand lädt in 2.3 und läuft weiter (Abnahmetest startet daraus) ✓ |
| Zweite Szene: Tadas Laden | beide | Themen „woher“ und „kennen“ nach dem ersten Gespräch als gefragt. „zeichen“ erscheint nach dem Nehmen der Maske als neu und ist nach dem Wählen gefragt. Maske im Gespräch gezeigt → Porträt + Chip → Tafel zurück. Keine Konsolenfehler ✓ |
| Voller Beutel (17 Gegenstände): wischen → Stäbchen → Kotarō | beide | Streifen gewischt (Touch-Geste bzw. Mausrad über CDP), Stäbchen in der Hand, Leiste schließt sich auf dem Handy, Reaktion erscheint; keine Konsolenfehler ✓ |
| Randfälle (§ 3) und Klickschutz | beide | siehe § 3. Früher Tipp → keine Antwort gewählt ✓ |
| Kreuzverhör (Band oben, Leiste darunter) | Emulation iPhone 13 quer | Leiste sichtbar unter dem Band, zwischen Fächer und Registern ✓ (vorher: Leiste außerhalb des Bildes, behoben) |
| Akt I (`pt_act1.js`) | Desktop | Flutnacht, Kampf k1, Akt 2 mit Maske, Stäbchen, Futter; keine Konsolenfehler ✓ |
| Akt I + II (`pt_act1.js`, `MIT2=1`) | Emulation iPhone 13 quer | Filme Flutnacht, Lehrer, Kaede, Hanazawa, Kampf k1, Rätselkästchen, Kreuzverhör Kaede; keine Konsolenfehler ✓ |
| Offline (`pt_offline.js`) | Desktop | offline neu geladen und gespielt, keine Seitenfehler ✓ |
| Gesamtdurchlauf, Kino | Desktop | siehe Prüfbericht D |

**Keine Information nur beim Überfahren:**
- Namen im Beutel stehen immer da.
- Marken in der Hand tragen Namen.
- Ansehen geht per langem Drücken.
- Gesprächszustände sind als Formen sichtbar (gefüllte, hohle Raute, Pfeil), nicht nur als Farbe.
- Das Namensschild am Zeiger ist am Desktop ein Zusatz; Touch bekommt dieselbe Auskunft über die Marken.

## 7. Geänderte Dateien

| Datei | Änderung |
| --- | --- |
| `game/js/engine/ui.js` | Beutelstreifen wischbar, Mausrad, Pfeile an den Enden gedämpft; Antworttafel `#wahl` mit Platzierung, Zuständen, Klickschutz, „Zeigen“; Gegenstand in der Hand mit Schild, Zeiger-Bild und Fehlversuch; Ansehen-Karte statt Fenster; Beutelleiste auf Touch; Porträt und Gegenstands-Chip an der Sprechzeile; Band oben auf dem Handy, Größe nach Text; Marken weichen einander aus |
| `game/js/engine/engine.js` | `useHeld`, `G.showItemTo`, Boden-Tipp mit Gegenstand läuft statt abzulegen, `combine` meldet Erfolg, `G.actorBoxes`, Raum-Option `smooth` |
| `game/js/art/world.js` | feine Glättung `bgSmooth(img, fine)` |
| `game/js/art/icons.js` | neues Symbol Totenstäbchen |
| `game/js/content/act1.js` | Bühne: Altar, Ausgänge, Vorhang, Dielen, Lichtkreis, Rauch, Gonsuke |
| `game/css/game.css` | Block „Fassung 2.3“: dunkle Tafeln, `#wahl`, `#held`, `#heldcur`, `#itemcard`, Beutelnamen, Menüs, Namensschilder, Fundkarte |
| `game/index.html` | Porträt- und Gegenstandsplatz in der Sprechzeile |
| `tools/driver.js`, `tools/ui_shots.js` | Testfahrer auf den neuen Ablauf umgestellt |
| `docs/bilder/` | Vorher/Nachher (Desktop, Handy), Abnahmebogen (Desktop, Handy), Stilreferenz |
