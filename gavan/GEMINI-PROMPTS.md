# Gavans letzter Gast V5 · Prompts für Gemini

Ein Startprompt und 83 Aufträge, einer für jedes Bild aus [ASSETS_TODO.md](ASSETS_TODO.md).

1. Öffne für jede Gruppe einen neuen Chat in Gemini.
2. Hänge die Stilbilder der Gruppe an und schick sie mit dem Startprompt ab.
3. Gehe Auftrag für Auftrag durch: Vorlagen anhängen, Text kopieren, abschicken. Immer nur ein Auftrag je Nachricht.
4. Speichere jedes Bild unter dem Namen des Auftrags.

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

## A · Köpfe

**Stilbilder:** [`cast`](src/assets/cast.webp), [`townFaces`](src/assets/townFaces.webp), [`faces`](src/assets/faces.webp)

### 1 · kopf-david

```text
KOPF. David, 17 Jahre, Esters Vetter. Schmales Gesicht, dunkle Locken, mit zu viel Pomade nach hinten gekämmt, eine löst sich. Offener, leicht spöttischer Ausdruck. Er sieht der Frau mit den dunklen Locken und der grünblauen Jacke auf dem Stilbild ähnlich, man erkennt die Familie. Helles Hemd ohne Kragen, graue Strickweste, eine Blechpfeife an einer Schnur um den Hals.
```

### 2 · kopf-selma

```text
KOPF. Selma, Mitte fünfzig, aus Graz. Runde Brille, graues Haar unter einem blauen Kopftuch, grauer Wollmantel. Sie hört gerade jemandem aufmerksam zu.
```

### 3 · kopf-irma

**Anhängen:** fertiges Bild `kopf-selma`

```text
KOPF. Irma, Ende fünfzig, die ältere Schwester der Frau auf dem angehängten Bild. Dieselbe Nase, derselbe graue Wollmantel, aber ein weinrotes Kopftuch und keine Brille. Ihr Mund ist kurz vor dem Sprechen.
```

### 4 · kopf-emil

```text
KOPF. Emil, Anfang sechzig, Uhrmacher aus Wien. Rundes Gesicht, weiße Bartstoppeln, dunkler Filzhut, dunkler Anzug, das weiße Hemd bis oben zugeknöpft, keine Krawatte. Eine Uhrmacherlupe hängt ihm an einer Schnur um den Hals. Besorgter, genauer Blick.
```

### 5 · kopf-else

```text
KOPF. Else, sechzig, aus Wien. Weißes Haar zum Knoten gesteckt, dunkelblaues Kleid mit kleinem weißem Kragen, ein einzelner Wohnungsschlüssel an einem Band um den Hals. Ruhiger, klarer Blick.
```

### 6 · kopf-sead

```text
KOPF. Sead, 16 Jahre, Sohn eines Fuhrmanns aus Mostar. Flache Schirmmütze wie die des älteren Mannes mit den Hosenträgern auf dem Stilbild, aber zu groß für ihn. Blaue Arbeitsjacke. Motoröl auf den Wangen, zu gleichmäßig, er hat es sich selbst hingeschmiert. Er will älter wirken, als er ist.
```

### 7 · kopf-bote

```text
KOPF. Ein Bote, Mitte dreißig. Auffallend schöner heller Filzhut, leichter heller Mantel, tadellos gebügelt. Ein höfliches, glatt rasiertes Gesicht, das man sofort wieder vergisst.
```

### 8 · kopf-vuksmann

```text
KOPF. Ein unauffälliger Beamter in Zivil, Mitte vierzig. Brauner, abgetragener Anzug, schmale Krawatte, müde Augen, schütteres Haar. Man bemerkt ihn erst beim zweiten Hinsehen.
```

### 9 · kopf-junge

```text
KOPF. Ein Bauernjunge, zehn Jahre, aus den Bergen. Kurz geschorenes Haar, viel zu große Männerweste über einem groben Leinenhemd, Strohhalme am Ärmel. Ernst und wachsam.
```

### 10 · kopf-korporal

**Von dir:** Ein Foto einer jugoslawischen Heeresuniform um 1941. Ich habe für Farbe und Schnitt keinen Beleg gefunden, deshalb nicht ohne Foto malen.

```text
KOPF. Ein Korporal des jugoslawischen Heeres, um die vierzig. Müde, unrasiert, freundlich. Farbe und Schnitt der Uniform wie auf dem angehängten Foto, aber getragen und staubig. Abzeichen nur als unscharfe Farbflecken. Das Gesicht ist frei erfunden und nicht das vom Foto.
```

### 11 · kopf-bergleute

```text
KOPF, hier mit zwei Personen. Zwei Bergleute, der vordere Mitte vierzig, der hintere Anfang dreißig und halb verdeckt. Staubige Arbeitsjacken, Helme mit Karbidlampen. Der Vordere hält eine gefaltete Zeitung, ihre Schrift ist nur als graue Striche zu sehen. Beide schauen skeptisch.
```

## B · Figuren

**Stilbilder:** [`townSprites`](src/assets/townSprites.webp), [`npcs`](src/assets/npcs.webp), [`couple`](src/assets/couple.webp)

### 12 · figur-david

**Anhängen:** fertiges Bild `kopf-david`

```text
FIGUREN, drei Haltungen. David vom angehängten Kopfbild, 17 Jahre, ganze Figur. Hemdsärmel gerollt, graue Strickweste, Hose etwas zu kurz, nur ein Schuh am Fuß. 1: Er steht auf dem Socken und hält den anderen Schuh in der Hand. 2: Er spricht, die freie Hand erhoben. 3: Er sitzt am Boden. Der Knöchel ohne Schuh ist verbunden, der Schuh steht neben ihm. Hintergrund: reines Grün #00FF00.
```

### 13 · figur-selma

**Anhängen:** fertiges Bild `kopf-selma`

```text
FIGUREN, drei Haltungen. Selma vom angehängten Kopfbild, ganze Figur. Blaues Kopftuch, runde Brille, grauer Wollmantel, feste Schuhe, eine Reisetasche. 1: Sie steht. 2: Sie spricht, eine Hand offen nach vorn. 3: Sie sitzt am Boden, die Tasche neben sich. Hintergrund: reines Grün #00FF00.
```

### 14 · figur-irma

**Anhängen:** fertiges Bild `kopf-irma`

```text
FIGUREN, drei Haltungen. Irma vom angehängten Kopfbild, ganze Figur. Weinrotes Kopftuch, keine Brille, grauer Wollmantel, hier ganz zugeknöpft, feste Schuhe. Ihre Tasche ist groß, hoch und fast schwarz, mit zwei Riemen und Schnallen, prall gefüllt, oben schauen vergilbte Notenblätter heraus. 1: Sie steht und drückt die Tasche mit beiden Armen vor den Bauch. 2: Sie spricht, die Tasche unter den einen Arm geklemmt, die andere Hand mit erhobenem Zeigefinger. 3: Sie sitzt am Boden, die Beine seitlich untergeschlagen, die Tasche auf dem Schoß, beide Arme darum. Hintergrund: reines Grün #00FF00.
```

### 15 · figur-emil

**Anhängen:** fertiges Bild `kopf-emil`

```text
FIGUREN, drei Haltungen. Emil vom angehängten Kopfbild, ganze Figur, rundlich. Dunkler Anzug, Filzhut, in der Hand eine aufgeklappte Taschenuhr. 1: Er steht und sieht auf die Uhr. 2: Er spricht, die Uhr in der einen, die andere Hand erhoben. 3: Er sitzt am Boden, die Beine angezogen. Hintergrund: reines Grün #00FF00.
```

### 16 · figur-else

**Anhängen:** fertiges Bild `kopf-else`

```text
FIGUREN, drei Haltungen. Else vom angehängten Kopfbild, ganze Figur. Dunkelblaues Kleid mit kleinem weißem Kragen, dunkler Mantel offen darüber, Halbschuhe. Sie hält den Schlüssel an ihrem Band. 1: Sie steht. 2: Sie spricht, eine Hand leicht erhoben. 3: Sie sitzt am Boden, die Beine zur Seite gelegt. Hintergrund: reines Grün #00FF00.
```

### 17 · figur-sead

**Anhängen:** fertiges Bild `kopf-sead`

```text
FIGUREN, zwei Haltungen. Sead vom angehängten Kopfbild, 16 Jahre, ganze Figur, schlaksig. Blaue Arbeitsjacke mit umgeschlagenen Ärmeln, zu große Mütze, derbe Schuhe. In beiden Haltungen sitzt er, als säße er auf einer niedrigen Mauer, die Mauer selbst ist nicht zu sehen. 1: Er sitzt und lässt die Beine hängen. 2: Er sitzt genauso und spricht, eine Hand in der Luft. Hintergrund: reines Grün #00FF00.
```

### 18 · figur-bote

**Anhängen:** fertiges Bild `kopf-bote`

```text
FIGUREN, drei Haltungen. Der Bote vom angehängten Kopfbild, ganze Figur, schlank. Heller Hut, leichter heller Mantel, gebügelte Hose, geputzte Schuhe. 1: Er steht, eine gefaltete Zeitung unter dem Arm. 2: Er spricht höflich, eine Hand geöffnet. 3: Er sitzt, als säße er auf einem Stuhl, der Stuhl ist nicht zu sehen. Hintergrund: reines Grün #00FF00.
```

### 19 · figur-vuksmann

**Anhängen:** fertiges Bild `kopf-vuksmann`

```text
FIGUREN, zwei Haltungen. Der Mann vom angehängten Kopfbild, ganze Figur. Brauner Anzug, an den Ellbogen blank. In beiden Haltungen sitzt er, als säße er auf einem Stuhl, der Stuhl ist nicht zu sehen. 1: Er liest eine aufgeschlagene Zeitung, ihre Schrift ist nur als graue Striche zu sehen. 2: Die Zeitung ist gesenkt, er sieht auf und spricht. Hintergrund: reines Grün #00FF00.
```

### 20 · figur-junge

**Anhängen:** fertiges Bild `kopf-junge`

```text
FIGUREN, zwei Haltungen. Der Junge vom angehängten Kopfbild, zehn Jahre, ganze Figur. Eine Männerweste, die ihm bis an die Knie reicht, grobe Hose, Opanken. 1: Er steht und hält ein Pferdehalfter aus Leder in beiden Händen. 2: Er spricht, das Halfter in einer Hand. Hintergrund: reines Grün #00FF00.
```

### 21 · figur-korporal

**Anhängen:** fertiges Bild `kopf-korporal`

**Von dir:** Dasselbe Uniformfoto wie beim Kopf.

```text
FIGUREN, zwei Haltungen. Der Korporal vom angehängten Kopfbild, ganze Figur. Uniform wie auf dem Foto, getragen und staubig, Abzeichen nur als unscharfe Farbflecken, keine Waffe. 1: Er steht mit Notizbuch und Bleistift. 2: Er spricht, das Notizbuch gesenkt. Hintergrund: reines Grün #00FF00.
```

### 22 · figur-pferd

```text
FIGUREN, hier ein Tier in zwei Haltungen. Ein kleines, kräftiges Bergpferd, dunkelbraun, mit dichtem Winterfell und Lederhalfter, ganz von der Seite, Kopf nach rechts. 1: Unruhig, den Kopf hoch, die Ohren angelegt. 2: Ruhig, den Kopf gesenkt, ein helles Tuch über den Augen. Hintergrund: reines Grün #00FF00.
```

### 23 · figur-1937

**Anhängen:** [`faces`](src/assets/faces.webp), [`couple`](src/assets/couple.webp)

```text
FIGUREN, zwei Haltungen. Die Frau mit den dunklen Locken von den angehängten Bildern, aber vier Jahre jünger, im Sommer 1937. Helle Bluse, weinroter Rock, das Haar kürzer, ein Strohhut hängt ihr im Nacken. Sie trägt dieselbe Kamera. 1: Sie steht, die Kamera vor der Brust. 2: Sie fotografiert, die Kamera am Auge. Hintergrund: reines Grün #00FF00.
```

## C · Sarajevo, Reise und Epilog

**Stilbilder:** [`lab`](src/assets/lab.webp), [`kitchen`](src/assets/kitchen.webp), [`ruin`](src/assets/ruin.webp)

### 24 · archive

**Anhängen:** [`archive`](src/assets/archive.webp)

```text
ÄNDERUNG am angehängten Archivraum. Statt der Regennacht ist es jetzt sechs Uhr früh im März. Hinter den nassen Scheiben liegt graublaue Dämmerung mit einem hellen Streifen über den Dächern. Kein Mond. Die Schreibtischlampe brennt noch. Auch der Gang rechts hinter der Tür wird etwas heller. Alle Möbel bleiben genau an ihrer Stelle.
```

### 25 · saal

**Anhängen:** [`museum`](src/assets/museum.webp), [Skizze](entwurf/skizzen/saal.png)

```text
ÄNDERUNG am angehängten Saal. Es ist ein Vortragsabend zur blauen Stunde, das Glasdach ist tiefblau, es regnet nicht. Im Saal ist es dunkel bis auf den Strahl des Projektors und eine kleine Lampe an einem Rednerpult neben der Leinwand. Die Leinwand ist ein leeres weißes Rechteck. Der Leuchttisch rechts ist mit einem Tuch zugedeckt. Vorn in der rechten unteren Bildhälfte stehen dicht besetzte Stuhlreihen, das Publikum sieht man nur von hinten: Hüte auf den Knien, ein Fes, zwei Zöpfe, ein kahler Kopf. Ganz rechts außen in der vordersten Bildebene sitzt ein blonder Mann im hellen Mantel. Der Gang links und der Streifen vor der Leinwand bleiben frei.
```

### 26 · saal-halb

**Anhängen:** fertiges Bild `saal`, fertiges Bild `saal-leer`

```text
ÄNDERUNG am ersten angehängten Bild. Gut die Hälfte des Publikums ist gegangen. Alle Leute aus dem zweiten angehängten Bild sitzen noch auf denselben Plätzen, dazu etwa zwanzig andere aus dem ersten Bild, verstreut. Auch der blonde Mann im hellen Mantel rechts außen sitzt noch da. Die leeren Stühle sehen aus wie im zweiten Bild. Ändere sonst nichts, auch nicht den Bildausschnitt.
```

### 27 · saal-leer

**Anhängen:** fertiges Bild `saal-halb`

```text
ÄNDERUNG am angehängten Bild. Nur noch zwölf Leute sitzen weit verstreut. Auch der blonde Mann im hellen Mantel rechts außen ist gegangen, sein Stuhl ist leer. Alle leeren Sitze sind hochgeklappt. Ändere sonst nichts, auch nicht den Bildausschnitt.
```

### 28 · bank

**Anhängen:** [`faces`](src/assets/faces.webp), [`couple`](src/assets/couple.webp), [`station`](src/assets/station.webp), [Skizze](entwurf/skizzen/bank.png)

```text
Kein begehbarer RAUM, sondern eine nahe Ansicht, Querformat 16:9. Zwei Uhr nachts auf einem Bahnsteig. Zwei Menschen sitzen nebeneinander auf einer Holzbank, bis zu den Knien im Bild, frontal und auf ihrer Augenhöhe gesehen. Es sind die Frau und der Mann von den angehängten Bildern. Links sie, die Hände im Schoß, rechts er, vorgebeugt, die Unterarme auf den Knien. Zwischen ihnen steht eine Kameratasche, sie berühren sich nicht. Beide sehen geradeaus. Dahinter eine Mauer mit einem Fahrplankasten ohne Schrift, rechts eine Bahnhofsuhr, links im Dunkeln Gleise und ein Signal. Eine einzige Lampe über der Bank wirft einen warmen Lichtkegel, ringsum ist es fast schwarz. Keine Tränen, kein Lächeln. Farben: #0e1122 #24273f #4e3b4a #a8683a #f0b45e.
```

### 29 · bank-ester

**Anhängen:** fertiges Bild `bank`

```text
ÄNDERUNG am angehängten Bild. Die Frau wendet den Kopf und sieht den Mann an. Er sieht vor sich auf den Boden. Körper, Hände, Bank und Licht bleiben gleich. Keine Berührung, keine Tränen, kein Lächeln.
```

### 30 · kitchen-morgen

**Anhängen:** [`kitchen`](src/assets/kitchen.webp), [Skizze](entwurf/skizzen/kitchen-morgen.png)

```text
ÄNDERUNG an der angehängten Küche. Es ist sieben Uhr früh an einem grauen Aprilmorgen. Kaltes, flaches Licht kommt durch das Fenster, es gibt kaum Schatten und kein warmes Licht. Der Herd glimmt nur noch schwach. Auf dem Tisch steht sauberes Geschirr, das niemand benutzt hat. Neu sind ein kleines Radio mit Holzgehäuse auf der Fensterbank und ein Wandtelefon mit Kurbel links neben der Bogentür. Die Tür ist zu. Farben: #3c3f4e #6a6c7c #9aa0ab #7d5a4a #c9b39a.
```

### 31 · kitchen-offen

**Anhängen:** fertiges Bild `kitchen-morgen`

```text
ÄNDERUNG am angehängten Bild. Die Bogentür hinten steht jetzt weit offen. Dahinter liegt ein kurzer Flur mit einer Treppe, an seinem Ende eine offene Haustür. Draußen sieht man einen Hof mit Reifenspuren. Kaltes Morgenlicht fällt durch die Tür auf den Boden bis zum Tisch.
```

### 32 · huelle

**Anhängen:** [`items`](src/assets/items.webp), [Skizze](entwurf/skizzen/huelle.png)

```text
Kein begehbarer RAUM, sondern eine Nahaufnahme, Querformat 16:9, senkrecht von oben auf einen alten Holztisch. Darauf liegt leicht gedreht eine aufgeklappte Passhülle aus grauem Stoff, mit grünem Garn genäht. Statt eines Passes steckt eine Glasplatte darin, in schwarzes Papier eingeschlagen, mit einem leeren Papieretikett. Daneben ein paar Brotkrumen. Von rechts fällt ein Streifen kaltes Morgenlicht über den Tisch, die linke Hälfte liegt im Schatten. Farben: #2a2328 #5c5a60 #8f8d90 #3f6b4a #e6d3b0.
```

### 33 · karte

**Anhängen:** [Lagebild](entwurf/skizzen/lage-karte.png)

```text
Kein begehbarer RAUM, sondern eine gemalte Landkarte, Querformat 16:9, senkrecht von oben. Ein gebrauchtes Blatt auf einem Tisch, es füllt das ganze Bild, einmal gefaltet, in einer Ecke ein Kaffeerand. Das angehängte Bild zeigt die richtige Lage von Küste, Inseln, Flüssen und Bergen. Übernimm genau diesen Verlauf, aber nicht die Malweise. Gemalt sind nur Gebirge, Flüsse und Meer, keine Grenzen, keine Straßen, keine Orte. Wo das Rechteck unten rechts eingezeichnet ist, liegt ein zweites, kleineres Blatt auf der Karte. Es zeigt einen Berghang aus der Nähe, mit einem kreisrunden See an der Stelle des Kreises. Warmes Lampenlicht von links oben. Farben: #3a2a20 #8c6a43 #c9a46b #e6cf9f #5e7f86.
```

### 34 · karte-sarajevo

**Anhängen:** fertiges Bild `karte`, [Lagebild](entwurf/skizzen/lage-karte-sarajevo.png)

```text
Kein begehbarer RAUM, sondern ein gemalter Stadtplan, Querformat 16:9, senkrecht von oben. Dasselbe Papier und dieselbe Hand wie auf der angehängten Landkarte, nur näher, das Blatt füllt das ganze Bild. Die Lagezeichnung zeigt den Fluss, die Brücken als kurze Querstriche und einige Gassen. Übernimm genau diesen Verlauf, aber nicht die Malweise. Die kleinen Dächer der Stadt sind nur angedeutet, oben und unten steigen Hänge an.
```

### 35 · grabung

**Anhängen:** [`ruin`](src/assets/ruin.webp), [Skizze](entwurf/skizzen/grabung.png)

```text
ÄNDERUNG an der angehängten Ruine. Es ist Juli 1937, vier Jahre früher, hoher Mittag mit harten, kurzen Schatten und flimmernder Luft. Säule, Mauer, Winde und Krater bleiben genau an ihrer Stelle. Die Winde ist neu, ihr Holz noch hell. Vor der Winde steht ein geflochtener Korb, darin sitzt ein Huhn. Links steht ein Sonnensegel mit Tisch, Pinseln und einer Holzkiste. Vorn links ist ein flacher Grabungsschnitt im Boden, mit Pflöcken und Schnüren abgesteckt. Das Gras ist niedergetreten, alles ist staubig. Farben: #8e95a9 #f7b897 #eea385 #6f7f4a #483b47.
```

## D · Mostar, Split und die Nachtfahrt

**Stilbilder:** [`lab`](src/assets/lab.webp), [`truck`](src/assets/truck.webp), [`quay`](src/assets/quay.webp)

### 36 · kontor

**Anhängen:** [`archive`](src/assets/archive.webp), [Skizze](entwurf/skizzen/kontor.png)

```text
RAUM. Das kleine, sehr aufgeräumte Büro einer Spedition in Mostar, später Nachmittag. Links ein eiserner Ofen und ein Fenster zum Hof. An der Rückwand eine eiserne Kopierpresse auf einem niedrigen Tisch, ein Regal mit Ordnern und eine Tür. Rechts vorn ein schwerer Schreibtisch mit Telefon, grüner Lampe und einer dampfenden Kaffeetasse. An der Wand ein Kalender ohne Zahlen. Dielenboden. Orange Abendsonne fällt von links durch das Fenster als langer Streifen über den Boden. Das angehängte Archiv zeigt, wie so ein Raum im Spiel aussieht. Farben: #1f2430 #4a3a34 #7a5238 #b5763f #d9b07a.
```

### 37 · kontor-leer

**Anhängen:** fertiges Bild `kontor`

```text
ÄNDERUNG am angehängten Büro. Jemand hat es überstürzt geräumt. Das Regal ist leer, die Schubladen des Schreibtischs stehen offen. Im offenen Ofen liegen Asche und halb verbranntes Papier. Die Tasse ist weg. Die Kopierpresse steht noch da.
```

### 38 · tabak

**Anhängen:** [`bazaar`](src/assets/bazaar.webp), [Skizze](entwurf/skizzen/tabak.png)

```text
RAUM. Ein schmaler Tabakladen in Mostar am Abend. Links eine Wand aus kleinen Schubladen und davor ein langer hölzerner Tresen mit Waage und Tabakdose, der von links vorn in den Raum ragt. Hinter dem Tresen eine Lampe mit grünem Schirm, dort bleibt Platz für eine Person. In der Mitte hinten die Glastür zur Straße, daneben ein Kalender mit einzelnen Kreuzen und ohne Zahlen. Rechts das Schaufenster von innen und ein Stuhl für Kunden. Abendsonne fällt durch Tür und Schaufenster. Farben: #2c1e1e #6b3b26 #9a6a3a #4a5a4c #d9a15f.
```

### 39 · bruecke

**Anhängen:** [`truck`](src/assets/truck.webp), [Skizze](entwurf/skizzen/bruecke.png)

**Von dir:** Am besten ein Foto der Alten Brücke aus der Zeit vor 1993.

```text
RAUM im Freien. Der Platz am Fuß der Alten Brücke von Mostar am Abend, wie sie vor 1941 aussah. Auf dem angehängten Fuhrhof ist sie klein im Hintergrund zu sehen. Links ein wuchtiger Steinturm, davor eine niedrige Mauer zum Sitzen. In der Mitte steigt der gewölbte Steinweg zum Scheitel der Brücke an, rechts eine Steinbrüstung, tief darunter der grüne Fluss. Die Sonne steht tief rechts. Der Turm wirft einen harten, dunklen Schatten über die linke Hälfte des Platzes. Die Schattenkante läuft knapp links der Bildmitte durch den Boden nach vorn und ist deutlich zu sehen. Farben: #323142 #876b82 #b68289 #da9987 #5b7f86.
```

### 40 · cafesplit

**Anhängen:** [`quay`](src/assets/quay.webp), [Skizze](entwurf/skizzen/cafesplit.png)

```text
RAUM im Freien. Die Terrasse eines Cafés am Hafen von Split, klarer Vormittag. Links unter einer gestreiften Markise die Cafétür, ein Zeitungsständer und ein leerer Schaukasten. Davor zwei runde Tische mit Stühlen, einer vorn links, einer weiter hinten in der Mitte. Rechts öffnet sich der Kai, dort liegt ein kleiner Dampfer, am Rand steht eine Laterne. Sonne vom Meer, die Markise wirft einen breiten Schatten. Derselbe Ort wie auf dem angehängten Kai, nur ein Stück weiter. Farben: #396588 #e7b39f #f6c8a8 #8c4a3c #34313a.
```

### 41 · riva1

**Anhängen:** [`quay`](src/assets/quay.webp), [Skizze](entwurf/skizzen/riva1.png)

```text
RAUM im Freien, hier beginnt der Boden erst unterhalb der Bildmitte. Die Hafenpromenade von Split am Vormittag, helles Pflaster in ganzer Breite. Links eine Palme und ein Hutgeschäft mit großem Schaufenster, in dem Hüte liegen und sich die Straße spiegelt. In der Mitte ein Zeitungsstand und eine Laterne, hinter beiden könnte jemand stehen. Rechts eine Anlegestelle mit Steg und Geländer. Sonne vom Meer. Derselbe Ort wie auf dem angehängten Kai. Farben: #396588 #e7b39f #f6c8a8 #8c4a3c #34313a.
```

### 42 · riva2

**Anhängen:** [`quay`](src/assets/quay.webp), fertiges Bild `riva1`, [Skizze](entwurf/skizzen/riva2.png)

```text
RAUM im Freien, hier beginnt der Boden erst unterhalb der Bildmitte. Das andere Ende derselben Hafenpromenade wie auf den angehängten Bildern, gleiches Pflaster, gleiches Licht. Links eine Bank, daneben der Stand eines Schuhputzers mit erhöhtem Stuhl. In der Mitte eine Anschlagsäule mit unlesbaren Plakaten. Rechts die Tür einer schlichten hellen Kirche mit zwei Stufen. Die Kirchentür steht halb offen, innen ist es schwarz. Farben: #396588 #e7b39f #f6c8a8 #8c4a3c #34313a.
```

### 43 · strasse

**Anhängen:** [`ruin`](src/assets/ruin.webp), [Skizze](entwurf/skizzen/strasse.png)

```text
Kein begehbarer RAUM, sondern der Blick nach vorn auf eine schmale Bergstraße bei Nacht, Querformat 16:9, ohne Fahrzeug im Bild. Links Fels, rechts der Abhang. Die Straße ist nur wenig heller als alles andere und verschwindet nach zwei Kurven. Nur Sterne, kein Mond, keine Lampen. Karger Kalkstein wie in der angehängten Ruine. Farben: #0d1226 #1c2745 #35426b #5d6fae #8a8f9e.
```

### 44 · strasse-wagen

**Anhängen:** fertiges Bild `strasse`

```text
Querformat 16:9. Der Blick aus dem dunklen Führerhaus eines Lastwagens der dreißiger Jahre: Rahmen der geteilten Frontscheibe an den Rändern, unten die Motorhaube. Alles fast schwarz, nur an wenigen Kanten ein blauer Nachtschimmer wie auf dem angehängten Bild. Kein Lenkrad, keine Hände. Die ganze Fläche, die man durch die Scheibe sieht, ist einfarbig grün #00FF00, ohne Spiegelung und ohne Verlauf.
```

### 45 · strasse-karren

**Anhängen:** fertiges Bild `strasse`

```text
GEGENSTAND, hier gerade und von vorn gesehen. Ein unbeleuchteter Bauernkarren mit zwei Holzrädern auf einer nächtlichen Straße, als fast schwarzer Schattenriss. Nur die linke obere Kante ist in kaltem Nachtblau etwas heller, passend zum angehängten Bild. Hintergrund: reines Grün #00FF00.
```

### 46 · strasse-steine

**Anhängen:** fertiges Bild `strasse`

```text
GEGENSTAND, hier gerade und von vorn gesehen. Ein Haufen Felsbrocken, vom Hang auf die Straße gerutscht, als fast schwarzer Schattenriss. Nur die oberen Kanten sind in kaltem Nachtblau etwas heller, passend zum angehängten Bild. Hintergrund: reines Grün #00FF00.
```

### 47 · strasse-schranke

**Anhängen:** fertiges Bild `strasse`

```text
GEGENSTAND, hier gerade und von vorn gesehen. Ein Stück abgebrochener Straße, notdürftig mit zwei Holzböcken und einem Querbalken gesperrt, als fast schwarzer Schattenriss. Nur die oberen Kanten sind in kaltem Nachtblau etwas heller, passend zum angehängten Bild. Hintergrund: reines Grün #00FF00.
```

## E · Die Höfe und der See

**Stilbilder:** [`kitchen`](src/assets/kitchen.webp), [`lake`](src/assets/lake.webp), [`ruin`](src/assets/ruin.webp)

### 48 · tischhof

**Anhängen:** [Skizze](entwurf/skizzen/tischhof.png)

```text
RAUM. Eine verlassene Bauernstube in den Bergen in der letzten blauen Dämmerung. In der Mitte links ein Holztisch mit vier Tellern und vier Löffeln, als käme gleich jemand. Rechts ein kalter Herd aus Stein, darüber ein glattes, leeres Feld aus hellem Stein. Links ein kleines Fenster und eine Truhe mit einer Wolldecke. Hinten die geschlossene Haustür, daneben ein leerer Haken. Neben der Schwelle steckt ein frischer Holzpflock. Steinboden, sauber gefegt. Das einzige Licht kommt blau durch das Fenster. Farben: #161b33 #2f3558 #5b4a5e #8a6a55 #c98b57.
```

### 49 · tischhof-abend

**Anhängen:** fertiges Bild `tischhof`

```text
ÄNDERUNG am angehängten Bild. Es ist ein Tag später, kurz vor Sonnenuntergang. Die Haustür steht offen. Tiefrote Sonne läuft flach über den Boden bis hinauf zu dem leeren Steinfeld über dem Herd. Alles andere bleibt dunkel und blau.
```

### 50 · tischhof-decke

**Anhängen:** fertiges Bild `tischhof`

```text
ÄNDERUNG am angehängten Bild. Die Wolldecke von der Truhe hängt jetzt mit Wäscheklammern vor dem kleinen Fenster links und verdeckt es ganz. Ändere sonst nichts, auch nicht das Licht im Raum.
```

### 51 · pferdehof

**Anhängen:** fertiges Bild `tischhof`, [Skizze](entwurf/skizzen/pferdehof.png)

```text
RAUM. Eine kleine Bauernstube, die jemand zum Stall gemacht hat, am Tag. Gebaut wie die Stube auf dem angehängten Bild, aber ein anderes Haus. Stroh auf dem Steinboden, links eine Bank, ganz rechts eine Krippe. Das Fenster links ist mit einem Sack verhängt. Hinten links von der Mitte die Haustür, im Steinbalken darüber ein leeres, glattes Feld. Rechts von der Tür bleibt viel freier Platz für ein Pferd, das Pferd selbst ist nicht zu sehen. Neben der Schwelle steckt ein frischer Holzpflock. Tageslicht kommt nur durch Ritzen und den Türspalt, als scharfe helle Streifen im Staub. Farben: #1d1a26 #4b3a38 #7c5b45 #b99468 #dfe3ea.
```

### 52 · pferdehof-offen

**Anhängen:** fertiges Bild `pferdehof`

```text
ÄNDERUNG am angehängten Bild. Die Haustür steht weit offen, der Türflügel ist nach innen an die Wand geklappt. Draußen ist blendend heller Tag, man sieht einen hellen Kiesweg und einen kahlen Hang. Das Licht fällt als breiter Streifen durch die Tür auf den Boden. Niemand ist zu sehen. Ändere sonst nichts.
```

### 53 · grenzhof

**Anhängen:** [`ruin`](src/assets/ruin.webp), [Skizze](entwurf/skizzen/grenzhof.png)

```text
RAUM im Freien. Mauerreste ohne Dach an einem Berghang am Abend, mit einem leeren Türloch links. In der Mitte ein alter, schulterhoher Stein, in seiner Vorderseite eine flache Mulde in Form einer Hand, darüber ein leeres, glattes Feld. Neben dem Türloch steckt ein frischer Holzpflock. Rechts führt ein Weg hinunter, dahinter sieht man den Rand eines tiefen Kraters. Letztes Rot am Horizont, darüber schon Blau, kein Mond im Bild. Dieselbe Landschaft wie auf der angehängten Ruine, aber ein anderer Platz. Farben: #1b2140 #44406b #7d5a78 #c57f6b #e79a74.
```

### 54 · grenzhof-schein

**Anhängen:** fertiges Bild `grenzhof`

```text
ÄNDERUNG am angehängten Bild. Rechts am Horizont steht eine Staubwolke, in der ein matter, rötlicher Lichtschein liegt, als wäre weit weg etwas eingestürzt. Ändere sonst nichts.
```

### 55 · keller

**Anhängen:** [Skizze](entwurf/skizzen/keller.png)

```text
RAUM. Eine vergessene, niedrige Backstube unter der Erde, halb gemauert, halb Fels. Links ein riesiger alter Backofen mit schwarzem Mundloch, daneben ein schmaler dunkler Spalt in der Wand. Hinten in der Mitte der verschüttete Eingang, Schutt bis unter die Decke. Rechts eine geschlossene Steintür mit einer flachen Mulde in Form einer Hand, an ihrem Rand eine feine Ritze. Vorn zwei Koffer, gefaltete Decken und eine Kiste mit einem brennenden Kerzenstummel. Die Kerze ist das einzige Licht. Farben: #120d12 #33221f #6a3b26 #b5622c #f0a650.
```

### 56 · keller-offen

**Anhängen:** fertiges Bild `keller`

```text
ÄNDERUNG am angehängten Bild. Die Steintür rechts steht jetzt offen. Dahinter liegt ein hoher Raum im Fels, von dort fällt kaltes, violettes Abendlicht über den Boden bis zum Backofen. Die Kerze brennt noch.
```

### 57 · vorhof

**Anhängen:** [`lake`](src/assets/lake.webp), [Skizze](entwurf/skizzen/vorhof.png)

```text
RAUM. Ein hoher Saal im Fels, vor sehr langer Zeit aus Kalkstein gehauen, leer, staubig und genau gearbeitet. Die Decke verliert sich im Dunkeln. Links eine offene Felstür wie auf dem angehängten Bild, daneben ein schmaler senkrechter Schlitz, durch den Abendlicht fällt. An der Rückwand ein leeres, glattes Steinfeld. Rechts eine geschlossene Steintür mit einer flachen Mulde in Form einer Hand. Davor ein kniehoher, oben glatt geklopfter Stein. Das Licht zieht einen dünnen Streifen quer über den Boden. Kein Gold, keine Statuen, keine Knochen, keine Fallen. Farben: #191c2e #3b3a52 #6a6475 #a08a80 #e0a878.
```

### 58 · sommerhof

**Anhängen:** fertiges Bild `vorhof`, [Skizze](entwurf/skizzen/sommerhof.png)

```text
RAUM. Ein weiter, trockener Saal aus gelbem Kalkstein, von denselben Leuten gehauen wie der Saal auf dem angehängten Bild, aber warm. In der Mitte ein langer, sechseckiger Steintisch, in seiner Platte genau sieben tellergroße flache Mulden in einer Reihe. Links und rechts je ein offener Durchgang. An der Rückwand ein leeres, glattes Steinfeld, hoch oben ein schmaler Lichtschlitz. Warmes, gleichmäßiges Licht, als hätte der Stein die Sonne behalten. Leer, kein Gold, keine Knochen. Farben: #2a211f #6e4a33 #a9763f #d9a55a #f3d49a.
```

### 59 · winterhof

**Anhängen:** fertiges Bild `vorhof`, [Skizze](entwurf/skizzen/winterhof.png)

```text
RAUM. Ein kalter Saal aus blaugrauem Fels, von denselben Leuten gehauen wie der Saal auf dem angehängten Bild. Kalkspuren von altem Wasser an den Wänden. Eine tiefe, trockene Rinne läuft von der Rückwand nach vorn durch den Boden, in der Mitte führt eine flache Steinplatte hinüber. Links ein schwerer Schieber aus Holz und Eisen. Rechts an der Rückwand ein eisernes Gitter, dahinter draußen im Tageslicht ein großes Handrad. Ganz rechts ein offener Durchgang. An der Rückwand ein leeres, glattes Steinfeld. Kühles Licht kommt durch das Gitter. Farben: #0f1a2b #23415a #3f6f86 #8aa9b4 #d7dfe0.
```

### 60 · winterhof-wasser

**Anhängen:** fertiges Bild `winterhof`

```text
ÄNDERUNG am angehängten Bild. In der Rinne steht jetzt klares, dunkles Wasser bis knapp unter die Steinplatte. Ändere sonst nichts. Boden, Wände und Licht bleiben gleich.
```

### 61 · schacht

**Anhängen:** [`lake`](src/assets/lake.webp), [`ruin`](src/assets/ruin.webp), [Skizze](entwurf/skizzen/schacht.png)

```text
Kein begehbarer RAUM, sondern eine hohe Felswand von der Seite gesehen, Querformat 16:9, kurz nach Sonnenuntergang. Es ist der Krater von den angehängten Bildern. Ganz oben klein die Ruine mit der Winde, unten ein schmaler Felssims mit der hellen Steintür, darunter dunkles Wasser. In der Mitte ist freie Luft, dort hängt später ein Seil, das Seil selbst ist nicht zu sehen. Oben ist das Licht noch rosa, unten blau. Farben: #1d2a4f #2b2848 #543c5b #c57f6b #e79a74.
```

## F · Nachträge in vorhandene Bilder

**Stilbilder:** [`lab`](src/assets/lab.webp), [`ruin`](src/assets/ruin.webp)

### 62 · lab-buecher

**Anhängen:** [`lab`](src/assets/lab.webp)

```text
ÄNDERUNG am angehängten Raum. Auf dem Arbeitstisch links liegen vor dem Glas mit den Pinseln jetzt fünf schmale Bücher mit Leinenrücken. Eines ist aufgeschlagen, daraus ragen Lesezeichen aus Zeitungspapier. Ändere sonst nichts.
```

### 63 · truck-apparat

**Anhängen:** [`truck`](src/assets/truck.webp)

```text
ÄNDERUNG am angehängten Hof. An der roten Wand ganz links hängt rechts neben der Laterne jetzt ein Telefon mit Kurbel in einem Holzkasten. Der Hörer hängt an der Seite, ein Draht läuft nach oben unter das Dach. Es ist etwas größer als in Wirklichkeit, damit man es erkennt. Die Laterne beleuchtet es warm von links. Ändere sonst nichts.
```

### 64 · inn-laken

**Anhängen:** [`inn`](src/assets/inn.webp)

```text
ÄNDERUNG am angehängten Raum. Vor dem Schlüsselbrett hinter dem Tresen hängt jetzt ein weißes Laken, an beiden oberen Ecken des Bretts befestigt, mit den Falten vom Zusammenlegen. Darunter zeichnen sich ein paar Schlüssel ab. Warmes Licht von links wie im Raum. Ändere sonst nichts.
```

### 65 · ruin-motor

**Anhängen:** [`ruin`](src/assets/ruin.webp)

```text
ÄNDERUNG an der angehängten Ruine. Direkt links neben der alten Holzwinde steht jetzt ein Benzinmotor der dreißiger Jahre auf einem flachen Karren, mit einem Lederriemen an die Winde angeschlossen. Daneben ein Kanister und ein langer Hebel. Ändere sonst nichts.
```

## G · Hände, Steine und Gegenstände

**Stilbilder:** [`items`](src/assets/items.webp), [`caseitems`](src/assets/caseitems.webp), [`props`](src/assets/props.webp)

### 66 · hand-offen

**Anhängen:** [`items`](src/assets/items.webp)

```text
GEGENSTAND, hier gerade und genau von vorn. Die Bronzehand oben rechts auf dem angehängten Bild, groß und genau. Blick auf die Handfläche, der Daumen ist links im Bild. Die Finger zeigen nach oben, sind gestreckt und leicht gespreizt und überdecken einander nicht. Fünfhundert Jahre alte Bronze, braun, an den Gelenken grün angelaufen. Jedes Fingerglied hat ein eigenes Scharnier. Unten eine schmale Manschette mit einem runden Loch, darin fehlt ein Stift. Farben: #3a2a1c #6b4a2a #a87a3e #d9ad62 #4f6b58. Hintergrund: reines Magenta #FF00FF.
```

### 67 · hand-zu

**Anhängen:** fertiges Bild `hand-offen`

```text
ÄNDERUNG am angehängten Bild. Alle fünf Finger sind an ihren Scharnieren nach vorn auf die Handfläche gebeugt, jeder in seiner eigenen Spur, ohne einen anderen zu überdecken. Handfläche und Manschette bleiben Punkt für Punkt an derselben Stelle und gleich groß. Der magentafarbene Hintergrund bleibt.
```

### 68 · hand-jakov

**Anhängen:** fertiges Bild `hand-offen`

```text
GEGENSTAND, hier gerade und genau von vorn. Eine lebendige Männerhand, um die dreißig, in genau derselben Haltung, Größe und mit denselben Umrissen wie die Bronzehand auf dem angehängten Bild. Sonnengebräunt, Kalkstaub in den Falten. Statt der Manschette ein hochgekrempelter heller Hemdsärmel. Hohes Mittagslicht von links oben. Farben: #5a3a2a #a8704c #d9a47c #f0cda6 #e9dfd0. Hintergrund: reines Grün #00FF00.
```

### 69 · hand-jakov-zu

**Anhängen:** fertiges Bild `hand-jakov`, fertiges Bild `hand-zu`

```text
ÄNDERUNG am ersten angehängten Bild. Alle fünf Finger sind auf die Handfläche gebeugt wie bei der Bronzehand auf dem zweiten Bild. Handfläche und Ärmel bleiben Punkt für Punkt an derselben Stelle und gleich groß. Der grüne Hintergrund bleibt.
```

### 70 · mulde

**Anhängen:** [`court`](src/assets/court.webp)

```text
Kein begehbarer RAUM, sondern eine Nahaufnahme, Querformat 16:9, genau von vorn. Eine Platte aus hellem Kalkstein füllt das ganze Bild, Stein wie bei den alten Grabsteinen links auf dem angehängten Bild. In der Mitte eine flache Mulde, in die eine Hand passt, der Daumen links im Bild: Ballen, fünf Rinnen für die Finger, unten ein rundes Loch. Die Ränder sind von vielen Händen glatt gerieben. Streiflicht von links. Farben: #4a4346 #7d6f6a #b3a08f #d9c6ae #8fa3b8.
```

### 71 · relief-schuh

**Anhängen:** [`court`](src/assets/court.webp)

```text
Querformat 4:3, genau von vorn. Ein flaches, verwittertes Relief in hellem Kalkstein, der Stein füllt das ganze Bild. Es zeigt in der Mitte einen einfachen Bundschuh, auf seiner Spitze liegt eine Brotkruste. Wenige, grobe Meißelstriche, wie auf den alten Grabsteinen links auf dem angehängten Bild. Streiflicht von links.
```

### 72 · relief-kohl

**Anhängen:** fertiges Bild `relief-schuh`

```text
Querformat 4:3, genau von vorn. Derselbe Stein, dieselbe Hand, dieselbe Größe und dasselbe Licht wie auf dem angehängten Relief. Statt des Schuhs zeigt es in der Mitte ein einzelnes Kohlblatt mit kräftiger Mittelrippe.
```

### 73 · relief-hand

**Anhängen:** fertiges Bild `relief-schuh`

```text
Querformat 4:3, genau von vorn. Derselbe Stein, dieselbe Hand, dieselbe Größe und dasselbe Licht wie auf dem angehängten Relief. Statt des Schuhs zeigt es in der Mitte eine offene, leere Hand, die Finger nach oben.
```

### 74 · korb

```text
GEGENSTAND, hier gerade und von vorn. Ein geflochtener Förderkorb aus dunklem Weidengeflecht, groß genug für zwei Personen, leer. Er hängt an drei Ketten, die oben in einem Eisenring zusammenlaufen. Der Ring liegt genau in der Mitte am oberen Bildrand, der Boden des Korbs am unteren Bildrand. Zwischen den Ketten sieht man nur den Hintergrund. Hintergrund: reines Grün #00FF00.
```

### 75 · ding-huelle

**Anhängen:** fertiges Bild `huelle`

```text
GEGENSTAND. Die leere Passhülle aus grauem Stoff vom angehängten Bild, zugeklappt, mit grünem Garn genäht. Hintergrund: reines Magenta #FF00FF.
```

### 76 · ding-platte

**Anhängen:** fertiges Bild `huelle`

```text
GEGENSTAND. Die Glasplatte vom angehängten Bild, in schwarzes Papier eingeschlagen, mit einem leeren Papieretikett. Hintergrund: reines Grün #00FF00.
```

### 77 · ding-gelenkstift

**Anhängen:** fertiges Bild `hand-offen`

```text
GEGENSTAND. Ein kurzer Stift aus derselben Bronze wie die angehängte Hand, mit rundem Kopf, an einem Ende grün angelaufen. Hintergrund: reines Magenta #FF00FF.
```

### 78 · ding-kopierblatt

```text
GEGENSTAND. Ein Blatt hauchdünnes, welliges Kopierpapier. Darauf eine violette Handschrift, nur als unlesbare Striche. Hintergrund: reines Grün #00FF00.
```

### 79 · ding-abreibung

```text
GEGENSTAND. Ein Blatt Papier, fast ganz mit grauem Bleistift schraffiert, wie beim Abreiben eines Steins. In der Schraffur ist kein Motiv zu erkennen. Hintergrund: reines Grün #00FF00.
```

### 80 · ding-kerze

```text
GEGENSTAND. Ein kurzer, nicht brennender Kerzenstummel auf einer Untertasse, Wachs ist auf den Rand gelaufen. Hintergrund: reines Grün #00FF00.
```

### 81 · ding-feder

```text
GEGENSTAND. Eine einzelne braune Hühnerfeder. Hintergrund: reines Grün #00FF00.
```

### 82 · ding-wehrpass

```text
GEGENSTAND. Ein abgegriffenes kleines Militärbuch mit dunklem Einband, ohne Schrift und ohne Wappen, die Ecken rund gestoßen. Hintergrund: reines Grün #00FF00.
```

### 83 · ding-kohle

```text
GEGENSTAND. Ein daumenlanges Stück Holzkohle mit grauer Bruchkante. Hintergrund: reines Grün #00FF00.
```
