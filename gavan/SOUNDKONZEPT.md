# Soundkonzept: alle neuen Klänge für „Gavans letzter Gast“

Dieses Dokument ersetzt die alte Tonregie vollständig. Es nennt jeden Klang, den das Spiel braucht, mit Dateiname, Beschreibung, Länge, Varianten, Priorität und Quelle. Danach lässt sich aufnehmen, erzeugen oder beauftragen. Um Musik geht es hier nicht. Nur dort, wo Klang und Musik dieselben Töne teilen, steht sie dabei.

Grundlage ist der Code: Jede Stelle, an der das Spiel heute einen Klang auslöst, und jeder der 44 Raumklänge ist erfasst. [Anhang B](#anhang-b-alt-nach-neu) ordnet jedem alten Klang seinen Nachfolger zu.

**Inhalt:** [Klangidee](#1-klangidee) · [Was zuerst weg muss](#2-was-zuerst-weg-muss) · [Lesehilfe](#3-lesehilfe) · Listen: [Bewegung](#kategorie-1--spielercharakter-und-bewegung), [Inventar](#kategorie-2--inventar-und-objekte), [Dialoge](#kategorie-3--dialoge-und-figuren), [Umgebung](#kategorie-4--umgebung-und-ambiente), [UI](#kategorie-5--ui-und-system), [Highlights](#kategorie-6--events-und-highlights) · [Stinger](#4-stinger-und-übergänge) · [Technik](#5-technik) · [Erster Release](#6-empfehlung-für-den-ersten-release) · [Anhang A: Prompts](#anhang-a-prompts-und-regie) · [Anhang B: alt nach neu](#anhang-b-alt-nach-neu)

## 1. Klangidee

**Nah, trocken, 1941.** Man hört Hände, keine Effekte. Papier, Bronze, Brotkruste, Hanf und Kalkstein liegen so dicht am Ohr, als hätte man sie selbst in der Hand. Der Raum dahinter bleibt leise.

1. **Das Klopfen gehört dem Spiel.** Mit ihm beginnt die Sage und mit ihm beginnt das Intro. An einer Holztür heißt es: Jemand steht draußen. Im Fels heißt es: Jemand lebt noch. Nichts anderes im Spiel darf so klingen.
2. **Zwei Pfiffe sind David.** „Zwei Pfiffe heißen: Hier bin ich. Dreimal klopfen heißt: Und wo bist du?“ Das Musikthema beginnt mit denselben zwei Pfiffen: a–d, dann a–e. Im Spiel klingen sie heute anders, zweimal derselbe Ton, und der liegt zu tief für ein a. Außerdem klingt eine Blechpfeife, obwohl David sagt: „Meine Pfeife ist in Sarajevo. Zwei Finger habe ich noch.“ Neu pfeift er auf zwei Fingern und trifft die Töne des Themas zwei Oktaven höher (a³ 1760 Hz, d⁴ 2349 Hz, e⁴ 2637 Hz).
3. **Was der Text hört, hört auch der Spieler.** „Hinter mir schnaubt der Schrank“: Heute raschelt dazu Stoff. Solche Sätze bekommen ihren Klang.
4. **Stille ist ein Klang.** Wenn das Radio am 6. April abbricht, rauscht es nicht einmal. Das rote Buch fällt in den See, und man hört nichts. Diese Stellen bleiben leer, auch wenn es beim Mischen juckt.
5. **Humor steckt im Zeitpunkt.** Achtzig Klappstühle schlagen hoch, und einer kommt zu spät. Kein Klang ist selbst ein Witz.
6. **Leid ist keine Kulisse.** Keine Schreie, kein Weinen, kein Keuchen, keine Sirenen, keine Bomben. Die Gefahr hört man als Schritte auf Kies und als Stift auf Papier.
7. **Kein Gerät klingt moderner als 1941.** Keine elektronischen Töne in der Bedienung, keine Gummireifen auf Asphalt, kein Verkehrsrauschen. Auch die Natur hält sich ans Datum: Die Handlung liegt Ende März und Anfang April, da zirpt im Gebirge kaum etwas. Heute liegen trotzdem Insekten unter sieben Räumen im Frühjahr 1941. Neu zirpt es nur im Juli 1937. So hört man, welcher Sommer fehlt.
8. **Esters Schritte.** Wenn sie mitgeht, hört man sie eine halbe Sekunde hinter Jakov. Fährt sie allein voraus, fehlen sie. Dafür braucht es kein Wort.

## 2. Was zuerst weg muss

Gezählt habe ich in zwei vollständigen automatischen Durchläufen (Reise 1 und 2 der Tests). Die Zahlen sind der Mittelwert pro Durchlauf. Der Testspieler geht schneller als ein Mensch, die Größenordnung stimmt aber. Angehört habe ich nichts, das kann ich nicht. Was unten zum Klang steht, ist gemessen oder steht so im Code.

| Rang | Alter Klang | Warum dringend | Neu |
| --- | --- | --- | --- |
| 1 | **Schritte** | Rund 550 Mal pro Durchlauf, häufiger als alles andere. Auf Stein liegt nur 1 % der Energie über 6 kHz, der Schwerpunkt bei 650 Hz. Das ist dumpf: Sohle und Sandkorn fehlen. | `schritt-…` |
| 2 | **Gespräch auf und zu** | Je rund 200 Mal. Jede Gesprächsrunde raschelt am Anfang und am Ende. | Entfällt. Später nur noch beim ersten Blickkontakt. |
| 3 | **Kamera** | Der wichtigste Klick der Geschichte ist falsch belegt. Wenn Jakov Ester für ihren Pass fotografiert, klappt ein hölzerner Fensterladen. Dasselbe passiert an der Balgenkamera, 1937 am See und in Mostar. Im Code heißt beides „shutter“. | `kamera` |
| 4 | **Stimmen aus Sinustönen** | Die zwei Schwestern, die Radioansage, der Sprecher hinter dem Fenster und der Gesang auf der Brücke sind gerechnet. Bei Stimmen ist das Ohr am strengsten. | `blumau-ton`, `radio-bricht-ab`, `b-radio-stimme`, `b-menge-singt` |
| 5 | **Türen** | Rund 38 Mal. Auch zwischen zwei Plätzen im Freien fällt eine Holztür ins Schloss, zum Beispiel an der Riva und auf dem Weg zur Alten Brücke. | `tuer-auf`, `tuer-zu`, `weg-frei` |
| 6 | **Raumklänge** | 23 Schleifen aus gefiltertem Rauschen, zwischen 5,8 und 19 Sekunden lang, alle mono. Bei so kurzen Schleifen fällt die Wiederholung leicht auf. Auch die Gespräche im Kaffeehaus sind nur Rauschen. | `b-…` |
| 7 | **Klopfen und Pfiffe** | Die beiden Leitmotive sollten die besten Klänge im Spiel sein. Der Pfiff passt weder zur Musik noch zum Text. | `klopfen-…`, `david-pfiff` |
| 8 | **Papier, Metall, Aufheben** | Zusammen etwa 100 Mal. Der Metallklang hat unter 1 % seiner Energie über 6 kHz. Genau dort säße der Glanz. | `aufheben`, `papier-…`, `bronze`, `eisen` |
| 9 | **Brot** | Rund 10 Mal, und jedes Mal geht es um etwas. | `brot-bricht` |
| 10 | **Motoren und Züge** | Motor, Laster und Zug sind aus Rauschen und Schlägen gerechnet. Im Führerhaus läuft statt eines Motors eine verlangsamte Eisenbahnschleife. | `motor-an`, `b-fuehrerhaus`, `zug-vorbei` |

### Falsch belegte Stellen

Diese Fehler sind unabhängig von der Klangqualität. Sie gehören beim Umbau mit berichtigt.

| Stelle | Heute zu hören | Richtig |
| --- | --- | --- |
| Esters Passbild, die Balgenkamera im Atelier, Aufnahme 1937, Esters Spiegeltrick in Mostar (`split.js:177`, `basar.js:284`, `grabung.js:45`, `mostar.js:129`) | Fensterladen | `kamera` |
| Das Pferd verrät sich (`hoefe.js:185`) | Stoffrascheln | `pferd-schnaubt` |
| Mokkakännchen und Brief über Dampf (`basar.js:65`, `basar.js:213`) | Ventil einer Lokomotive | `dampf-leim` |
| Kerze anzünden (`hoefe.js:123`, `keller.js:77`, `keller.js:100`) | Scheit, das im Ofen nachbricht | `kerze-an` |
| Falsch geklopft im Vorhof, falsche Mulde am Steintisch, falscher Zug im Winterhof | Ofenrost aus Eisen | `putz-rieselt`, `stein-schieber`, `wasser-steigt` |
| Windbö am Korb (`eile.js:68`) | Atemzug eines Menschen | `windboe` |
| Lenken ohne Licht (`eile.js:94`) | kleiner Drehknopf | `lenken` |
| Diensttelefon der Hauptpost (`nacht.js:206`) | Glocke am Schalter | `telefon-kurbel` |
| Jede Reisekarte und der Beginn von Kapitel IV (`reise.js:113`, `menue.js:43`) | Regen und drohendes Wetter | Stille, dann der Klang der Ankunft |
| Vier alte Klänge sind gebaut, werden aber nie abgespielt (`success`, `hammer`, `type`, `radio`) | nichts | entfallen |

## 3. Lesehilfe

- **Datei:** Name ohne Nummer und Endung. Varianten heißen `schritt-stein-1`, `schritt-stein-2` und so weiter. `b-` ist ein Raumbett, das in Schleife läuft. `e-` ist ein Einwurf, der ab und zu dazukommt.
- **Länge:** Dauer einer Variante mal Zahl der Varianten.
- **Priorität:** **Must** heißt: ohne diesen Klang kein Release. **Should** macht das Spiel rund. Bis dahin hilft ein verwandter Klang aus, der dann in der Beschreibung steht, oder die Stelle bleibt still. **Nice** ist Schmuck.
- **Quelle:** *Hand* kann man mit einem guten Telefon in einem stillen Zimmer selbst aufnehmen. *Archiv* kommt aus einem Generator oder Klangarchiv. *Mensch* braucht eine echte Stimme oder ein echtes Instrument und wird nicht erzeugt.

## Kategorie 1 · Spielercharakter und Bewegung

### 1.1 Schritte

Jakov trägt Halbschuhe mit Ledersohle. Er geht, er marschiert nicht. Acht Varianten je Boden, abwechselnd links und rechts, nie zweimal dieselbe. Schnelles Gehen braucht keine eigenen Aufnahmen: gleiche Dateien, dichtere Folge.

| Datei | Was man hört | Länge | Priorität | Quelle |
| --- | --- | --- | --- | --- |
| `schritt-stein` | Ledersohle auf trockenem Steinboden. Kurzer Absatz, weiches Abrollen, darunter ein Sandkorn. Ruhig, kein Klacken. | 0,3 s × 8 | Must | Hand |
| `schritt-holz` | Alte Dielen, hohl und warm. Jede vierte gibt leise nach. | 0,3 s × 8 | Must | Hand |
| `schritt-kies` | Trockener Kalkschotter. Steine drücken sich zusammen, einer rutscht nach. | 0,4 s × 8 | Must | Hand |
| `schritt-fels` | Rauer Karst. Die Sohle sucht Halt, manchmal springt ein Steinchen weg. Vorsichtig. | 0,4 s × 8 | Must | Hand |
| `schritt-nass` | Nasses Pflaster. Ein feuchter Film unter der Sohle, kein Platschen. Bis dahin: `schritt-stein`. | 0,3 s × 8 | Should | Hand |
| `schritt-gras` | Nasses, kurzes Gras im Museumsgarten, fast lautlos. Bis dahin: `schritt-kies`, sehr leise. | 0,3 s × 6 | Should | Hand |
| `schritt-teppich` | Dünner Läufer auf Holz, nur der Absatz kommt durch. Bis dahin: `schritt-holz`, leiser. | 0,3 s × 6 | Should | Hand |
| `schritt-stroh` | Trockenes Stroh auf Stallboden. Heute klingt der Stall wie ein Wohnzimmer. | 0,4 s × 6 | Should | Hand |
| `schritt-erde` | Festgetretene, staubige Erde an der Grabung 1937. | 0,3 s × 6 | Should | Hand |
| `schritt-ester` | Leichterer Absatz, kürzerer Schritt, auf hartem Boden. Immer etwas hinter Jakov, nie im Gleichschritt. | 0,3 s × 8 | Should | Hand |
| `schritt-ester-weich` | Dasselbe auf Kies und Fels. | 0,3 s × 8 | Should | Hand |
| `schritte-fremd` | Jemand kommt über Kies auf das Haus zu, allein und nicht in Eile. Sieben schwere Schritte, dann bleibt er stehen. Die Bedrohung liegt im Tempo. | 4,5 s × 1 | Must | Hand |
| `schritte-oben` | Derselbe Gang durch eine Steindecke: nur dumpfe Tritte. Eine Pause. Dann geht er weiter. Bis dahin: `schritte-fremd`, stark gedämpft. | 4,0 s × 2 | Should | Hand |

### 1.2 Hand und Körper

| Datei | Was man hört | Länge | Priorität | Quelle |
| --- | --- | --- | --- | --- |
| `aufheben` | Ein kleiner Gegenstand löst sich von Holz oder Stein, die Hand schließt sich darum. Kurz und freundlich. | 0,4 s × 5 | Must | Hand |
| `ablegen` | Derselbe Gegenstand kommt zurück. Ein weicher Kontakt, dann Ruhe. | 0,4 s × 4 | Must | Hand |
| `stoff` | Wollmantel beim Hocken, Drehen und Umziehen. Dicht und stumpf, kein Knistern. | 0,5 s × 5 | Must | Hand |
| `greifen` | Ein Ärmel streift, Finger tasten über Stein. Sehr leise. | 0,4 s × 4 | Should | Hand |
| `ducken` | Zwei Menschen ducken sich hinter eine Kiste und halten still. | 0,7 s × 3 | Should | Hand |
| `atem-heben` | Jakov hebt etwas Schweres: ein Atemstoß durch die Nase. Kein Stöhnen. | 0,5 s × 5 | Should | Mensch |
| `atem-ester` | Ester strengt sich an: kurzes Einatmen, leises Ausatmen. Konzentriert. | 0,5 s × 4 | Nice | Mensch |
| `atem-anhalten` | Jemand atmet ein und hält die Luft an. Für den Korporal an der Tür und die Laterne im Hof. | 0,8 s × 2 | Nice | Mensch |

### 1.3 Türen, Hebel, Klettern

| Datei | Was man hört | Länge | Priorität | Quelle |
| --- | --- | --- | --- | --- |
| `tuer-auf` | Zimmertür: Klinke, Falle, ein kurzer Ton aus dem Scharnier. Gepflegt, nicht gruselig. | 0,7 s × 3 | Must | Hand |
| `tuer-zu` | Dieselbe Tür fällt weich ins Schloss. | 0,5 s × 3 | Must | Hand |
| `weg-frei` | Übergang im Freien, ohne Tür: drei Schritte, die sich entfernen, und ein Luftzug. Bis dahin: drei Schritte des Raums. | 0,9 s × 3 | Should | Hand |
| `hebel` | Schweres Eisen mit etwas Spiel. Erst passiert nichts, dann schlägt es an. | 0,7 s × 3 | Must | Archiv |
| `rad-drehen` | Großes Rad am Brunnen und im Winterhof. Kalk bröckelt, das Lager mahlt, es läuft widerwillig an. Bis dahin: `hebel`. | 1,2 s × 3 | Should | Archiv |
| `seil-spannt` | Hanfseil unter Last. Fasern knarzen, der Knoten zieht sich fest. Man hält mit. | 1,0 s × 4 | Must | Hand |
| `steine-loesen` | Zwei Kalkbrocken rutschen weg, Geröll rieselt nach. Kleinformat. | 0,9 s × 4 | Must | Hand |
| `tuer-saal` | Hohe Doppeltür des Vortragssaals. Dahinter wird der Raum groß. | 1,4 s × 2 | Should | Archiv |
| `tuer-haus` | Katas Küchentür: Bretter, eiserner Riegel, unten schleift sie ein wenig. | 1,0 s × 2 | Should | Archiv |
| `tuer-zug` | Abteiltür und Trittbrett der Schmalspurbahn. | 1,2 s × 2 | Should | Archiv |
| `klettern` | Hände am Fels, Stoff über Stein. Ein Steinchen fällt, und man hört lange nichts. Dann kommt es doch unten an. | 1,8 s × 3 | Should | Archiv |

## Kategorie 2 · Inventar und Objekte

### 2.1 Tasche und Auswahl

Heute klingt jedes Aufheben doppelt, manchmal dreifach: erst der Gegenstand, kurz danach eine Bestätigung. Neu gilt: Der Gegenstand klingt voll, das Einstecken kaum hörbar dahinter, mehr nicht.

| Datei | Was man hört | Länge | Priorität | Quelle |
| --- | --- | --- | --- | --- |
| `tasche-auf` | Alte Ledertasche: eine Schnalle, dann die schwere Klappe. | 0,5 s × 3 | Must | Hand |
| `tasche-zu` | Die Klappe fällt zurück, der Dorn tippt ans Leder. | 0,4 s × 3 | Must | Hand |
| `wahl` | Ein Gegenstand wird in der Tasche angehoben. Fingerspitze und Leder, sehr kurz. | 0,15 s × 4 | Must | Hand |
| `eingesteckt` | Etwas verschwindet zwischen Stoff und Leder. Leise Bestätigung, kein Signal. | 0,3 s × 4 | Must | Hand |
| `zusammenlegen` | Zwei Dinge berühren sich. Es klingt wie eine Frage. Bis dahin: `ablegen`. | 0,4 s × 3 | Should | Hand |
| `fuegt` | Die Antwort: Es passt. Ein kleiner trockener Klick, danach kurz nichts. | 0,5 s × 3 | Must | Hand |
| `passt-nicht` | Zwei Dinge schaben aneinander vorbei und lassen es bleiben. Ein Achselzucken, keine Strafe. | 0,4 s × 4 | Must | Hand |
| `abgegeben` | Etwas verlässt die Hand, jemand nimmt es. | 0,3 s × 3 | Should | Hand |

### 2.2 Papier, Glas, Metall, Mechanik

| Datei | Was man hört | Länge | Priorität | Quelle |
| --- | --- | --- | --- | --- |
| `papier-duenn` | Fahrkarte, Bon, Durchschlag: ein einzelnes dünnes Blatt. | 0,4 s × 5 | Must | Hand |
| `papier-fest` | Brief oder Mappe wird entfaltet. Zwei Falze, kräftiges altes Papier. | 0,7 s × 4 | Must | Hand |
| `bleistift` | Drei Striche, kurze Pause, noch einer. Man hört die Mine auf rauem Papier. | 0,8 s × 5 | Must | Hand |
| `stempel` | Ein Holzstempel trifft Papier auf einem Tisch. Amtlich, endgültig. | 0,5 s × 3 | Must | Hand |
| `glasplatte` | Fotoplatte aus Glas, an der Kante angehoben und abgesetzt. Ein feines, vorsichtiges Singen. | 0,5 s × 4 | Must | Hand |
| `bronze` | Die Bronzehand wird angefasst oder abgelegt. Zwei Kilo, dumpf, kein Glockenton. | 0,5 s × 4 | Must | Hand |
| `eisen` | Haken, Stift, Werkzeug, Münze: kleines Metall auf Holz. | 0,4 s × 5 | Must | Hand |
| `kette` | Eiserne Kette läuft durch eine Öse und strafft sich. Bis dahin: `eisen`. | 0,9 s × 3 | Should | Archiv |
| `schluessel` | Ein Schlüssel an seinem Ring, einmal bewegt. Im Keller ist er Elses ganzes Haus. | 0,4 s × 4 | Must | Hand |
| `schloss` | Schlüssel hinein, Drehung, der Riegel springt. Drei deutliche Stufen. | 0,8 s × 4 | Must | Hand |
| `klemmt` | Ein Griff hat Spiel, gibt aber nicht nach. Zweimal probiert. | 0,4 s × 4 | Must | Hand |
| `rastet-ein` | Ein Stift gleitet in seine Bohrung und sitzt. Befriedigend klein. | 0,4 s × 4 | Must | Hand |
| `schublade` | Karteischublade auf Holzleisten, hinten kippen die Karten nach. | 0,9 s × 3 | Must | Hand |
| `rahmen-schieben` | Ein Holzrahmen läuft in seiner Führung und schlägt leise an. Bis dahin: `schublade`. | 0,6 s × 3 | Should | Hand |
| `schalter` | Kippschalter aus Bakelit. Trocken, mit etwas Gewicht. Bis dahin: `rastet-ein`. | 0,15 s × 3 | Should | Hand |
| `waage` | Ein Gewicht wird verschoben, der Balken der Waage pendelt aus. Bis dahin: `eisen`. | 0,8 s × 3 | Should | Archiv |
| `zeitung` | Große Zeitung wird aufgeschlagen oder zu laut umgeblättert. Sie verrät den Mann dahinter. | 0,9 s × 4 | Should | Hand |
| `umschlag` | Die Klappe eines dicken Kuverts. Der Leim wehrt sich. | 0,7 s × 3 | Should | Hand |
| `reissen` | Papier reißt entlang einer Kante. Langsam, mit Absicht. | 0,7 s × 3 | Should | Hand |
| `kohle-reiben` | Holzkohle fährt flach über Papier auf Stein. Aus dem Reiben wird allmählich ein Muster. | 2,0 s × 2 | Should | Hand |
| `muenze` | Eine Münze wird auf Holz gelegt und kippt auf die Seite. | 0,6 s × 3 | Should | Hand |
| `glasplatten-paar` | Zwei Platten liegen aufeinander, dazwischen ein halber Millimeter Luft. | 0,4 s × 2 | Should | Hand |
| `drehknopf` | Kleiner gerändelter Knopf mit feinem Widerstand. | 0,2 s × 4 | Should | Hand |
| `laken` | Ein nasses Laken schlägt über die Leine und hängt dann schwer. | 1,2 s × 2 | Should | Hand |
| `decke` | Eine Wolldecke kommt vors Fenster. Der Raum wird hörbar kleiner. | 1,0 s × 2 | Should | Hand |
| `klammer` | Hölzerne Wäscheklammer. | 0,2 s × 3 | Nice | Hand |

### 2.3 Brot, Feuer, Wasser, Chemie

| Datei | Was man hört | Länge | Priorität | Quelle |
| --- | --- | --- | --- | --- |
| `brot-bricht` | Die Kruste gibt nach, das Innere reißt weich, Krümel fallen. Der wärmste Klang im Spiel. | 0,9 s × 4 | Must | Hand |
| `kerze-an` | Ein Docht fängt Feuer. Fast nichts, aber danach ist es nicht mehr dunkel. | 0,6 s × 2 | Must | Hand |
| `kerze-aus` | Ein Hauch, der Docht glimmt nach. Bis dahin: Stille. | 0,5 s × 2 | Should | Hand |
| `dampf-leim` | Mokka siedet im Kännchen. Dampf steht unter Papier, der Leim löst sich mit einem winzigen Ablösegeräusch. | 1,6 s × 2 | Must | Hand |
| `entwickler` | Eine Glasplatte gleitet in die Schale, die Flüssigkeit schwappt zäh hin und zurück. Dunkelkammer, Geduld. | 1,6 s × 2 | Must | Hand |
| `tasse` | Dünne Tasse zurück auf die Untertasse. Höflich. | 0,5 s × 4 | Must | Hand |
| `zwieback-bricht` | Trockener, heller Bruch an einer Kerbe. Im Spiel sechsmal hintereinander, durch eine Tür. | 0,3 s × 6 | Should | Hand |
| `streichholz` | Anreißen, aufflammen, ruhig werden. | 0,9 s × 3 | Should | Hand |
| `kaffee-einschenken` | Dünner Strahl aus dem Kännchen, der Ton steigt mit dem Pegel. | 1,5 s × 2 | Should | Hand |
| `brot-kauen` | Jakov beißt im dunklen Keller in sein Stück. „Man hört es im ganzen Raum.“ Genau so laut muss es sein. | 1,2 s × 1 | Nice | Hand |

### 2.4 Die Bronzehand

Sie ist das Werkzeug des ganzen Spiels und verdient einen eigenen Satz Klänge, aufgenommen an einem einzigen schweren Gegenstand.

| Datei | Was man hört | Länge | Priorität | Quelle |
| --- | --- | --- | --- | --- |
| `hand-finger` | Ein Bronzegelenk beugt oder streckt sich: geölte Reibung, kleiner Anschlag. Fünf Varianten für fünf Finger, vom Daumen zum kleinen Finger etwas heller. | 0,3 s × 5 | Must | Hand |
| `hand-gelenk` | Das Handgelenk dreht in die nächste Stellung und rastet. Bis dahin: `hand-finger`. | 0,4 s × 3 | Should | Hand |
| `hand-einlegen` | Bronze sinkt in eine Mulde im Stein. Schwer, genau passend. | 0,7 s × 2 | Must | Hand |
| `hand-sperrt` | Sie liegt drin, aber es knirscht Sand. Noch nicht. | 0,5 s × 3 | Should | Hand |

## Kategorie 3 · Dialoge und Figuren

### 3.1 Bedienung im Gespräch

Das Öffnen und Schließen einer Gesprächsrunde bleibt im ersten Release **stumm**. Der Raum tritt zurück, das genügt als Zeichen. Der Blickkontakt kommt später und nur einmal je Person und Raum.

| Datei | Was man hört | Länge | Priorität | Quelle |
| --- | --- | --- | --- | --- |
| `antwort` | Fingerspitze auf Karton. Die gewählte Antwort liegt auf dem Tisch. | 0,1 s × 4 | Must | Hand |
| `blickkontakt` | Jemand wendet sich dir zu: etwas Stoff, ein Gewicht, das sich verlagert. | 0,3 s × 4 | Should | Hand |
| `gespraech-traegt` | Ein Überzeugungsrätsel geht voran: Ein Stuhl rückt ein Stück näher. | 0,6 s × 3 | Should | Hand |
| `gespraech-kippt` | Falscher Satz: Eine Tasse wird einen Hauch zu hart abgestellt. | 0,5 s × 3 | Should | Hand |
| `antwort-zeigen` | Papierkante, wenn die Maus auf einer Antwort liegt. Nur am Rechner, nur wenn die Mausklänge an sind. | 0,05 s × 3 | Nice | Hand |

### 3.2 Woran man Figuren erkennt

| Datei | Was man hört | Länge | Priorität | Quelle |
| --- | --- | --- | --- | --- |
| `veit-bleistifte` | Zwei Bleistifte werden nebeneinandergelegt, erst der eine, dann der andere. Genau, höflich, unangenehm. Am Telefon, im Zug, durch die Kellerdecke: Wer das hört, weiß, wer da ist. | 0,9 s × 3 | Must | Hand |
| `kamera` | Esters Kamera: trockener Zentralverschluss, dann der Transport. Der Klick ist wichtiger als der Motorlärm in jedem Kapitel. | 0,8 s × 4 | Must | Hand |
| `david-pfiff` | Zwei Pfiffe auf zwei Fingern, jeder mit zwei Tönen: a³–d⁴, Pause, a³–e⁴. Etwas Luft, nicht ganz sauber. Durch Stein klingt er über einen Filter im Spiel. | 1,8 s × 2 | Must | Mensch |
| `blumau-ton` | Selma und Irma summen denselben Ton, um ein Haar verstimmt. Sie hören auf, wenn beide Luft brauchen. Geübte Chorstimmen, ruhig und warm. | 4,0 s × 2 | Must | Mensch |
| `emil-uhr` | Der Deckel einer Taschenuhr springt auf, sie läuft, der Deckel geht zu. | 2,3 s × 2 | Must | Hand |
| `abendlied` | Im Keller, nach dem Brot: Selma fängt an, Irma nimmt die zweite Stimme, Emil summt mit. Eine Strophe ohne Worte. Eigene Melodie, nichts Bekanntes. | 14 s × 1 | Should | Mensch |
| `ester-lacht` | Ein einziges kurzes Lachen, von sich selbst überrascht. Man hört es einmal im ganzen Spiel. | 0,8 s × 1 | Nice | Mensch |
| `laut-figur` | Kurze Laute ohne Wort für Kata, Vuk, Niko, Veit, Dora, Ibro: ein Hm, ein Schnauben, ein Ausatmen. Drei je Figur, sparsam. | 0,5 s × 18 | Nice | Mensch |

### 3.3 Telefon und Radio

| Datei | Was man hört | Länge | Priorität | Quelle |
| --- | --- | --- | --- | --- |
| `telefon-kurbel` | Kurbel am Wandapparat, der Wecker schlägt schwach mit an. | 1,4 s × 2 | Must | Archiv |
| `telefon-klingelt` | Zwei Glockenschalen, zwei lange Zeichen. Zu laut für die Küche. | 2,4 s × 2 | Must | Archiv |
| `telefon-auflegen` | Der Hörer fällt in die Gabel, im Kasten klingt die Glocke nach. | 0,6 s × 3 | Must | Archiv |
| `radio-bricht-ab` | Ein Sprecher holt aus. Mitten in der ersten Silbe ist Schluss. Danach ist es völlig still, auch im Lautsprecher. | 1,3 s × 1 | Must | Mensch |
| `telefon-abheben` | Gabel hoch, die Leitung öffnet sich. | 0,5 s × 2 | Should | Archiv |
| `b-leitung` | Fernleitung als leise Schleife unter jedem Telefonat: Knistern und ganz weit weg ein anderes Gespräch ohne Worte. | 12 s × 1 | Should | Archiv |
| `telefon-tot` | Es knackt. Dann das Freizeichen. | 3,0 s × 1 | Should | Archiv |

### 3.4 Der Raum im Gespräch

Stühle, Löffel und Kleidung stützen lange Gespräche, aber nur in den Pausen zwischen zwei Zeilen. Nie mehr als ein solcher Klang in zwanzig Sekunden.

| Datei | Was man hört | Länge | Priorität | Quelle |
| --- | --- | --- | --- | --- |
| `stuhl-ruecken` | Holzstuhl auf Dielen. Einer davon wackelt. | 0,7 s × 3 | Should | Hand |
| `saal-raeuspern` | Jemand im Publikum räuspert sich und bereut es. | 1,2 s × 3 | Should | Mensch |
| `loeffel` | Kaffeelöffel in der Tasse, zweimal gerührt, abgelegt. | 1,0 s × 3 | Nice | Hand |

## Kategorie 4 · Umgebung und Ambiente

### 4.1 Raumbetten

Jeder Ort hat ein Bett, das in Schleife läuft. Es enthält nichts, was man sich merkt, sonst hört man die Wiederholung. Alles Auffällige kommt als Einwurf dazu. „Gedämpft“ heißt: dieselbe Datei durch einen Tiefpass, als läge eine Wand dazwischen. Das spart ein Dutzend Dateien.

| Datei | Was man hört | Länge | Priorität | Quelle |
| --- | --- | --- | --- | --- |
| `b-see-abend` | Wind im Felskessel, langsam und tief. Weit unten Wasser, mehr Raum als Klang. Das erste, was der Spieler hört. | 36 s × 1 stereo | Must | Archiv |
| `b-wind-karst` | Trockener Wind über Kalkstein und Dornbusch. Leer, nicht bedrohlich. | 30 s × 1 stereo | Must | Archiv |
| `b-wind-ritze` | Derselbe Wind von innen: Er sucht die Ritzen eines verlassenen Hauses ab. | 24 s × 1 mono | Must | Archiv |
| `b-regen-glas` | Regen auf einem großen Glasdach, darunter ein hoher Saal. Gleichmäßig, schützend. | 30 s × 1 stereo | Must | Archiv |
| `b-saal-menschen` | Achtzig Leute, die still sein wollen: Wolle, Atem, ein Programmzettel. Keine Worte. | 30 s × 1 stereo | Must | Archiv |
| `b-projektor` | Lüfter einer Projektionslampe, warm und minimal unrund. | 16 s × 1 mono | Must | Archiv |
| `b-raum-holz` | Ruhiges Zimmer mit Holzboden. Fast nichts, nur Luft und altes Haus. | 24 s × 1 mono | Must | Hand |
| `b-raum-stein` | Ruhiger Raum mit Steinwänden, kühler und etwas größer. Bis dahin: `b-raum-holz`. | 24 s × 1 mono | Should | Hand |
| `b-garten` | Museumsgarten am frühen Morgen nach dem Regen. Es tropft aus den Zweigen, weit weg eine Amsel. | 30 s × 1 stereo | Must | Archiv |
| `b-gasse` | Kupferschmiedgasse: ein Dutzend Hämmer nah und fern, jeder mit eigenem Takt. Schritte, Stimmen ohne Worte. | 36 s × 1 stereo | Must | Archiv |
| `b-kaffeehaus` | Halblaute Gespräche, Geschirr, ein Ofen. Man versteht nichts und soll das merken. | 36 s × 1 stereo | Must | Archiv |
| `b-druckmaschine` | Große Presse hinter der Wand: Schwung, Anschlag, Schwung, Anschlag. Beruhigend stur. | 20 s × 1 mono | Must | Archiv |
| `b-bahnhof` | Nasser Bahnsteig vor Sonnenaufgang. Eine kleine Dampflok steht da und atmet. Wenige Reisende. | 36 s × 1 stereo | Must | Archiv |
| `b-uhr` | Große Wanduhr, ein Schlag je Sekunde, sonst nichts. Für die Nacht auf der Bank und Nikos Laden. | 16 s × 1 mono | Must | Archiv |
| `b-zug` | Im Wagen der Schmalspurbahn: kurze Schienenstöße in Paaren, Holz arbeitet, die Lok kämpft bergauf. | 30 s × 1 stereo | Must | Archiv |
| `b-neretva` | Breiter, schneller Fluss im Steinbett. Kein Wasserfall. | 30 s × 1 stereo | Must | Archiv |
| `b-menge-singt` | 27. März: Viele Menschen singen auf der Brücke. Der Wind bringt die Töne, die Worte nicht. Keine erkennbare Hymne. Froh, aber weit weg. | 36 s × 1 mono | Must | Mensch |
| `b-riva` | Hafen von Split am Tag: kurze Wellen an der Kaimauer, Tauwerk, ein Boot tuckert, vereinzelte Stimmen. | 36 s × 1 stereo | Must | Archiv |
| `b-fuehrerhaus` | Lastwagen um 1930 bei Nacht, von innen: rauer Motor, singendes Getriebe, die Plane schlägt. | 24 s × 1 mono | Must | Archiv |
| `b-herd` | Holzfeuer im gusseisernen Herd. Tief, warm, wenig Knistern. | 30 s × 1 mono | Must | Archiv |
| `b-radio-stimme` | Ein Mann verliest Nachrichten hinter einem Fenster gegenüber. Der Tonfall ist klar, kein Wort zu verstehen. | 24 s × 1 mono | Must | Mensch |
| `b-radio-walzer` | Ein Walzer aus einem kleinen Küchenradio, nur die Mitten kommen durch. Neu eingespielt, rechtefrei. | 30 s × 1 mono | Must | Mensch |
| `b-stall` | Ein Pferd, das man nicht sieht: schwerer Atem, Gewicht von einem Bein aufs andere, Stroh. Eine träge Fliege. | 30 s × 1 mono | Must | Archiv |
| `b-keller` | Unter der Erde. Man hört vor allem, dass nichts zu hören ist: dichte Stille, sehr tief. | 24 s × 1 mono | Must | Archiv |
| `b-hof-stein` | Hohe Halle im Fels. Die Luft steht, jeder Schritt hätte hier Platz. | 30 s × 1 stereo | Must | Archiv |
| `b-winterhof` | Wasser läuft irgendwo im Fels, dazu einzelne Tropfen in einem großen Raum. Kalt. Bis dahin: `b-hof-stein` mit `e-tropfen`. | 30 s × 1 stereo | Should | Archiv |
| `b-zikaden-1937` | Juli am See: Zikaden, flirrende Hitze, ein warmer Windstoß. Der einzige Ort mit Insekten. | 30 s × 1 stereo | Must | Archiv |
| `b-brunnen` | Brunnen im Museumsgarten, getrennt vom Garten, weil er im Rätsel angehalten wird. | 16 s × 1 mono | Should | Archiv |
| `b-schalterhalle` | Hohe Halle der Hauptpost am Abend. Stimmen und Schritte verschwimmen. | 30 s × 1 stereo | Should | Archiv |
| `b-fuhrhof` | Frachthof in Mostar: Ibro hantiert laut mit einer Ölkanne, ein Karren, ein abkühlender Motor. | 30 s × 1 mono | Should | Archiv |
| `b-riva-abend` | Derselbe Hafen nach Feierabend. Die Wellen sind jetzt lauter als die Menschen. | 30 s × 1 stereo | Should | Archiv |
| `b-nacht-karst` | Nacht im Gebirge Anfang April: kalte, offene Stille, ein Hauch Wind im Gras. | 30 s × 1 stereo | Should | Archiv |
| `b-sommerhof` | Warmer Stein, der am Abend abkühlt und dabei ganz leise knackt. | 24 s × 1 mono | Should | Archiv |
| `b-backstube` | Die Tür steht offen. Zum ersten Mal seit einem Tag bewegt sich die Luft. | 24 s × 1 mono | Should | Archiv |

### 4.2 Einwürfe

Einzelne Klänge, die zufällig alle 25 bis 90 Sekunden kommen, nie in den ersten zwei Sekunden einer Textzeile und nie zweimal hintereinander derselbe.

| Datei | Was man hört | Länge | Priorität | Quelle |
| --- | --- | --- | --- | --- |
| `e-tropfen` | Ein einzelner Tropfen, mal auf Blech, mal auf Stein, mal ins Wasser. | 0,5 s × 6 | Must | Hand |
| `pferd-schnaubt` | Das Pferd schnaubt im unpassendsten Moment, kurz und zufrieden. Der Korporal hört es auch. | 1,0 s × 3 | Must | Archiv |
| `putz-rieselt` | Kalk rieselt von der Decke, ein paar Körner springen noch nach. | 1,0 s × 4 | Must | Hand |
| `e-amsel` | Amsel am Morgen und am Abend, eine Strophe, weit weg. | 2,5 s × 4 | Should | Archiv |
| `e-felskleiber` | Lauter, trillernder Ruf des Felsenkleibers an der Karstwand. Nur bei Tag. | 2,0 s × 3 | Should | Archiv |
| `e-rabe` | Ein Rabe über dem Kessel. Ein Ruf, und der Fels antwortet. | 2,5 s × 3 | Should | Archiv |
| `e-steinkauz` | Steinkauz in den Nächten am Zavelim. | 1,5 s × 3 | Should | Archiv |
| `e-huhn` | Ein Huhn äußert sich. 1937 im Korb, 1941 im Stall über dem Keller, an der Riva unter dem Arm eines Reisenden. | 0,8 s × 5 | Should | Archiv |
| `e-pferd-huf` | Ein Huf setzt um, das Halfter klirrt. | 0,8 s × 3 | Should | Archiv |
| `e-moewe` | Eine Möwe an der Riva, nicht drei. | 1,5 s × 3 | Should | Archiv |
| `e-tauwerk` | Ein Boot zieht an seiner Leine, Holz reibt an Stein. | 1,5 s × 3 | Should | Archiv |
| `e-dampfer` | Der Küstendampfer tutet, tief und verspätet. | 2,5 s × 1 | Should | Archiv |
| `e-kirchenglocke` | Kleine Kirchenglocke schlägt die Viertelstunde. Jakov zählt daran seine vier Minuten. | 4,0 s × 2 | Should | Archiv |
| `e-hammer` | Ein einzelner Kupferschmied in der Nähe: drei ungleiche Schläge. | 0,9 s × 4 | Should | Archiv |
| `e-karren` | Handkarren mit Eisenreifen über Pflaster. | 2,5 s × 2 | Should | Archiv |
| `e-strassenbahn` | Straßenbahn in Sarajevo: Kurve, dann zweimal die Fußglocke. | 2,5 s × 2 | Should | Archiv |
| `e-haus-knackt` | Altes Holz arbeitet. | 0,6 s × 5 | Should | Hand |
| `e-hund` | Der Dorfhund läuft bis zum letzten Zaun mit: Pfoten, ein Schnaufen. Er bellt nicht. | 2,0 s × 2 | Nice | Archiv |
| `e-gebetsruf` | Gebetsrufe über der Baščaršija, von mehreren Minaretten, weit weg und ohne Lautsprecher. Nur als echte, genehmigte Aufnahme, nie unter einem Dialog. Sonst weglassen. | 20 s × 1 | Nice | Mensch |

### 4.3 Maschinen und bewegliche Dinge

| Datei | Was man hört | Länge | Priorität | Quelle |
| --- | --- | --- | --- | --- |
| `projektor-wechsel` | Diaprojektor: Riegel, Schlitten, das nächste Bild fällt an seinen Platz. | 1,1 s × 3 | Must | Archiv |
| `stuehle-klappen` | Klappsitze im Saal schlagen hoch, erst viele, dann einzelne. Der letzte kommt zu spät. | 2,5 s × 3 | Must | Archiv |
| `druckpresse` | Ein Abzug auf der Handpresse: Walze, Druck, der Bogen löst sich. | 1,6 s × 2 | Must | Archiv |
| `telegraf` | Morseapparat schreibt auf Papierstreifen: Feder, Anker, laufendes Band. | 1,8 s × 2 | Must | Archiv |
| `glocke-laden` | Glocke an der Ladentür, von der Feder nachgeschüttelt. | 1,2 s × 2 | Must | Hand |
| `glocke-tisch` | Tischglocke am Empfang. Ein Schlag, der zu lange klingt, weil niemand kommt. Bis dahin: `glocke-laden`. | 1,5 s × 2 | Should | Hand |
| `koffer` | Ein voller Lederkoffer wird abgesetzt. Bis dahin: `ablegen`. | 0,7 s × 3 | Should | Hand |
| `rangierlok` | Nachts, weit hinten: fünf Auspuffschläge, dann stoßen Puffer aneinander. Steht zwischen zwei Sätzen, auf die keiner eine Antwort hat. | 4,0 s × 1 | Must | Archiv |
| `abfahrtspfiff` | Kurzer Pfiff einer kleinen Dampflok, erste Bewegung. | 1,8 s × 1 | Must | Archiv |
| `motor-an` | Anlasser, zweimal nichts, dann springt ein Vorkriegsmotor an. | 2,2 s × 2 | Must | Archiv |
| `laster` | Beladener Lastwagen rollt über Kies in den Hof, Plane und Bordwand klappern. Bis dahin: `motor-an`. | 3,0 s × 2 | Should | Archiv |
| `ofen-eisen` | Eiserne Ofenplatte wird mit dem Haken verschoben. Bis dahin: `hebel`. | 0,9 s × 3 | Should | Archiv |
| `fensterladen` | Hölzerner Laden im Wind, er tippt zweimal an den Rahmen. Nur noch für echte Fensterläden. Bis dahin: `tuer-zu`, leise. | 1,0 s × 3 | Should | Hand |
| `seilwinde` | Seilwinde mit Sperrklinke unter Last, acht Zähne. Man zählt unwillkürlich mit. | 1,6 s × 3 | Must | Archiv |
| `korb-anschlag` | Der Förderkorb schlägt gegen den Fels und pendelt zurück. Rückmeldung für einen Fehlgriff. Bis dahin: `steine-loesen`. | 0,9 s × 3 | Should | Archiv |
| `stein-tuer` | Schwere Steintür dreht sich auf Sand. Langsam, ohne Dröhnen. „Wie einer, der nur kurz die Augen schließt.“ | 2,5 s × 3 | Must | Archiv |
| `stein-schieber` | Ein Steinblock von der Größe eines Brotes gleitet und bleibt stehen. Bis dahin: `stein-tuer`, nur der Anfang. | 1,2 s × 3 | Should | Hand |
| `motor-aus` | Der Motor hustet und stirbt ab. Bis dahin: Ende von `b-fuehrerhaus` ausblenden. | 1,6 s × 2 | Should | Archiv |
| `b-motorwinde` | Laufender Windenmotor am See, als Schleife. Er hört nur auf Ester. | 12 s × 1 mono | Should | Archiv |
| `lenken` | Großes Lenkrad ohne Hilfe, das Fahrgestell ächzt. | 0,8 s × 3 | Should | Archiv |
| `laterne` | Der Henkel der Laterne quietscht, jedes Mal am Wendepunkt. So lässt sich der Lauf durch den Hof auch nach Gehör spielen. | 0,3 s × 4 | Should | Hand |
| `kopierpresse` | Spindel der kleinen Kopierpresse im Kontor. | 1,2 s × 2 | Should | Archiv |
| `setzkasten` | Bleilettern rutschen im Kasten. | 0,6 s × 3 | Should | Hand |
| `postfach` | Kleine Messingtür eines Postfachs. | 0,4 s × 3 | Should | Hand |
| `kofferschloss` | Zwei Schnappschlösser am roten Koffer, nacheinander. | 0,6 s × 2 | Should | Hand |
| `ofen-scheit` | Ein Scheit bricht im Herd nach. | 1,2 s × 3 | Should | Archiv |
| `lok-atmet` | Ventil einer stehenden Lokomotive lässt Dampf ab. | 1,8 s × 2 | Should | Archiv |

### 4.4 Alle Räume: was wo läuft

Der erste Release kommt mit den Must-Betten aus. Die letzte Spalte ergänzt, was später dazukommt.

| Raum | Erster Release | Tageszeit und Wetter | Später dazu |
| --- | --- | --- | --- |
| `menu` Hauptmenü | `b-see-abend` | Abend, klar | `e-rabe` |
| `vorspiel` Intro | `b-see-abend` | Nacht | |
| `intro` Reisekarte | Stille | unterwegs | `karte-linie`, Klang der Ankunft |
| `saal` Vortragssaal am Abend | `b-saal-menschen`, `b-projektor` | 22. März, 18 Uhr | `saal-raeuspern` |
| `prologue` Am Roten See | `b-see-abend` | 22. März, Abend | `e-amsel` |
| `museum` Vortragssaal früh | `b-regen-glas`, `b-projektor` | 25. März, 6 Uhr, Regen | `e-haus-knackt` |
| `archive` Plattenarchiv | `b-raum-holz`, `b-regen-glas` gedämpft | letzter Regen | `e-tropfen` |
| `court` Museumsgarten | `b-garten`, `e-tropfen` | Morgen nach dem Regen | `b-brunnen`, `e-amsel` |
| `lab` Restaurierung | `b-raum-holz` | Vormittag | `b-raum-stein` |
| `grabung` Juli 1937 | `b-zikaden-1937` | Mittagshitze | `e-huhn`, `e-felskleiber` |
| `cafe` Kaffeehaus | `b-kaffeehaus`, `b-gasse` gedämpft | Nachmittag | `loeffel`, `stuhl-ruecken` |
| `cafe-radio` Radio gegenüber | `b-radio-stimme`, `b-raum-holz` | keiner redet | |
| `bazaar` Kupferschmiede | `b-gasse` | später Nachmittag | `e-hammer`, `e-karren` |
| `studio` Dunkelkammer | `b-raum-holz`, `e-tropfen` | ohne Tageslicht | |
| `print` Druckerei | `b-druckmaschine`, `b-raum-holz` | Abend | `setzkasten` |
| `post` Hauptpost | `b-hof-stein`, `b-kaffeehaus` gedämpft | später Abend | `b-schalterhalle` |
| `station` Bahnhof | `b-bahnhof`, `e-tropfen` | vor Sonnenaufgang, nass | `lok-atmet` |
| `bank` Die Bank in der Nacht | `b-uhr`, `e-tropfen` | tiefe Nacht, keine Musik | |
| `rail` Im Zug | `b-zug` | Tagesanbruch | |
| `truck` Frachthof Mostar | `b-neretva`, `b-menge-singt` | 27. März, letzte Sonne | `b-fuhrhof` |
| `kontor` Nikos Kontor | `b-raum-holz`, `b-neretva` gedämpft, `b-menge-singt` gedämpft | Abendsonne | `b-fuhrhof` gedämpft |
| `tabak` Tabakladen | `b-uhr`, `b-raum-holz`, `b-menge-singt` gedämpft | Dämmerung | |
| `bruecke` Alte Brücke | `b-menge-singt`, `b-neretva` | Abend, Wind | |
| `quay` Riva | `b-riva` | 29. März, Tag | `e-moewe`, `e-tauwerk` |
| `riva1` Am Steg | `b-riva` | Tag | `e-huhn`, `e-dampfer` |
| `riva2` Vor der Kirche | `b-riva` leiser | Tag | `e-kirchenglocke` |
| `cafesplit` Café an der Riva | `b-kaffeehaus`, `b-riva` | Tag | `zeitung`, `loeffel` |
| `inn` Pension Jadran | `b-raum-holz`, `b-riva` gedämpft | Abend | `b-riva-abend` gedämpft |
| `strasse` Im Führerhaus | `b-fuehrerhaus` | Nacht ohne Licht | `lenken` |
| `kitchen` Katas Küche | `b-herd`, `b-wind-ritze` leise | 1. April, es wird dunkel | `ofen-scheit`, `e-haus-knackt` |
| `tischhof` Erster Hof | `b-wind-ritze` | Nacht, später Abendsonne | `e-steinkauz`, `b-nacht-karst` |
| `pferdehof` Zweiter Hof | `b-stall`, `b-wind-ritze` leise | Tag | `e-pferd-huf` |
| `grenzhof` Dritter Hof | `b-wind-karst` | Abend | `e-felskleiber`, `e-amsel` |
| `keller` Alte Backstube, verschüttet | `b-keller`, `putz-rieselt` | 4. April, Abend | `e-huhn` durch die Decke |
| `ruin` Ruine bei Imotski | `b-wind-karst` | 5. April, Nachmittag | `e-felskleiber` |
| `lake` Crveno jezero | `b-see-abend` | letztes Licht | `e-rabe` |
| `vorhof` Gavans Vorhof | `b-hof-stein` | kein Wetter | `putz-rieselt` |
| `sommerhof` Gavans Sommerhof | `b-hof-stein` leise | Abendlicht durch einen Schlitz | `b-sommerhof` |
| `winterhof` Gavans Winterhof | `b-hof-stein`, `e-tropfen` | kalt | `b-winterhof` |
| `backstube` Die offene Backstube | `b-hof-stein`, `b-wind-karst` gedämpft | Abend | `b-backstube` |
| `threshold` Die Schwelle | `b-hof-stein`, `b-see-abend` gedämpft | Nacht, keine Musik | |
| `morgen` Küche, Radio an | `b-radio-walzer`, `b-herd` | 6. April, vor acht Uhr | `loeffel` |
| `morgen-still` Küche, Radio stumm | `b-herd` sehr leise | danach | `e-haus-knackt` |
| `end` Epilog | `b-herd` | Morgen | |

**Wetter in einem Satz:** Kapitel I beginnt im Regen und endet im Tropfen. Danach ist es trocken bis zum Schluss. Umso mehr fällt der Donner im Auftakt auf, und umso weniger hält man den Schlag vom See später für ein Gewitter.

## Kategorie 5 · UI und System

Alles kommt aus Jakovs Welt: Feldbuch, Ledertasche, Karte, Bleistift. Kein Ton hat eine erkennbare Tonhöhe, sonst reibt er sich an der Musik. Alles bleibt deutlich leiser als das Spiel.

| Datei | Was man hört | Länge | Priorität | Quelle |
| --- | --- | --- | --- | --- |
| `ui-ok` | Kleiner Holzknopf auf Filz. Für jede Bestätigung und jeden Schalter im Menü. | 0,1 s × 4 | Must | Hand |
| `ui-zurueck` | Derselbe Knopf, tiefer und weicher. Schließen und abbrechen. | 0,15 s × 3 | Must | Hand |
| `feldbuch-auf` | Leineneinband knarzt, dicke Seiten lösen sich voneinander. | 0,7 s × 3 | Must | Hand |
| `seite` | Eine Seite wird umgeblättert. Auch für Texttafeln und Schlusstafeln. | 0,4 s × 5 | Must | Hand |
| `hinweis` | Ein Bleistift unterstreicht ein Wort. Bis dahin: `bleistift`, nur der erste Strich. | 0,4 s × 3 | Should | Hand |
| `karte-auf` | Landkarte auf Leinen, zwei Falze. Bis dahin: `papier-fest`. | 0,9 s × 2 | Should | Hand |
| `gespeichert` | Büroklammer, dann ein satter kleiner Stempel. Man glaubt ihm. Automatisches Speichern bleibt stumm. | 0,6 s × 2 | Must | Hand |
| `geladen` | Eine feste Karteikarte gleitet aus ihrem Fach. Bis dahin: `seite`. | 0,5 s × 2 | Should | Hand |
| `kapitel-tafel` | Eine Glasplatte rastet in den Projektor, der Raum hält kurz den Atem an. Bis dahin: `projektor-wechsel`. | 1,6 s × 2 | Should | Hand |
| `raetsel-klein` | Ein Zwischenschritt stimmt. Etwas kommt zur Ruhe: Holz setzt sich, ein Riegel findet seinen Platz. Kein Jubel. | 0,7 s × 4 | Must | Hand |
| `buch-zu` | Das Feldbuch fällt leise zu. Ende der Demo und des Spiels. | 0,9 s × 1 | Must | Hand |
| `feldbuch-zu` | Dasselbe im Vorbeigehen, kürzer. Bis dahin: `ui-zurueck`. | 0,4 s × 2 | Should | Hand |
| `ui-tafel` | Eine Menütafel öffnet sich: dünner Karton auf Holz. | 0,3 s × 3 | Should | Hand |
| `ui-regler` | Feiner Rastpunkt beim Ziehen der Lautstärke. | 0,04 s × 3 | Should | Hand |
| `orte-zeigen` | Das Auge wird eingeschaltet: ein Streifen Licht, hörbar als feines Glas. | 0,3 s × 2 | Should | Hand |
| `karte-linie` | Roter Stift fährt über die Landkarte, Schleife, solange die Linie wächst. | 3,0 s × 1 mono | Should | Hand |
| `karte-ankunft` | Eine Nadel steckt im Ziel. | 0,3 s × 2 | Should | Hand |
| `blende` | Ganz kurzer Luftzug bei Schnitten ohne Ortswechsel. | 0,5 s × 2 | Should | Archiv |
| `ui-zeigen` | Maus über einem Menüpunkt. Kaum hörbar, ab Werk aus. | 0,05 s × 3 | Nice | Hand |

## Kategorie 6 · Events und Highlights

| Datei | Was man hört | Länge | Priorität | Quelle |
| --- | --- | --- | --- | --- |
| `klopfen-holz` | Knöchel an einer schweren Hoftür, von außen: zweimal, Pause, noch einmal schwächer. Der Fremde in der Sage. Eröffnet das Intro. | 1,8 s × 2 | Must | Hand |
| `klopfen-stein` | Doras Zeichen: dreimal durch meterdicken Fels. Dumpf, geduldig, unverkennbar ein Mensch. | 1,8 s × 3 | Must | Hand |
| `klopfen-einzeln` | Ein einzelner Schlag auf Stein. Muss sich sauber zählen lassen, das Rätsel im Vorhof hängt daran. | 0,5 s × 5 | Must | Hand |
| `hof-versinkt` | Intro: Der Boden gibt nach, Balken brechen, Steine fallen, dann schließt sich Wasser. Groß, aber ohne Explosion. | 5,0 s × 1 | Must | Archiv |
| `donner-fern` | Echtes Gewitter über dem Kessel im Auftakt, weit weg. Damit man später den Unterschied hört. | 4,0 s × 2 | Must | Archiv |
| `schlag-vom-see` | „Zuerst spüre ich es in den Knien.“ Eine halbe Sekunde sehr tief, dann ein kurzer dumpfer Schlag aus zwei Kilometern, zuletzt rieselt irgendwo Kalk. Kein Donnerrollen. | 3,5 s × 1 | Must | Archiv |
| `felsbruch` | Fels bricht ganz nah, Schutt kommt nach, dann Staub. Der Keller, der Sims an der Schwelle. | 3,0 s × 2 | Must | Archiv |
| `windboe` | Eine Bö packt Seil und Korb. Man hört sie kommen, bevor sie da ist. | 1,8 s × 4 | Must | Archiv |
| `wasser-steigt` | Wasser gurgelt im Fels, läuft in eine Steinrinne und steigt. Drei Varianten für drei Striche. Rückwärts und gedämpft auch für den falschen Zug. | 1,8 s × 3 | Must | Archiv |
| `licht-trifft` | Verborgene Schrift oder ein Relief wird lesbar. Der Raum hält die Luft an, dann ein einziger winziger Glaston. | 1,4 s × 3 | Must | Hand |
| `unmoegliches-foto` | Jakov sieht sich selbst auf einer Platte, auf der er nicht sein kann. Klang, der rückwärts aus der Stille wächst und mit einem trockenen Klick abbricht. Das einzige Unwirkliche im Spiel. | 2,8 s × 1 | Must | Archiv |
| `zug-vorbei` | Schmalspurzug zieht durch das Tal der Neretva vorbei. Klein, tapfer, mit Echo. Bis dahin: `abfahrtspfiff`. | 4,0 s × 1 | Should | Archiv |
| `griff-haelt` | Zwei Hände packen sich, Stoff spannt sich unter Last. Der Moment, in dem Jakov seinen Bruder hält. | 0,9 s × 2 | Must | Hand |
| `bronze-faellt` | Die Bronze schlägt einmal an den Sims. Danach nichts, drei Sekunden lang. Kein Platschen. | 1,2 s × 1 | Must | Hand |
| `riegel` | Alter Schmiederiegel: langer, schwerer Weg, zwei Anschläge. Die Tür zwischen den Brüdern ist zu. | 1,6 s × 1 | Must | Archiv |
| `raetsel-gross` | Ein ganzes Kapitel löst sich: mehrere Teile kommen nacheinander zur Ruhe, zuletzt Luft. Höchstens achtmal im Spiel. | 1,8 s × 3 | Should | Hand |
| `wasser-schwall` | Brunnenwasser schießt über Stein. Bis dahin: `wasser-steigt`. | 1,2 s × 2 | Should | Archiv |
| `blende-1937` | Zikaden schwellen aus dem Nichts an und brechen mit dem Kameraklick ab. Hinein in den Sommer und wieder hinaus. | 2,5 s × 2 | Should | Archiv |
| `fuehrungsseil` | Das straffe Seil schlägt an den Fels und hält. Sead ist da. | 0,7 s × 2 | Should | Archiv |
| `korb-kommt-an` | Der Korb setzt oben auf, Weide knarrt, jemand steigt aus. | 1,2 s × 2 | Should | Archiv |
| `stuhl-epilog` | Ein Stuhl wird an Katas Tisch gezogen. Der neunte. | 1,2 s × 1 | Should | Hand |
| `reise-bus` | Ankunft mit dem Autobus: Bremse, Motor im Leerlauf. | 2,5 s × 1 | Should | Archiv |
| `reise-nacht` | Ankunft zu Fuß: vier müde Schritte auf Schotter, dann Stehenbleiben. | 2,0 s × 2 | Should | Hand |
| `rollt-bergab` | Ein Wagen rollt ohne Motor ins Dorf. Nur Reifen und Federn. | 3,0 s × 1 | Nice | Archiv |

## 4. Stinger und Übergänge

Kein Stinger hat Orchester, Akkord oder Trommelschlag. Jeder besteht aus Klängen, die es ohnehin gibt, in fester Folge. Deshalb kosten die meisten keine neue Aufnahme.

| Stelle | Aufbau | Stimmung |
| --- | --- | --- |
| **Kapitel beginnt** | `kapitel-tafel`, eine halbe Sekunde Stille, dann blendet das neue Bett über zwei Sekunden auf | gespannt |
| **Spur gefunden** | `raetsel-klein`, das Bett wird für eine Sekunde 3 dB leiser | stilles Nicken |
| **Veit war hier** | Bett halbiert, `veit-bleistifte`, sonst nichts | kalt, höflich |
| **Von unten kommt Antwort** | eigenes Klopfen, zwei Sekunden nichts, `klopfen-stein` oder `david-pfiff` durch den Filter | Gänsehaut |
| **Beinahe erwischt** | `schritte-fremd`, Bett aus, `atem-anhalten`, Bett über drei Sekunden zurück | Herzklopfen ohne Herzschlag |
| **Rückblende 1937** | `blende-1937` hinein, am Ende `kamera` und sofort Stille | Sehnsucht |
| **Der 6. April** | `b-radio-walzer`, `radio-bricht-ab`, vier Sekunden gar nichts, dann `b-herd` sehr leise | Welt verändert |
| **An der Schwelle** | `seil-spannt`, dann `griff-haelt` oder `riegel`, danach keine Blende, sondern ein Schnitt in die Stille | Entscheidung |
| **Neun Stühle** | `stuhl-epilog`, `b-herd`, kein Schlussakkord | Ruhe |

## 5. Technik

### Dateien

- **Abgabe:** WAV, 48 kHz, 24 Bit, mono. Nur Betten mit dem Vermerk „stereo“ kommen in Stereo. Höchstens 10 ms Stille am Anfang, Spitzen bei −3 dBFS, kein Hall, keine Kompression. Jede Variante ist eine eigene Datei.
- **Im Spiel:** MP3. Einzelklänge mono mit 64 kbit/s, Mono-Betten mit 64, Stereo-Betten mit 112. MP3 spielt jeder Browser. AAC hängt in Firefox vom Betriebssystem ab, und Opus ist auf iPhone und iPad erst seit iOS 18.4 ohne Einschränkung dabei ([caniuse](https://caniuse.com/opus)).
- **Schleifen:** MP3 setzt an Anfang und Ende ein paar Millisekunden Stille. Deshalb wird ein Bett nicht hart wiederholt, sondern mit zwei Abspielern über 1,5 Sekunden in sich selbst übergeblendet. So muss niemand nahtlose Dateien liefern.

### Größe

| Umfang | Klänge | Dateien mit Varianten | Einzelklänge | Betten | Im Spiel eingebettet |
| --- | --- | --- | --- | --- | --- |
| Must | 107 | 293 | 2,5 MB | 10,8 MB | **13,3 MB** |
| Must und Should | 214 | 589 | 5,3 MB | 14,4 MB | **19,8 MB** |
| Alles | 226 | 631 | 5,8 MB | 14,4 MB | **20,2 MB** |

Die Zahlen sind aus den Längen in diesem Dokument gerechnet und enthalten den Aufschlag von einem Drittel, den das Einbetten in die eine HTML-Datei kostet.

- Das volle Spiel wächst mit den Must-haves von 36,6 auf rund 50 MB. Das geht, aber auf älteren Tablets dauert der Start länger. Wird es zu viel, kommen alle Betten in Mono: Dann sind es statt 13,3 nur 10,0 MB. Für Steam und die App-Stores liegen die Dateien ohnehin neben dem Spiel, dort entfällt auch der Aufschlag.
- Die Demo-Seite im Browser wiegt 14,7 MB und darf höchstens 16 MB haben. Sie bekommt nur, was Kapitel I braucht: 61 Klänge, mono, mit 40 kbit/s, zwei Varianten je Klang, Betten auf 20 Sekunden gekürzt. Das sind 1,2 MB.

### Arbeitsspeicher und Laden

- Entpackt braucht eine Sekunde Stereo 384 KB, ein Bett von 30 Sekunden also 11,5 MB. Darum gilt: höchstens ein Stereo-Bett und zwei Mono-Betten zugleich, beim Raumwechsel kurz das Doppelte. Der Zwischenspeicher steigt von heute 13 auf 48 MB, das Älteste fliegt raus.
- Schritte, Bedienung und Tasche werden nach dem ersten Tippen entpackt. Alles Übrige entpackt das Spiel beim Betreten eines Raums, während die Blende läuft. Aus dem Netz gestreamt wird nichts, das Spiel bleibt offline spielbar.
- Höchstens zwölf Klänge zugleich. Wird es eng, fallen zuerst Einwürfe weg, dann Schritte, nie ein Klang aus Kategorie 6.
- Fehlt eine Datei, bleibt es still. Der alte, gerechnete Klang springt nur während des Umbaus ein und fliegt vor dem Release samt `ton.js` raus.

### Lautstärke

Startwerte zum Nachhören, gemessen an den Story-Klängen aus Kategorie 6 (0 dB):

| Gruppe | Pegel | Bemerkung |
| --- | --- | --- |
| Story-Highlights | 0 dB | kurzzeitig etwa −16 LUFS |
| Türen, Maschinen, Gegenstände | −4 dB | |
| Musik | −8 dB | wie heute, eigener Regler |
| Schritte | −10 dB | im Saal und im Fels etwas mehr Raumanteil |
| Bedienung, Tasche | −12 dB | Zeigen mit der Maus −20 dB |
| Einwürfe | −14 dB | |
| Raumbetten | −16 dB | im Gespräch −22 dB |

- **Gesamt:** über eine halbe Stunde Spiel −20 bis −23 LUFS, Spitzen höchstens −1 dBTP. Übliche Richtwerte sind −24 LUFS für Konsolen und −16 bis −18 LUFS für tragbare Geräte ([GANG](https://www.audiogang.org/wp-content/uploads/2015/04/IESD-Mix-Ref-Levels-v03.02.pdf), [ITU](https://www.itu.int/dms_pub/itu-r/opb/rep/R-REP-BS.2434-2018-PDF-E.pdf)). Dieses Spiel darf leiser sein, weil es von Stille lebt. Für Telefone bekommt die Mischung 3 dB mehr und eine sanfte Kompression.
- **Gespräche:** Heute springt der Raum bei jeder Gesprächsrunde fast sofort nach unten und danach wieder hoch, rund 200 Mal. Neu sinkt er in 250 Millisekunden und kommt erst nach anderthalb Sekunden Ruhe zurück, über eine Sekunde.
- **Variation:** nie zweimal dieselbe Variante, Tonhöhe zufällig ±3 %, Pegel ±1,5 dB. Ausnahmen mit festem Klang: `david-pfiff`, `klopfen-einzeln`, `kamera`, `riegel`.
- **Kleine Lautsprecher:** Ein Tablet gibt unter etwa 200 Hz kaum etwas wieder. Klopfen, Schlag und Steintür brauchen deshalb immer auch einen Anteil in der Mitte, sonst verschwinden sie.

### Bedienbarkeit

- Vier Regler: Geräusche, Umgebung, Musik, gesamt. Heute gibt es einen Regler und dazu einen Schalter für die Musik. Valve empfiehlt für die Barrierefreiheit getrennte Regler und weist das auf der Shopseite aus ([Steamworks](https://partner.steamgames.com/doc/accessibility_features)).
- Kein Rätsel hängt am Gehör allein. Das ist heute so und bleibt so. Dazu kommt eine Einstellung „Geräusche beschriften“, die wichtige Klänge als Zeile zeigt: *Es klopft, dreimal.*
- Auf dem iPhone schweigt der Ton, wenn der Stummschalter an ist. Das ist richtig so und wird nicht umgangen.

### Rechte und Plattformen

- Zu jeder Datei gehört ein Eintrag mit Quelle, Datum und Lizenz. Ohne Nachweis kommt nichts ins Spiel.
- **Erzeugte Klänge:** Nur mit einem Tarif, der die kommerzielle Nutzung ausdrücklich erlaubt. Beim kostenlosen Tarif von ElevenLabs widersprechen sich die Angaben, deshalb vorher die [Bedingungen](https://elevenlabs.io/sound-effects-terms) lesen. Auf Steam müssen mit KI erzeugte Klänge, die im Spiel stecken, angegeben werden ([PC Gamer](https://www.pcgamer.com/software/ai/steam-updates-ai-disclosure-form-to-specify-that-its-focused-on-ai-generated-content-that-is-consumed-by-players-not-efficiency-tools-used-behind-the-scenes/)). Das gilt genauso für die gemalten Bilder.
- **Stimmen und Gesang** kommen von echten Menschen mit schriftlicher Einwilligung. Keine bekannten Lieder, keine historischen Radiomitschnitte, keine geklonten Stimmen.
- Die verlinkten Seiten zu Steam, ElevenLabs und den Richtwerten für Lautheit konnte ich von hier aus nicht im Original öffnen, nur über Suchergebnisse. Vor dem Einreichen dort selbst nachlesen.

## 6. Empfehlung für den ersten Release

**Zwingend sind 107 Klänge in 293 Dateien.** Mit ihnen ist jede Stelle besetzt, an der heute der alte Ton läuft, und jeder der 44 Räume klingt. Dazu kommen die Stellen, an denen bisher der falsche Klang lief. 58 davon kann man selbst aufnehmen, 43 kommen aus Generator oder Archiv, 6 brauchen echte Menschen. Should bringt 107 weitere, Nice 12.

Die Pakete stehen in der Reihenfolge, in der sie am meisten bringen. Jedes lässt sich für sich einbauen und anhören.

**Paket 1 · Was man ständig hört** (23)
`schritt-stein`, `schritt-holz`, `schritt-kies`, `schritt-fels`, `aufheben`, `ablegen`, `stoff`, `tuer-auf`, `tuer-zu`, `tasche-auf`, `tasche-zu`, `wahl`, `eingesteckt`, `fuegt`, `passt-nicht`, `antwort`, `ui-ok`, `ui-zurueck`, `feldbuch-auf`, `seite`, `gespeichert`, `raetsel-klein`, `buch-zu`

**Paket 2 · Motive und Gegenstände** (25)
`klopfen-holz`, `klopfen-stein`, `klopfen-einzeln`, `kamera`, `veit-bleistifte`, `emil-uhr`, `brot-bricht`, `hand-finger`, `hand-einlegen`, `bronze`, `papier-duenn`, `papier-fest`, `bleistift`, `stempel`, `glasplatte`, `eisen`, `schluessel`, `schloss`, `klemmt`, `rastet-ein`, `schublade`, `kerze-an`, `dampf-leim`, `entwickler`, `tasse`

**Paket 3 · Räume** (25)
`b-see-abend`, `b-wind-karst`, `b-wind-ritze`, `b-regen-glas`, `b-saal-menschen`, `b-projektor`, `b-raum-holz`, `b-garten`, `b-gasse`, `b-kaffeehaus`, `b-druckmaschine`, `b-bahnhof`, `b-uhr`, `b-zug`, `b-neretva`, `b-riva`, `b-fuehrerhaus`, `b-herd`, `b-stall`, `b-keller`, `b-hof-stein`, `b-zikaden-1937`, `e-tropfen`, `putz-rieselt`, `pferd-schnaubt`

**Paket 4 · Maschinen und Ereignisse** (28)
`hebel`, `seil-spannt`, `steine-loesen`, `schritte-fremd`, `telefon-kurbel`, `telefon-klingelt`, `telefon-auflegen`, `projektor-wechsel`, `stuehle-klappen`, `druckpresse`, `telegraf`, `glocke-laden`, `rangierlok`, `abfahrtspfiff`, `motor-an`, `seilwinde`, `stein-tuer`, `hof-versinkt`, `donner-fern`, `schlag-vom-see`, `felsbruch`, `windboe`, `wasser-steigt`, `licht-trifft`, `unmoegliches-foto`, `griff-haelt`, `bronze-faellt`, `riegel`

**Paket 5 · Echte Menschen** (6)
`david-pfiff`, `blumau-ton`, `radio-bricht-ab`, `b-menge-singt`, `b-radio-stimme`, `b-radio-walzer`

**Wenn nur ein Wochenende Zeit ist,** dann diese zwölf: `schritt-stein`, `schritt-holz`, `schritt-kies`, `klopfen-stein`, `klopfen-einzeln`, `klopfen-holz`, `kamera`, `brot-bricht`, `papier-fest`, `aufheben`, `tuer-auf`, `b-see-abend`. Zehn davon gehen mit einem Telefon, einem Brot, einem Paar Lederschuhe und einer stillen Wohnung. Für `kamera` hilft eine alte Kamera vom Flohmarkt.

**Was den alten Ton ablöst, entscheidet sich an drei Stellen:** am Schritt, weil man ihn am häufigsten hört, am Klopfen, weil das Spiel davon handelt, und am Klick von Esters Kamera, weil ihre ganze Geschichte daran hängt. Wenn nur Geld für eine Aufnahme mit echten Menschen da ist, dann für `blumau-ton`. Danach kommt `b-menge-singt`.

## Anhang A: Prompts und Regie

Für alle Must-haves und für die Should-haves, bei denen bis dahin ein verwandter Klang aushilft. Auf Englisch, weil Generatoren das am besten verstehen. An jeden Prompt für Einzelklänge kommt dieser Satz:

> Natural foley recording, 1940s setting, no music, no voices, no added reverb, no background noise.

Und an jeden Prompt für ein Raumbett (`b-`):

> Steady field recording for a seamless loop, 1940s setting, nothing stands out, no music, no modern traffic, no electronic hum.

Wo „Regie“ steht, nimmt ein Mensch auf. Keine Spielnamen, Filmtitel oder Künstler in den Prompt schreiben.

| Datei | Prompt |
| --- | --- |
| `schritt-stein` | Close and dry: one footstep of a man in leather-soled shoes on a dry stone floor, calm walking pace, soft heel, a tiny grain of sand under the sole. |
| `schritt-holz` | Close and dry: one footstep of a man in leather-soled shoes on old wooden floorboards, warm and hollow, calm pace, a very faint creak. |
| `schritt-kies` | Close and dry: one footstep of a man on dry limestone gravel, calm pace, stones pressing together, one pebble slipping. |
| `schritt-fels` | Close and dry: one careful footstep on rough bare limestone rock, sole searching for grip, a small stone skips away. |
| `schritt-nass` | Close and dry: one footstep in leather shoes on wet cobblestones, thin film of water under the sole, no splash. |
| `schritte-fremd` | Seven heavy, unhurried footsteps of one man in boots approaching on gravel from a distance, outdoors at night, then he stops and stands still. |
| `schritte-oben` | Slow footsteps of one man heard from a cellar through a thick stone ceiling, dull thuds only, a pause, then he walks on. |
| `aufheben` | Close and dry: a small object is picked up from a wooden table by hand, short, light, friendly. |
| `ablegen` | Close and dry: a small object is set down gently on wood, one soft contact, then silence. |
| `stoff` | Close and dry: a heavy wool coat moves as a man crouches or turns, dense and muted, no nylon rustle. |
| `tuer-auf` | Close and dry: an old but well-kept wooden interior door opens: handle, latch, one short hinge tone, not spooky. |
| `tuer-zu` | Close and dry: the same old wooden interior door falls softly into its latch. |
| `weg-frei` | Three footsteps walking away outdoors on stone, followed by a light breath of wind. |
| `hebel` | Close and dry: a heavy iron lever with slack is pulled: brief play, then a solid metallic stop. |
| `rad-drehen` | Close and dry: a large, stiff iron handwheel is turned a quarter turn, limescale crumbles, the bearing grinds reluctantly. |
| `seil-spannt` | Close and dry: a thick hemp rope comes under heavy load, fibres creak, a knot pulls tight. |
| `steine-loesen` | Close and dry: two fist-sized limestone rocks slip and tumble a short way, small rubble trickles after. |
| `tasche-auf` | Close and dry: an old leather satchel is opened: one buckle, then the heavy leather flap. |
| `tasche-zu` | Close and dry: the flap of an old leather satchel falls shut, the buckle pin taps the leather. |
| `wahl` | Close and dry: a fingertip lifts a small object against leather, extremely short and quiet. |
| `eingesteckt` | Close and dry: a small object slides into a leather bag between cloth and leather, quiet, short. |
| `zusammenlegen` | Close and dry: two small objects of metal and wood touch each other once, tentative. |
| `fuegt` | Close and dry: two small parts fit together with one small dry click, then silence. |
| `passt-nicht` | Close and dry: two small objects scrape past each other without fitting, soft, unspectacular. |
| `papier-duenn` | Close and dry: one thin sheet of paper, a receipt or a ticket, is picked up, short light rustle. |
| `papier-fest` | Close and dry: a folded letter of thick old paper is opened, two creases, slow. |
| `bleistift` | Close and dry: a pencil writes three strokes on rough paper, a short pause, one more stroke. |
| `stempel` | Close and dry: a wooden rubber stamp is pressed firmly onto paper on a wooden desk, official, final. |
| `glasplatte` | Close and dry: a glass photographic plate is lifted by its edge and set down on wood, a fine, careful ring. |
| `bronze` | Close and dry: a heavy solid bronze object of two kilograms is laid on wood, dull and massive, no bell tone. |
| `eisen` | Close and dry: a small iron hook or pin is laid on a wooden table, short. |
| `kette` | Close and dry: an iron chain runs through a ring and pulls taut. |
| `schluessel` | Close and dry: one old key moves once on its iron ring. |
| `schloss` | Close and dry: an old key enters a lock, turns, and the bolt snaps open, three distinct stages. |
| `klemmt` | Close and dry: a door handle or lid with slack is tried twice and does not give, wood and iron. |
| `rastet-ein` | Close and dry: a metal pin slides into its hole and seats with a small satisfying click. |
| `schublade` | Close and dry: a wooden card-index drawer slides open on wooden runners, the cards lean back. |
| `rahmen-schieben` | Close and dry: a wooden slide frame moves along a wooden guide and stops with a soft tap. |
| `schalter` | Close and dry: a Bakelite toggle switch is flipped once, dry, with some weight. |
| `waage` | Close and dry: a sliding weight is moved on a beam scale, the beam swings and settles. |
| `brot-bricht` | Close and dry: a crusty loaf of farmhouse bread is broken by hand, the crust cracks, the soft inside tears, crumbs fall on a wooden table. |
| `kerze-an` | Close and dry: a candle wick catches fire, tiny soft flutter, almost silent. |
| `kerze-aus` | Close and dry: a candle is blown out with one gentle breath, the wick glows out. |
| `dampf-leim` | Close and dry: coffee simmers in a small copper pot, soft steam, then a tiny sticky peel as an old paper label loosens. |
| `entwickler` | Close and dry: a glass plate slides into a shallow enamel tray, the liquid swashes slowly back and forth. |
| `tasse` | Close and dry: a thin porcelain cup is set back onto its saucer, polite, light. |
| `hand-finger` | Close and dry: a small bronze joint bends, oiled metal friction and a tiny stop, five versions from lower to slightly brighter. |
| `hand-gelenk` | Close and dry: a bronze wrist joint is rotated to the next position and clicks into place. |
| `hand-einlegen` | Close and dry: a heavy bronze object sinks into a fitted hollow in stone, exact and weighty. |
| `antwort` | Close and dry: a fingertip taps once on thick cardboard, very short, soft. |
| `veit-bleistifte` | Close and dry: two pencils are laid side by side on a wooden desk, first one, then the other, precise and unhurried. |
| `kamera` | Close and dry: a 1930s folding camera fires its leaf shutter, one dry click, then the film is wound on. |
| `david-pfiff` | **Regie:** Auf zwei Fingern pfeifen. Zwei Pfiffe, jeder mit zwei Tönen: a³–d⁴, kurze Pause, a³–e⁴. Der erste Ton kurz, der zweite gehalten. Nicht schön, sondern bekannt: So pfeift einer, der weiß, dass seine Cousine ihn hört. |
| `blumau-ton` | **Regie:** Zwei Frauen mit Chorerfahrung, nicht mehr jung, summen mit geschlossenem Mund denselben Ton, g¹, jede für sich, ein Hauch auseinander. Ruhig, im Dunkeln, nicht traurig. Aufhören, wenn beide Luft brauchen. |
| `emil-uhr` | Close and dry: the lid of an old pocket watch springs open, the watch ticks quickly and finely, the lid closes. |
| `telefon-kurbel` | Close and dry: the hand crank of an old wooden wall telephone is turned, a faint trembling bell inside the box. |
| `telefon-klingelt` | An old wall telephone rings with two metal bells, two long rings, loud in a small kitchen. |
| `telefon-auflegen` | Close and dry: a heavy receiver is hung on the hook of an old wall telephone, the bell inside rings on very faintly. |
| `radio-bricht-ab` | **Regie:** Ein Radiosprecher holt Luft und beginnt mitten im Satz ein Wort. In der ersten Silbe ist Schluss. Kein Erschrecken, kein Ausblenden, harter Schnitt. Neutrale Stimme, keine echte Ansage nachsprechen. |
| `b-see-abend` | Slow deep wind inside an enormous rock crater at dusk, far below faint water against rock, vast and open. |
| `b-wind-karst` | Dry wind over bare limestone and thorn bushes in a mountain landscape in early spring, empty, calm. |
| `b-wind-ritze` | Wind heard from inside an abandoned stone house, searching for cracks, soft low whistling now and then. |
| `b-regen-glas` | Steady rain on a large glass roof heard from inside a high quiet hall. |
| `b-saal-menschen` | Eighty people sitting quietly in a lecture hall, wool coats, breathing, a programme sheet, no speech. |
| `b-projektor` | The cooling fan of an old slide projector, warm, slightly uneven. |
| `b-raum-holz` | Room tone of a quiet old room with wooden floor and furniture, almost silent. |
| `b-raum-stein` | Room tone of a quiet workshop with stone walls, cool, slightly larger. |
| `b-garten` | A walled garden early in the morning after rain, drops falling from branches, one distant blackbird. |
| `b-gasse` | A narrow lane of coppersmiths in an old bazaar, a dozen hand hammers near and far, each in its own rhythm, footsteps, unintelligible voices. |
| `b-kaffeehaus` | A small 1940s coffee house, low unintelligible conversation, cups and saucers, a tiled stove. |
| `b-druckmaschine` | A large flatbed printing press working behind a wall, steady heavy two-beat rhythm. |
| `b-bahnhof` | A wet railway platform before dawn, a small steam locomotive standing and breathing, a few travellers, no announcements. |
| `b-uhr` | A large mechanical wall clock in an empty room, exactly one tick per second, nothing else. |
| `b-zug` | Inside an old wooden narrow-gauge railway carriage, short rail joints in pairs, creaking wood, a small steam engine working uphill far ahead. |
| `b-neretva` | A wide, fast mountain river in a stony bed, steady, no waterfall. |
| `b-menge-singt` | **Regie:** Mindestens acht Männer und Frauen singen zusammen eine langsame, frohe Melodie ohne Worte, auf „la“ oder mit unverständlichen Silben. Eigene Melodie, kein bekanntes Lied, keine Hymne. Dreimal übereinanderlegen. Im Freien oder aus dreißig Metern aufnehmen. |
| `b-riva` | A small Adriatic harbour by day, short waves against a stone quay, ropes, one old boat engine chugging, sparse distant voices, no gulls. |
| `b-fuehrerhaus` | Inside the cab of a 1930s lorry driving slowly at night, rough four-cylinder engine, whining gears, a flapping tarpaulin. |
| `b-herd` | A wood fire in a cast-iron kitchen stove, low and warm, little crackling. |
| `b-radio-stimme` | **Regie:** Ein Mann liest mit ruhiger Nachrichtenstimme erfundene Silben, im Satzrhythmus, zwei Minuten lang. Kein verständliches Wort. Für das Spiel läuft es durch ein kleines Radio und ein geschlossenes Fenster. |
| `b-radio-walzer` | **Regie:** Kleines Ensemble oder Akkordeon spielt einen eigenen, einfachen Walzer in C-Dur, etwa 50 Takte pro Minute. Für das Spiel läuft er durch ein kleines Röhrenradio. |
| `b-stall` | A single calm horse in a small stable, heavy breathing, shifting weight on straw, one lazy fly, no neighing. |
| `b-keller` | The dense silence of a sealed cellar deep underground, very low, almost nothing. |
| `b-hof-stein` | The still air of a high hall carved into rock, large quiet space, no wind, no water. |
| `b-winterhof` | Water running somewhere inside rock, single drops in a large cold stone hall. |
| `b-zikaden-1937` | Cicadas in the midday heat of a Mediterranean mountain summer, one warm gust of wind. |
| `e-tropfen` | Close and dry: a single drop of water falls onto metal, stone or into water, isolated. |
| `pferd-schnaubt` | Close and dry: a horse snorts once, short and content, close, inside a small stable. |
| `putz-rieselt` | Close and dry: lime plaster trickles from a stone ceiling, a few grains bounce afterwards. |
| `projektor-wechsel` | Close and dry: a 1930s slide projector changes the picture: latch, sliding carriage, the glass slide drops into place. |
| `stuehle-klappen` | Wooden folding seats in a lecture hall flip up unevenly as people stand, many at first, then a few, and one much later than all others. |
| `druckpresse` | Close and dry: a hand printing press pulls one proof: roller, pressure, the sheet of paper peels off. |
| `telegraf` | Close and dry: an old telegraph writes on a paper strip: spring, armature clicks in irregular groups, running tape. |
| `glocke-laden` | Close and dry: a small brass bell on a spring above a shop door, shaken once as the door opens. |
| `glocke-tisch` | Close and dry: a brass reception desk bell is struck once and rings out in an empty lobby. |
| `koffer` | Close and dry: a full leather suitcase is set down on stone, the straps shift. |
| `rangierlok` | Far away at night a shunting steam engine gives five heavy exhaust beats, then buffers knock together. |
| `abfahrtspfiff` | A short whistle of a small steam locomotive, then the first movement of the train. |
| `motor-an` | A 1930s lorry engine is started, the starter fails twice, then the rough engine catches. |
| `laster` | A loaded 1930s lorry rolls slowly over gravel into a yard, tarpaulin and side boards rattle, it stops. |
| `ofen-eisen` | Close and dry: a cast-iron stove plate is dragged aside with an iron hook. |
| `fensterladen` | Close and dry: a wooden window shutter moves in the wind and taps its frame twice. |
| `seilwinde` | Close and dry: a hand winch under load, rope tension, a ratchet pawl falls into eight teeth one after another. |
| `korb-anschlag` | Close and dry: a large wicker and iron hoisting basket swings against a rock wall once and swings back. |
| `stein-tuer` | Close and dry: a massive stone door turns slowly on sand and comes to rest, restrained, no booming. |
| `stein-schieber` | Close and dry: a stone block the size of a loaf slides in its groove and stops. |
| `ui-ok` | Close and dry: a small wooden button is pressed onto felt, very short, warm, no pitch. |
| `ui-zurueck` | Close and dry: a small wooden button is released onto felt, lower and softer, no pitch. |
| `feldbuch-auf` | Close and dry: a cloth-bound notebook is opened, the spine creaks, thick pages separate. |
| `seite` | Close and dry: one page of a notebook is turned, soft, single. |
| `hinweis` | Close and dry: a pencil underlines one word on paper. |
| `karte-auf` | Close and dry: a linen-backed map is unfolded, two folds. |
| `gespeichert` | Close and dry: a paper clip is set, then a small firm stamp on cardboard. |
| `geladen` | Close and dry: a stiff index card slides out of a wooden card box. |
| `kapitel-tafel` | Close and dry: a glass slide clicks into a projector, then a soft breath of air. |
| `raetsel-klein` | Close and dry: something comes to rest: wood settles and a small latch finds its place, modest, satisfying, no chime. |
| `buch-zu` | Close and dry: a cloth-bound notebook is closed gently. |
| `klopfen-holz` | Close and dry: knuckles knock on a heavy old farm door from outside: twice, a pause, once more and weaker. |
| `klopfen-stein` | Three patient knocks with a stone heard through metres of solid rock, dull but clearly human. |
| `klopfen-einzeln` | Close and dry: one single knock with a stone on a stone wall, clear attack, short. |
| `hof-versinkt` | The ground gives way under a stone farmhouse: beams break, stones fall, then water closes over it, large but without explosion. |
| `donner-fern` | Distant thunder over a mountain lake, one soft crack, a long rolling echo. |
| `schlag-vom-see` | A very low shock felt through the ground, then one short dull blast two kilometres away, finally a little lime dust trickles, no rolling thunder. |
| `felsbruch` | Rock breaks close by, heavy pieces fall, rubble follows, then dust settles. |
| `windboe` | A gust of wind rises, strikes a taut rope and a hanging basket, and passes. |
| `wasser-steigt` | Water gurgles inside rock, runs into a stone channel and rises. |
| `licht-trifft` | Close and dry: a held breath of air in a quiet room, then one single tiny glass tone. |
| `unmoegliches-foto` | Close and dry: a soft shimmering swell growing backwards out of silence, cut off by one dry camera click. |
| `zug-vorbei` | A small narrow-gauge steam train passes through a river valley from left to right with an echo from the rocks. |
| `griff-haelt` | Close and dry: two hands grip each other hard, wool cloth strains under a hanging weight. |
| `bronze-faellt` | Close and dry: a heavy bronze object strikes a rock ledge once while falling, then nothing at all. |
| `riegel` | Close and dry: an old hand-forged iron bolt slides a long heavy way and lands with two final stops. |

## Anhang B: alt nach neu

Alle 110 alten Einzelklänge und wer sie im ersten Release ablöst. Die 23 alten Raumschleifen entfallen, ihre Nachfolger stehen in der [Raumtabelle](#44-alle-räume-was-wo-läuft). „Entfällt“ ist Absicht: An diesen Stellen ist Stille besser.

| Alt | Neu im ersten Release | Anmerkung |
| --- | --- | --- |
| `step_…` (7 Böden) und `run_…` (7 Böden) | `schritt-stein`, `schritt-holz`, `schritt-kies`, `schritt-fels` | nass wie Stein, Gras leise mit Kies, Teppich leise mit Holz |
| `take` | `aufheben` |  |
| `put` | `ablegen` |  |
| `reach` | `ablegen` | sehr leise |
| `cloth` | `stoff` | am Stall `pferd-schnaubt` |
| `breath` | `windboe`, `stoff` | im Keller bleibt es still, später `kerze-aus` |
| `climb` | `seil-spannt` | nur in einer Filmszene |
| `door` | `tuer-auf`, `tuer-zu` | im Freien nur drei Schritte, später `weg-frei` |
| `lever` | `hebel` |  |
| `select` | `wahl` |  |
| `eingesteckt` | `eingesteckt` |  |
| `abgegeben` | entfällt |  |
| `fuegt` | `fuegt` |  |
| `combine` | `ablegen` | später `zusammenlegen` |
| `use` | entfällt | der Gegenstand klingt selbst |
| `paper` | `papier-duenn`, `papier-fest` |  |
| `key` | `schluessel` |  |
| `glass` | `glasplatte` |  |
| `slide` | `schublade`, `stein-tuer` | später `rahmen-schieben` und `stein-schieber` |
| `turn` | `hand-finger` | am Lenkrad später `lenken` |
| `metal` | `bronze`, `eisen` |  |
| `switch` | `rastet-ein` | später `schalter` |
| `stamp` | `stempel` |  |
| `write` | `bleistift` |  |
| `drawer` | `schublade` |  |
| `fit` | `rastet-ein`, `hand-einlegen` |  |
| `rattle` | `klemmt`, `steine-loesen` | später `korb-anschlag` |
| `weight` | `eisen`, `hand-finger` | später `waage` und `hand-gelenk` |
| `lock` | `schloss`, `stein-tuer` |  |
| `tear` | `papier-fest` | später `reissen` |
| `coin` | `eisen` | später `muenze` |
| `talkOpen` | entfällt | später `blickkontakt` |
| `talkClose` | entfällt |  |
| `talkHover` | entfällt | später `antwort-zeigen` |
| `choice` | `antwort` |  |
| `cup` | `tasse` |  |
| `pour` | `tasse` | später `kaffee-einschenken` |
| `camera` | `kamera` |  |
| `hammer` | entfällt | nie abgespielt, steckt in `b-gasse` |
| `press` | `druckpresse` | später `kopierpresse` im Kontor |
| `telegraph` | `telegraf`, `papier-duenn` | beim Einstecken des Telegramms nur Papier |
| `develop` | `entwickler` |  |
| `water` | `wasser-steigt` | später `wasser-schwall` am Brunnen |
| `steam` | `dampf-leim` |  |
| `luggage` | `ablegen` | später `koffer` |
| `stuhl` | `stuehle-klappen` |  |
| `bell` | `glocke-laden`, `telefon-kurbel` | auf der Reisekarte Stille, später `glocke-tisch` und `e-strassenbahn` |
| `whistle` | `abfahrtspfiff` |  |
| `motor` | `motor-an` |  |
| `truck` | `motor-an` | später `laster` |
| `grate` | `hebel`, `putz-rieselt`, `stein-tuer`, `passt-nicht` | nur in Katas Küche noch Eisen, später `ofen-eisen` |
| `bread` | `brot-bricht` |  |
| `winch` | `seilwinde` |  |
| `chain` | `eisen` | später `kette` |
| `stone` | `stein-tuer`, `steine-loesen` |  |
| `fire` | `kerze-an` |  |
| `projector` | `projektor-wechsel` |  |
| `shutter` | `kamera`, `tuer-zu` | an vier Stellen gehört die Kamera hin, später `fensterladen` |
| `type` | entfällt | nie abgespielt |
| `menu` | `ui-ok` |  |
| `hover` | entfällt | später `ui-zeigen` |
| `click` | `ui-ok` |  |
| `back` | `ui-zurueck` |  |
| `bag` | `tasche-auf` |  |
| `bagClose` | `tasche-zu` |  |
| `book` | `feldbuch-auf` |  |
| `page` | `seite` |  |
| `hint` | `bleistift` | später `hinweis` |
| `save` | `gespeichert` |  |
| `load` | `seite` | später `geladen` |
| `map` | `papier-fest` | später `karte-auf` |
| `cut` | entfällt | später `blende` |
| `train` | `abfahrtspfiff` | später `zug-vorbei` |
| `knock` | `klopfen-stein`, `klopfen-holz` |  |
| `thunder` | `donner-fern` |  |
| `collapse` | `felsbruch`, `hof-versinkt`, `schlag-vom-see` |  |
| `splash` | `hof-versinkt` |  |
| `rope` | `seil-spannt` |  |
| `radio` | entfällt | nie abgespielt |
| `bolt` | `riegel` |  |
| `clasp` | `griff-haelt`, `schloss` | am roten Koffer das Schloss |
| `reveal` | `licht-trifft` |  |
| `magic` | `unmoegliches-foto` |  |
| `found` | `raetsel-klein` |  |
| `reject` | `passt-nicht` |  |
| `success` | entfällt | nie abgespielt, später `raetsel-gross` |
| `chapter` | `projektor-wechsel` | später `kapitel-tafel` |
| `end` | `buch-zu` |  |
| `kurbel` | `telefon-kurbel`, `hebel` | im Winterhof später `rad-drehen` |
| `telefon` | `telefon-klingelt` |  |
| `auflegen` | `telefon-auflegen` |  |
| `rangieren` | `rangierlok` |  |
| `klopf` | `klopfen-einzeln` |  |
| `einton` | `blumau-ton` |  |
| `ticken` | `emil-uhr` |  |
| `pfiffe` | `david-pfiff` |  |
| `ansage` | `radio-bricht-ab` |  |
