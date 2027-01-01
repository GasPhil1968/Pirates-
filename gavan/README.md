# Gavans letzter Gast

Point-and-Click-Adventure, FG Arkada. Deutsch, Querformat, PC, Mac und Tablet.
Ausgeliefert wird eine einzelne `index.html` samt Begleitdateien, offline spielbar.

- [CHANGELOG.md](CHANGELOG.md): was sich seit V4 geändert hat
- [OBERFLAECHE.md](OBERFLAECHE.md): Hauptmenü, Intro, Ortskarte und Rätsel-Screens, warum sie so aussehen und wo ihr Code steht
- [DESIGN.md](DESIGN.md): Entwurf für die Phasen 3 bis 6, Stimmenblatt und historische Belege
- [ASSETS_TODO.md](ASSETS_TODO.md): Aufträge für die fehlenden Bilder
- [GEMINI-PROMPTS.md](GEMINI-PROMPTS.md): dieselben Aufträge als fertige Prompts
- [SOUNDKONZEPT.md](SOUNDKONZEPT.md): alle neuen Klänge mit Beschreibung, Priorität und Prompt, dazu Technik und was zuerst ersetzt wird

## Aufbau

| Ort | Inhalt |
| --- | --- |
| `src/index.html` | Gerüst. Legt fest, welche Datei an welcher Stelle steht. |
| `src/css/` | Schriften, Spieloberfläche, je eine Datei für Bedienung, Rückmeldung, Reisekarte und Bewegung, Querformat |
| `src/js/anzeige.js` | Vollbild und Drehhinweis |
| `src/js/bilder.js` | Bildtabelle, Service Worker anmelden |
| `src/js/atmosphaere.js` | Regen, Staub, Licht je Raum |
| `src/js/ton.js` | Tonregie (WebAudio) |
| `src/js/kern.js`, `welt.js`, `laufen.js`, `buehne.js` | Engine: Zustand, Räume, Laufflächen, Wegsuche, Dialog, Tasche, Feldbuch |
| `src/js/bedienung.js` | Tippen, Halten, Schild und Ring. Oben stehen alle Zeiten und Abstände. |
| `src/js/personen.js` | was Jakov über jede Figur notiert, wenn er sie ansieht |
| `src/js/leben.js` | Bewegung in den Gemälden: eine Tabelle, je Raum einige Zeilen |
| `src/js/mimik.js` | Kopf, Atem, Nähe, Sprechen und Blinzeln der Figuren, je Figur eine Zeile |
| `src/js/ruhe.js`, `src/css/ruhe.css` | Ruhebewegungen: je Figur eine Liste von Gesten, dazu ihre Keyframes |
| `src/js/rueckmeldung.js` | Schild, Leuchten und Ton der Tasche |
| `src/js/reise.js` | Reisekarte zwischen den Kapiteln: Stationen, Wege, Sätze |
| `src/js/ortskarte.js`, `src/css/ortskarte.css` | Ortskarte: Stadtplan von Sarajevo, Lageplan des Museums, Wege mit Rotstift |
| `src/js/ortsblaetter.js` | Die Blätter ab Kapitel IV: Mostar, Split, Wanderskizze, Gavans Höfe |
| `src/js/ersatz.js` | welcher Ausschnitt ein fehlendes Bild vertritt |
| `src/js/ablauf.js`, `wechsel.js`, `menue.js` | Abschnitte, Raumwechsel, Menüs, Spielstände, Tasten |
| `src/js/titelbild.js`, `vorspiel.js`, `src/css/menue.css`, `vorspiel.css` | Szene des Hauptmenüs, Intro, Aussehen von Menü und Tafeln |
| `src/js/kapitel/` | Inhalte, je Kapitel eine Datei |
| `src/assets/` | Bilder (WebP). Ein neues Bild genügt als Datei. |
| `src/schriften/`, `src/beilagen/` | Schriften, Service Worker, Manifest, Texte |
| `entwurf/` | Maße und Lageskizzen für die Bildaufträge. Das Spiel selbst benutzt sie nicht. |

## Bauen

```
node tools/build.mjs
node tools/build.mjs --zip Gavans-letzter-Gast.zip
node tools/build.mjs --demo 1
node tools/build.mjs --demo 1 --netlify --zip Gavans-letzter-Gast-Demo-Offline-Netlify.zip
```

Es braucht nur Node. Das Ergebnis liegt in `dist/`. Die Fassung im Service Worker
ist die Prüfsumme der fertigen Seite und ändert sich mit jedem geänderten Build.
`--demo 1` baut eine einzelne Datei mit Kapitel I nach `dist-demo/`, mit eigener
Schlusstafel (`src/js/demo.js`) und eigenen Spielständen. Möglich sind 1 bis 3.
Mit `--netlify` entsteht daraus eine vollständige Auslieferung samt Service Worker in
`dist-demo-netlify/`. Später kommt das ganze Spiel unter dieselbe Adresse und löst sie ab.

## Prüfen

```
node tests/durchlauf.mjs      alle Kapitel, alle Wege, alle Enden, mit Maus und mit Touch
node tests/durchlauf.mjs --bilder   dasselbe mit Testbildern für jeden Auftrag aus ASSETS_TODO.md
node tests/sackgassen.mjs     erst wahllos spielen, dann muss jedes Kapitel lösbar sein
node tests/altstaende.mjs     echte Spielstände aus V4 öffnen und einordnen
node tests/offline.mjs        Service Worker, neue Fassung, einzelne Datei ohne Netz
node tests/bedienung.mjs      Tippen, Halten, Maus, Tasten und Größe aller Ziele auf vier Formaten
node tests/leben.mjs          Bewegung in Räumen und Figuren, Gesten, Nähe, Sprechen, Schalter
node tests/menue.mjs          Hauptmenü, Tafeln und Intro auf allen Formaten
node tests/raetsel.mjs        Hand, Steintisch und Korb aus der Nähe auf fünf Bildschirmen
node tests/reise.mjs          Reisekarte: Linie, Überspringen, Beschriftung auf jedem Format
node tests/ortskarte.mjs      Ortskarte in allen Kapiteln: Orte, Sperren, Wege, Schließen auf fünf Bildschirmen
node tests/rueckmeldung.mjs   Tasche: Aufnehmen, Abgeben, Kombinieren
node tests/rettung.mjs        jede Reihenfolge am Korb und jede Fassung der Sage durchrechnen
node tests/statisch.mjs       Texte, Gegenstände, Entscheidungen und Bilder in den Quellen
node tests/demo.mjs           Demo auf allen Wegen, auch im hochformatigen Fenster und ohne Speicher
node tests/adresse.mjs a b    zwei oder mehr Auslieferungen nacheinander unter derselben Adresse
```

Die ersten vier spielen über die Oberfläche und melden Konsolenfehler. Sie brauchen
Playwright und lesen `dist/`. Während sie laufen, nicht neu bauen, oder mit
`--seite <html>` eine Kopie prüfen, bei `offline.mjs` mit `--ordner <auslieferung>`.
`demo.mjs --ordner <auslieferung>` prüft die Demo für Netlify, auch ohne Netz.
`sackgassen.mjs --kapitel 1,2` prüft nur einzelne Kapitel. `tests/wege.mjs` nennt zu
jedem Spielstand den nächsten Schritt. Kommt ein neuer Schritt ins Spiel, gehört er
dort hinein. `statisch.mjs` braucht nur Node.

## Ein neues Bild einsetzen

```
python3 -I tools/bild.py figur-david ~/Downloads/david.jpg
node tools/build.mjs
```

`bild.py` schneidet Räume und Köpfe zu, stellt Figuren von grünem oder magentafarbenem Grund
frei und legt das Ergebnis nach `src/assets/`. Es braucht Python mit Pillow und NumPy. Danach
gehört der Name in die Zeile „Schon im Spiel“ in ASSETS_TODO.md. Bei Räumen müssen noch
`floor`, `mark` und `hot` in `src/js/neuland.js` mit dem Gemälde verglichen werden.

`pflock.py` und `flicken.py` schneiden aus den fertigen Gemälden die Flicken, die das Spiel
braucht: gezogene Pflöcke, Türen auf und zu, eine Kerze, die nicht brennt, einen Brunnen, der steht. Kommt eines dieser
Gemälde neu, laufen sie noch einmal. `flicken.py` braucht zusätzlich OpenCV. `planblatt.py`
macht aus dem kleinen Blatt auf `karte` das leere Papier für den Lageplan und braucht SciPy.

## Kapitel und Spielstände

`beginnings` in `kern.js` legt für jedes Kapitel Raum, Standort und Tasche fest.
`decisions` nennt die Entscheidungen, die über ihr Kapitel hinaus zählen, und das
Kapitel, in dem sie fallen. Alles andere beginnt mit jedem Kapitel neu. Wer in einem
späteren Kapitel auf eine frühere Entscheidung zurückgreift, trägt sie dort ein.
Spielstände haben das Format 3 und liegen unter `gavan41-v5-`. Stände aus V1 bis V4
führt `earlier()` an den Anfang des erreichten Kapitels.
