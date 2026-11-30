# Der Fürst stirbt erst morgen

Deutschsprachiges Point-and-Click-Adventure für Desktop-Browser und iPad (Querformat), fünf Akte, drei Enden. Es spielt im Japan der ausgehenden Sengoku-Zeit: Ren, ein Rōnin mit einer Vergangenheit am Flusstor, kehrt mit einer Theatermaske aus der Gegenwart zurück und gerät mitten in die Probe einer fürstlichen Beerdigung.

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
| `game/js/engine/engine.js` | Zustand, Räume, Wegsuche (A*), Kamera, Akteure, Hotspots, Verben, Inventar, Skript-API, Nahansichten, Momente, Kampfabspieler, Speichern/Laden |
| `game/js/engine/ui.js` | DOM-Oberfläche: Leiste, Inventar (Tippen und Ziehen, Maus und Touch), Kontextmenü, „Welches?“, Sprechtexte, Dialogwahl mit Porträt, Tafeln, Titelbild |
| `game/js/art/` | Besetzung (`cast.js`), Porträts, Gegenstandssymbole, Kulissen-Helfer und Titelbild |
| `game/js/content/` | Gegenstände, je Akt eine Datei mit Räumen, Dialogen, Aufgaben und Tipps, Kämpfe (`fights.js`), Enden (`endings.js`) |
| `docs/` | A Bauplan (Auflösung, Zeitreiseregel, Rätselabhängigkeiten, Enden) · B Lösungsweg · C Spielzeit · D Prüfbericht · LIESMICH |
| `tools/` | Testfahrer und Durchläufe (Playwright, nur über die Oberfläche), Prüfbilder, Symbolerzeugung, Build |

Inhalte sind von der Engine getrennt. Jeder Akt lässt sich über „Akt wählen“ mit einem vorbereiteten Stand starten, damit man einen fehlerhaften Rätselzweig gezielt prüfen kann.

## Prüfen und bauen
```
python3 -m http.server 8822 --directory game &
node tools/pt_act1.js                          # Akt I über die Oberfläche (DEV="iPad Pro 11 landscape" MIT2=1 für Touch + Akt II)
node tools/pt_act2.js                          # Akt II
FROM=3 node tools/pt_act345.js                 # Akte III–V; WAHL4=urkunde, ENDE=still,tadamasa,bleiben, SKIP=1, FLIRT=1 LETZTE=ayame
node tools/pt_full.js                          # Gesamtdurchlauf Titelbild → Abspann
node tools/pt_saveload.js                      # Speichern/Laden nach der Entscheidung in Akt IV
node tools/pt_offline.js                       # Offline-Neustart über den Service Worker
node tools/scene_shots.js                      # Prüfbilder: Kämpfe aus der Galerie, Nachtszenen
python3 tools/build.py 1.0.0                   # version.js, sw.js mit Prüfsumme, Netlify-ZIP und Quellstand-ZIP
```
Die Testskripte lesen über `window.FSDBG` nur Positionen und Zustände. Sie klicken und ziehen wie ein Spieler.

Spielstände liegen im Browser unter `fsm.*`.
