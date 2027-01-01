# Gavans letzter Gast V5 · Prompts für Gemini

Ein Startprompt und 86 Aufträge, einer für jedes Bild aus [ASSETS_TODO.md](ASSETS_TODO.md).

1. Öffne für jede Gruppe einen neuen Chat in Gemini.
2. Hänge die Stilbilder der Gruppe an und schick sie mit dem Startprompt ab.
3. Gehe Auftrag für Auftrag durch: Vorlagen anhängen, Text kopieren, abschicken. Immer nur ein Auftrag je Nachricht.
4. Speichere jedes Bild unter dem Namen des Auftrags.

Was schon gemalt und eingebaut ist, steht [am Ende](#erledigt).

Halte dich innerhalb einer Gruppe an die Reihenfolge, denn manche Aufträge brauchen ein Bild, das gerade erst entstanden ist. Grüne und magentafarbene Hintergründe sind Absicht. Sie werden beim Einbauen entfernt.

Ein Bild aus Gemini passt noch nicht ohne Weiteres ins Spiel: Köpfe, Räume und Karten müssen auf Maß gebracht werden, Figuren in Felder geteilt, Überlagerungen aus dem geänderten Bild herausgelöst. Maße und Namen stehen in [ASSETS_TODO.md](ASSETS_TODO.md).

## Startprompt

```text
Du bist der Illustrator des Point-and-Click-Adventures „Gavans letzter Gast“. Es spielt im Frühjahr 1941 in Sarajevo, Mostar, Split und in den Bergen dahinter. Ich schicke dir nacheinander Aufträge. Male zu jedem Auftrag genau ein Bild.

STIL
Die angehängten Stilbilder stammen aus dem Spiel. Übernimm ihre Malweise, ihre Linien, ihre Farben und ihr Licht, aber nicht ihren Inhalt. Typisch sind feine dunkle Konturen, flächig gemalte Farben mit sichtbarem Pinselstrich, satte, gedeckte Töne, warmes Licht aus einer Richtung und Schatten in Violett und Petrol. Licht und Schatten stehen kräftig gegeneinander, mit klaren Kanten, so stark wie auf den Stilbildern. Kein Foto, kein 3D-Rendering, kein Manga, kein glatter Werbestil.

WAS DIE WÖRTER IN DEN AUFTRÄGEN HEISSEN
RAUM: Querformat 16:9. Blick aus leicht erhöhter Augenhöhe, klare Fluchtpunktperspektive. Die Kante zwischen Rückwand und Boden liegt knapp über der Bildmitte. Darunter liegt ein großer, freier, ebener Boden, auf dem später Figuren gehen. Möbel stehen an den Rändern und an der Rückwand. Ein Erwachsener wäre an der Rückwand ein Viertel so hoch wie das Bild, am vorderen Rand halb so hoch. Türen und Möbel passen dazu. Ganz oben in der Mitte, unten links und oben rechts steht nichts Wichtiges. Keine Menschen und keine Tiere, außer der Auftrag nennt sie.
KOPF: quadratisch. Kopf und Schultern im Dreiviertelprofil, der Blick geht nach links am Betrachter vorbei. Warmes Licht auf der Gesichtsseite, tiefe violette Schatten. Das Alter im Auftrag gilt, niemand ist schöner oder glatter als nötig. Hintergrund einfarbig #100f22.
FIGUREN: Querformat 16:9. Dieselbe Person in zwei oder drei Haltungen nebeneinander, von links nach rechts in der genannten Reihenfolge. Gleicher Maßstab, gleiches Gesicht, viel Abstand dazwischen, auch neben ausgestreckten Armen. Die Kleidung ist genau die vom angehängten Kopfbild, mit demselben Kragen und allem, was um den Hals hängt. Ganze Figur mit beiden Füßen, Dreiviertelprofil, Blick nach rechts, Licht von vorn oben. Der Hintergrund ist eine einzige Farbe ohne Verlauf, ohne Boden und ohne Schlagschatten.
GEGENSTAND: quadratisch. Ein einzelnes Ding, leicht schräg gelegt, füllt vier Fünftel des Bildes. Licht von links oben. Hintergrund einfarbig, ohne Boden und ohne Schlagschatten.
ÄNDERUNG: Bearbeite das angehängte Bild. Ausschnitt, Perspektive und alles, was der Auftrag nicht nennt, bleiben genau, wie sie sind.

SKIZZEN
Manchen Aufträgen liegt eine Lageskizze bei. Sie zeigt nur, wo etwas steht. Grün ist freier Boden, Kästen sind Möbel und Gegenstände. Übernimm die Lage, aber male keine Linien, keine Kästen, keine Beschriftung und keine der rosa Figuren.

IMMER
Keine Schrift, keine Buchstaben, keine Zahlen. Keine Fahnen, keine politischen oder militärischen Zeichen. Kein Rahmen, kein Text im Bild, keine Collage. Kleidung, Möbel und Technik stammen aus der Zeit vor 1941. Die Menschen sind müde, aber es sind Leute mit Berufen und sauberen Kragen. Zeige sie mit Würde.

Bestätige in einem Satz, dass du bereit bist. Male noch nichts.
```

## C · Sarajevo, Reise und Epilog

**Stilbilder:** [`lab`](src/assets/lab.webp), [`kitchen`](src/assets/kitchen.webp), [`ruin`](src/assets/ruin.webp)

### 24 · archive

**Anhängen:** [`archive`](src/assets/archive.webp)

```text
ÄNDERUNG am angehängten Archivraum. Male denselben Raum zu einer anderen Tageszeit: Es wird gerade Tag. Das ist die einzige Aufgabe, und man muss sie auf den ersten Blick sehen. Der Himmel im großen Fenster ist hell: oben taubengrau, zum Horizont hin immer heller, direkt über den Bergen und Dächern ein breiter blassgelber Streifen. Die Stadt dahinter liegt im Morgendunst, in zwei oder drei Häusern brennt noch Licht. Kein Mond, keine Sterne, kein Nachtblau. Es nieselt nur noch, die Scheiben sind nass. Durch das Fenster fällt kühles, blasses Tageslicht auf den Boden und die Wand, die Fensterkreuze zeichnen sich darin ab. Der Raum ist insgesamt deutlich heller als auf der Vorlage. Die Schreibtischlampe brennt noch, wirkt gegen das Tageslicht aber schwach. Der Gang rechts hinter der offenen Tür ist hell und grau. Alle Möbel, das Bild an der Wand, die Tür und der Bildausschnitt bleiben genau an ihrer Stelle.
```

### 84 · plan-museum

**Anhängen:** [`plan-museum` (Vorlage)](entwurf/skizzen/plan-museum.png), dazu als Stilbild [`karte-sarajevo`](src/assets/karte-sarajevo.webp)

```text
ÄNDERUNG am angehängten alten Blatt Papier. Darauf ist ein Gebäudeplan von oben mit einfachen Strichen gezeichnet: vier Häuser um einen Garten. Zeichne denselben Plan schöner, mit Feder und Wasserfarbe von Hand, in derselben Hand wie der angehängte Stadtplan. Jede Mauer, jede Tür und jeder Weg bleibt genau an seiner Stelle und genau so groß, denn darüber werden später Wörter gelegt.
MAUERN: kräftige dunkelbraune Tuschelinien mit etwas Leben im Strich, an der rechten und unteren Seite ein schmaler lasierter Schatten. Die Böden der drei offenen Häuser sind ganz leicht ockerfarben getönt.
OBERES HAUS: links eine schmale Leinwand, davor achtzig kleine Klappstühle von oben, zehn Spalten und acht Reihen. Die rechte Hälfte bleibt leer.
LINKES HAUS: oben und unten an der Wand eine Reihe Karteischränke von oben. Die Mitte bleibt leer.
RECHTES HAUS: oben ein schmales Regal, unten eine Werkbank mit drei Schalen und einem Schraubstock. Die Mitte bleibt leer.
UNTERES HAUS: geschlossen, nur schräg schraffiert.
GARTEN: in der Mitte ein runder Steinbrunnen mit Wasser, davon geht ein schmaler blaugrüner Wasserlauf nach rechts ab. Vier runde Baumkronen von oben in gedämpftem Olivgrün, dazwischen einzelne Stauden, helle Kieswege. Die Fläche unter dem Brunnen bleibt leer.
Die Terrassen, die die Häuser an den Ecken verbinden, und die Straße mit der Treppe am oberen Rand bleiben dünne Linien.
Papier, Falz, Flecken, die eingerissenen Ränder, die Eselsohren und der einfarbige dunkle Grund rundherum bleiben genau, wie sie sind. Keine Schrift, keine Buchstaben, keine Zahlen, kein Nordpfeil, kein Maßstab.
```

### 85 · plan-mostar

**Anhängen:** [`plan-mostar` (Vorlage)](entwurf/skizzen/plan-mostar.png), dazu als Stilbild [`karte-sarajevo`](src/assets/karte-sarajevo.webp)

```text
ÄNDERUNG am angehängten alten Blatt Papier. Darauf ist ein Stadtviertel an einem Fluss mit einfachen Strichen skizziert. Zeichne dieselbe Skizze schöner, mit Feder und Wasserfarbe von Hand, in derselben Hand wie der angehängte Stadtplan. Alles bleibt genau an seiner Stelle und genau so groß, denn darüber werden später Wörter gelegt.
FLUSS: links ein Band in klarem Blaugrün, das von oben nach unten läuft, zu beiden Seiten eine felsige Böschung aus kurzen Federstrichen.
BRÜCKE: eine schlanke steinerne Bogenbrücke mit hohem Buckel, an jedem Ende ein gedrungener Steinturm mit Zeltdach. Brücke und Türme sieht man von vorn.
HÄUSER: kleine Häuser von oben mit Steinplatten- und Ziegeldächern in gedämpftem Rot und Grau, locker an den Gassen entlang. Am linken Ufer zwei schlanke Minarette mit je einer Kuppel, von vorn gesehen.
TREPPE: von der Brücke führt eine steile Steintreppe nach rechts unten.
FRACHTHOF: rechts unten ein ummauerter Hof, von oben gesehen. An der oberen Mauer ein langes Ziegeldach auf Pfosten, rechts drei Lastwagen der dreißiger Jahre mit Planen nebeneinander, links oben ein Stapel Kisten. Am Flussufer daneben ein kleiner Kahn an einem Poller.
Die leeren Flächen zwischen Brücke und Hof, über dem Dach des Hofs und in der Mitte des Hofs bleiben leer.
Papier, Falz, Flecken, die eingerissenen Ränder, die Eselsohren und der einfarbige dunkle Grund rundherum bleiben genau, wie sie sind. Keine Schrift, keine Buchstaben, keine Zahlen, kein Nordpfeil, kein Maßstab, keine Fahnen.
```

### 86 · plan-split

**Anhängen:** [`plan-split` (Vorlage)](entwurf/skizzen/plan-split.png), dazu als Stilbild [`karte-sarajevo`](src/assets/karte-sarajevo.webp)

```text
ÄNDERUNG am angehängten alten Blatt Papier. Darauf ist eine Hafenstadt mit einfachen Strichen skizziert. Zeichne dieselbe Skizze schöner, mit Feder und Wasserfarbe von Hand, in derselben Hand wie der angehängte Stadtplan. Alles bleibt genau an seiner Stelle und genau so groß, denn darüber werden später Wörter gelegt.
MEER: unten über die ganze Breite eine Lasur in Blaugrün mit wenigen feinen Wellenstrichen, am oberen Rand eine gerade Kaimauer aus hellem Stein.
UFERSTRASSE: eine Reihe Palmen mit dünnen Stämmen, von vorn gesehen, in denselben Abständen wie auf der Vorlage.
STEG UND DAMPFER: ein steinerner Steg von oben, daneben ein kleiner Küstendampfer der dreißiger Jahre von der Seite, ein Schornstein, dünner Rauch.
ALTE MAUERN: in der Mitte oben ein großes Viereck aus dicken alten Steinmauern mit vier quadratischen Ecktürmen und drei Toren. Innen zwei gekreuzte Gassen und viele kleine Ziegeldächer, rechts unten davon ein achteckiger Kuppelbau von oben.
HÄUSER: links und rechts kleine Häuser von oben mit Ziegeldächern in gedämpftem Rot, locker an den Gassen entlang. Rechts außen eine helle Kirche mit schlankem Glockenturm, von vorn gesehen.
Der Streifen zwischen den Häusern und den Palmen bleibt leer, ebenso das Wasser links neben dem Steg.
Papier, Falz, Flecken, die eingerissenen Ränder, die Eselsohren und der einfarbige dunkle Grund rundherum bleiben genau, wie sie sind. Keine Schrift, keine Buchstaben, keine Zahlen, kein Nordpfeil, kein Maßstab, keine Fahnen.
```

## Auf Wunsch · zwei Figuren für Ruhebewegungen

Beide Bilder braucht das Spiel nicht. Sie würden zwei Gesten möglich machen, für die es keine gemalte Vorlage gibt. Die Figuren stehen dann in denselben Haltungen wie bisher.

**Ester im Mantel.** Stilbild: Esters Zeile aus [`couple`](src/assets/couple.webp)

```text
FIGUREN, grüner Hintergrund #00ff00. Die Frau aus dem angehängten Bild in zwei Haltungen nebeneinander. Gesicht, Frisur, Größe und Strich bleiben genau gleich. Über Jacke und Rock trägt sie einen wadenlangen dunkelgrünen Wollmantel der späten dreißiger Jahre mit breitem Revers, offen getragen. Die Kamera hängt am Riemen vor dem Bauch.
1: Sie steht ruhig, beide Hände in den Manteltaschen, der Blick geht geradeaus.
2: Sie spricht, eine Hand ist halb erhoben, die andere bleibt in der Tasche.
Beide Arme haben deutlichen Abstand zum Körper, damit man sie einzeln bewegen kann.
```

**Rahela mit Schürze und Tuch.** Stilbild: Rahela aus [`townSprites`](src/assets/townSprites.webp)

```text
FIGUREN, grüner Hintergrund #00ff00. Die Frau im grünen Kleid aus dem angehängten Bild in zwei Haltungen nebeneinander. Gesicht, Frisur, Kleid, Brosche, Größe und Strich bleiben genau gleich. Über dem Rock trägt sie eine schlichte helle Leinenschürze, im Bund steckt ein gefaltetes Geschirrtuch.
1: Sie steht ruhig, beide Hände liegen locker vorn auf der Schürze, nebeneinander und ohne sich zu verdecken.
2: Sie spricht, eine Hand ist offen nach vorn gestreckt, die andere hält das Geschirrtuch.
Die Unterarme heben sich klar von Kleid und Schürze ab.
```

## Erledigt

82 von 86 Bildern sind gemalt und eingebaut.

**A · Köpfe:** `kopf-david`, `kopf-selma`, `kopf-irma`, `kopf-emil`, `kopf-else`, `kopf-sead`, `kopf-bote`, `kopf-vuksmann`, `kopf-junge`, `kopf-korporal`, `kopf-bergleute`

**B · Figuren:** `figur-david`, `figur-selma`, `figur-irma`, `figur-emil`, `figur-else`, `figur-sead`, `figur-bote`, `figur-vuksmann`, `figur-junge`, `figur-korporal`, `figur-pferd`, `figur-1937`

**C · Sarajevo, Reise und Epilog:** `saal`, `saal-halb`, `saal-leer`, `bank`, `bank-ester`, `kitchen-morgen`, `kitchen-offen`, `huelle`, `karte`, `karte-sarajevo`, `grabung`

**D · Mostar, Split und die Nachtfahrt:** `kontor`, `kontor-leer`, `tabak`, `bruecke`, `cafesplit`, `riva1`, `riva2`, `strasse`, `strasse-wagen`, `strasse-karren`, `strasse-steine`, `strasse-schranke`

**E · Die Höfe und der See:** `tischhof`, `tischhof-abend`, `tischhof-decke`, `pferdehof`, `pferdehof-offen`, `grenzhof`, `grenzhof-schein`, `keller`, `keller-offen`, `vorhof`, `sommerhof`, `winterhof`, `winterhof-wasser`, `schacht`

**F · Nachträge in vorhandene Bilder:** `lab-buecher`, `truck-apparat`, `inn-laken`, `ruin-motor`

**G · Hände, Steine und Gegenstände:** `hand-offen`, `hand-zu`, `hand-jakov`, `hand-jakov-zu`, `mulde`, `relief-schuh`, `relief-kohl`, `relief-hand`, `korb`, `ding-huelle`, `ding-platte`, `ding-gelenkstift`, `ding-kopierblatt`, `ding-abreibung`, `ding-kerze`, `ding-feder`, `ding-wehrpass`, `ding-kohle`
