# Gavans letzter Gast V5 · Prompts für Gemini

Ein Startprompt und 83 Aufträge, einer für jedes Bild aus [ASSETS_TODO.md](ASSETS_TODO.md).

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
ÄNDERUNG am angehängten Archivraum. Statt der Regennacht ist es jetzt sechs Uhr früh im März. Hinter den nassen Scheiben liegt graublaue Dämmerung mit einem hellen Streifen über den Dächern. Kein Mond. Die Schreibtischlampe brennt noch. Auch der Gang rechts hinter der Tür wird etwas heller. Alle Möbel bleiben genau an ihrer Stelle.
```

## D · Mostar, Split und die Nachtfahrt

**Stilbilder:** [`lab`](src/assets/lab.webp), [`truck`](src/assets/truck.webp), [`quay`](src/assets/quay.webp)

### 47 · strasse-schranke

**Anhängen:** fertiges Bild `strasse`

```text
GEGENSTAND, hier gerade und von vorn gesehen. Ein Stück abgebrochener Straße, notdürftig mit zwei Holzböcken und einem Querbalken gesperrt, als fast schwarzer Schattenriss. Nur die oberen Kanten sind in kaltem Nachtblau etwas heller, passend zum angehängten Bild. Hintergrund: reines Grün #00FF00.
```

## Erledigt

81 von 83 Bildern sind gemalt und eingebaut.

**A · Köpfe:** `kopf-david`, `kopf-selma`, `kopf-irma`, `kopf-emil`, `kopf-else`, `kopf-sead`, `kopf-bote`, `kopf-vuksmann`, `kopf-junge`, `kopf-korporal`, `kopf-bergleute`

**B · Figuren:** `figur-david`, `figur-selma`, `figur-irma`, `figur-emil`, `figur-else`, `figur-sead`, `figur-bote`, `figur-vuksmann`, `figur-junge`, `figur-korporal`, `figur-pferd`, `figur-1937`

**C · Sarajevo, Reise und Epilog:** `saal`, `saal-halb`, `saal-leer`, `bank`, `bank-ester`, `kitchen-morgen`, `kitchen-offen`, `huelle`, `karte`, `karte-sarajevo`, `grabung`

**D · Mostar, Split und die Nachtfahrt:** `kontor`, `kontor-leer`, `tabak`, `bruecke`, `cafesplit`, `riva1`, `riva2`, `strasse`, `strasse-wagen`, `strasse-karren`, `strasse-steine`

**E · Die Höfe und der See:** `tischhof`, `tischhof-abend`, `tischhof-decke`, `pferdehof`, `pferdehof-offen`, `grenzhof`, `grenzhof-schein`, `keller`, `keller-offen`, `vorhof`, `sommerhof`, `winterhof`, `winterhof-wasser`, `schacht`

**F · Nachträge in vorhandene Bilder:** `lab-buecher`, `truck-apparat`, `inn-laken`, `ruin-motor`

**G · Hände, Steine und Gegenstände:** `hand-offen`, `hand-zu`, `hand-jakov`, `hand-jakov-zu`, `mulde`, `relief-schuh`, `relief-kohl`, `relief-hand`, `korb`, `ding-huelle`, `ding-platte`, `ding-gelenkstift`, `ding-kopierblatt`, `ding-abreibung`, `ding-kerze`, `ding-feder`, `ding-wehrpass`, `ding-kohle`
