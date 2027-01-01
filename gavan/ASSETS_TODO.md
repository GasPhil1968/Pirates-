# Gavans letzter Gast V5 · Fehlende Bilder

Hier steht jedes Bild, das für V5 noch fehlt, mit einem Auftrag zum Weitergeben. Neue Hintergründe im Stil des Spiels kann ich nicht malen, und ich täusche sie auch nicht vor. Bis ein Bild da ist, zeigt das Spiel an seiner Stelle einen beschrifteten Platzhalter aus vorhandenem Material. Kein Bild hält die Arbeit auf.

Die Szenen dazu stehen in [DESIGN.md](DESIGN.md) und sind freigegeben. Mit dem Malen kann es also losgehen. `node tests/statisch.mjs` nennt am Ende jedes Bild, das noch fehlt.

**So kommt ein Bild ins Spiel**

1. Als WebP unter dem genannten Namen in `src/assets/` legen.
2. `node tools/build.mjs` ausführen.

- `archive` ersetzt ein vorhandenes Bild und wirkt sofort. Alle anderen lösen ihren Platzhalter ab. Mit Testbildern für jede Datei ist das durchgespielt (`node tests/durchlauf.mjs --bilder`).
- Hast du nur PNG oder JPG, leg sie dazu. Ich wandle sie um.
- Ein Bild darf von der Skizze abweichen. Dann ziehe ich Lauffläche und Ziele nach dem fertigen Bild nach.

## Inhalt

- [Was zuerst](#was-zuerst)
- [Übersicht](#übersicht)
- [Vorgaben für alle Bilder](#vorgaben-für-alle-bilder)
- [Nachträge aus Phase 1 und 2](#nachträge-aus-phase-1-und-2)
- [Phase 3](#phase-3)
- [Phase 4](#phase-4)
- [Phase 5: Orte](#phase-5-orte)
- [Phase 5: Figuren](#phase-5-figuren)
- [Gegenstände](#gegenstände)
- [Was schon gemalt und noch frei ist](#was-schon-gemalt-und-noch-frei-ist)

## Was zuerst

| Rang | Bilder | Warum |
| --- | --- | --- |
| 1 | `kopf-david`, `kopf-selma`, `kopf-irma`, `kopf-emil`, `kopf-else`, `figur-david` | Sie sprechen in Phase 3 zum ersten Mal. Ohne Gesicht bleiben sie, was sie bisher waren: eine Zahl. |
| 2 | `bank`, `kitchen-morgen`, `huelle` | Die drei stillsten Szenen. Ein getönter Ausschnitt trägt sie schlecht. |
| 3 | `karte` | Zwischen allen Kapiteln zu sehen. |
| 4 | `saal`, `hand-offen`, `hand-zu` | Die ersten fünf Minuten des Spiels und der Apparat, der überall wiederkehrt. |
| 5 | `keller`, `vorhof`, `sommerhof`, `winterhof` | Das Finale. Behauene Räume im Fels gibt es im vorhandenen Material nicht. |
| 6 | alles Übrige | Mostar, Split und die drei Höfe lassen sich mit Ausschnitten gut überbrücken. |

## Übersicht

„Nötig“ heißt: Ohne dieses Bild bleibt an der Stelle ein sichtbarer Platzhalter. „Schöner mit“ heißt: Das Spiel ist auch ohne vollständig.

| Bild | Art | Phase | Dazu | Bedarf |
| --- | --- | --- | --- | --- |
| [`archive`](#archive--archiv-am-frühen-morgen) | Hintergrund | 1 |  | schöner mit |
| [`lab-buecher`](#lab-buecher--lejlas-ausgabebücher) | Überlagerung | 2 |  | schöner mit |
| [`kopf-david`](#kopf---fünf-gesichter), `kopf-selma`, `kopf-irma`, `kopf-emil`, `kopf-else` | Köpfe | 3 |  | nötig |
| [`figur-david`](#figur-david--david-in-der-tür) | Figuren | 3 |  | nötig |
| [`bank`](#bank--die-bank-am-bahnsteig) | Hintergrund | 3 | `bank-ester` | nötig |
| [`kitchen-morgen`](#kitchen-morgen--katas-küche-am-6-april) | Hintergrund | 3 | `kitchen-offen` | nötig |
| [`huelle`](#huelle--letztes-bild) | Hintergrund | 3 |  | nötig |
| [`karte`](#karte--reisekarte) | Hintergrund | 3 und 4 |  | nötig |
| [`karte-sarajevo`](#karte-sarajevo--stadtplan) | Hintergrund | 4 |  | schöner mit |
| [`plan-museum`](#plan-museum--lageplan-des-landesmuseums) | Einzelbild | 1 |  | schöner mit |
| [`plan-mostar`](#plan-mostar--jakovs-skizze-von-mostar), `plan-split` | Einzelbild | nach V5 |  | schöner mit |
| [`truck-apparat`](#truck-apparat--wandapparat-im-fuhrhof) | Überlagerung | 3 |  | nötig |
| [`inn-laken`](#inn-laken--laken-vor-dem-schlüsselbrett) | Überlagerung | 3 |  | nötig |
| [`saal`](#saal--vortragssaal-am-22-märz) | Hintergrund | 4 | `saal-halb`, `saal-leer` | nötig |
| [`hand-offen`](#hand-offen-hand-zu--die-bronzehand-aus-der-nähe), `hand-zu` | Einzelbild | 4 |  | nötig |
| [`mulde`](#mulde--hintergrund-der-nahansicht) | Hintergrund | 4 |  | schöner mit |
| [`relief-schuh`](#relief-schuh-relief-kohl-relief-hand--drei-zeichen), `relief-kohl`, `relief-hand` | Einzelbild | 4 |  | nötig |
| [`grabung`](#grabung--vier-wochen-sommer-juli-1937) | Hintergrund | 5 |  | schöner mit |
| [`kontor`](#kontor--nikos-kontor) | Hintergrund | 5 | `kontor-leer` | nötig |
| [`tabak`](#tabak--nikos-tabakladen) | Hintergrund | 5 |  | nötig |
| [`bruecke`](#bruecke--an-der-alten-brücke) | Hintergrund | 5 |  | nötig |
| [`cafesplit`](#cafesplit--café-an-der-riva) | Hintergrund | 5 |  | nötig |
| [`riva1`](#riva1--schaufenster-und-anlegestelle) | Hintergrund | 5 |  | nötig |
| [`riva2`](#riva2--schuhputzer-und-kirchentür) | Hintergrund | 5 |  | nötig |
| [`strasse`](#strasse--fahrt-ohne-licht) | Hintergrund | 5 | `strasse-wagen`, `strasse-karren`, `strasse-steine`, `strasse-schranke` | nötig |
| [`tischhof`](#tischhof--erster-hof-der-gedeckte-tisch) | Hintergrund | 5 | `tischhof-abend`, `tischhof-decke` | nötig |
| [`pferdehof`](#pferdehof--zweiter-hof-das-pferd-in-der-stube) | Hintergrund | 5 | `pferdehof-offen` | nötig |
| [`grenzhof`](#grenzhof--dritter-hof-der-grenzstein) | Hintergrund | 5 | `grenzhof-schein` | nötig |
| [`keller`](#keller--die-backstube-unter-dem-hühnerstall) | Hintergrund | 5 | `keller-offen` | nötig |
| [`vorhof`](#vorhof--gavans-vorhof) | Hintergrund | 5 |  | nötig |
| [`sommerhof`](#sommerhof--gavans-sommerhof) | Hintergrund | 5 |  | nötig |
| [`winterhof`](#winterhof--gavans-winterhof) | Hintergrund | 5 | `winterhof-wasser` | nötig |
| [`schacht`](#schacht--der-korb-am-seil) | Hintergrund | 5 | `korb` | nötig |
| [`ruin-motor`](#ruin-motor--veits-motorwinde) | Überlagerung | 3 |  | nötig |
| [`kopf-sead`](#phase-5-figuren), `kopf-bote`, `kopf-vuksmann`, `kopf-junge`, `kopf-korporal`, `kopf-bergleute` | Köpfe | 5 |  | nötig |
| [`figur-sead`](#phase-5-figuren), `figur-bote`, `figur-vuksmann`, `figur-junge`, `figur-korporal` | Figuren | 5 |  | nötig |
| [`figur-selma`](#phase-5-figuren), `figur-irma`, `figur-emil`, `figur-else`, `figur-pferd` | Figuren | 5 |  | nötig |
| [`hand-jakov`](#hand-jakov-hand-jakov-zu--jakovs-eigene-hand), `hand-jakov-zu` | Einzelbild | 5 |  | schöner mit |
| [`figur-1937`](#phase-5-figuren) | Figuren | 5 |  | schöner mit |
| [`ding-huelle`](#gegenstände), `ding-platte` | Gegenstände | 3 |  | nötig |
| [`ding-gelenkstift`](#gegenstände) | Gegenstände | 4 |  | nötig |
| [`ding-kopierblatt`](#gegenstände), `ding-abreibung`, `ding-kerze`, `ding-feder`, `ding-wehrpass`, `ding-kohle` | Gegenstände | 5 |  | schöner mit |

Schon im Spiel: `kontor`, `kopf-david`, `figur-david`, `kopf-selma`, `figur-selma`, `kopf-irma`, `figur-irma`, `kopf-emil`, `figur-emil`, `kopf-else`, `figur-else`, `kopf-sead`, `figur-sead`, `kopf-bote`, `figur-bote`, `kopf-vuksmann`, `figur-vuksmann`, `kopf-junge`, `figur-junge`, `kopf-korporal`, `figur-korporal`, `kopf-bergleute`, `figur-pferd`, `figur-1937`, `tischhof`, `tischhof-abend`, `tischhof-decke`, `pferdehof`, `pferdehof-offen`, `saal`, `saal-leer`, `bank`, `bank-ester`, `kitchen-morgen`, `huelle`, `grabung`, `karte`, `karte-sarajevo`, `saal-halb`, `kitchen-offen`, `kontor-leer`, `tabak`, `bruecke`, `cafesplit`, `riva1`, `riva2`, `strasse`, `strasse-wagen`, `strasse-karren`, `strasse-steine`, `strasse-schranke`, `grenzhof`, `grenzhof-schein`, `keller`, `keller-offen`, `vorhof`, `sommerhof`, `winterhof`, `winterhof-wasser`, `schacht`, `lab-buecher`, `truck-apparat`, `inn-laken`, `ruin-motor`, `hand-offen`, `hand-zu`, `hand-jakov`, `hand-jakov-zu`, `mulde`, `relief-schuh`, `relief-kohl`, `relief-hand`, `korb`, `ding-huelle`, `ding-platte`, `ding-gelenkstift`, `ding-kopierblatt`, `ding-abreibung`, `ding-kerze`, `ding-feder`, `ding-wehrpass`, `ding-kohle`.

Aus den Gemälden selbst geschnitten, also keine eigenen Aufträge: `tools/pflock.py` nimmt in den drei Höfen den herausgezogenen Pflock aus dem Bild. `tools/flicken.py` macht daraus die geschlossenen und offenen Türen in Gavans Höfen, die Kerze, die noch nicht brennt, Veits leeren Stuhl im Saal und das stehende Becken im Garten (`court-still`). Kommt eines dieser Gemälde neu, laufen die beiden Werkzeuge noch einmal.

Zusammen sind das 86 Dateien: 24 Hintergründe, 8 Zustände, 12 Überlagerungen und lose Bildteile, 10 Einzelbilder, 11 Köpfe, 12 Figurenbögen und 9 Gegenstände. Grob gerechnet wächst `index.html` damit von 20,7 auf rund 38 MB. Wird das einem Tablet zu viel, spare ich zuerst an der Bildqualität.

## Vorgaben für alle Bilder

**Stilblock für Hintergründe, zum Kopieren**

> Gemalter Hintergrund für ein klassisches Point-and-Click-Adventure, Format 16:9. Feine dunkle Konturen, satte Farben, sichtbarer Pinselstrich. Blick aus leicht erhöhter Augenhöhe mit klarer Fluchtpunktperspektive. In den unteren zwei Dritteln liegt ein großer freier Boden, auf dem Figuren gehen können. Möbel und Gegenstände stehen an den Rändern und an der Rückwand. Ein starkes warmes Licht aus einer Richtung wirft lange Lichtflecken und Schlagschatten auf den Boden, die Schatten sind violett bis petrol. Frühjahr 1941, Bosnien, Herzegowina und Dalmatien. Keine Menschen, keine Tiere, keine lesbare Schrift, keine Fahnen und Abzeichen, kein Rahmen.

**Stilblock für Figuren, zum Kopieren**

> Ganze Figur mit feiner dunkler Kontur, flächig gemalt, Schatten in zwei bis drei Stufen, gedeckte Farben. Körper im Dreiviertelprofil, Blick nach rechts, beide Füße sichtbar, weiches warmes Licht von vorn oben. Kleidung aus dem Frühjahr 1941. Durchsichtiger Hintergrund, kein Schlagschatten.

**Stilblock für Köpfe, zum Kopieren**

> Kopf und Schultern im Dreiviertelprofil, Blick nach links am Betrachter vorbei. Kräftige gemalte Flächen, warmes Licht auf der Gesichtsseite, tiefe violette Schatten. Einfarbiger Hintergrund #100f22. Kleidung aus dem Frühjahr 1941. Keine Schrift, kein Rahmen.

**Arten und Maße**

| Art | Name | Größe | Hinweis |
| --- | --- | --- | --- |
| Hintergrund | `ort` | 1672 × 941 oder größer, 16:9, möglichst unter 400 KB | |
| Zustand | `ort-zustand` | wie der Hintergrund, gleicher Ausschnitt | Aus dem fertigen Bild ableiten, nicht neu malen. |
| Überlagerung | `ort-ding` | wie der Hintergrund, alles Übrige durchsichtig | So sitzt sie von selbst an der richtigen Stelle. |
| Kopf | `kopf-name` | 512 × 512 | |
| Figur | `figur-name` | je Haltung ein Feld von 384 × 512, nebeneinander | Scheitel bei y 10, Sohlen bei y 500. Die wirkliche Größe stellt der Code ein. |
| Gegenstand | `ding-name` | 512 × 512, durchsichtig | Leicht schräg gelegt, Licht von links oben, füllt das Feld zu vier Fünfteln. |

**Koordinaten** stehen in Punkten der Bühne: 960 breit, 540 hoch, Ursprung links oben. Mal 1,742 ergibt Bildpunkte bei 1672 Breite.

**Freizuhalten:** Oben zwischen x 91 und 869, y 12 und 124 liegt der Dialog. Köpfe stehender Figuren bleiben darunter, gemalt werden darf dort alles, was man nicht sehen muss. Unten links (x 14 bis 190, y 475 bis 530) und oben rechts (x 851 bis 945, y 12 bis 57) liegen Knöpfe.

**Skizzen** zeigen nur die Lage. Grün ist begehbar, braun sind Möbel im Boden, blau gestrichelt ist die Bedienung, die Figuren stehen in richtiger Größe. Die Zahlen dazu liegen in [entwurf/raeume.json](entwurf/raeume.json).

**Mit einem Bildgenerator:** Fertige Prompts für alle 86 Bilder stehen in [GEMINI-PROMPTS.md](GEMINI-PROMPTS.md). `tools/bild.py` bringt Köpfe, Figuren und Räume daraus auf Maß. Wer eigene Prompts schreibt: Skizze und genannte Vorlage als Bilder mitgeben, dazu Stilblock, Motiv, Licht und Palette kopieren. Die Koordinaten braucht er nicht. Bei `bank`, `huelle`, `karte`, `mulde`, `strasse` und `schacht` entfällt der Satz über den freien Boden.

**Für jedes Bild gilt**

- Keine Hakenkreuze, keine Truppen der Besatzer, keine gelben Zeichen. Nichts davon gehört in diese zwei Wochen.
- Die Geretteten sind müde, aber es sind Leute mit Berufen und sauberen Kragen. Keine Elendsbilder.
- Die Paletten sind Vorschläge, aus den vorhandenen Bildern abgeleitet.

## Nachträge aus Phase 1 und 2

### `archive` · Archiv am frühen Morgen

Ersetzt das vorhandene Bild. Das Spiel beginnt am 25. März um sechs Uhr früh, das Bild war als Regennacht gemalt. Den Mond habe ich herausretuschiert, weil am 27. März Neumond war. `tools/morgen.py` hat den Himmel aufgehellt und das Licht im Raum kühler gestellt. Man sieht dem Bild trotzdem an, dass es nachts gemalt wurde.

- **Motiv:** dasselbe Archiv, derselbe Ausschnitt. Schreibtisch, Schrank, Bogentür und Bücherstapel bleiben punktgenau stehen, weil Laufflächen und Ziele darauf liegen.
- **Licht:** hinter den nassen Scheiben graublaue Dämmerung mit einem hellen Streifen über den Dächern. Die Schreibtischlampe brennt noch.
- **Palette:** #1b1828 #493b56 #744038 #b4846d #8fa3b8
- **Zustände:** keine.

### `lab-buecher` · Lejlas Ausgabebücher

Überlagerung für `lab`. Seit Phase 2 sucht Ester hier selbst nach ihrer Unterschrift. Auf dem Bild liegen dafür nur zwei geschlossene Bände.

- **Motiv:** fünf schmale Ausgabebücher mit Leinenrücken auf dem Formtisch, eines davon aufgeschlagen, mit Lesezeichen aus Zeitungspapier.
- **Lage:** vor dem Pinselglas, x 330 bis 415, y 236 bis 282.
- **Licht:** wie im Raum, tiefe Sonne von links durch die Bogenfenster.

## Phase 3

### `kopf-…` · Fünf Gesichter

Vorlage für die Malweise: `cast` und `townFaces`.

| Datei | Wer | Aussehen |
| --- | --- | --- |
| `kopf-david` | David, 17, Esters Vetter | Schmal, dunkle Locken mit zu viel Pomade nach hinten gekämmt, eine löst sich. Offenes, leicht spöttisches Gesicht, man sieht die Verwandtschaft mit Ester. Hemd ohne Kragen, Strickweste, Blechpfeife an einer Schnur. |
| `kopf-selma` | Selma Blumau, Mitte fünfzig, aus Graz | Runde Brille, graues Haar unter einem blauen Tuch, grauer Mantel. Sie hört gerade jemandem zu. |
| `kopf-irma` | Irma Blumau, ihre ältere Schwester | Dieselbe Nase, derselbe graue Mantel, weinrotes Tuch, keine Brille. Der Mund ist kurz vor dem Sprechen. |
| `kopf-emil` | Emil Lichtenau, Anfang sechzig, Uhrmacher aus Wien | Rund, weiße Stoppeln, Hut, dunkler Anzug, Kragenknopf ohne Krawatte. Eine Uhrmacherlupe hängt ihm an einer Schnur um den Hals. |
| `kopf-else` | Else Lichtenau, sechzig | Weißer Haarknoten, dunkelblaues Kleid mit kleinem Kragen, ein Wohnungsschlüssel an einem Band. Ruhiger Blick. Sie ist es gewohnt, dass er redet. |

**Bis dahin:** dunkle Kachel mit dem Namen. Die Telefonvermittlung in Mostar bekommt nie ein Bild, sie ist nur eine Stimme.

### `figur-david` · David in der Tür

- **Aussehen:** wie der Kopf. Hemdsärmel gerollt, Hose etwas zu kurz, ein Schuh an, einer in der Hand.
- **Felder:** steht auf einem Socken, den Schuh in der Hand · spricht, die freie Hand erhoben · sitzt am Boden, Knöchel verbunden.
- **Vorlage:** `townSprites`. **Bis dahin:** beschrifteter Schattenriss.

### `bank` · Die Bank am Bahnsteig

Kapitel III, 26. März, zehn nach zwei in der Nacht. DESIGN 2.4. Das wichtigste Gespräch im Spiel, und außer den beiden ist nichts zu sehen.

![Lageskizze Die Bank am Bahnsteig](entwurf/skizzen/bank.png)

- **Motiv:** Zwei Menschen nebeneinander auf einer Bahnsteigbank, bis zu den Knien im Bild. Links Ester, die Hände im Schoß, rechts Jakov, vorgebeugt, die Unterarme auf den Knien. Zwischen ihnen die Kameratasche. Dahinter Mauer und ein Fahrplankasten, rechts die Bahnhofsuhr, links im Dunkeln Gleise und ein Signal. Die beiden sehen aus wie in `faces` und `couple`. Im Stilblock den Satz „Keine Menschen“ streichen.
- **Blick:** frontal, nah, auf Höhe der Sitzenden. Gesichter zwischen y 140 und 330.
- **Licht:** eine einzige Lampe über der Bank, warmer Kegel, ringsum fast schwarz.
- **Palette:** #0e1122 #24273f #4e3b4a #a8683a #f0b45e
- **Begehbar:** nichts.
- **Zustände:** `bank` (beide sehen geradeaus) · `bank-ester` (Ester sieht ihn an, er sieht auf den Boden). Keine Berührung, keine Tränen, kein Lächeln.
- **Vorlage:** `station`. **Bis dahin:** Ausschnitt mit der leeren Bank, nachtblau.

### `kitchen-morgen` · Katas Küche am 6. April

Epilog, sieben bis acht Uhr früh. DESIGN 2.9. Das vorhandene Bild zeigt Abenddämmerung, und es gibt darauf weder Radio noch Telefon.

![Lageskizze Katas Küche am Morgen des 6. April](entwurf/skizzen/kitchen-morgen.png)

- **Motiv:** dieselbe Küche, derselbe Ausschnitt wie `kitchen`. Neu sind ein kleines Radio mit Holzgehäuse auf der Fensterbank und ein Wandtelefon mit Kurbel links neben der Bogentür. Der Herd glimmt nur noch. Auf dem Tisch steht Geschirr, benutzt hat es keiner.
- **Licht:** grauer Morgen durch das Fenster, kaum Schatten. Zum ersten Mal kein warmes Bild in diesem Haus.
- **Palette:** #3c3f4e #6a6c7c #9aa0ab #7d5a4a #c9b39a
- **Begehbar:** wie `kitchen`. Eine Figur ist 94 hoch, wenn sie bei y 140 steht, und 264 bei y 530.
- **Verdeckt:** Tisch, Bank und der Korb mit Zwiebeln vorn rechts, wie bisher.
- **Zustände:** `kitchen-morgen` (Tür zu) · `kitchen-offen` (Bogentür offen, dahinter ein kurzer Flur mit Treppe und offener Haustür, draußen Hof und Reifenspuren, kaltes Licht bis zum Tisch).
- **Bis dahin:** `kitchen`, aufgehellt und kühler getönt. Radio und Telefon hört man nur.

### `huelle` · Letztes Bild

Schlusstafel 10. DESIGN 2.9. Hängt an Entscheidung 1.

![Lageskizze Letztes Bild: die Passhülle](entwurf/skizzen/huelle.png)

- **Motiv:** Nahaufnahme von oben auf Katas Tisch. Eine aufgeklappte Passhülle aus grauem Stoff, mit grünem Garn genäht. Statt eines Passes steckt eine Glasplatte darin, in schwarzes Papier geschlagen, darauf ein leeres Papieretikett. Ein paar Brotkrumen. Den Text auf dem Etikett setzt der Code.
- **Blick:** senkrecht von oben, die Hülle leicht gedreht.
- **Licht:** ein Streifen kaltes Morgenlicht von rechts, aus der offenen Tür. Die linke Hälfte liegt im Schatten.
- **Palette:** #2a2328 #5c5a60 #8f8d90 #3f6b4a #e6d3b0
- **Zustände:** keine.
- **Bis dahin:** schwarze Tafel mit dem Text des Etiketts.

### `karte` · Reisekarte

Für Schlusstafel 2 und zwischen den Kapiteln IV bis VII. DESIGN 2.9 und 3.6. Das Spiel vergrößert zwischen den Kapiteln Ausschnitte bis zum 2,7fachen. Am schärfsten muss es deshalb zwischen Split, Roško Polje und dem Roten See sein.

![Lageskizze Reisekarte](entwurf/skizzen/karte.png)

- **Motiv:** Eine gebrauchte Landkarte auf einem Tisch, einmal gefaltet, an einer Ecke ein Kaffeerand. Gemalt sind nur Gebirge, Flüsse und Meer. Keine Namen, keine Grenzen, keine Straßen. Orte, Linien und Sätze zeichnet der Code.
- **Ausschnitt:** Norden ist oben. Links unten liegt die Adria mit ihren Inseln, die Küste läuft ungefähr von (0,150) über (146,247), (338,345) und (473,455) zum unteren Rand bei x 560. Die Neretva kommt aus den Bergen, fließt durch (599,325) und (546,458) und mündet dort. Verlauf bitte nach einem Atlas.
- **Nebenkarte:** rechts unten liegt ein zweites, kleineres Blatt auf der Karte (x 650 bis 940, y 326 bis 522). Es zeigt den Hang des Zavelim aus der Nähe, unten einen kreisrunden See.
- **Orte, die frei bleiben:** Sarajevo 798,87, Mostar 599,325, Metković 546,458, Split 146,247, Roško Polje 386,214, Roter See 397,272.
- **Blick:** senkrecht von oben. **Licht:** Lampe von links oben, warm.
- **Palette:** #3a2a20 #8c6a43 #c9a46b #e6cf9f #5e7f86
- **Zustände:** keine. Die rote Linie und Esters blaue Linie kommen aus dem Code.
- **Bis dahin:** unscharfes Papier aus der Wandkarte in `archive`, darauf Küste, Flüsse und Berge als einfache Striche. Sie verschwinden, sobald das Bild da ist.

### `karte-sarajevo` · Stadtplan

Zwischen Kapitel I und III. Dasselbe Blatt, dieselbe Hand, nur näher.

- **Motiv:** Stadtplan auf demselben Papier wie `karte`. Die Miljacka von rechts nach links, sieben Brücken, ein paar Gassen, Hänge an beiden Rändern. Keine Namen.
- **Lage:** Der Fluss läuft durch (943,276), (765,266), (698,291), (657,298), (587,306), (520,323), (392,328), (249,380) und (18,412). Bis auf den ersten und den letzten Punkt steht dort überall eine Brücke. Darüber liegt die lange Gasse parallel dazu. Oberhalb und unterhalb steigen die Hänge an.
- **Orte, die frei bleiben:** Landesmuseum 187,340, Druckerei Fenjer 441,219, Baščaršija 698,229.
- **Blick, Licht, Palette:** wie `karte`.
- **Zustände:** keine.
- **Bis dahin:** dasselbe unscharfe Papier, Fluss, Brücken und Gassen als Striche.

### `plan-museum` · Lageplan des Landesmuseums

Für die Ortskarte in Kapitel I. Das Blatt liegt auf `karte-sarajevo`, man wählt darauf die vier Orte im Museum. Nicht nötig, aber schöner: Das Papier ist schon gemalt, nur die Zeichnung darauf kommt noch aus dem Code.

![Vorlage Lageplan](entwurf/skizzen/plan-museum.png)

- **Motiv:** Lageplan in Feder und Wasserfarbe auf dem alten Blatt, vier Häuser um einen Garten mit Brunnen und Wasserlauf. Keine Namen, keine Buchstaben, kein Nordpfeil.
- **Lage:** genau wie auf der Vorlage, denn Tippflächen, Namen und rote Linien liegen auf diesen Räumen. Frei bleiben in jedem Raum die leeren Stellen, dort stehen die Namen.
- **Blick:** senkrecht von oben. **Licht:** wie `karte-sarajevo`.
- **Palette:** #3c2417 #8c6a43 #e6cf9f #7d8a55 #5e7f86
- **Maß:** 1169 × 793. Zuschnitt und Umriss übernimmt `tools/bild.py` vom leeren Blatt (`plan-blatt.webp`).
- **Zustände:** keine. Sonne im Garten, roter Strich und Schrift kommen aus dem Code.
- **Bis dahin:** Tintenstriche als SVG auf dem gemalten Papier (`src/js/ortskarte.js`).

### `plan-mostar` · Jakovs Skizze von Mostar

Für die Ortskarte in Kapitel IV. Wie beim Museum ist das Papier schon gemalt, nur die Zeichnung darauf kommt noch aus dem Code.

![Vorlage Mostar](entwurf/skizzen/plan-mostar.png)

- **Motiv:** Handskizze in Feder und Wasserfarbe. Links der Fluss mit der alten Bogenbrücke und ihren beiden Türmen, am anderen Ufer zwei Minarette, rechts unten der Frachthof mit Mauer, Dach und drei Lastwagen, dazwischen Gassen.
- **Lage:** genau wie auf der Vorlage. Die leeren Stellen bleiben leer, dort stehen Namen und Zeichen.
- **Blick:** Häuser von oben, Brücke, Türme und Minarette von vorn, wie auf alten Stadtplänen. **Licht:** wie `karte-sarajevo`.
- **Palette:** #3c2417 #b2623a #e6cf9f #5d8f9c #7d8a55
- **Maß:** 1169 × 793, Zuschnitt wie bei `plan-museum`.
- **Bis dahin:** Tintenstriche als SVG (`src/js/ortsblaetter.js`).

### `plan-split` · Jakovs Skizze von Split

Für die Ortskarte in Kapitel V, gleiche Hand und gleiches Papier.

![Vorlage Split](entwurf/skizzen/plan-split.png)

- **Motiv:** Unten das Meer, davor die Uferstraße mit Palmen, ein Steg und ein Dampfer. Dahinter das Viereck der alten Palastmauern mit vier Ecktürmen, voll kleiner Dächer, rechts eine Kirche mit Glockenturm.
- **Lage:** genau wie auf der Vorlage, frei bleibt der Streifen zwischen Häusern und Palmen.
- **Blick, Licht, Palette, Maß:** wie `plan-mostar`.
- **Bis dahin:** Tintenstriche als SVG (`src/js/ortsblaetter.js`).

### `truck-apparat` · Wandapparat im Fuhrhof

Überlagerung für `truck`. Kapitel IV, „Drei Minuten“. DESIGN 2.5.

- **Motiv:** Telefon mit Kurbel in einem Holzkasten, der Hörer hängt seitlich, ein Draht läuft nach oben unter das Dach. Ruhig ein Drittel größer als in Wirklichkeit, damit man es erkennt.
- **Lage:** an der roten Wand rechts neben der Laterne, x 114 bis 148, y 128 bis 178.
- **Licht:** warm von links, von der Laterne.
- **Bis dahin:** beschriftetes Feld an derselben Stelle.

### `inn-laken` · Laken vor dem Schlüsselbrett

Überlagerung für `inn`. Kapitel V, „Das Passbild“. DESIGN 2.6.

- **Motiv:** ein weißes Laken, oben an beiden Ecken des Schlüsselbretts befestigt, mit den Falten vom Zusammenlegen. Darunter zeichnen sich ein paar Schlüssel ab.
- **Lage:** x 286 bis 414, y 58 bis 176.
- **Licht:** warm von links, wie im Raum.
- **Bis dahin:** das Küchentuch aus `props`, vergrößert und entfärbt.

## Phase 4

### `saal` · Vortragssaal am 22. März

Auftakt, 18 Uhr. DESIGN 3.2. Die ersten Minuten des Spiels.

![Lageskizze Vortragssaal am Abend](entwurf/skizzen/saal.png)

- **Motiv:** derselbe Saal und derselbe Blick wie `museum`, aber voll. Vorn unten Stuhlreihen mit Publikum, nur von hinten: Hüte auf den Knien, ein Fes, zwei Zöpfe, ein kahler Kopf. Ganz außen rechts in der letzten Reihe ein blonder Mann im hellen Mantel. Auf der Leinwand nur das leere weiße Rechteck des Projektors, das Dia legt der Code darauf. Im Stilblock den Satz „Keine Menschen“ streichen.
- **Licht:** blaue Stunde im Glasdach, kein Regen. Im Saal ist es dunkel bis auf den Strahl des Projektors und eine kleine Lampe am Pult.
- **Palette:** #251c2c #464161 #6e5a86 #844435 #c78f64
- **Begehbar:** der Streifen vor der Leinwand und der Gang links bis zur Tür. Umriss (126,214) (136,148) (196,148) (197,185) (612,194) (745,290) (700,330) (270,330) (200,527) (60,527) (39,420) (32,278). Eine Figur ist 71 hoch, wenn sie bei y 145 steht, und 267 bei y 530.
- **Verdeckt:** die Stuhlreihen vorn verdecken Beine, der Projektor verdeckt, wer dahinter steht.
- **Zustände:** `saal` (alle achtzig Stühle besetzt) · `saal-halb` (zwölf Leute) · `saal-leer` (die letzten fünf, darunter der blonde Mann ganz rechts). Steht er auf, liegt ein Flicken mit dem leeren Stuhl darüber (`saal-platz`, aus `tools/flicken.py`).
- **Vorlage:** `museum`. **Bis dahin:** `museum`, das Publikum hört man nur.

### `hand-offen`, `hand-zu` · Die Bronzehand aus der Nähe

Für jede Stelle, an der man die Hand stellt. DESIGN 3.4.

- **Motiv:** Blick auf die Handfläche, Finger nach oben, leicht gespreizt. Fünfhundert Jahre alte Bronze, braun, an den Gelenken grün. Jedes Fingerglied hat ein eigenes Scharnier. Unten eine schmale Manschette mit einem runden Loch. Dort fehlt der Gelenkstift.
- **Zwei Bilder:** In `hand-offen` sind alle Finger gestreckt, in `hand-zu` alle auf die Handfläche gebeugt. Handfläche und Manschette decken sich Punkt auf Punkt, denn der Code zeigt für jeden Finger das eine oder das andere Bild. Die Finger überdecken einander nicht.
- **Größe:** 1024 × 1024, durchsichtig. **Licht:** von links oben.
- **Palette:** #3a2a1c #6b4a2a #a87a3e #d9ad62 #4f6b58
- **Vorlage:** die Hand in `items` (vierter Gegenstand). **Bis dahin:** dieselbe Hand vergrößert, die Finger als beschriftete Tasten.

### `hand-jakov`, `hand-jakov-zu` · Jakovs eigene Hand

Nur für die Rückblende 1937. Er legt sie als Maßstab auf das Relief, Ester fotografiert. DESIGN 4.1.

- **Motiv:** dieselbe Haltung und dieselben Umrisse wie `hand-offen` und `hand-zu`, aber eine lebendige Männerhand um die dreißig. Sonnengebräunt, Kalkstaub in den Falten, hochgekrempelter heller Ärmel statt der Manschette.
- **Größe:** 1024 × 1024, durchsichtig. **Licht:** hoher Mittag, von links oben.
- **Palette:** #5a3a2a #a8704c #d9a47c #f0cda6 #e9dfd0
- **Bis dahin:** die Bronzehand in Hautton.

### `mulde` · Hintergrund der Nahansicht

- **Motiv:** Kalksteinplatte, bildfüllend. In der Mitte eine flache Mulde, in die eine Hand passt: Ballen, fünf Rinnen, unten ein rundes Loch für das Gelenk. Die Ränder sind von vielen Händen glatt.
- **Licht:** Streiflicht von links. **Palette:** #4a4346 #7d6f6a #b3a08f #d9c6ae #8fa3b8
- **Im Spiel:** Das ganze Bild ist die Wand hinter der Hand, fast ohne Licht. Dieselbe Platte liegt darüber ein zweites Mal als heller Fleck.

### `relief-schuh`, `relief-kohl`, `relief-hand` · Drei Zeichen

Sie sagen an jeder Station, wessen Fassung der Sage gilt. Welches wo sitzt, wechselt mit dem Spielstand. Deshalb sind es eigene Bilder, und die Steinfelder in den Räumen bleiben leer.

- **Motiv:** je ein flaches, verwittertes Relief in hellem Kalkstein, genau von vorn: ein einfacher Bundschuh mit einer Kruste auf der Spitze · ein Kohlblatt mit kräftiger Rippe · eine offene leere Hand.
- **Größe:** 512 × 384, der Rand läuft weich ins Durchsichtige. **Licht:** Streiflicht von links.
- **Bis dahin:** beschriftete Steinfelder.

## Phase 5: Orte

### `grabung` · Vier Wochen Sommer, Juli 1937

Rückblende. DESIGN 4.1.

![Lageskizze Grabung am Roten See, Juli 1937](entwurf/skizzen/grabung.png)

- **Motiv:** die Ruine aus `ruin`, derselbe Blick, vier Jahre früher. Ein flacher Schnitt im Boden, mit Pflöcken und Schnüren abgesteckt. Ein Sonnensegel mit Tisch, Pinseln und einer Kiste für Glasplatten. Die Winde ist neu, das Holz noch hell. Das Gras ist niedergetreten, alles ist staubig und guter Dinge.
- **Licht:** hoher Mittag, harte kurze Schatten, flimmernde Luft über der Ebene.
- **Palette:** #8e95a9 #f7b897 #eea385 #6f7f4a #483b47
- **Begehbar:** wie `ruin`. Eine Figur ist 36 hoch, wenn sie bei y 105 steht, und 235 bei y 530.
- **Verdeckt:** die Säule und die Büsche vorn rechts.
- **Zu beachten:** Die hohe Westwand des Roten Sees stand 1937 und 1941 noch, sie stürzte erst im Dezember 1942 ein. Heutige Fotos zeigen einen anderen See.
- **Lage:** Säule, Mauer und Winde stehen genau dort, wo sie in `ruin` stehen. Der Korb mit dem Huhn steht vor der Winde und ist mit gemalt.
- **Zustände:** keine.
- **Bis dahin:** `ruin`, heller und wärmer.

### `kontor` · Nikos Kontor

Kapitel IV, Do 27. März, später Nachmittag. DESIGN 4.2.

![Lageskizze Nikos Kontor](entwurf/skizzen/kontor.png)

- **Motiv:** kleines Büro einer Spedition, sehr aufgeräumt. An der Rückwand ein Regal mit Ordnern und eine eiserne Kopierpresse auf einem niedrigen Tisch, links ein eiserner Ofen und ein Fenster zum Hof, rechts vorn ein schwerer Schreibtisch mit Telefon, grüner Lampe und Kaffeetasse. An der Wand ein Kalender ohne lesbare Zahlen.
- **Licht:** orange Abendsonne von links durch das Fenster, ein langer Streifen über den Boden.
- **Palette:** #1f2430 #4a3a34 #7a5238 #b5763f #d9b07a
- **Begehbar:** die Dielen zwischen Ofen, Presse und Schreibtisch. Umriss (60,530) (95,410) (175,310) (330,264) (560,264) (640,330) (770,440) (890,530). Eine Figur ist 130 hoch, wenn sie bei y 262 steht, und 268 bei y 530.
- **Verdeckt:** der Schreibtisch vorn rechts.
- **Zustände:** `kontor` (die Tasse dampft, alles an seinem Platz) · `kontor-leer` (Regal leer, Schubladen offen, Asche und halb verbranntes Papier im Ofen, die Kopierpresse steht noch da).
- **Vorlage:** `archive`. **Bis dahin:** gespiegelter Ausschnitt daraus, gelblich.

### `tabak` · Nikos Tabakladen

Kapitel IV, nur wenn Jakov seinen Bruder angerufen hat. DESIGN 4.2.

![Lageskizze Nikos Tabakladen](entwurf/skizzen/tabak.png)

- **Motiv:** schmaler Laden. Links eine Wand aus kleinen Schubladen und davor ein langer Tresen mit Waage und Tabakdose. In der Mitte die Glastür zur Straße, rechts das Schaufenster von innen und ein Stuhl für Kunden. Neben der Tür ein Kalender, einzelne Tage angekreuzt.
- **Licht:** Abendsonne durch Tür und Schaufenster, hinter dem Tresen eine Lampe mit grünem Schirm. Niko steht halb im Schatten.
- **Palette:** #2c1e1e #6b3b26 #9a6a3a #4a5a4c #d9a15f
- **Begehbar:** vor dem Tresen. Umriss (300,530) (350,420) (430,320) (520,260) (700,260) (800,330) (890,430) (925,530). Eine Figur ist 132 hoch, wenn sie bei y 258 steht, und 268 bei y 530.
- **Verdeckt:** der Tresen verdeckt Niko ab der Hüfte.
- **Zustände:** keine.
- **Vorlage:** `bazaar`. **Bis dahin:** gespiegelter Ausschnitt daraus.

### `bruecke` · An der Alten Brücke

Kapitel IV, Sead und Veit. DESIGN 4.2. Der Schatten des Turms ist Teil des Rätsels.

![Lageskizze An der Alten Brücke](entwurf/skizzen/bruecke.png)

- **Motiv:** Platz am Fuß der Alten Brücke in Mostar. Links ein wuchtiger Steinturm und eine niedrige Mauer, auf der jemand sitzen kann. In der Mitte steigt der gewölbte Steinweg zum Scheitel an, rechts eine Brüstung, tief darunter die grüne Neretva. Bitte nach einem Foto aus der Zeit vor der Zerstörung 1993.
- **Licht:** tiefe Sonne von rechts. Der Turm wirft einen harten Schatten, seine Kante läuft bei x 430 von oben nach unten durch den Boden. Links davon ist es so dunkel, dass man nicht lesen könnte.
- **Palette:** #323142 #876b82 #b68289 #da9987 #5b7f86
- **Begehbar:** der Platz auf beiden Seiten der Schattenkante. Umriss (40,530) (60,410) (150,310) (300,245) (470,216) (640,236) (800,322) (925,430) (930,530). Eine Figur ist 96 hoch, wenn sie bei y 215 steht, und 264 bei y 530.
- **Verdeckt:** nur die Mauer, auf der Sead sitzt.
- **Zustände:** keine.
- **Vorlage:** `truck`. **Bis dahin:** Ausschnitt daraus mit der Brücke im Hintergrund.

### `cafesplit` · Café an der Riva

Kapitel V, Sa 29. März, Vormittag. DESIGN 4.3.

![Lageskizze Café an der Riva](entwurf/skizzen/cafesplit.png)

- **Motiv:** Terrasse eines Cafés am Hafen. Links unter einer gestreiften Markise Cafétür, Zeitungsständer und ein Schaukasten für Fotografien, davor zwei runde Tische mit Stühlen. Am vorderen sitzen später zwei Leute, am hinteren muss sich Jakov setzen können. Rechts öffnet sich der Kai, dort liegt ein kleiner Dampfer.
- **Licht:** klare Vormittagssonne vom Meer, die Markise wirft einen breiten Schatten.
- **Palette:** #396588 #e7b39f #f6c8a8 #8c4a3c #34313a
- **Begehbar:** zwischen den Tischen und auf dem Kai. Umriss (40,530) (70,440) (200,340) (390,270) (560,250) (720,292) (860,390) (930,530). Ausgespart: Tisch 1 (225,392) (340,372) (360,410) (240,432); Tisch 2 (440,318) (530,310) (545,338) (452,348). Eine Figur ist 102 hoch, wenn sie bei y 250 steht, und 262 bei y 530.
- **Verdeckt:** beide Tische verdecken, wer dahinter sitzt oder geht.
- **Zustände:** keine. Zeitung und Fotos im Schaukasten setzt der Code.
- **Vorlage:** `quay`. **Bis dahin:** gespiegelter Ausschnitt daraus.

### `riva1` · Schaufenster und Anlegestelle

Beschattung, Stationen 1 und 2. DESIGN 4.3.

![Lageskizze Riva, Stationen 1 und 2](entwurf/skizzen/riva1.png)

- **Motiv:** die Hafenpromenade von Split. Links ein Hutgeschäft mit großem Schaufenster, in dem sich die Straße spiegelt, daneben ein Zeitungsstand, eine Laterne und eine Palme. Rechts eine Anlegestelle mit Steg und Geländer.
- **Licht:** Vormittag, Sonne vom Meer.
- **Palette:** wie `cafesplit`.
- **Begehbar:** das helle Pflaster in ganzer Breite. Umriss (30,530) (40,410) (170,352) (500,330) (800,336) (920,400) (940,530). Eine Figur ist 132 hoch, wenn sie bei y 330 steht, und 250 bei y 530.
- **Verdeckt:** Zeitungsstand und Laterne. Dahinter muss jemand stehen können.
- **Zustände:** keine.
- **Vorlage:** `quay`. **Bis dahin:** Ausschnitt daraus.

### `riva2` · Schuhputzer und Kirchentür

Beschattung, Stationen 3 und 4. DESIGN 4.3.

![Lageskizze Riva, Stationen 3 und 4](entwurf/skizzen/riva2.png)

- **Motiv:** das andere Ende der Promenade. Links eine Bank, dann der Stand eines Schuhputzers mit erhöhtem Stuhl, eine Anschlagsäule mit unlesbaren Plakaten und rechts die Tür einer schlichten hellen Kirche mit zwei Stufen.
- **Licht, Palette, Begehbar:** wie `riva1`. Umriss (20,530) (40,400) (200,340) (480,330) (780,338) (920,390) (940,530). Eine Figur ist 132 hoch, wenn sie bei y 330 steht, und 250 bei y 530.
- **Verdeckt:** Anschlagsäule und Bank.
- **Zustände:** keine. Die Kirchentür steht halb offen, innen ist es schwarz.
- **Vorlage:** `quay`. **Bis dahin:** gespiegelter Ausschnitt daraus.

### `strasse` · Fahrt ohne Licht

Kapitel V, Nacht. DESIGN 4.9.

![Lageskizze Fahrt ohne Licht, Blick durch die Frontscheibe](entwurf/skizzen/strasse.png)

- **Motiv:** Blick aus dem Führerhaus auf eine schmale Bergstraße bei Nacht. Links Fels, rechts der Abhang. Die Straße ist nur wenig heller als alles andere und verschwindet nach zwei Kurven.
- **Licht:** nur Sterne. Es ist kurz nach Neumond, die schmale Sichel ist schon untergegangen.
- **Palette:** #0d1226 #1c2745 #35426b #5d6fae #8a8f9e
- **Begehbar:** nichts. Links und rechts liegt je eine große Tippfläche.
- **Überlagerungen:** `strasse-wagen` (Motorhaube und Rahmen der Frontscheibe) · `strasse-karren`, `strasse-steine`, `strasse-schranke` (drei Schattenrisse zu 512 × 512, durchsichtig, nur an einer Kante heller).
- **Vorlage:** `ruin`. **Bis dahin:** Ausschnitt daraus, dunkelblau. Hindernisse als schwarze Formen.

### `tischhof` · Erster Hof, der gedeckte Tisch

Kapitel VII, Mi 2. April. DESIGN 4.4.

![Lageskizze Hof 1: der gedeckte Tisch](entwurf/skizzen/tischhof.png)

- **Motiv:** verlassene Bauernstube am Zavelim. Ein Tisch mit vier Tellern und vier Löffeln, als käme gleich jemand. Kalter Herd, darüber ein glattes, leeres Steinfeld. Links ein kleines Fenster und eine Truhe mit einer Wolldecke. Am leeren Haken neben der Tür hängt kein Schlüssel. Neben der Schwelle steckt ein frischer Holzpflock.
- **Licht:** letzte Dämmerung, blau, durch das Fenster.
- **Palette:** #161b33 #2f3558 #5b4a5e #8a6a55 #c98b57
- **Begehbar:** um den Tisch herum. Umriss (60,530) (80,430) (205,330) (385,252) (560,242) (690,290) (860,380) (920,530). Ausgespart: Tisch (250,372) (470,340) (530,400) (290,440). Eine Figur ist 122 hoch, wenn sie bei y 242 steht, und 264 bei y 530.
- **Verdeckt:** der Tisch verdeckt, wer dahinter steht.
- **Zustände:** `tischhof` · `tischhof-abend` (Haustür offen, tiefe rote Sonne läuft flach über den Boden bis zum Steinfeld) · Überlagerung `tischhof-decke` (die Decke mit Wäscheklammern vor dem Fenster).
- **Vorlage:** `kitchen`. **Bis dahin:** dieselbe Küche gespiegelt und nachtblau.

### `pferdehof` · Zweiter Hof, das Pferd in der Stube

Kapitel VII, Do 3. April, Tag. DESIGN 4.4.

![Lageskizze Hof 2: das Pferd in der Stube](entwurf/skizzen/pferdehof.png)

- **Motiv:** kleine Stube, zum Stall gemacht. Stroh auf dem Steinboden, rechts eine Krippe, links eine Bank. Das Fenster ist mit einem Sack verhängt. In der Mitte die Haustür, im Türsturz ein leeres Steinfeld. Rechts von der Tür bleibt viel Platz, dort steht das Pferd. Neben der Schwelle ein frischer Holzpflock.
- **Licht:** Tageslicht nur durch Ritzen und den Türspalt, scharfe helle Streifen im Staub.
- **Palette:** #1d1a26 #4b3a38 #7c5b45 #b99468 #dfe3ea
- **Begehbar:** der ganze Boden, das Pferd sperrt der Code. Umriss (60,530) (85,420) (215,318) (385,254) (580,248) (740,300) (880,400) (920,530). Eine Figur ist 124 hoch, wenn sie bei y 246 steht, und 266 bei y 530.
- **Verdeckt:** die Krippe.
- **Zustände:** `pferdehof` · `pferdehof-offen` (die Haustür steht offen, draußen blendend heller Kies und ein Hang, sonst nichts geändert. Zu sehen, solange der Korporal in der Tür steht. Schöner mit, geht auch ohne).
- **Vorlage:** `kitchen`. **Bis dahin:** gespiegelter Ausschnitt aus derselben Küche, blasser.

### `grenzhof` · Dritter Hof, der Grenzstein

Kapitel VII, Fr 4. April, Abend. DESIGN 4.4.

![Lageskizze Hof 3: der Grenzstein](entwurf/skizzen/grenzhof.png)

- **Motiv:** Mauerreste ohne Dach an einem Hang. Davor ein alter, schulterhoher Stein mit einer Mulde für eine Hand und einem leeren Feld darüber. Rechts führt ein Weg hinunter, dahinter der Rand eines tiefen Kraters. Neben dem Türloch ein frischer Holzpflock.
- **Licht:** letztes Rot am Horizont, darüber schon Blau, der halbe Mond hinter dem Betrachter.
- **Palette:** #1b2140 #44406b #7d5a78 #c57f6b #e79a74
- **Begehbar:** der Platz um den Stein. Umriss (40,530) (70,420) (190,325) (350,262) (620,250) (790,300) (900,400) (930,530). Ausgespart: Stein (440,352) (545,346) (560,384) (446,392). Eine Figur ist 112 hoch, wenn sie bei y 240 steht, und 262 bei y 530.
- **Verdeckt:** der Stein.
- **Zustände:** Überlagerung `grenzhof-schein` (Staubwolke und ein matter Lichtschein am Horizont, x 620 bis 920, y 60 bis 150).
- **Vorlage:** `ruin`. **Bis dahin:** gespiegelter Ausschnitt aus `ruin`, violett. Die alte Säule steht dort, wo der Grenzstein hinkommt.

### `keller` · Die Backstube unter dem Hühnerstall

Zwischenspiel und Kapitel VIII. DESIGN 4.5 und 4.6. Hier warten die sechs, und hier endet Jakovs Weg durch die Höfe.

![Lageskizze Backstube unter dem Hühnerstall](entwurf/skizzen/keller.png)

- **Motiv:** niedriger Raum, halb gemauert, halb Fels. Links ein riesiger alter Backofen, daneben ein Spalt, durch den gerade eine schmale Frau passt. In der Mitte der verschüttete Eingang, Schutt bis unter die Decke. Rechts eine Steintür mit einer Mulde für eine Hand, an ihrem Rand eine Ritze. Zwei Koffer, gefaltete Decken, eine Kiste mit einem Kerzenstummel.
- **Licht:** die eine Kerze auf der Kiste, sonst nichts. Fast dunkel wird das Bild im Spiel durch den Code.
- **Palette:** #120d12 #33221f #6a3b26 #b5622c #f0a650
- **Begehbar:** der Boden zwischen Ofen, Schutt und Tür. Umriss (80,530) (120,452) (395,410) (425,300) (640,288) (760,400) (900,440) (930,530). Eine Figur ist 140 hoch, wenn sie bei y 286 steht, und 262 bei y 530.
- **Verdeckt:** Koffer und Decken vorn.
- **Zustände:** `keller` · `keller-offen` (die Steintür steht offen, kaltes Abendlicht fällt bis zum Ofen).
- **Vorlage:** `kitchen`. **Bis dahin:** Ausschnitt daraus, rotbraun.

### `vorhof` · Gavans Vorhof

Kapitel VIII, Sa 5. April. DESIGN 4.6. Für alle Höfe gilt: vor sehr langer Zeit aus dem Fels gehauen, leer, staubig, genau gearbeitet. Kein Gold, keine Fallen, keine Knochen.

![Lageskizze Gavans Vorhof](entwurf/skizzen/vorhof.png)

- **Motiv:** hoher Raum im Fels, die Decke verliert sich im Dunkeln. Links die Felstür, durch die man gekommen ist, daneben ein schmaler senkrechter Lichtschlitz. An der Rückwand ein leeres Steinfeld, rechts eine zweite Steintür mit Mulde, dazwischen ein kniehoher, oben glatt geklopfter Stein.
- **Licht:** Abendlicht durch den Schlitz, ein dünner Streifen quer über den Boden.
- **Palette:** #191c2e #3b3a52 #6a6475 #a08a80 #e0a878
- **Begehbar:** der ganze Boden. Umriss (60,530) (110,390) (255,295) (420,252) (600,252) (760,312) (885,425) (930,530). Eine Figur ist 120 hoch, wenn sie bei y 250 steht, und 262 bei y 530.
- **Verdeckt:** der Klopfstein.
- **Zustände:** keine. Rieselnden Staub macht der Code.
- **Vorlage:** `lake`. **Bis dahin:** gespiegelter Ausschnitt daraus, kühl.

### `sommerhof` · Gavans Sommerhof

DESIGN 4.6.

![Lageskizze Gavans Sommerhof](entwurf/skizzen/sommerhof.png)

- **Motiv:** weiter, trockener Raum aus gelbem Kalkstein. In der Mitte ein langer Steintisch, in seiner Platte sieben tellergroße Mulden. Links der Durchgang zurück, rechts der Durchgang weiter, an der Rückwand ein leeres Steinfeld und hoch oben ein Lichtschlitz.
- **Licht:** warm und gleichmäßig, als hätte der Stein die Sonne behalten. Den Lichtstreifen, der auf die siebte Mulde fällt, macht der Code.
- **Palette:** #2a211f #6e4a33 #a9763f #d9a55a #f3d49a
- **Begehbar:** um den Tisch herum. Umriss (60,530) (100,400) (240,300) (400,250) (600,250) (770,304) (890,415) (930,530). Ausgespart: Steintisch (350,382) (420,340) (590,340) (660,382) (590,424) (420,424). Eine Figur ist 118 hoch, wenn sie bei y 246 steht, und 262 bei y 530.
- **Verdeckt:** der Tisch.
- **Zustände:** keine.
- **Vorlage:** `lab`. **Bis dahin:** gespiegelter Ausschnitt daraus.

### `winterhof` · Gavans Winterhof

DESIGN 4.6.

![Lageskizze Gavans Winterhof](entwurf/skizzen/winterhof.png)

- **Motiv:** kalter Raum aus blaugrauem Fels, an den Wänden Kalkspuren von altem Wasser. Eine tiefe Rinne läuft von der Rückwand nach vorn durch den Boden, eine Steinplatte führt hinüber. Links ein schwerer Schieber aus Holz und Eisen, rechts hinter einem Gitter das Rad des zweiten Schiebers draußen im Tageslicht. An der Rückwand ein leeres Steinfeld.
- **Licht:** kühl, durch das Gitter von rechts.
- **Palette:** #0f1a2b #23415a #3f6f86 #8aa9b4 #d7dfe0
- **Begehbar:** beide Seiten der Rinne und die Platte. Umriss (60,530) (100,410) (240,310) (400,256) (590,252) (770,308) (890,420) (930,530). Ausgespart: Rinne hinten (520,256) (560,256) (540,390) (471,390); Rinne vorn (455,434) (534,434) (520,528) (420,528). Eine Figur ist 120 hoch, wenn sie bei y 250 steht, und 262 bei y 530.
- **Verdeckt:** der Schieber links.
- **Zustände:** `winterhof` (Rinne trocken) · Überlagerung `winterhof-wasser` (Wasser in der Rinne, bis knapp unter die Platte). Die beiden niedrigeren Wasserstände macht der Code daraus.
- **Vorlage:** `lake`. **Bis dahin:** gespiegelter Ausschnitt aus `court`, blau.

### `schacht` · Der Korb am Seil

Kapitel VIII, die drei Fahrten. DESIGN 4.7 und 4.9.

![Lageskizze Der Korb am Seil](entwurf/skizzen/schacht.png)

- **Motiv:** die Felswand des Roten Sees von der Seite, sehr hoch. Oben klein die Ruine mit der Winde, unten der Sims mit der Felstür, darunter dunkles Wasser. In der Mitte freie Luft für Seil und Korb.
- **Licht:** nach Sonnenuntergang, wie `lake`, oben noch rosa, unten blau.
- **Palette:** #1d2a4f #2b2848 #543c5b #c57f6b #e79a74
- **Begehbar:** nichts.
- **Zustände:** keine.
- **Dazu `korb`:** geflochtener Förderkorb für zwei Personen, leer, an drei Ketten, die oben in einem Ring zusammenlaufen. 1024 × 1024, durchsichtig, der Ring mittig am oberen Rand, der Boden unten bündig. Dasselbe Bild steht auf dem Sims (rund 94 Pixel breit bei x 196, y 360), hängt am Seil und erscheint im Fenster mit der Waage. Seil und Waage zeichnet der Code.
- **Vorlage:** `lake`. **Bis dahin:** Ausschnitt daraus, der Korb als Umriss.

### `ruin-motor` · Veits Motorwinde

Überlagerung für `ruin`, zu sehen, solange Veit da ist, und bis zum Schluss, falls Jakov das Buch gegen den Motor tauscht. Den Motor lässt sich Jakov vorführen, damit Ester an die Säule kommt. **Bis dahin:** beschriftetes Feld an derselben Stelle.

- **Motiv:** Benzinmotor auf einem flachen Karren, mit einem Riemen an der alten Winde, daneben ein Kanister und ein langer Hebel.
- **Lage:** links neben der Winde, x 650 bis 740, y 225 bis 300. **Licht:** wie `ruin`.

## Phase 5: Figuren

Vorlage für alle: `townSprites` und `npcs`, für die Köpfe `cast`. **Bis dahin:** beschriftete Schattenrisse und dunkle Kacheln mit Namen.

| Datei | Wer | Aussehen | Felder |
| --- | --- | --- | --- |
| `figur-sead`, `kopf-sead` | Sead Hadžić, 16, Ibros Sohn | Mütze wie sein Vater, nur zu groß. Blaue Arbeitsjacke, Ärmel umgeschlagen. Das Öl auf Wangen und Händen hat er sich selbst hingeschmiert. | sitzt auf der Mauer · spricht, noch immer im Sitzen |
| `figur-bote`, `kopf-bote` | Der Bote, Mitte dreißig | Auffallend schöner heller Hut, gebügelte Hose, leichter Mantel. Ein höfliches Gesicht, das man sofort vergisst. | steht mit gefalteter Zeitung · spricht · sitzt |
| `figur-vuksmann`, `kopf-vuksmann` | Vuks Mann, Mitte vierzig | Brauner Anzug, an den Ellbogen blank. Man sieht ihn erst beim zweiten Mal. | sitzt und liest Zeitung · sitzt, die Zeitung gesenkt |
| `figur-junge`, `kopf-junge` | Der Junge vom zweiten Hof, zehn | Weste vom Vater, bis an die Knie. Kurz geschorenes Haar, Strohhalme am Ärmel. | hält ein Halfter · spricht |
| `figur-korporal`, `kopf-korporal` | Korporal, um die vierzig | Müde, unrasiert, freundlich. Uniform des jugoslawischen Heeres 1941, Abzeichen nur angedeutet. Gemalt und im Spiel, aber nicht belegt: Farbe und Kragenspiegel sind ungeprüft, und statt der langen Hose in Schnürstiefeln gehören nach dem, was ich finden konnte, eine Kniehose und Wickelgamaschen hin. | steht mit Notizbuch · spricht |
| `kopf-bergleute` | Zwei Bergleute, Mitte vierzig und Anfang dreißig | Beide auf einem Bild, der Jüngere halb hinter dem Älteren. Staubige Jacken, Karbidlampen am Helm, einer hält eine gefaltete Zeitung. | keine Figur nötig, sie stehen oben am Schacht und sind nur zu hören |
| `figur-selma`, `figur-irma` | Die Schwestern Blumau | wie ihre Köpfe, feste Schuhe. Selma mit einer braunen Reisetasche, Irma mit einer größeren, fast schwarzen voller Noten | steht · spricht · sitzt |
| `figur-emil`, `figur-else` | Das Ehepaar Lichtenau | wie ihre Köpfe. Er hält eine Taschenuhr, sie den Schlüssel. | steht · spricht · sitzt |
| `figur-pferd` | Das Pferd im zweiten Hof | Kleines, kräftiges Bergpferd, dunkelbraun, Winterfell, Halfter | unruhig, Kopf hoch · ruhig, ein Tuch über den Augen. Felder hier 640 × 512. |
| `figur-1937` | Ester, vier Jahre jünger | Helle Bluse, Strohhut im Nacken, das Haar kürzer, dieselbe Kamera. Jakov geht mit seiner gewohnten Figur. | steht · fotografiert |

## Gegenstände

Vorlage für alle: `items`, `caseitems` und `props`. **Bis dahin:** der ähnlichste vorhandene Gegenstand.

| Datei | Was | Wofür |
| --- | --- | --- |
| `ding-huelle` | Passhülle aus grauem Stoff, grün genäht, leer | Epilog (Phase 3) |
| `ding-platte` | Glasplatte in schwarzem Papier, leeres Etikett | Pension und Epilog (Phase 3) |
| `ding-gelenkstift` | Kurzer Bronzestift mit rundem Kopf, grün angelaufen | Fehlt ab dem Auftakt (Phase 4) |
| `ding-kopierblatt` | Hauchdünnes, welliges Papier, violette Schrift nur als Striche | Kontor |
| `ding-abreibung` | Blatt mit grauer Bleistiftschraffur | Höfe. Die Form darin setzt der Code. |
| `ding-kerze` | Kerzenstummel auf einer Untertasse | Erster Hof, Keller |
| `ding-feder` | Braune Hühnerfeder | Keller |
| `ding-wehrpass` | Abgegriffenes Militärbuch ohne lesbare Schrift | Zweiter Hof |
| `ding-kohle` | Stück Holzkohle, daumenlang, mit grauer Bruchkante | Erster Hof, Grenzstein |

## Was schon gemalt und noch frei ist

In `items`, `caseitems` und `props` liegen fünfzehn Gegenstände, die das Spiel bisher nicht benutzt: Lupe, Gipsform mit Blüte, Kupfertablett, Kaffeetasse, Bleilettern, Taschenuhr, Wachsklumpen, Wachsblüte, rote Schnur, Bleistift, Papier mit Tintenfleck, Kupferkessel, Kreide, Wäscheklammer und Gürtel.

Fünf davon sind schon verplant: die Kaffeetasse für das Kontor, der Bleistift für Veit, die Kreide für Esters Zeichen in Split, die Wäscheklammer für den ersten Hof und die Taschenuhr für Emil.

Ohne neues Bild kommen aus: der Bücherstapel mit der Haggada (Archiv), Schlüsselbrett, Wäschetruhe und Spiegel (Pension), die Flucht aus dem Fuhrhof und der Sims am See.
