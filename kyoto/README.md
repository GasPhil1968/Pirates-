# Die achte Schale von Kyōto

Deutschsprachiges Point-and-Click-Detektivadventure für Desktop-Browser und iPad. Herbst 1586, Kyōto: ein abgebranntes Lager, acht angeblich verbrannte schwarze Mino-Teeschalen, ein toter Schätzer. Fünf Akte, 14 Räume, 15 Haupträtsel, drei Nebenfälle, vier überspringbare Kampfszenen, zwei Wege in Akt IV, zwei Epiloge. Alles – Grafik, Figuren, Klang, Musik – wird im Browser aus Code erzeugt; keine fremden Bildquellen.

## Starten
- Lokal: `python3 -m http.server 8833 --directory kyoto` und `http://localhost:8833/` öffnen.
- Auslieferung: `../dist/Achte_Schale_Kyoto_netlify.zip` entpacken und den Ordner bei Netlify per „Deploy manually“ hochladen (index.html liegt im Wurzelverzeichnis). Nach dem ersten vollständigen Laden läuft das Spiel offline.
- Spielanleitung: `docs/LIESMICH.txt` (liegt auch im ZIP).

## Aufbau
| Pfad | Inhalt |
| --- | --- |
| `js/kern.js` | Palette (Ton, Indigo, Ruß, Holz …), Malkasten, Raster, Tönung für Nacht/Regen/Abend |
| `js/figuren.js`, `js/besetzung.js`, `js/bildnisse.js` | Figuren-Rig (Seite/Front/Rücken, Gehen, Gesten, Kampfposen), Erscheinung aller Figuren, Brustbilder |
| `js/orte_bau.js`, `js/orte_*.js` | Bauteile des Kyōto von 1586 und die 14 Räume |
| `js/dinge_bild.js` | Die acht Schalen (Seite, Fuß, Tuschezeichnung), Hand mit Schale, Symbole, Titel, Aktbilder, Stadtplan |
| `js/motor.js` | Räume, Wegsuche (A*), Kamera, Akteure, Skripte, Eingabe, Speichern |
| `js/oberflaeche.js`, `js/nahansicht.js`, `js/beweisbuch.js`, `js/kampf.js`, `js/ton.js` | Oberfläche, Detailansichten, Beweisbuch mit Gegenüberstellen und Vorlegen, Kampfszenen, Klang |
| `js/inhalt/` | Gegenstände, Beweise und Schlüsse, Rätsel, Akte I–V, Ablauf |
| `docs/` | A Konzept und Chronologie · C Lösungsweg · D Prüfbericht · LIESMICH |
| `tools/` | Durchlauf über die Oberfläche (`durchlauf.js`, `fahrer.js`), Abnahmebilder, Touchziele, Symbole, Build |

## Prüfen und bauen
```
python3 -m http.server 8833 --directory kyoto &
node kyoto/tools/durchlauf.js /tmp/dl weg=nui kampf=skip
node kyoto/tools/durchlauf.js /tmp/dl weg=chiyo kampf=sehen "geraet=iPad Pro 11 landscape"
node kyoto/tools/abnahme.js /tmp/abnahme
node kyoto/tools/touchziele.js
python3 kyoto/tools/build.py 1.0.0
```
Spielstände liegen im Browser unter `kyoto.v1.*`.
