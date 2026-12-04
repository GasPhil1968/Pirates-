# Prüfbericht – Fassung 1.0.0

Stand: 30.11.2026. Alle Prüfungen liefen in der Bauumgebung (Linux, Chromium über Playwright) gegen `python3 -m http.server`.

## Wie getestet wurde

`tools/durchlauf.js` spielt das ganze Spiel **nur über die Oberfläche**: Klicks bzw. Touch-Tipps auf die Szene, Kontextmenüs, das Tragetuch („Benutzen mit …“), das Beweisbuch (Gegenüberstellen, Vorlegen), Nahansichten, Stadtplan, Menü und Speicherplätze. `window.KYO` liefert dem Testfahrer nur Bildschirmpositionen und den Zustand zum Prüfen; es ändert nichts. Einzige Abweichung vom normalen Spiel: Der Text erscheint sofort (Schnelltext), damit ein Lauf etwa 2–3 Minuten statt Stunden dauert. Gegangen, gewartet und geklickt wird wie im Spiel.

## Ergebnisse

| Lauf | Gerät / Eingabe | Weg Akt IV | Kämpfe | Epilog | Ergebnis |
|---|---|---|---|---|---|
| A | Desktop 1280×800, Maus | Nui | alle vier per Knopf „Kampf überspringen“ | im engen Kreis | 28/28 Prüfpunkte, 0 Seitenfehler |
| B | Desktop 1280×800, Maus | Chiyo | alle vier per Knopf übersprungen | im engen Kreis | 28/28, 0 Seitenfehler |
| C | **iPad Pro 11 quer, Touch emuliert** (Playwright-Geräteprofil, `touchscreen.tap`) | Chiyo | alle vier **vollständig angesehen** | öffentlich | 28/28, 0 Seitenfehler |
| D | Desktop, Maus | Nui | übersprungen | öffentlich | 28/28, 0 Seitenfehler |

Geprüft wurde in jedem Lauf unter anderem:
- Sōans Einwand („Habt Ihr den ganzen Hof durchsucht?“) gibt den Hof frei; leere Kisten unter dem Tisch; Schluss „Die Ware war vor dem Brand fort“.
- Fehlversuche mit konkreter Erwiderung: falsche Gegenüberstellung, falsche Antwort im Fächer-Nebenfall, falsche Schale bei O-Fumi, falsche Belege bei O-Sen und Kihei, falsche Kerbe, falsche Lohnsumme, falsche Zuordnungstafel, falsche Reihe auf der Tagesuhr, falsche Zeichnung (Nr. 3) am Fuß der achten Schale, Drohung/Geld bei Gonroku.
- **Falsche Beschuldigungen** in der Anhörung: Kihei, Masuya, Chiyo – jeweils konkrete Erwiderung, danach Sōan.
- **Schlussfolgerungen im Finale**: je Anklagepunkt ein abgelehnter und zwei angenommene Belege; Gonrokus Aussage zählt nur, wenn sein Blickwinkel geprüft ist; letzte Frage nach zwei wirkungslosen Fragen.
- **Beide Beweiswege aus Akt IV** liefern dieselben Finalbelege („Die achte Schale ist Nr. 8“, „Chiyo sah Sōan“).
- **Speichern und Laden nach der Verzweigung**: Menü → Platz 1 sichern → Titelbild → Spiel laden: Akt, Weg, Beweise und Ort stimmen; danach weiter bis zum Ende.
- Alle drei Nebenfälle (der Plektrum-Fall per „Benutzen mit“ auf Genshichi, die Reisschale per „Benutzen mit“ auf die Magd).

Zusätzlich:
- **Offline** (`tools/offline.js`): mit Netz geladen bis „Offline bereit ✓“, Netz abgeschaltet, neu geladen, neues Spiel gestartet – läuft, 0 Fehler.
- **Touchziele und Textgröße** (`tools/touchziele.js`, emuliert): iPad Pro 11, iPad (7. Gen.), iPad mini quer und Desktop. Alle Leistenknöpfe, Gegenstände, Pfeile, Kontextmenü-Einträge und Antworten ≥ 44 CSS-Pixel. Grundschrift 20–24 px je nach Gerät, im Menü auf „groß“ und „sehr groß“ stellbar. Szene auf dem iPad 1194×671 bzw. 1024×576 Pixel.
- **Beweisdetails**: Jede antippbare Stelle in einer Nahansicht hat mindestens 18×18 Bildpixel (auf dem iPad rund 60 Pixel); „Stellen zeigen“ rahmt sie. In der Szene gilt beim Tippen eine Toleranz von 9 Bildpixeln.
- **Ziehen aus dem Tragetuch** ist mit der Maus implementiert und hat überall die Tipp-Alternative „Benutzen mit …“; die Testläufe nutzen die Tipp-Alternative.

## Was der Test gefunden und behoben hat (Auswahl)
- Überlappende Stellen verdeckten Ausgänge (Kontor-Tür, Küchentor, Residenztor durch Kanbei) – Stellen verkleinert bzw. Figuren versetzt.
- Ein Tipp zum Weiterlesen konnte eine gerade geöffnete Nahansicht über den Hintergrund schließen (auf dem iPad gefunden). Nahansichten schließen jetzt nur über ✕ oder ihre Knöpfe.
- Spielstand-Fenster lagen hinter dem Titelbild; Beweisbuch merkte sich den Tagesuhr-Reiter und zeigte dann keine Einträge; zu volle Tragetuchleiste ohne Blättern (jetzt Pfeile, und erledigte Fundstücke wandern beim Aktwechsel ins Beweisbuch).

## Nicht geprüft
- **Kein Test auf einem echten iPad.** Alle Touch-Prüfungen sind emuliert (Chromium mit iPad-Profil, nicht Safari/WebKit). Safari-Eigenheiten (Audio erst nach Berührung, Vollbild, „Zum Home-Bildschirm“) sind nicht am Gerät nachgeprüft.
- Klang wurde nur auf Fehlerfreiheit geprüft, nicht angehört.
- Die im Auftrag genannten Quellseiten waren aus der Bauumgebung nicht erreichbar (siehe `A_Konzept_und_Chronologie.md`, Abschnitt 8).

## Umfang und Spielzeit (Schätzung)
14 Räume (Brandhof, Geschäftsstraße, Kontor, Arbeitszimmer, Yanagiya, Aburaya, Kamo-Ufer morgens und nachts, Kamigyō-Straße, Vordach, Küchenhof, Innerer Hof, Masuyas Hof, Teeraum, Vorbereitungsraum), 15 Haupträtsel, 3 Nebenfälle, 49 Beweisbuch-Einträge, rund 470 Gesprächszeilen plus Antworttexte, rund 5 300 Zeilen Programm.

**Geschätzt**, nicht gemessen: erster Durchlauf ohne Hilfen etwa **2½ bis 4 Stunden**; gründlich mit allen Gesprächen, Nebenfällen und beiden Wegen in Akt IV **4 bis 6 Stunden**. Der Auftrag nennt mindestens drei Stunden für einen normalen ersten Durchlauf; ob das untere Ende der Schätzung erreicht wird, hängt stark vom Lesetempo ab und sollte mit Testspielern geprüft werden.

## Nachtrag Fassung 1.2.0 – Shinobi, Blut, Seppuku
- Kämpfe mit Blut (Spritzer, Flecken am Boden, Blut an der Klinge, Chiburi), Shinobi am Kamo und bei Masuya (Wurfeisen, Blendpulver), neue Szene „Sōans Ende“ (Seppuku, Enthauptung durch den Sekundanten Kanbei) nach dem Geständnis.
- Menü → „Blut und Härte“: an (Standard) / aus. Aus: keine Blutteilchen, die Seppuku-Szene blendet vor dem Schnitt ab (geprüft: läuft 37 s, 0 Fehler).
- Vollständiger Durchlauf (Desktop, Nui-Weg, alle Kämpfe und die Seppuku-Szene angesehen): 28/28 Prüfpunkte, 0 Seitenfehler, 301 s.

## Nachtrag Fassung 1.4.0 – neue Bildsprache
**Was sich geändert hat**
- **Oberfläche als Gestaltungssystem** (`css/stil.css`, `css/spiel.css`): Sumi, Elfenbein, gealtertes Washi, Indigo, sparsames Zinnober, dunkles Holz. Pinselstriche, Ensō-Kreis, Siegel, Pinselrahmen und Papierkanten als SVG; Zen Old Mincho für Titel, Namen und Texte. Eigener Mauszeiger (Pinselspitze, Ensō über antippbaren Stellen, Pfeil an Ausgängen).
- **Szene als gerahmtes Bild über den ganzen Bildschirm**; die frühere Knopfleiste unten ist weg. Kleine Lacktäfelchen oben rechts (Notizbuch, Aufgaben, Hilfe, Zeigen, Stadtplan, Menü), Beutel oben links öffnet das **Tragetuch** als Indigotuch. Tablet hochkant: Szene oben, Gespräch darunter; Telefon hochkant: gestaltete Bitte zu drehen.
- **Gespräch kompakt mit fester Höhe**: Telefon quer höchstens 22 % der Bildschirmhöhe, sonst etwa ein Viertel der Szene. Längere Texte rollen innen (Wischen, Mausrad, Pfeiltasten), rollen automatisch mit, solange man nicht selbst hochgerollt hat; Pinselpfeil und Ausblendung zeigen weiteren Text. Namensbanner in Tusche, rotes Siegel bei Hauptfiguren, illustrierte Brustbilder im Holzschnittstil mit Ausdrücken (ruhig, ernst, zornig, lächelnd, erschrocken, nachdenklich, misstrauisch). **Gesprächsprotokoll** (Taste L).
- **Antworten** als Einträge mit Pinselstrich, rotes Siegel für Neues; auf breiten Bildschirmen zweispaltig. *Abweichung:* Bei Antwortlisten darf das Feld auf dem Telefon bis 42 % hoch werden (gemessen 37 %), sonst wären nur zwei Antworten sichtbar; die Liste rollt innen.
- **Notizbuch** statt Beweisbuch: Doppelseite in Indigoleinen mit Lesezeichen Spuren / Personen / Orte / Offene Fragen / Theorien (+ Tagesuhr, Acht Schalen). Personen mit Brustbild und den Einträgen, die sie betreffen; Fehlversuche beim Gegenüberstellen stehen durchgestrichen unter „Theorien“. Gegenüberstellen und Vorlegen unverändert.
- **Ding ansehen**: Gegenstand groß auf Indigostoff, kurzer Text, Ansehen / Genau untersuchen / Benutzen mit … / Zurück.
- **Innehalten** (Pause) über der abgedunkelten Szene, eigenes Einstellungsfenster, **Titelbild** als bewegtes Tuschebild (Kyōto in der Dämmerung, Regen, Dunst, Laternen, Rauch, wehender Noren, Jūbei als Silhouette) mit 京都 und Siegel; Menü Fortsetzen / Neues Spiel / Laden / Einstellungen / Spielanleitung / Mitwirkende.
- **Übergänge**: Tuschefleck breitet sich beim Ortswechsel aus (300 ms) und weicht (420 ms); Ortskarte „Name · Viertel · Tageszeit“, groß nur beim ersten Besuch im Akt. Neue Spur als kurzer Pinselstrich statt Fenster. Kino-Balken während der Anhörung in Akt V.
- **Welt** (`js/welt.js`): Vordergrundebene mit Parallaxe (1,35-fach) je Viertel – Shimogyō Vordachpfosten, Noren-Zipfel, Fässer, Karrenrad und wehende Nobori; Kamigyō geschnittene Büsche und Steinlaternen; am Kamo Schilf, Weidenzweige und ein treibendes Boot (nachts mit Laterne); Brandhof verkohlte Balken. Neue Passanten: Bote (schnell), Zimmermann, Bauer mit Strohhut, Gefolgsleute in der Oberstadt.

**Nicht erreicht / Grenzen**
- Die Raumhintergründe bleiben Pixelbilder (384×216); sie wurden ergänzt, nicht neu gemalt. Ein echter Holzschnitt-Look der Räume hätte jede Szene neu zeichnen bedeutet.
- Telefon hochkant ist weiterhin nicht spielbar (Hinweis zum Drehen); Tablet hochkant ist spielbar.
- Kein Test auf echten Geräten; alle Prüfungen in Chromium mit Geräteprofilen.

**Geprüft (Fassung 1.4.0, Chromium mit Geräteprofilen)**
- Vollständiger Durchlauf Desktop 1280×800, Nui-Weg, Kämpfe übersprungen: 28/28 Prüfpunkte, 0 Seitenfehler, 191 s.
- Vollständiger Durchlauf iPad Pro 11 quer (Touch), Chiyo-Weg, alle Kämpfe und Sōans Ende angesehen: 28/28, 0 Seitenfehler, 534 s.
- Touchziele iPad Pro 11, iPad (7. Gen.), iPad mini, Desktop: keine Ziele unter 44 px.
- Offline: geladen, Netz aus, neu geladen, neues Spiel – läuft, 0 Fehler.
- Gesprächshöhe gemessen (`tools/oberflaeche_qa.js`): iPhone 13 quer Text 14–22 %, Antwortliste 37 %; Desktop Text 8–24 %, Antwortliste 14 %.
- Gefunden und behoben: ein zweiter Antwortklick mit der Maus wurde verschluckt; während der Anhörung machte ein Klassenname-Zusammenstoß (Kinobalken/Kino-Zustand) die Seite unbedienbar; im Vorlege-Modus fielen die Notizbuchseiten auf Höhe 0; Tragetuch-Pfeile waren 32 px breit.

## Nachtrag Fassung 1.5.0 – Farb- und Oberflächen-Neuanfang
**Was sich geändert hat**
- **Palette an der Quelle neu gesetzt** (`js/kern.js`): Holz (Zeder, dunkel gebeizt, verwittert), Erde und Putz graubraun bzw. neutralgrau statt Ocker, Grautöne ohne Gelbstich, Stroh/Senf gedämpft und nur für Dinge, Kaki und Zinnober gedämpft, Himmel kühl, Indigo vertieft. Weil alle Räume nur Palettenschlüssel verwenden, gilt das für jede Szene, jede Figur, jede Nahansicht und den Stadtplan – kein Filter darüber.
- **Licht**: keine warmen Ganzbild-Schleier mehr. Tageslicht neutral, Schatten in Anthrazit und Indigo, Abend blaugrau (Masuyas Hof mit Indigohimmel), Nacht Indigo; warm ist nur, was leuchtet (Laternen, Lampen, eine erleuchtete Tür). Bodentiefe ohne Wärme, Figurenkanten neutral, Staub und Dampf kühl.
- **Kontaktschatten** statt runder Kleckse: dunkler Kern an den Füßen und ein weicher Schlagschatten, der dem Raumlicht folgt (draußen nach rechts, drinnen kurz, nachts und im Regen kaum, abends lang nach links).
- **Keine Knopfreihe mehr.** Dauerhaft sichtbar sind nur zwei schmale Indigoreiter am oberen Rand: Notizbuch und Tragetuch (neue Einträge: ein kleiner Zinnoberpunkt). Innehalten mit Esc; auf Touch-Geräten eine kleine Lasche oben rechts, am Rechner nur beim Hinzeigen sichtbar. Stellen zeigen: lange drücken oder Tab. Stadtplan, Hilfe, Sichern, Laden, Einstellungen, Verlauf liegen in „Innehalten“; Aufgaben und Hilfe zusätzlich im Notizbuch unter „Offene Fragen“.
- **Eigene Materialien je System**: Gespräch kühles, fast weißes Washi mit kleinem Indigo-Namensreiter; Gesprächsverlauf ein eigenes, kühleres Dokument über Tuschlavierung, kleiner, die Welt bleibt sichtbar; Notizbuch neutrales Handpapier in Indigoleinen; Tragetuch und Ding-Ansicht dunkler Indigostoff; Innehalten Indigo-Anthrazit-Lavierung ohne Papier; Einstellungen, Spielstände, Hilfe dunkle Tafel; neue Spur weißes Papier mit einem Zinnoberstempel; Ortskarte nur Schrift mit feinem Strich.
- **Keine braunen Knöpfe**: Handlungen sind Schrift mit feinem Strich (Zinnober beim Hinzeigen), die Hauptsache ein kleiner Indigoreiter; „schließen“ als Wort statt Kreis-Kreuz.
- **Gesprächshöhe**: Text höchstens 20 % der Bildschirmhöhe, Antwortlisten höchstens 25 %; alles Längere rollt innen. Die Abschiedszeile („Das war alles.“ usw.) steht in einer eigenen Zeile unten im Feld und ist so immer erreichbar, auch wenn die Fragen rollen müssen (der Testlauf fand genau diese Stelle: bei sieben Fragen lag der Abschied außerhalb des sichtbaren Bereichs).
- **Titelbild** in Indigo und Anthrazit; warm sind nur Laterne und Lichterpunkte.

**Geprüft (Fassung 1.5.0, Chromium mit Geräteprofilen)**
- Vollständiger Durchlauf Desktop 1280×800, Nui-Weg, alle Kämpfe und Sōans Ende angesehen: 28/28 Prüfpunkte, 0 Seitenfehler, 405 s.
- Vollständiger Durchlauf iPad Pro 11 quer (Touch), Chiyo-Weg, alle Kämpfe angesehen: 28/28, 0 Seitenfehler, 615 s.
- Touchziele iPad Pro 11, iPad (7. Gen.), iPad mini, Desktop: keine Ziele unter 44 px. Offline: läuft ohne Netz, 0 Fehler.
- Gesprächshöhe gemessen: iPhone 13 quer Text 13–20 %, Antwortliste 25 %; Desktop 1280×800 Text 7–20 %, Antwortliste 14 %.
- Bildschirmfoto-Prüfung in Daumennagelgröße: Innenraum, Außen, Abend, Nacht, Regen, Gespräch, Antworten, Verlauf, Notizbuch, Tragetuch, Ding, Innehalten, Einstellungen, Titel, Aktkarte, Kampf. Erster Eindruck überall Indigo, Anthrazit, gebrochenes Weiß und dunkles Holz; keine Knopfreihe; kein gemeinsames Cremepapier.
- Gefunden und behoben: bei sieben Fragen lag die Abschiedszeile außerhalb des rollenden Bereichs (jetzt eigene, immer sichtbare Zeile); die Reiter blieben im Kampf sichtbar; der Testfahrer tippte nach Kämpfen auf noch laufende Figuren.

**Grenzen**
- Die Räume sind weiterhin die Pixelbilder (384×216), jetzt in neuer Palette und neuem Licht, nicht neu gemalt.
- Telefon hochkant: Hinweis zum Drehen. Kein Test auf echten Geräten.

## Nachtrag Fassung 2.0.0 – Kämpfe, Zwischensequenzen, Charakterentwicklung, Rätsel
**Was neu ist**
- **Selbst kämpfen** (`js/kampf.js`, `js/inhalt/duelle.js`): Die vier Kämpfe der Geschichte sind jetzt Duelle. Der Gegner verrät seinen Angriff durch seine Haltung – hoher Hieb (oben abwehren), fegender Tiefschlag (springen), Stoß oder Wurf (zur Seite), Finte (ruhig bleiben). Spätes, richtiges Lesen ist eine vollkommene Parade und öffnet eine Lücke für den Gegenschlag. Beide Seiten haben Haltung (Rauten); Niederlage bietet „Noch einmal“, „Als Film ansehen“ oder „Weiter“ – nie eine Sackgasse. Bedienung mit Knöpfen (上 下 横 斬), Wischen oder Tasten. Einstellungen: selbst kämpfen / als Film / überspringen, leicht / normal / schwer. Mehrere Gegner nacheinander, Shinobi mit Wurfeisen, Tōta, Gonza mit dem Langschwert. Im letzten Kampf zieht Jūbei zum ersten Mal die Klinge.
- **Zwischensequenzen** (`js/film.js`, `js/inhalt/filme.js`): fünf Tuschebild-Sequenzen in der Art einer Bildrolle – Prolog (die Brandnacht, ohne den Täter zu zeigen), „Der Fuß zuerst“ (vor Akt II), „Der Markt“ (vor Akt III), „Dreißig Jahre“ (vor Sōans Ende), „Herbst am Kamo“ (Epilog, abhängig von Entscheidungen). Flöte, Biwa, Feuer- und Tempelglocke; antippen blättert, „überspringen“ beendet.
- **Charakterentwicklung**: Jūbeis Vorgeschichte (der öffentliche Widerspruch auf dem Markt, der Verlust seines Amts) und sein Weg mit drei Werten (Mitgefühl, Pflicht, Wahrhaftigkeit); Tōtas Schicksal nach Kampf I verändert Kampf II; Nuis Vertrauen wächst durch Taten; Eindrücke im Notizbuch ändern sich und Überholtes wird durchgestrichen (auch „Ich – Mizuno Jūbei“ und Ryōsai); Epilog und letzter Satz hängen davon ab.
- **Rätsel**: Ryōsais Geheimkästchen (Akt II; Reihenfolge aus der Erinnerung „Der Fuß zuerst“, darin sein nie abgeschickter Brief) und Kintsugi im Epilog (Scherben nach Nuis Zeichnung wählen, drehen, einsetzen, Gold).
- **Japanische Note**: Akte mit 第一幕 … 第五幕, deutschem Haiku und Hyōshigi; Wildgänse über Kamigyō; Notizbuch-Seite „Begriffe“ (19 Wörter, mit ehrlichen Hinweisen, wo etwas erst später üblich wird).
- **Behoben**: Esc schloss den Kontextzettel nicht allein, sondern öffnete zugleich „Innehalten“. Ein schneller Tipp, der eine Gesprächszeile schloss, konnte durch die Szene fallen und Jūbei loslaufen lassen (seit das Gespräch schmaler und mittig ist, landete er auf begehbarem Boden) – die Szene nimmt eine Viertelsekunde nach dem Schließen eines Gesprächs keine Tipps an.

**Geprüft (Fassung 2.0.0, Chromium mit Geräteprofilen)**
- Vollständiger Durchlauf Desktop 1280×800, Nui-Weg, **alle vier Kämpfe selbst gekämpft** (der Testfahrer liest die verlangte Antwort und tippt die Knöpfe wie ein Spieler): 31/31 Prüfpunkte, 0 Seitenfehler, 0 verlorene Kämpfe, 435 s. Enthält Tōtas Schicksal (Mitgefühl), Geheimkästchen mit Fehlversuch, Brief an Nui, Kintsugi mit Fehlversuch.
- Vollständiger Durchlauf iPad Pro 11 quer (Touch), Chiyo-Weg, Kämpfe übersprungen, Tōta: Pflicht: 31/31, 0 Seitenfehler, 512 s.
- Einzelprüfung Duell: Kampf I gewonnen (normal), Kampf IV absichtlich verloren → Niederlage-Auswahl erscheint, „Weiter“ setzt die Geschichte fort; 0 Fehler.
- Zwischensequenzen: alle fünf mit jeder Szene abgespielt und fotografiert (23 Bilder), 0 Fehler.
- Touchziele (drei iPads, Desktop): keine unter 44 px. Offline: läuft ohne Netz, 0 Fehler. Artefakt-Fassung: startet mit dem Prolog, 0 Fehler.

**Grenzen**
- Die Figuren der Zwischensequenzen sind bewusst schlichte Tuschesilhouetten; die Räume sind die bekannten Pixelbilder.
- Der Prüffahrer trifft in den Duellen den Beginn des Zeitfensters, nicht den „vollkommenen“ Moment – Lücken und Gegenschläge entstehen dabei vor allem nach erkannten Finten. Die Feinabstimmung der Schwierigkeit für Menschen ist geschätzt, nicht mit Testspielern gemessen.
- Kein Test auf echten Geräten.

## Nachtrag Fassung 2.1.0 – Zwischensequenzen im Hauptmenü
- Hauptmenü → „Zwischensequenzen“: Übersicht mit Standbildern. Jede Sequenz erscheint, sobald man sie im Spiel gesehen hat (gespeichert über alle Spielstände hinweg); noch nicht gesehene bleiben verschlossen und ohne Titel, weil zwei davon den Täter verraten. Der Epilog läuft in der Fassung des zuletzt erreichten Endes. „Alle nacheinander ansehen“ spielt die freigeschalteten in der Reihenfolge der Geschichte.
- Geprüft: frisches Profil → fünf verschlossen; freigeschaltet → Titel und Standbilder; Epilog aus dem Menü in der gemerkten Fassung („eng“, mit Gold); Esc beendet nur die Sequenz, die Übersicht bleibt offen; Prolog per Antippen bis zum Ende geblättert, zurück in der Übersicht. Desktop und iPhone quer, 0 Fehler. Vollständiger Durchlauf danach (Desktop, Nui-Weg): 31/31, 0 Seitenfehler; offline geprüft; Artefakt-Fassung mit fünf Einträgen, 0 Fehler.

## Nachtrag Fassung 2.1.1 – alle Zwischensequenzen von Anfang an
- Im Hauptmenü sind alle fünf Zwischensequenzen sofort ansehbar (Wunsch des Herausgebers); gesehene tragen den Zusatz „gesehen“. Ein Hinweis warnt, dass „Dreißig Jahre“ und der Epilog den Ausgang verraten. Der Epilog läuft in der Fassung des letzten Endes; ohne erreichtes Ende in der Fassung „öffentlich, mit Gold, Nui vertraut ihm“.
