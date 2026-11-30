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
