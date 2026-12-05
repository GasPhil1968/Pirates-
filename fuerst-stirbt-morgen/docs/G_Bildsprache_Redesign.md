# G – Bildsprache, Inventar und Gespräche (Fassung 2.4)

Grundlage: der Kathy-Rain-Spielmitschnitt (8:39, 640×360, 25 fps) als **Referenz für Verfahren**, nicht für Aussehen.
Übernommen werden Arbeitsweisen (wie ein Raum Blicke führt, wie ein Text sich verortet), keine Motive, Farben oder Figuren.
Alle Bilder im Spiel bleiben eigene, prozedurale Pixelgrafik im Format 320×144.

Beurteilt wurde **ohne HUD** (Register, Ortskarte und Hinweise ausgeblendet), in der Größe, in der man spielt (4-fach auf 1280×800 und im Telefon-Querformat).

---

## 1. Referenz: was die Einstellungen leisten – und was das für uns heißt

640×360 ist die Auflösung des Mitschnitts, nicht die der Grafik. Beurteilt werden deshalb Aufbau, Licht und Lesbarkeit, keine Pixeldichte.

| Zeit | Was der Zeichner tut, wo im Bild | Übertragung auf einen Ort / eine Figur bei uns |
|---|---|---|
| **0:08 Büro** | Erhöhte Kamera. Unten rechts schneidet ein Monitor mit Trennwand ins Bild (Vordergrund). Tische und Menschen in der Mitte, Fenster mit Häusern dahinter. Ein dunkelblauer Gang am Boden lässt Laufraum frei. | **Schreibstube:** Ein dunkler, angeschnittener Pfosten rechts vorn (x 306) setzt eine Vordergrundebene. Der Boden bleibt als freier Laufgang zwischen Eingang und Pult lesbar; Möbel stehen an den Wänden. |
| **0:48–0:54 Hütte außen** | Sonnenflecken auf Rundhölzern und Gras; ein Baumstamm steht vor der Veranda (Überschneidung); tiefer Verandaschatten; Wald dahinter weich. Textband oben mit rundem Porträt. | **Materialien:** Holz bekommt Maserung und eine Lichtkante (`FS.mat.wood`), damit Pfosten, Balken und Dielen nicht wie Flächen wirken. Die Gesprächszeile wandert nach oben (Gesprächsband), damit Figuren und Raum unten frei bleiben. |
| **0:56–1:30 Hütte innen** | Dunkle Sparren rahmen den oberen Bildrand. Helles Rückfenster wirft Lichtflecken auf den Boden. Ein **roter Fleck** auf dem hellen Sofa ist der einzige Akzent im Raum – der Blick landet dort. Kathy kauert am Sofa: Silhouette gestaucht und tief. | **Schreibstube:** Sparren oben dunkel, Shoji hinten hell, Lichtbahn auf den Dielen bis zum Pult. Zinnober nur auf dem **Siegel des Spielverbots** und wenigen Siegelbändern – das Siegel ist der „rote Fleck“. Ren beugt sich zum Pult, statt aufrecht daneben zu stehen (`bendReach`, IK-Hand). |
| **2:30–3:12 Dach** | Blasse, kontrastarme Skyline gegen scharfe Brüstung, Lüfter, Gedenkstelle. Kauern an der Gedenkstelle. Die Kamera schwenkt und zeigt Leiter und Schuppen, die Skyline bleibt Orientierung. | **Schreibstube:** Der Hof hinter den geöffneten Shoji ist bewusst blass (Himmel, Mauer, Kiefer in hellen Werten); scharf und kontrastreich ist nur, was bespielbar ist: Pult, Wandschirm, Überwurf. |
| **3:24–4:55 Flur** | Dunkelgrüne Wände, warme Lichtinseln der Wandlampen, wiederholte Türen. Eine **unsichtbare Stimme** („Who is it?“, „No more detectives“) erscheint als weißer Text mit dunklem Kasten direkt an der Tür. Die Tür öffnet sich einen Spalt, Rachel lugt heraus – die Tür spielt mit. | **Archivgewölbe:** eine Lichtinsel (Öllampe) in einem kalten, dunklen Raum. **Tür als Beziehung:** Bei uns übernimmt der **Wandschirm (byōbu) der Schreibstube** diese Rolle: Gonsuke ist zuerst nur Stimme („Ma-me-mi-mo-MU!“ über dem Schirm), dann tritt er hervor. Der Schirm trennt Herold und Schreiber – zwei Männer desselben Herrn, die einander nicht sehen wollen. Die eiserne Archivtür („eine Tür, die nur von außen denkt“) bleibt die zweite Tür-Szene: Daigos Eintreten wird durch sie gerahmt. |
| **2:10–2:13** | Tasche unten links öffnet die Reihe; Notizbuch mit Reitern darüber. | Register unten bleibt; Inventar ist eine kompakte Reihe (seit 2.3). |
| **4:17–4:21** | Gegenstand am Zeiger, Rauten auf den Zielen, Satz „Use Eileen's Card on Mail Slot“ über dem Zeiger. Die Leiste fährt weg, während Kathy den Arm zum Briefschlitz streckt. | **Aktionssatz** in natürlichem Deutsch am Ziel („Abschrift dem Schreiber zeigen“, „Gedicht in den Ärmel des Überwurfs stecken“). Ren greift sichtbar (`A.greifZu`). |
| **5:06–5:32** | Porträts blenden über; Notizbuch-Themenliste mit Frageknopf; ein Thema lässt Kathy eine ganze Frage stellen. | **Themen** in kurzen Worten („Lieferzettel“), Ren spricht die ganze Frage. Einträge im Notizbuch bieten „Bunzō fragen: Lieferzettel“ an. |
| **6:21, 8:36** | Nachfragen-Panel nahe dem Zeiger mit Rauten und „Return“; später erscheint eine vierte Frage. Beide Porträts sichtbar. | **Nachfragen** mit Brotkrume („Lieferzettel ›“) und „Zurück“; zurück im Themenmenü ist das zuletzt besprochene Thema markiert. |

**Was sich zwischen den Einstellungen ändert:** Lichtfarbe und -richtung (Sonne außen, Fensterlicht innen, Lampeninseln im Flur, Dämmerung auf dem Dach), Materialien, Bildausschnitt.
**Was das Spiel zusammenhält:** gleiche Figurengröße zum Raum, gleiche Pixeldichte für Figuren und Hintergrund, ein Akzent je Bild, ein immer gleiches Textsystem (Band oben, verorteter Text bei unsichtbaren Sprechern).

---

## 2. Audit unseres Spiels (ohne HUD, Spielgröße), nach Priorität

Jeder Befund nennt beobachtbares Problem → Ursache → Änderung in einer benannten Szene.

| # | Befund | Ursache | Änderung | Status |
|---|---|---|---|---|
| 1 | **Hintergründe weich, Figuren scharf** – zwei Detailstufen in einem Bild. Holz, Papier und Stein sehen auf dem Telefon gleich aus. | Laufzeitfilter `bgSmooth` in `WORLD.post` weichzeichnet jeden Raum. Nicht die Quellgrafik, nicht der Export. | Raumoption `smooth:'aus'`, Materialien neu gezeichnet statt geglättet. | Schreibstube, Archiv erledigt; übrige Räume offen |
| 2 | **Flache Räume:** frontal, Horizont bei ⅔, gleichförmige Bodenbänder, keine Überschneidung im Vordergrund. | Räume als Wand + Bodenstreifen gezeichnet, ohne Fluchtpunkt. | Fluchtpunkt-Perspektive (Decke, Seitenwände, Dielen laufen zusammen), Vordergrundpfosten/-kisten. | Schreibstube, Archiv erledigt |
| 3 | **Große Creme-/Ocker-Flächen** dominieren (Küche, Papierladen, Steg, Schreibstube, Laden, Werkstatt). In der Schreibstube ein riesiger orangefarbener Überwurf. | Weiße Putzflächen, Laternen und Stoffe im hellsten Rampenteil. | Schreibstube: Putz verschattet, Überwurf kleiner, in Rostrampe und im Schatten. Archiv: Ocker nur im Lampenkreis, sonst kühles Grau. | 2 von 6 Orten |
| 4 | **Ren wirkt aufgeklebt:** gleiche Beleuchtung in jedem Raum, Schatten immer gleich, Füße schweben. | Figur ohne Raumlicht gezeichnet. | `room.light`: Lichtkante zur Lichtquelle, dunkle abgewandte Seite, dunklere Füße, Aufhellung in der Lichtbahn, Schatten von der Lichtquelle weg. | Gemeinsames System, aktiv wo `light` gesetzt |
| 5 | **Bunzō ist ein blasser grauer Strich**, sitzt hinter Ren verdeckt; sein Porträt hat einen weißen Rauschhintergrund, der wie Haar wirkt, obwohl er kahl ist. | Graue Kleidungsrampe wie Kaede; Porträt-Vorlage für alle gleich. | Neue Figur: dunkle Weste (kataginu), off-white Ärmel, Pinsel hinterm Ohr, Tintenfinger, gebeugt, sitzend schreibend hinter dem Pult. HD-Porträt 64×76 mit gleichen Merkmalen. | erledigt |
| 6 | **Spuren gehen unter:** das Spielverbot unter der Jadekröte war ein Pixelfleck auf einem dünnen Pultbalken; die Laterne und der Überwurf zogen mehr Blick. | Pult als Linie, Akzentfarbe überall. | Lackpult als eigene Ebene in der Lichtbahn, Blatt mit Zinnobersiegel, Kröte in Jade. Zinnober sonst nur sparsam. | erledigt |
| 7 | **Ähnliche Silhouetten:** Ren, Shinkichi und der Höfling tragen indigo Oberteil und graue Hakama; Kaede und Bunzō grau. Alle in derselben steifen Seitenpose. | Gemeinsame Rampen, eine Grundpose. | Bunzō und Gonsuke getrennt (Weste/Rost). Ren behält Indigo als Signatur. Shinkichi, Höfling, Kaede offen. | 2 Figuren erledigt |
| 8 | **Porträts aus einer Schablone**, Unterschiede nur in Haar und Farbe. | Ein Gesichtsgenerator. | HD-Porträts mit Gesichtsbreite, Haarform, Haltung, Ausdrücken (o/a/t/s/l/b) und Seitenlicht für Ren, Bunzō, Gonsuke. | 3 Figuren erledigt |
| 9 | **Fähre, Hof**: verwaschen, neblig, kontrastarm. **Duellhof**: weißer Kies über halbes Bild. | Nebel-Postprozess plus hellste Rampe. | Kies in Grau-Indigo, Nebel nur im Hintergrund. | offen |
| 10 | **Steg, Tor**: identische Blöcke wiederholt; Figuren überlagern Ren. **Garderobe**: flaches gesättigtes Blau, schwebende Requisiten. **Galerie**: Ren und Ayame verschwimmen im Blau. | Kachelmuster, fehlende Kontaktschatten, gleiche Kleidungsfarbe wie Wand. | Siehe Restliste (Abschnitt 7). | offen |

Nicht ausgewählt als Hauptszene: der Laden (Gegenwartsrahmen, nicht feudal).

---

## 3. Bildrichtung (Stilguide)

**Palette:** Indigo (n), Kohle (k), gebrochenes Weiß (w, nur Papier im Licht), dunkles Holz (b), Zinnober (r) sparsam – höchstens ein Akzent je Bildausschnitt, vorzugsweise an der Spur. Ocker (y/o) nur als Lichtfarbe, nie als Fläche.

**Licht je Ort:**
- *Schreibstube* – Mittag, Shoji-Licht von links. Diffuses Papierlicht, eine Lichtbahn über die Dielen bis zum Pult, rechte Raumhälfte fällt ab. Figuren: helle Kante links.
- *Archivgewölbe* – Nacht. Eine Öllampe am Balken, warmer kurzer Lichtkreis um Pfeiler, Fürst und Truhe; ein kalter Mondschlitz wirft ein Gitter auf den Boden; Tür und Regale versinken. Figuren: helle Kante zur Lampe, Lichtkreis statt Bahn.

**Materialien** (`FS.mat` in `scenery.js`):
- Holz: Maserung, Astlöcher, eine Lichtkante zur Lichtseite.
- Papier: gedämpfte Helligkeit, Gitter, Licht nimmt zur Mitte hin zu.
- Lack: tiefe Fläche, Kantenlicht, ein Glanzpunkt.
- Stein: im Lampenkreis warm, außerhalb kühl.
- Stoff: Ärmelfalte, dunklere Innenseite.

**Detail dort, wo der Spieler hinschauen soll:** Pult, Kröte, Siegel, Wandschirm, Überwurf; Decke, Seitenwände und Hof bleiben ruhig.

**Figuren in zwei Größen:**
- Welt: Silhouette, Kleidungsform, Haltung, Farbsignatur.
  - Ren: Indigo, Schwert.
  - Bunzō: Weste und gebeugt.
  - Gonsuke: Rost und aufrecht, Brustkorb vor.
- Porträt (64×76): dieselben Merkmale, dazu Ausdruck.

**Verboten:** Kreisknöpfe im HUD, Creme-Flächen, Kanji als Dekoration.

---

## 4. Ermittlungshandlung

Spielverbot unter der Jadekröte nehmen (`ACT3.verbotNehmen`, `A.greifZu`):

1. Ren geht zum Standpunkt vor dem Pult (`st`).
2. Er dreht sich zum Ziel.
3. Je nach Höhe wählt er Hocke, Vorbeugen, Stehen oder Hochgreifen.
4. Die Hand erreicht das Blatt (IK).
5. Er hält kurz.
6. Gonsuke reagiert, wenn er im Raum ist (Blick, Geste, Zeile).
7. Das Pult wird ohne Blatt neu gezeichnet, die Kröte bleibt auf blankem Lack.
8. Das Spielverbot liegt im Inventar.

Das Pult ist eine eigene Ebene (y 121), Ren steht davor.

---

## 5. Inventar

- Kompakte Reihe (seit 2.3). Gegenstand gewählt → **Aktionssatz** am Ziel:
  - Figur: „{Gegenstand} {Dativ} zeigen“, mit Dativformen aus der Besetzung, z. B. „Abschrift dem Schreiber zeigen“ oder „Siegel dem Herold zeigen“.
  - Gegenstand im Raum: eigener Satz je Hotspot (`satz:{gedicht:'Gedicht in den Ärmel des Überwurfs stecken'}`) oder „… an der … benutzen“.
- **Touch:**
  - Der Satz erscheint 62–74 px **über** dem Finger, nicht darunter.
  - Der gewählte Gegenstand bleibt in der Reihe markiert.
  - Kein Bestätigungsschritt: Loslassen auf dem Ziel führt die Handlung aus.
  - Der Ziehgeist am Finger zeigt den Satz ebenfalls.
- Wechseln: anderen Gegenstand antippen. Abbrechen: auf leeren Boden tippen, Esc oder Rechtsklick.

## 6. Gespräche

| Situation | Lösung |
|---|---|
| Unsichtbarer Sprecher | Verorteter Text an der Quelle (`A.ruf`), ohne Porträt, mit Wer-Zeile („Stimme hinter dem Wandschirm“). |
| Gewöhnlicher Wechsel | **Gesprächsband** oben: Ren links, Gegenüber rechts, aktiver Sprecher hervorgehoben, der andere gedimmt. Raum und Figuren bleiben unten sichtbar. |
| Thema wählen | Kurze Themen („Seine Arbeit · Siegesgedicht · Lieferzettel“); Ren stellt die ganze Frage aus dem Originaltext. Notizbuch-Marker zeigt, welche Themen aus Einträgen stammen; Gegenstands-Symbol, wenn ein Beweis dazugehört. |
| Nachfragen | Panel mit Brotkrume („Lieferzettel ›“), konkreten Fragen und „Zurück“. Während jemand spricht, ist die Wahl ausgeblendet. Das zuletzt gewählte Thema wird markiert. |
| Beweis ↔ Notizbuch ↔ Frage | Der Lieferzettel bleibt Gegenstand (zeigbar: „Abschrift dem Schreiber zeigen“), ist Notizbucheintrag (mit Knopf „Bunzō fragen: Lieferzettel“) und Thema. Alle drei Wege führen in denselben Zweig. |

---

## 7. Ergebnisse (gleiche Lage, gleiche Auflösung)

Alle Paare: links Fassung 2.3, rechts 2.4. Desktop 1280 × 800, Telefon = iPhone 13 quer **emuliert** (Chromium, Touch-Ereignisse über CDP).

| Bild | Inhalt |
|---|---|
| `bilder/g24/1_szene_ohne_hud.png` | Schreibstube (Mittag, Shoji-Licht) und Archivgewölbe (Nacht, Öllampe), ganze Szene, Bedienung ausgeblendet |
| `bilder/g24/2_ren_bunzo_portraets.png` | Ren und Bunzō im Raum mit Gesprächsband und Porträts |
| `bilder/g24/6_figur_portraet.png` | Figur (Welt, 3×) neben altem und neuem Porträt mit Ausdrücken – Ren, Bunzō, Gonsuke |
| `bilder/g24/3_ermittlungshandlung.png`, `7_handlung_ablauf.png` | Spielverbot nehmen: vorher Fehlersatz ohne Bewegung, nachher Annähern → Drehen → Beugen → Hand am Blatt → Gonsuke reagiert |
| `bilder/g24/4_inventar.png` | Abschrift in der Hand über Bunzō: vorher „worauf?“, nachher „Abschrift Bestellbuch dem Schreiber zeigen“ (Desktop am Ziel, Telefon über dem Finger) |
| `bilder/g24/5_telefon_zeile_nachfragen.png` | Gesprochene Zeile und Nachfragen am Telefon |
| `bilder/g24/8_abnahme_desk.png`, `8_abnahme_phone.png` | Abnahmetest |
| `bilder/g24/9_stilguide.png` | Bebilderter Stilguide: Palette, Materialien, Licht beider Orte, Figuren in zwei Größen |

### Eingaben zählen (bewusste Klicks/Tipps ohne Laufen)

| Handlung | 2.3 Desktop | 2.4 Desktop | 2.3 Telefon | 2.4 Telefon |
|---|---|---|---|---|
| Abschrift Bunzō zeigen | 2 | **2**, Satz vor dem Klick sichtbar | 3 (Beutel, Ding, Ziel) | **3** (Beutel, Ding, Loslassen auf dem Ziel), Satz über dem Finger |
| Anderen Gegenstand in die Hand nehmen | 2 (×, neues Ding) – direktes Antippen löste „Das passt nicht zusammen“ aus | **1** (wechselt, wenn das Paar keine Kombination hat) | 2 | **1** |
| Gegenstand ablegen | 1 (×, Rechtsklick); Esc öffnete das Menü | **1** (×, Rechtsklick, **Esc**) | 1 | 1 |
| Nach dem Lieferzettel fragen (Gespräch offen) | 1, Frage in langer Liste | **1**, Thema „Lieferzettel“ mit Notizbuch-Marke | 2 (Liste rollen, wählen) | **1** |
| Vom Notizbucheintrag zur Frage (Buch offen im Gespräch) | 3 (Buch zu, Frage in der Liste suchen, wählen) | **1** („Bunzō fragen: Lieferzettel“ im Buch) | 4 (dazu rollen) | **1** |

### Inventar-Prüfungen
- **Voller Beutel:** alle 21 Gegenstände gegeben. Desktop zeigt 16, Telefon 14, Pfeile an den Enden; Auswahl und Satz funktionieren am Rand der Reihe.
- **Ziel am unteren Rand:** Dielenritze (Unterkante y 136 von 144) mit Totenstäbchen.
  - Desktop: Satz „Totenstäbchen an der Dielenritze benutzen“ steht 11 px über dem Zeiger und 94 px über der Leiste.
  - Telefon: Der Satz steht 74 px über dem Finger und überdeckt weder Finger noch Beutel.
- **Satzbildung:** Allen 96 Gegenstands-Hotspots wurde der Dativ geprüft (Liste im Test `dat.js`). Ein Hotspot kann einen eigenen Satz tragen (`satz`). Ohne eigenen Satz greift die Regel, sonst die Anführungsform an „…“.

### Abnahmetest (Hinweise aus)
Schreibstube aus Akt III, Spielstand neu, Hotspot-Hinweise nicht gedrückt.
1. **Eintreten:** Rens Silhouette in Indigo hebt sich links vor dem hellen Shoji ab. Die Lichtbahn führt über die Dielen zum Pult. Der Schreiber sitzt gebeugt im Licht. Das Zinnobersiegel unter der grünen Kröte ist der einzige Rotakzent am Pult. Hinter dem Wandschirm ruft eine Stimme („Ma-me-mi-mo-MU!“), dann tritt Gonsuke hervor.
2. **Spur:** Kröte anklicken. Ren geht zum linken Pultende, beugt sich, die Hand liegt auf dem Blatt. Gonsuke dreht sich mit erhobener Rolle zu ihm, und seine Zeile steht über seinem Kopf. Danach liegt die Kröte auf blankem Lack, und das Spielverbot ist im Beutel.
3. **Zeuge:** Bunzō ansprechen; das Band zeigt Ren links und Bunzō rechts, beide Figuren bleiben unten sichtbar. Thema „Lieferzettel“ → Ren stellt die ganze Frage → Bunzōs Geständnis → Nachfragen „Wer diktierte? · Seine Hand · Zurück“ → zurück ist „Lieferzettel“ markiert.
- Desktop und Telefon (Emulation) ohne Konsolenfehler.
- Gegenprobe Beweis: „Abschrift Bestellbuch dem Schreiber zeigen“ führt in denselben Zweig wie das Thema.

### Getestet – und was nicht
- **Physisches Telefon: nicht getestet.** Alle Telefonbefunde stammen aus der Chromium-Emulation (iPhone 13 quer, 750 × 338 Welt, Touch per CDP). Nicht abgedeckt: echte Fingergröße und Verdeckung, Safari/WebKit-Rendering, Leistung, Notch und sichere Bereiche, Ton.
- Spielstand-Kompatibilität: Stand aus 2.3 in der Schreibstube gespeichert, in 2.4 geladen. Der Raum lädt mit allen bisherigen Hotspot-IDs, ohne Seitenfehler.

---

## 8. Restarbeit (Grafik anderer Orte)

| Ort | Was zu tun ist |
|---|---|
| Küche, Papierladen, Werkstatt, Steg | Große helle Putz-/Papierflächen verschatten; Fluchtpunkt-Boden; `smooth:'aus'` mit `FS.mat` neu zeichnen |
| Fähre, Hof | Nebel-Postprozess zurücknehmen, Kontrast in den Spielebenen, Nebel nur hinten |
| Duellhof | Kies von Weiß auf Grau-Indigo; Lichtquelle (Nachmittag) und Schattenseite festlegen |
| Steg, Tor | Wiederholte Blöcke brechen (Variation, Verwitterung), Kontaktschatten für Figuren |
| Garderobe | Gesättigtes Flachblau ersetzen; Requisiten auf den Boden stellen (Schatten, Überschneidung) |
| Galerie | Ayame von der Wandfarbe trennen (Kleidungsrampe oder Wandton) |
| Figuren | Shinkichi, Höfling, Kaede: eigene Silhouette und Farbsignatur wie bei Bunzō/Gonsuke; HD-Porträts für alle Sprechrollen (bisher Ren, Bunzō, Gonsuke) |
| Raumlicht | `room.light` für alle neu gezeichneten Räume setzen (Figurenlicht und Schattenrichtung) |
| Themen | `thema`/`notiz`-Felder für die Gespräche der übrigen Akte nachtragen (bisher Bunzō und Gonsuke) |

## 9. Geänderte Dateien

| Datei | Änderung |
|---|---|
| `game/js/art/scenery.js` | `FS.mat`: Holz, Papier, Lack, Lichtbahn |
| `game/js/content/act3.js` | Schreibstube neu (Raum, Pult- und Schirmebene, Hotspots, unsichtbarer Sprecher, Griff mit Zeugenreaktion, Themen, Nachfragen, Beweis ↔ Thema) |
| `game/js/content/act4.js` | Archivgewölbe neu: Nacht, Öllampe, Mondschlitz, Regale, eiserne Tür, Vordergrundkisten |
| `game/js/art/world.js` | Glättung abschaltbar, Schatten von der Lichtquelle weg; alte Nachzeichnungen für die zwei Räume entfernt |
| `game/js/engine/engine.js` | Figurenlicht, `greifZu`, `ruf`, Gesprächsband-Bindung, `renFragt`, Aktionssatz mit Dativregel, `canCombine` |
| `game/js/engine/figure.js` | Posen `bendReach`, `seizaSchreib`; Haltung `stoop`; Pinsel, Tintenhände |
| `game/js/art/cast.js`, `portraits.js` | Bunzō und Gonsuke neu; HD-Porträts 64 × 76 mit Ausdrücken |
| `game/js/engine/ui.js`, `game/css/game.css`, `game/index.html` | Gesprächsband, Themen mit Notizbuch-Marke, Brotkrume, „zuletzt“, Aktionssatz (Hover/Touch), Wechseln mit einem Antippen, Esc legt ab, Hinweise weichen Panels aus |
| `game/js/engine/book.js` | „{Figur} fragen: {Thema}“ an passenden Notizbucheinträgen |
