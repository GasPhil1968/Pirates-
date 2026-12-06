# Der Fürst stirbt erst morgen

Deutschsprachiges Point-and-Click-Detektiv-Adventure für Desktop, Tablet und Handy (Querformat; hochkant mit gedrehtem Bild), fünf Akte, drei Enden. Es spielt im Japan der ausgehenden Sengoku-Zeit: Ren, ein Rōnin mit einer Vergangenheit am Flusstor, kehrt mit einer Theatermaske aus der Gegenwart zurück und gerät mitten in die Probe einer fürstlichen Beerdigung.

Das Spiel ist eine eigene Entwicklung. Als Referenz für Bedienung und Technik diente *Gezeitenherz 1.1.0*: 320 × 200 Bildpunkte, indizierte Palette, Dithering, Kontextverben, Inventar zum Ziehen, gestufte Tipps. Alle Figuren, Orte, Rätsel, Texte, Grafiken, Musikstücke und Animationen sind neu. Grafik, Musik und Geräusche entstehen im Browser, es gibt keine externen Assets.

## Starten
- Lokal: `python3 -m http.server 8822 --directory game` und `http://localhost:8822` öffnen (oder `game/index.html` direkt).
- Netlify: `dist/Der_Fuerst_stirbt_erst_morgen_netlify.zip` entpacken und hochladen; `index.html` liegt in der Wurzel. Nach dem ersten Laden ist das Spiel offline spielbar.
- Anleitung für Spieler: `docs/LIESMICH.txt` (liegt auch im ZIP).

## Aufbau
| Pfad | Inhalt |
| --- | --- |
| `game/js/engine/pix.js` | Palette mit Rampen, Bayer-Dithering, Bildpuffer, Lichtfelder, Texturen |
| `game/js/engine/figure.js` | Prozedurales Figuren-Rig: Posen, Gewänder, Frisuren, Schwert, Seiten-/Front-/Rückansicht, Gesten |
| `game/js/engine/audio.js` | WebAudio-Synthese: Koto, Shakuhachi, Shamisen, Taiko, Gong; 11 Stücke, Kulissen, Geräusche |
| `game/js/engine/engine.js` | Zustand, Räume, Wegsuche (A*), Kamera, Akteure, Hotspots, Verben, Inventar, Skript-API, Nahansichten, Momente, Kampf- und Szenenabspieler, Aktkarten, Speichern/Laden (mit Wiedereinstieg mitten in einer Szene) |
| `game/js/engine/cine.js` | Zwischensequenzen: Einstellungen mit gemaltem Hintergrund, Kamerafahrt, bewegter Ebene, Untertiteln, Geräuschen, Übergängen, Blitz und Erschütterung |
| `game/js/engine/ui.js` | Oberfläche im Gestaltungssystem „Sumi, Indigo, Washi“: Layout (Welt füllt den Schirm; auf Tablet/Desktop liegt alles Bedienbare auf einem dunklen Tuch unter dem Bild, auf dem Handy nur zwei schmale Register und ein Eselsohr; gedrehter Hochkant-Modus), Dialogstreifen fester Höhe mit Innen-Scrollen, Verlauf als eigenes Dokument, Porträt mit Mimik, Antworten, Kontextzettel, Beutel mit Detailansicht, Tafeln (Pause als Spalte über Indigo-Lavierung, Speichern, Einstellungen), Langdruck für „alle Stellen“, Tusche-Übergänge, Titelbild |
| `game/js/engine/book.js` | Notizbuch: Doppelseite (Desktop) bzw. eine Scrollseite (Handy), Lesebändchen, „neu“-Markierung, Meldung neuer Spuren |
| `game/js/art/world.js` | Atmosphäre: kühle Farbstimmung je Viertel und Tageszeit, Hintergrund-Glättung (gecacht), Nebel mit Transparenz, lokale warme Lichtinseln an Laternen und Feuer (statt Sepiafilter), weiche Kontaktschatten, Vögel, Glühwürmchen, Staub, Blätter, Raumausstattung, Passanten, Vordergrund-Schilf, Titelbild |
| `game/js/content/districts.js` | Viertel von Mizuhara (Name, Tageszeit, Wetter, Farbstimmung, Klangkulisse) und Statisten-Garderobe |
| `game/js/content/notebook.js` | Inhalt des Notizbuchs: Personen, Orte, Spuren, Fragen, Vermutungen, Widersprüche – alles an Spielstand-Flags gebunden |
| `game/js/content/cines.js`, `game/js/art/cineart.js` | Die sieben Zwischensequenzen (Rückblenden mit Charakterentwicklung) und ihre Bildbibliothek, dazu die gemalten Großaufnahmen der Kämpfe |
| `game/js/content/raetsel.js` | Kreuzverhör (Akt II Kaede, Akt V Sugino), Meister Jōuns Rätselkästchen (Himitsu-bako) mit Wandschirm, zugehörige Spuren, Tipps und Aufgaben |
| `game/css/game.css`, `game/fonts/` | Gestaltungssystem „Sumi, Indigo, Washi“: Tusche/Anthrazit, Indigo, kühles Washi, dunkles Holz, sehr wenig Zinnober; je Oberfläche ein eigenes Material (Dialog, Verlauf, Notizbuch, Beutel, Pause); Schrift „Fuerst Pixel“ (eigene Pixelschrift, `tools/pixelfont.py`), Kanji Shippori Mincho (OFL); Pixelrahmen und Zeiger aus `tools/ui_pixels.py` |
| `game/js/art/` | Besetzung (`cast.js`), Porträts, Gegenstandssymbole, Kulissen-Helfer und Titelbild |
| `game/js/content/` | Gegenstände, je Akt eine Datei mit Räumen, Dialogen, Aufgaben und Tipps, Kämpfe (`fights.js`, lange filmische Fassung in `choreo.js` + `fights2.js`), Enden (`endings.js`) |
| `docs/` | A Bauplan (Auflösung, Zeitreiseregel, Rätselabhängigkeiten, Enden) · B Lösungsweg · C Spielzeit · D Prüfbericht · E Vergleich mit zwei Adventure-Videos und abgeleitete Gestaltungsregeln · F Inventar, Gespräche und Bild nach Kathy-Rain-Abläufen (mit Bildern in `docs/bilder/`) · G Bildsprache, Inventar und Gespräche 2.4 (Bilder in `docs/bilder/g24/`) · H Verhör: drei Gesprächsansichten 2.5 (Bilder und Aufnahmen in `docs/bilder/g25/`) · I Gang, Schrift und Pixelkunst 2.6 (Aufnahmen in `docs/bilder/g26/`) · LIESMICH |
| `tools/` | Testfahrer und Durchläufe (Playwright, nur über die Oberfläche), Prüfbilder, Symbolerzeugung, Build |

**Fassung 2.0:** sieben Zwischensequenzen mit Rückblenden, die die Figuren entwickeln (Ren, Kaede, Kiri, Daigo, Sugino); Kämpfe als lange, gefilmte Sequenzen, die in der Geschichte von selbst weiterlaufen; neue Rätsel (Himitsu-bako, zwei Kreuzverhöre mit Beweisen aus Beutel und Notizbuch); Aktkarten mit 第一幕 … 第五幕, Haiku und Hyōshigi-Klanghölzern.

**Fassung 2.2:** Gesprochenes steht über dem Kopf der Figur in ihrer Stimmfarbe, die Bedienung tritt dabei zurück; Antworten, Erzähler und Kreuzverhör bleiben im Streifen. Ein Gegenstand in der Hand markiert und benennt alle möglichen Ziele (auch auf Touch). Ren beugt sich oder hockt sich beim Ansehen. Einblendungen weichen Gesichtern und Text aus. Hergeleitet in `docs/E_Trailervergleich.md`.

**Fassung 2.3:** Inventar, Gespräche und ein Ort neu gestaltet (Vorbild: Abläufe aus einem *Kathy-Rain*-Mitschnitt).
- **Inventar:** Antippen nimmt den Gegenstand in die Hand, ohne Detailfenster. Ziele sind markiert, Laufen behält den Gegenstand, ein Fehlversuch auch.
- **Gespräche:** Antworten auf einer dunklen Tafel neben den Figuren, mit Zuständen neu/gefragt, Klickschutz und „Zeigen“ mitten im Gespräch. Porträt und gezeigter Gegenstand stehen an der Sprechzeile.
- **Bild:** keine cremefarbenen Tafeln mehr. Die Bühne im Burghof hat Altar als Blickpunkt, Ausgänge, Vorhang und Bodenkante.

Details, Zeitmarken, Messwerte und Testbericht stehen in `docs/F_KathyRain_Redesign.md`.

**Fassung 2.4:** Bildsprache, Inventar und Gespräche neu, an einer Szene durchgezogen (Schreibstube des Kanzlers) und an einem zweiten Ort mit anderem Licht geprüft (Archivgewölbe bei Nacht).
- **Bild:** Räume mit Fluchtpunkt, Vordergrund, gezeichneten Materialien (Holz, Papier, Lack) und eigener Lichtquelle; kein Weichzeichner mehr in diesen Räumen. Ren und die Figuren bekommen Licht und Schatten vom Raum. Bunzō und Gonsuke haben eigene Silhouetten und neue, größere Porträts mit Ausdrücken.
- **Handlung:** Ren geht zum Pult, beugt sich, greift das Spielverbot unter der Kröte – der Herold reagiert.
- **Inventar:** Ein Satz in natürlichem Deutsch am Ziel („Abschrift Bestellbuch dem Schreiber zeigen“), auf Touch über dem Finger; Wechseln mit einem Antippen, Esc legt ab.
- **Gespräche:** Unsichtbare Sprecher als Text an der Quelle; Band oben mit beiden Porträts; kurze Themen, aus denen Ren die ganze Frage stellt; Nachfragen mit „Zurück“ und Merkzeichen; Notizbucheinträge führen direkt zur Frage.

Herleitung, Audit, Stilguide, Vorher/Nachher, Eingabezählung und Restarbeit stehen in `docs/G_Bildsprache_Redesign.md`.

**Fassung 2.5:** Verhöre in drei Ansichten nach dem Ablauf eines Gesprächs aus Kathy Rain.
- **Themenblatt:** eine Seite aus Rens Notizbuch mit kurzen Stichworten, gruppiert nach Personen, Orten, Dingen und Spuren.
- **Fragentafel:** kompakt unten in der Mitte, mit ganzen Fragen und „Zurück“ zuletzt. Beide Porträts stehen dabei oben in den Ecken.
- **Sprechen und Zuhören:** Ren spricht die gewählte Frage wörtlich, und nur wer spricht, ist zu sehen.
- **Bunzōs Verhör:**
  - Eine Folgefrage erscheint erst nach seiner Enthüllung und wird zurückgezogen, sobald sie gestellt ist.
  - Bunzō weicht bei der Anschuldigung sichtbar vom Pult zurück.
  - Der Zustand bleibt beim Speichern erhalten.
- **Eingabe:** Ein Tipp, der die letzte Zeile weiterschaltet, wählt nie die Frage, die darunter erscheint.

**Fassung 2.6:** Gang, Schrift und Bild aus einem Pixelguss.
- **Gang:** Ren hüpft nicht mehr. Die Hüfte bleibt auf fester Höhe, ein aufgesetzter Fuß bleibt auf seiner Diele stehen, bis die Ferse hebt. Die Schrittlänge passt zur zurückgelegten Strecke. Das gilt in allen Richtungen, auch beim Umkehren und Anhalten.
- **Schrift:** „Fuerst Pixel“, eine eigens gezeichnete Bitmap-Schrift mit Umlauten, ß und deutschen Anführungszeichen. Sie gilt für alle Zeilen, Antworten, Namen, den Beutel und das Notizbuch und erscheint nur in ganzen Gerätepixeln.
- **Pixelkunst:**
  - Keine Weichzeichnung mehr. Licht und Schatten rasten auf die Raumpalette ein.
  - Welt, Porträts und Gegenstände werden ganzzahlig vergrößert.
  - Pixelrahmen statt Verläufen und Rundungen, dazu ein Pixel-Zeiger.
  - Kein Flimmern beim Kameraschwenk.


Ablauf, Regeln, Prüfungen und zwei Aufnahmen aus dem Build stehen in `docs/H_Verhoer_Gespraechsansichten.md`.

Inhalte sind von der Engine getrennt. Jeder Akt lässt sich über „Akt wählen“ mit einem vorbereiteten Stand starten, damit man einen fehlerhaften Rätselzweig gezielt prüfen kann.

## Prüfen und bauen
```
python3 -m http.server 8822 --directory game &
node tools/pt_act1.js                          # Akt I über die Oberfläche (DEV="iPad Pro 11 landscape" MIT2=1 für Touch + Akt II)
node tools/pt_act2.js                          # Akt II mit Rätselkästchen und Kreuzverhör
FROM=3 node tools/pt_act345.js                 # Akte III–V; WAHL4=urkunde, ENDE=still,tadamasa,bleiben, SKIP=1, FLIRT=1 LETZTE=ayame
node tools/pt_full.js                          # Gesamtdurchlauf Titelbild → Abspann
node tools/pt_saveload.js                      # Speichern/Laden nach der Entscheidung in Akt IV
node tools/pt_resume.js                        # Spielstand mitten im Kreuzverhör vor dem Hof → Neuladen → geht dort weiter
node tools/pt_finale.js                        # Finale Akt V: nach jedem Speicherpunkt neu laden → genau der nächste Schritt kommt
node tools/pt_kino.js                          # „Zwischensequenzen“: Liste, alles frei, Standbilder, Abspielen, Kette, aus dem Spiel heraus
node tools/pt_offline.js                       # Offline-Neustart über den Service Worker
node tools/scene_shots.js                      # Prüfbilder: Kämpfe als Wiederholung, Nachtszenen
node tools/cine_shots.js                       # Prüfbilder: jede Einstellung jeder Zwischensequenz (CINES=lehrer,kaede für eine Auswahl)
node tools/ui_shots.js                         # Oberflächen-Prüfbilder (DEV="iPhone 13" / "iPhone 13 landscape" / "iPad Pro 11 landscape")
node tools/dlg_qa.js                           # Dialogstreifen: Höhe, Scrollen, Auswahl, Verlauf (misst Anteil an der Bildhöhe)
node tools/room_shots.js                       # alle Räume im jeweiligen Akt (Bildprüfung)
node tools/ui_shots2.js                        # Altersabfrage, Abend, Nacht mit Dialog, große Entscheidung, Kampf
python3 tools/build.py 2.0.0                   # version.js, sw.js mit Prüfsumme, Netlify-ZIP und Quellstand-ZIP
```
Die Testskripte lesen über `window.FSDBG` nur Positionen und Zustände. Sie klicken und ziehen wie ein Spieler.

Spielstände liegen im Browser unter `fsm.*`.
