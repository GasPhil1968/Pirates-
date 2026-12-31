# Gavans letzter Gast

Point-and-Click-Adventure, FG Arkada. Deutsch, Querformat, PC, Mac und Tablet.
Ausgeliefert wird eine einzelne `index.html` samt Begleitdateien, offline spielbar.

## Aufbau

| Ort | Inhalt |
| --- | --- |
| `src/index.html` | Gerüst. Legt fest, welche Datei an welcher Stelle steht. |
| `src/css/` | Schriften, Spieloberfläche, Querformat |
| `src/js/anzeige.js` | Vollbild und Drehhinweis |
| `src/js/bilder.js` | Bildtabelle, Service Worker anmelden |
| `src/js/atmosphaere.js` | Regen, Staub, Licht je Raum |
| `src/js/ton.js` | Tonregie (WebAudio) |
| `src/js/kern.js`, `welt.js`, `laufen.js`, `buehne.js` | Engine: Zustand, Räume, Laufflächen, Wegsuche, Dialog, Verben, Tasche, Feldbuch |
| `src/js/ablauf.js`, `wechsel.js`, `menue.js` | Abschnitte, Raumwechsel, Menüs, Spielstände, Tasten |
| `src/js/kapitel/` | Inhalte, je Kapitel eine Datei |
| `src/assets/` | Bilder (WebP). Ein neues Bild genügt als Datei. |
| `src/schriften/`, `src/beilagen/` | Schriften, Service Worker, Manifest, Texte |

## Bauen

```
node tools/build.mjs
node tools/build.mjs --zip Gavans-letzter-Gast.zip
```

Es braucht nur Node. Das Ergebnis liegt in `dist/`. Die Fassung im Service Worker
ist die Prüfsumme der fertigen Seite und ändert sich mit jedem geänderten Build.

## Prüfen

```
node tests/durchlauf.mjs      alle Kapitel, alle Wege, alle Enden, mit Maus und mit Touch
node tests/sackgassen.mjs     erst wahllos spielen, dann muss jedes Kapitel lösbar sein
```

Beide spielen über die Oberfläche und melden Konsolenfehler. Sie brauchen Playwright.
`tests/wege.mjs` nennt zu jedem Spielstand den nächsten Schritt. Kommt ein neuer
Schritt ins Spiel, gehört er dort hinein. `tests/altstaende-v4.json` enthält echte
Spielstände aus V4.
