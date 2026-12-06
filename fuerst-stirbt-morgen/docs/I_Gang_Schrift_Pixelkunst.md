# I – Gang, Schrift, Pixelkunst (Fassung 2.6)

Drei Aufgaben, alle im spielbaren Build und in den gemeinsamen Systemen gelöst, nicht in einer einzelnen Szene:
1. Ren hüpfte beim Gehen.
2. Die Schrift wirkte wie eine beliebige moderne Bildschirmschrift.
3. Zu viel Bild sah aus wie mit Formen auf eine Leinwand gemalt.

Bezug: Kathy Rain für Bildaufbau, Inszenierung, Inventar und Dialog; Monkey Island 2 und Fate of Atlantis für Pixel und Lettering. Übernommen sind Prinzipien (Fußarbeit, Bitmap-Lettering mit Kontur, ein Pixelraster für alles), keine Bilder, Figuren oder Schriften. Ren bleibt im feudalen Japan: Tusche, Indigo, Weißpapier, dunkles Holz, wenig Zinnober.

Aufnahmen und Bilder: `bilder/g26/`.

| Datei | Inhalt |
| --- | --- |
| `abnahme_2_6.mp4` | Abnahmesequenz aus dem gebauten Spiel (dist 2.6.0), Tempo 1, ohne Schnitt, 36 s |
| `abnahme_2_5_vorher.mp4` | dieselbe Sequenz aus dem Build 2.5.0, 34 s |
| `vergleich_2_5_vs_2_6.mp4` | beide nebeneinander |
| `gang_vorher_nachher.mp4` | die Querung über die Dielen, Normaltempo, 2.5 oben, 2.6 unten |
| `gang_streifen_vorher.png`, `gang_streifen_nachher.png` | Bildstreifen eines Doppelschritts mit Bodenlinie |
| `desk_*.png`, `phone_*.png` | Dialog im echten Panel: Desktop 1280 × 720 und „iPhone 13 quer“ (DPR 3) |
| `schriftprobe.png` | Fuerst Pixel, alle deutschen Sonderzeichen |

## 1. Gang

### Ursache des Hüpfens (2.5, Bild für Bild aus dem Welt-Canvas gemessen)
- Die Beine waren Sinuswinkel um die Hüfte. Bei gestreckten Beinen stand die Hüfte höher als im Durchgang: **der Kopf wanderte zweimal pro Doppelschritt um 3 px** (y −61 → −58), dazu kam 1 px eingebauter Wipp-Versatz.
- Die unterste Pixelreihe wechselte zwischen 1 und 2 Pixeln: die ganze Figur hob ab.
- **Der Standfuß glitt** in etwa 16 von 28 Bildern je Schritt nach vorn, weil Schrittlänge und Laufgeschwindigkeit nicht zusammenpassten (Wiedergabe ×1,3 zu schnell).

### Neuer Zyklus (`game/js/engine/figure.js`, Abschnitt „Gang“; `engine.js` `updActor`)
- **Feste Hüfthöhe** (0,468 × Figurenhöhe). Jedes Bein ist eine Zwei-Knochen-Kette mit Knie nach vorn; der Fuß wird gesetzt, das Bein folgt.
- **Fußziele in ganzen Weltpixeln.** Ein aufgesetzter Fuß behält seine Weltspalte, bis die Ferse hebt; beim Blick nach links wird die Spiegelung umgerechnet.
- **Phasen:** Aufsetzen mit der Ferse (Reichweite vorn R) → Gewicht wandert → Ferse hebt hinten (Reichweite Rb aus der Geometrie) → Durchschwingen mit kleinem Hub → Aufsetzen.
- **Schrittlänge und Tempo hängen zusammen:** Die Phase rückt um zurückgelegte Strecke / Schrittlänge vor, nicht nach Zeit. Ren macht etwa 22 px je Schritt, 2,1 Schritte/s, 44 px/s.
- Kopf und Schultern bleiben ruhig, die Arme schwingen zurückhaltend gegen (±0,24).
- **Anlaufen und Halten:** 170 ms Überblendung. Beim Anhalten setzen Ausgleichsschritte die Füße zusammen, kein Rutschen in die Grundstellung.
- **Alle Richtungen:** Seitenansicht mit Fersenhub und schrägem Fuß. Vorder- und Rückansicht: Die Hakama-Hälften folgen den Füßen.
- Die Figurenhöhe wird auf ganze Pixel gerundet (`actorH`), damit sich die Figur beim Gehen in die Tiefe nicht um Bruchteile verzieht.

### Messung 2.6 (aktueller Stand, `walkstep.js`)

| Szene | Kopf im gleichmäßigen Gang | Standfuß: Abweichung der Zehenspalte |
| --- | --- | --- |
| lange Querung | y 75 konstant | 0 px in allen 12 vollen Schritten; 1 px einmal beim Anlaufen |
| zwei Schritte zur Spur | y 75 konstant | 0 px; 1 px beim Anlaufen |
| Umkehr mitten im Gang | y 75 konstant | 0 px; 1 px beim Anlaufen |
| Halt vor dem Zeugen | y 75 konstant | 0 px; 1 px beim Anlaufen |

Zehenspalten der aufeinanderfolgenden Standfüße in der langen Querung: 61 → 82 → 104 → 125 → 147. Das ergibt 21–22 px je Schritt bei 29 Bildern je Schritt.

Der Kameratest folgt in Abschnitt 3.

## 2. Schrift: „Fuerst Pixel“

- **Eigener Entwurf** in `tools/pixelfont.py`, gebaut mit fontTools zu TTF (`tools/schrift/`) und WOFF2 (`game/fonts/`). Rechtlich unbedenklich, weil vollständig selbst gezeichnet. Keine LucasArts-Schrift wurde kopiert oder nachgezeichnet.
- **Raster:**
  - Geviert 13 px: Oberlänge 10, Unterlänge 3, Versalhöhe 8, x-Höhe 6.
  - Proportionale Breiten: Zeichenbreite + 1 px Abstand.
  - Gestufte Diagonalen; S und e mit eigenen Bögen, im Geist der alten Adventure-Schriften.
- **Schnitte:** normal und fett. Der fette Schnitt ist eine waagrechte Verbreiterung, mit eigenen Formen für Umlautpunkte und Anführungszeichen, damit sie nicht zu einem Strich verschmelzen.
- **Zeichen:** 136 Glyphen. ASCII; ä ö ü Ä Ö Ü ß; ō Ō ā ū ē ī für Namen; „ “ ” ‚ ‘ ’ « » ‹ ›; … – — · × ± ½ → ✓ ◆ ◇ ♥ °; é è à á É ç ï.
- **Überall eingesetzt:** gesprochene Zeilen, Antwortlisten, Themenblatt, Gegenstandsnamen über Hotspots, Beschriftungen im Beutel, Notizbuch, Dokumente, Menüs, Titel. Shippori Mincho bleibt nur für Kanji (帳 usw.). Cormorant Garamond ist entfernt.
- **Nur ganze Gerätepixel** (`UI.font()` in `ui.js`): Schriftgröße = 13 · k / DPR, Zeilenhöhe 16/13 bzw. 19/13 Geviert. Kein Kerning, keine Ligaturen, keine Kunstfette, keine Kantenglättung.
- **Stufen:** Desktop DPR 1: 13/26/39/65 px (k = 1/2/3/5); iPhone quer, DPR 3: k = 3/4/6/8.
- **Über dem Bild:** Gesprochene Zeilen fett mit einer 1-Schriftpixel-Kontur in vier Richtungen, ohne Kasten. Das Band hat einen harten Pixelschatten.
- **Laden:** `@font-face` mit `font-display: block` und Preload. Geprüft mit `document.fonts.check` für 400 und 700 mit „äöüÄÖÜß„““: Desktop-Chromium ✓, Emulation iPhone 13 quer ✓.

## 3. Pixelkunst: eine Darstellungskette, ein Raster

### Quelle bis Anzeige

| Glied | 2.5 | 2.6 |
| --- | --- | --- |
| Räume | Weichzeichner über dem Hintergrund (Ausnahme: zwei Räume), weiche Vignette | Kein Weichzeichner. Licht, Schatten, Nebel und Vignette rasten auf die Raumpalette ein (Palettenraster mit 4×4-Bayer-Dither). Vignette in zwei Stufen |
| Dither beim Kameraschwenk | – | Das Muster hängt an der Welt (Kamera kx), nicht am Schirm. Gemessen: pro Pixel Kamerasprung ändern sich **0,5 %** der Hintergrundpixel (am Schirm verankert wären es **57 %**, 2.5: 1,4 %) |
| Weltgröße | Bildschirmbreite / 320, krummer Faktor → ungleich breite Pixel | Ganze Gerätepixel je Weltpixel; Bühne auf Gerätepixel gesetzt, Rest als schmaler Rand. Desktop 1280: ×4, iPhone 13 quer: ×7 Gerätepixel |
| Kamera | gerundet | unverändert ganzzahlig (`Math.round(camX)`); Ebenen ohne Parallaxe → alles verschiebt sich um dieselben ganzen Pixel |
| Figuren | gebrochene Höhe | ganze Höhe, Fußziele in Weltpixeln |
| Porträts | beliebige CSS-Größe | ganze Vielfache von 64 × 76 bzw. 48 × 56 Pixeln |
| Gegenstandsbilder | 80 % des Felds | ganze Vielfache von 24 × 24 |
| Tafeln, Menüs, Hinweise | CSS-Verläufe, Rundungen, weiche Schatten, Filzstruktur | 9-Teil-Pixelrahmen (`game/img/ui/rahmen*.png`) im Schriftpixelmaß: Tuschkontur, Indigo-Lichtkante, gestufte Ecken. Harte Versatzschatten, keine Rundungen |
| Zeiger | Systemzeiger, SVG-Pinselkreis | Pixel-Fadenkreuz. Über Gegenständen: Eckklammern mit Zinnoberpunkt. Um das angepeilte Ding: Pixelklammern. Erscheint nur mit Maus oder Trackpad |
| Schleier (Titel, Dokumente) | weiche Verläufe | gestufte Bänder |

Alle UI-Pixelbausteine werden mit `tools/ui_pixels.py` gezeichnet. Ein Bildpunkt der PNG ist ein Schrift- bzw. Weltpixel; die Bausteine werden ganzzahlig und ohne Glättung vergrößert.

### Kameratest (`pan.js`)
Ren geht durch drei 480 px breite Räume, die Kamera folgt.

| Raum | Kamerasprünge | Abweichung der Hintergrundpixel je Sprung, Median / max |
| --- | --- | --- |
| Galerie | 160 | 0,46 % / 0,71 % |
| Steg | 160 | 1,09 % / 4,12 % (Wasser bewegt sich) |
| Tor | 138 | 0,47 % / 3,7 % (Laternen, Teilchen) |

Der Rest sind gewollte Bewegungen: Wasser, Laternen und Teilchen. Ein Standfuß bleibt in Weltkoordinaten stehen, also auch am Schirm genau um die Kamera versetzt. Kein Rutschen.

## 4. Abnahme
Die Sequenz ist eine Aufnahme ohne Schnitt aus `dist/…netlify.zip` 2.6.0, Desktop 1280 × 720, Tempo 1:
1. Ren quert die Schreibstube.
2. Er kehrt um und bleibt am Kassenbuch stehen.
3. Er sieht es an: Dokument, danach seine erste gesprochene Zeile.
4. Er geht zu Bunzō und spricht ihn an.
5. Er wählt „Lieferzettel“; Bunzō antwortet.

Die 2.5-Aufnahme folgt demselben Ablauf.

## 5. Grenzen, ehrlich
- **Kein physisches iPhone und kein WebKit/Safari.** Getestet wurde in Chromium, auf dem Desktop und in der Emulation „iPhone 13 quer“ mit DPR 3. Laden der Schrift, Größenstufen, Umlaute und Anführungszeichen sind dort geprüft. Unter iOS selbst wurde nichts geprüft.
- Die Räume selbst sind weiter prozedural gezeichnet. 2.6 nimmt die Glättung heraus und zwingt alles auf die Raumpalette, malt aber nicht jeden Raum neu. Lichtkegel auf dem Boden bleiben Flächen, jetzt gedithert statt weich.
- 13 der 16 Figuren haben nur das einfache Porträt (48 × 56). Es wird ganzzahlig vergrößert und ist deshalb etwas größer oder kleiner als die feinen Porträts von Ren, Bunzō und Gonsuke.
- Die Zwischensequenzen haben keine neue Grafik bekommen. Sie laufen durch dieselbe Kette (Palettenraster, ganzzahlige Bühne).
- Auf sehr kleinen Schirmen (unter 2 Gerätepixeln je Weltpixel) bleibt der krumme Faktor.
