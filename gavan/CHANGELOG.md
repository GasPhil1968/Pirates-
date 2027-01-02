# Gavans letzter Gast · Änderungen

Stand: V5. Alle sechs Phasen sind gebaut und geprüft. Was noch fehlt, steht unter [Noch offen](#noch-offen).

## Grundlage

- Die eine große `index.html` ist in Quellen zerlegt: Gerüst, CSS, Schriften, Bilder, Engine, Ton und je Kapitel eine Datei.
- `tools/build.mjs` setzt daraus ohne fremde Pakete wieder eine einzige Datei zusammen. Der erste Neuaufbau war Byte für Byte gleich mit V4.
- Automatische Prüfungen spielen das Spiel über die Oberfläche durch, mit Maus und mit Touch.

## Phase 1 · Fehler und Brüche

Stand in Git: Commit `927cff9`, Markierung `gavan-v5-phase1`

**Handlung**

| In V4 | Jetzt |
| --- | --- |
| Kata will das Brot bringen, „sobald es dunkel ist“. Der Weg dauert aber zwei Tagesmärsche. | Jures Milchwagen fuhr das Brot über den Berg, bis die Armee Jure holte. Jetzt tragen es Jakov und Ester hinüber, vier Nächte zu Fuß. |
| Niemand sagt, warum die sechs ausgerechnet am See unterkommen. | Sie blieben eine Nacht bei Kata und gingen dann in den Hühnerstall. Doras Brief nennt ihn als Ausweichort. |
| Niko unterschreibt die Leerfahrt und lässt den eigenen Wagen stoppen. | Wagen 17 holt jeden Samstag Kisten für ihn selbst. Den Schein dafür unterschreibt deshalb nur er. Vom Übergewicht erfährt er durch den Wiegeschein, als der Wagen schon unterwegs ist. |
| Ibro hat Fahrkarten „vergessen“, die er selbst versteckt hat. | Er schweigt mit Absicht. Am Siegel hängt der Name seines Sohnes Sead, darum darf er weder reden noch selbst an die Plane. |
| Doras Rolle und Davids Stand sind unklar. | Dora hat ihre Wiener Pension vor drei Jahren verloren, führt seit dem Herbst Nikos Bücher und ist selbst auf der Flucht. David ist Esters Vetter, hat ein Zimmer in Split und sollte die fünf zur Küste bringen. |
| Die Bronzehand ist 400, 500 oder 800 Jahre alt. | Überall fünfhundert. |
| Die Bilder zeigen Regennacht und Abendsonne, der Text spricht von Mittag. | Kapitel I beginnt um sechs Uhr früh. Zur Stadt hin hängt noch das Gewitter, im Garten scheint schon die Sonne. Den Mond im Archivfenster habe ich wegretuschiert. Der Auftrag für ein richtiges Morgenbild steht in [ASSETS_TODO.md](ASSETS_TODO.md). |
| Das „Grüne Handrad“ ist golden gemalt. | Es heißt „Handrad am Brunnen“. Beschreibung und Farbrest am Eisenstift sprechen beide von Goldbronze. |
| Der Eisenstift hinter dem Bild kommt aus dem Nichts. | In der Fundkartei steckt ein Laufzettel des Gartenbaus, und am Handrad hängt eine leere Kette. |

**Bedienung**

- **Gespräche** kehren nach jedem Thema zur Liste zurück, bis du gehst. Gefragtes ist abgedunkelt, die Begrüßung fällt nur einmal.
- **Verben** stehen nicht mehr doppelt da und verraten die Lösung nicht mehr. Die Felswand hat jetzt „Nähertreten“, der Stećak „Abtasten“. Aus „Rahmen ziehen“, „Rahmen richten“ und „Haken lösen“ wurden „Bedienen“ und „Anfassen“.
- **Hinweise,** die man zum Weiterkommen braucht, nennt jetzt auch der gescheiterte Versuch.
- **Das Verbmenü** steht neben dem Ziel und verdeckt weder Köpfe noch Knöpfe.
- **Jakov** hält Abstand zu Figuren und Möbeln. Ein Möbelstück verdeckt ihn nur noch, wenn er wirklich dahinter steht. Alle Räume sind darauf geprüft.
- **Introtafeln** stehen so lange, wie man zum Lesen braucht. Antippen blättert weiter.
- **Die offene Frage** im Feldbuch richtet sich danach, was Jakov schon gesehen und versucht hat.

**Außerdem gefunden**

- Für den 27. März 1941 habe ich keinen Beleg gefunden, dass Lastwagen beschlagnahmt wurden. In Mostar ist das jetzt ein Gerücht, und Jure wird einberufen.
- Die sechs Fahrkarten gelten für den Autobus von Mostar nach Split. In V4 stand nicht dabei, wozu sie gut sind.
- Das Stadtpanorama auf der Ortskarte war in neueren Browsern unsichtbar, auch in V4. Es ist wieder da.

## Phase 2 · Aufbau

Stand in Git: Commit `7c87911`, Markierung `gavan-v5-phase2`

- **Aus Kapitel I sind drei geworden:** I „Der Mann auf dem Glas“, II „Die Stunden am Basar“, III „Der Bogen ohne Namen“. Das Spiel hat damit sieben Kapitel. Kapitelmenü, Zählung, Ortskarte, Hilfe und Spielanleitung ziehen mit.
- **Die Siegelkette ist kürzer:** vier Schritte und drei Gegenstände weniger. Entweder findet Jakov den Siegelstock im Brunnengitter, oder er sagt Ester, wer ihren Namen gestrichen hat. Dann gibt sie die Platte frei.
- **Ester wartet nicht mehr.** Sobald die Kartei gelesen ist, sucht sie in der Restaurierung selbst nach ihrer Unterschrift.
- **Spielstände** haben ein neues Format. Alte Stände aus V1 bis V4 öffnen sich als „Älterer Stand“ am Anfang des erreichten Kapitels.
- **Jedes Kapitel** beginnt mit einer festen Tasche. Entscheidungen, die später zählen, wandern mit.

## Phase 3 · Esters Lage

Stand in Git: Markierung `gavan-v5-phase3`, siehe [Noch offen](#noch-offen)

| Kapitel | Neu |
| --- | --- |
| I | Warum David in Split wohnt · „Sechs Betten“ · die gedruckte Haggada von 1898 im Archiv, der Tresor und Lejlas Satz „Dann ist sie auf Reisen“ · sieben Stühle zu Pessach |
| II | Das Radio gegenüber, und Rahela sagt einmal ohne Umschweife, wovor sie Angst hat · Fach elf für Ester |
| III | Die Bank um zehn nach zwei in der Nacht: vier Jahre Ruf, kein Tag für ihre Lage · die übrige Passhülle |
| IV | Drei Minuten am Telefon mit Esters Mutter, zwei Wege dorthin |
| V | Zimmer sieben, bezahlt bis Ende April · das Passbild, zwei Wege dorthin |
| VI | Katas Kammer, das Angebot, über das niemand spricht |
| VII | Veit prüft Jakov, und hinter seinem Rücken holt Ester den Achsstift. Oder er führt seinen Motor vor. · Vier Flüchtlinge bekommen Namen und je einen eigenen Satz |
| Epilog | Der Morgen des 6. April ist spielbar. Ester bekommt drei Angebote und geht ihren eigenen Weg. Danach zehn Schlusstafeln ohne Musik |

- **Hineinreden:** In drei Gesprächen steht der Knopf „Etwas sagen“ im Bild. Wer ihn drückt, verliert einen Satz.
- **Frühere Antworten zählen.** Ester weiß auf der Bank, wie oft Jakov sich entschuldigt hat. Was er dort sagt, kommt am Morgen des 6. April zurück.
- **Veit** nennt Ester nie beim Namen und antwortet nie ihr.
- **Quellen:** Die wichtigsten habe ich nach der Netzfreigabe am Original gelesen. Zwei Angaben sind danach berichtigt, siehe [DESIGN 7.1](DESIGN.md#71-wie-sicher-ist-das-alles).
- **Vier neue Familiennamen:** In den Opferdatenbanken stehen eine Selma Lindner und eine Elsa Marbach. Die Schwestern heißen deshalb Blumau, das Ehepaar Lichtenau.
- **Bilder, die noch fehlen,** sind im Spiel beschriftet: dunkle Kacheln für neue Gesichter, gestrichelte Felder für Gegenstände, getönte Ausschnitte für Orte.
- **Spielstände** behalten ihr Format. Vor der Schwelle wird zusätzlich gesichert, damit „Zurück zur Schwelle“ auch nach dem Epilog noch geht.

## Bedienung und Bewegung

Zwischen Phase 3 und 4 eingeschoben. Neue Dateien statt Umbauten: Jeder Teil lässt sich für sich ändern oder abschalten.

**Tippen und Halten** (`bedienung.js`, `personen.js`)

| Bisher | Jetzt |
| --- | --- |
| Tippen auf eine Figur öffnet ein schwebendes Feld mit „Ansehen“ und „Ansprechen“. | Tippen spricht an, nimmt oder benutzt. Langes Drücken sieht an. Das Feld gibt es nicht mehr. |
| Was ein Ziel ist, zeigt nur das Auge oben rechts. | Unter Finger oder Maus wird das Ziel hell, ein kleines Schild nennt es. Beim Halten schließt sich ein Ring, dann kommt die Beschreibung. Das Schild weicht Köpfen, Tasten und dem Finger aus. |
| Personen haben keine Einträge im Feldbuch. | Wer eine Figur zum ersten Mal ansieht, bekommt einen Eintrag. |
| Nikos Hand und der Riegel haben je zwei Knöpfe. | Einmal tippen wählt, noch einmal tippen bestätigt. Ein Versehen beendet das Spiel nicht. |

- Am Rechner sieht die rechte Maustaste an, auf der Tastatur die Taste A.
- Eine Zeile im ersten Raum erklärt Tippen und Halten. Sie kommt einmal und hält nichts auf. Hilfe und Anleitung sagen dasselbe.
- Jedes Ziel ist auf Tablet und Telefon mindestens 44 Punkte groß.

**Tasche** (`rueckmeldung.js`)

- Aufnehmen, Abgeben und Kombinieren zeigen das Stück kurz über der Tasche, die dabei aufleuchtet. Dazu kommt ein leiser Ton aus der Tonregie. Das geht auch bei geschlossener Tasche.
- Passen zwei Stücke nicht zusammen, rücken sie wieder auseinander, und das Schild sagt „Bleibt, wie es ist“.

**Reisekarte** (`reise.js`)

- Vor den Kapiteln II bis VII wächst eine rote Linie von der letzten zur nächsten Station. Der bisherige Weg liegt blass darunter. In Sarajevo ist es ein Stadtplan, danach das Land bis zum See.
- Das erste Tippen zieht die Linie zu Ende, das zweite beginnt das Kapitel. Ohne Tippen geht es nach wenigen Sekunden weiter.
- Küste, Flüsse und Straßen sind bis zu den gemalten Karten nur angedeutet und als Platzhalter beschriftet. Beide Aufträge stehen in [ASSETS_TODO.md](ASSETS_TODO.md).

**Räume** (`leben.js`)

- In allen 16 Räumen und in den gemalten Zwischenbildern bewegt sich etwas, in jedem etwas anderes: Kirschzweige und Brunnen im Garten, Vorhänge und Laterne im Kaffeehaus, Kannen und Laubschatten in der Marktgasse, Fotos an der Leine im Atelier, Boote und Palmen am Kai, Chilischoten und Feuerschein bei Kata.
- Nichts davon ist neu gezeichnet. Jede Ebene ist ein weich auslaufender Ausschnitt desselben Gemäldes und liegt über seiner eigenen Stelle.
- Regen, Staub, Lampen und Wasserglanz aus V4 bleiben.

**Figuren** (`mimik.js`)

- Jede Figur atmet, verlagert das Gewicht und neigt gelegentlich den Kopf, jede in eigenem Takt. Der Kopf kommt aus derselben Bildtafel und dreht sich am Hals.
- Kommt Jakov nah, hebt sie den Kopf zu ihm und atmet einmal auf. Steht er in ihrem Rücken, geht der Kopf nach hinten. Geht er weg, ist alles wie zuvor.
- Wer spricht, nickt im eigenen Takt, solange die Zeile zu lesen ist. In den Porträts bewegt sich der Mund, und beide blinzeln. Auf der Bühne sind die Augen dafür zu klein.
- Füße, Laufflächen, Haltepunkte und Tippflächen sind unverändert.

**Schalter in den Einstellungen**

- „Atmosphäre und Animationen“ hält alles an. Wer am Gerät weniger Bewegung eingestellt hat, beginnt so.
- „Figuren reagieren auf Nähe“, „Reisekarte · Bewegt/Still“ und „Taschen-Hinweise“ gelten einzeln.
- Schafft ein Gerät zweimal hintereinander keine dreißig Bilder in der Sekunde, bleiben die Gemälde bis zum nächsten Laden still.

## Phase 4 · Die Schicht „Fate of Atlantis“

Stand in Git: Markierung `gavan-v5-phase4`, siehe [Noch offen](#noch-offen)

- **Spielbarer Auftakt „Achtzig Stühle“** (`auftakt.js`): der Vortrag am 22. März. Ein Dia steht auf dem Kopf, die hinteren Reihen sehen die Bronzehand nicht, und nach jeder Antwort klappen Stühle hoch. Der Letzte, der sitzen bleibt, ist Dr. Veit. Danach drückst du am See den Auslöser.
- **Die Bronzehand lässt sich stellen** (`hand.js`): Nahansicht mit fünf Fingern und Gelenk, große Tippflächen. Sie kommt im Vortrag, am Stećak und an der Tür am See vor und wird jedes Mal schwieriger. Passt sie nicht, sagt sie, woran es liegt.
- **Die Sage als Leitdokument** (`sage.js`): eigene Seite im Feldbuch mit drei Fassungen, die sich widersprechen. Klopfzahl, krummer Finger und Reihenfolge der Höfe wechseln mit jedem Spielstand. Das Zeichen über der Tür sagt, wessen Fassung dort gilt.
- **Veit in jedem Kapitel:** ein Leihzettel im Archiv, eine Begegnung in der Gasse, seine Stimme am Telefon der Pension, eine liegen gelassene Kruste bei Kata. Jedes Mal schuldet Jakov ihm ein anderes Buch, und nie sagt er Esters Namen.
- **Drei Gespräche, die man verlieren kann** (`gespraech.js`): Rahela prüft, ob Jakov vor Fremden Namen nennt. Vuk hört erst zu, wenn ein Satz mit „Wenn jemand“ anfängt. Mit Veit wird um Motor, Gelenkstift und zwei Arbeiter gehandelt. Nach einem Fehlgriff geht es in derselben Runde mit anderen Sätzen weiter. Steckenbleiben kann man nirgends.
- **Musik** (`musik.js`): Davids Zeichen als kurzes Thema, dazu „Unterwegs“ im Siebenertakt und „See“ mit zwei Stimmen. Alles wird beim Spielen berechnet, ohne Tondateien. Eigener Schalter in den Einstellungen. Bank, Telefonate, Radio, Schwelle und Schlusstafeln bleiben still.
- **Fundpunkte** (`fund.js`): Das Feldbuch zählt auf einer eigenen Seite 21 andere Wege über alle Spielstände hinweg und sagt, wie viele je Kapitel noch offen sind.
- **Zweite Lösung am See:** Wer mit Veit richtig handelt, bekommt den Gelenkstift zurück. Dann braucht die Hand Doras Knopf nicht.
- **Kapitelmenü:** Der Auftakt steht als eigener Eintrag vor Kapitel I.

## Phase 5 · Neue Inhalte

Stand in Git: Markierung `gavan-v5-phase5`, siehe [Noch offen](#noch-offen)

- **Acht Kapitel statt sieben.** Neu ist VII „Drei leere Höfe“, der Fußweg über den Zavelim. Der See ist jetzt Kapitel VIII. Spielstände haben das Format 3, ältere öffnen sich am Anfang ihres Kapitels.
- **Zwei Wege ab dem Bahnhof Sarajevo:** Entweder fahren Jakov und Ester zusammen, oder Ester schlägt vor, allein vorzufahren. Mostar, Split und die Ankunft in Roško Polje spielen sich dann anders. Ab Kapitel VII gehen sie gemeinsam.
- **Mostar** (`mostar-orte.js`): Nikos Kontor in zwei Zuständen, der Tabakladen, die Brücke mit Sead und Veits Blatt im Schatten. Niko tritt schon hier selbst auf. Was Jakov ihm vorlügt, hält er ihm am See vor.
- **Split** (`split-orte.js`): das Café an der Riva, die Beschattung über vier Stationen und das gelegte falsche Kuvert. Ob der Durchschlag an Ibro oder an Vuk geht, entscheidet über die Nachtfahrt und darüber, wer am See steht.
- **Rückblende 1937** (`grabung.js`): das Huhn im Förderkorb, die zwei Finger am Relief und der Korrekturbogen. Den Strich durch Esters Namen zieht der Spieler selbst.
- **Kapitel VII** (`hoefe.js`): der gedeckte Tisch, das Pferd in der Stube, der Grenzstein. Jeder Hof zeigt ein Zeichen, und die Sage sagt, wohin es weist. Wer sich verläuft, steht am Morgen wieder am selben Hof.
- **Zwischenspiel im Keller** (`keller.js`): Der Spieler ist David. Fünf Stimmen, ein Zwieback, eine Kerze, ein Luftzug.
- **Gavans Höfe** (`gavan.js`): Vorhof, Sommerhof, Winterhof und die letzte Tür. Jakov arbeitet innen, draußen hilft Ester, oder Dora, wenn Veits Motor läuft. Jeder Raum hat zwei Lösungen.
- **Die Rettung** (`rettung.js`): Korb, Waage und sechs Menschen mit verschiedenem Gewicht. Jede falsche Fahrt bekommt einen Widerspruch mit Grund. Mit der alten Winde geht genau eine Reihenfolge, mit den Bergleuten gehen sechs, mit dem Motor zwei.
- **Niko am See** ist ein Gespräch statt einer Tafel. Jakov fragt ihn, was er hier retten will: das Buch, den Bruder oder sich selbst.
- **Die Wahl an der Schwelle kostet etwas.** Wer die Hand nimmt, verliert die Bronzehand, und ohne Seads Hilfe auch Doras Buch. Wer den Riegel schiebt, sagt es seiner Mutter selbst. Wer oben hilft, hängt an Berichtigung, Sead, Durchschlag und dem Handel mit Veit.
- **Drei Szenen mit Tempo** (`eile.js`): Flucht aus dem Fuhrhof, Fahrt ohne Licht, der Korb am Seil. Ein Fehlschlag setzt sofort neu an. In den Einstellungen gibt es dafür den ruhigen Modus ohne Zeitgrenze.
- **Neue Räume** haben bis zum gemalten Bild einen beschrifteten Platzhalter aus vorhandenem Material.

## Phase 6 · Abschluss

Stand in Git: Markierung `gavan-v5-phase6`, siehe [Noch offen](#noch-offen)

- **Stimmen:** Die Pointe „Eben.“ gehört nur noch Kata. Jede Figur mit eigener Stimme hat mindestens eine Szene ohne Pointe. Neu sind sechs: Vito über die Verordnung, die er im Oktober gesetzt hat. Hamdija über sein Auftragsbuch. Branko über seinen Sohn. Anka hält am Morgen des 6. April eine gesperrte Leitung offen. Dazu der Bote auf der Kirchenstufe und Vuks Mann auf der Nachtfahrt.
- **Hilfe** im Spiel und `Spielanleitung.txt` sind neu geschrieben. Sie nennen die drei Szenen in Echtzeit und den ruhigen Modus. Der Satz „kein Zeitdruck und keine separaten Logikspiele“ ist fort.
- **Mitwirkende** haben ein eigenes Fenster in den Einstellungen. Dort steht auch, was erfunden ist und was nicht.
- **Version V5** auf dem Titelbild, im Seitentitel und in der Anleitung.
- **Neue Bilder genügen als Datei.** Das war zugesagt und ist jetzt geprüft: mit einem Testbild für jeden der 82 Aufträge. Drei Stellen fehlten und sind ergänzt: die Ausgabebücher in der Restaurierung, der Hintergrund hinter der Bronzehand und der Gelenkstift.
- **Figurenbögen mit mehreren Haltungen** hätten nur das erste Feld gezeigt. Das war bisher nicht zu sehen, weil alle neuen Figuren noch Platzhalter sind. Behoben. Wer sitzt, bleibt jetzt auch beim Reden sitzen.
- **In der Backstube** rücken David und Emil gleich nach dem Gespräch an ihren neuen Platz, nicht erst nach dem Neuladen.

## Demo mit Kapitel I

- Als einzelne Datei: `node tools/build.mjs --demo 1`
- Als vollständige Auslieferung für Netlify: `node tools/build.mjs --demo 1 --netlify --zip <datei.zip>`
- Die Demo endet mit einer eigenen Tafel und hat eigene Spielstände. Kommt später das ganze Spiel unter dieselbe Adresse, löst es die Demo ab. Beim ersten Besuch danach erscheint noch einmal die Demo, ab dem zweiten das ganze Spiel. Stände aus V4 bleiben erhalten.

## Entwurf und Bildaufträge

- [DESIGN.md](DESIGN.md): Kapitelplan, alle Dialoge der Phase 3 im Wortlaut, Raum- und Rätselpläne, Wegeplan, Stimmenblatt, Belege. Was beim Bauen anders wurde, steht in Abschnitt 9.
- [ASSETS_TODO.md](ASSETS_TODO.md): ein Auftrag für jedes fehlende Bild, mit Lageskizzen in `entwurf/skizzen/`.

## Prüfstand

Gefahren am 1. Januar 2027 auf den fertigen Auslieferungen von V5. Ganzes Spiel: Fassung `aa44b7ceb355`, Datei für Datei gleich mit dem Inhalt des ZIP. Demo: `28b9cac4bf7f`.

| Prüfung | Was sie tut | Ergebnis |
| --- | --- | --- |
| `durchlauf.mjs` | Zehn Reisen durch den Auftakt, alle acht Kapitel und den Morgen des 6. April, zu zweit und allein, mit Maus und mit Touch. Jedes Paar großer Entscheidungen kommt mindestens einmal zusammen vor. | bestanden, 141 Paare, zehn verschiedene Schlüsse, keine Konsolenfehler |
| `durchlauf.mjs --bilder` | Dieselben zehn Reisen mit einem Testbild für jeden Auftrag aus ASSETS_TODO.md | bestanden, alle 83 Bilder werden geholt, kein Platzhalter bleibt übrig. `keller-offen` zählt über seine Fassung ohne Kerzenlicht, das ist mit einer Reise nachgeprüft. |
| `rettung.mjs` | Rechnet jede Reihenfolge am Korb und jede Fassung der Sage durch und vergleicht sie mit den Lösungen im Feldbuch | bestanden, 18144 Vergleiche |
| `sackgassen.mjs` | 36 Läufe spielen erst wahllos drauflos und lösen das Kapitel dann aus genau diesem Stand | keine Sackgasse |
| `musik.mjs` | Rechnet alle drei Stücke, misst Lautstärke und Tonhöhe, prüft den Schalter und die stillen Stellen | bestanden, 39 Prüfungen |
| `altstaende.mjs` | Öffnet echte Spielstände aus V4 | alle 26 Fälle bestanden |
| `offline.mjs` | Spielt ohne Netz, auch aus der einzelnen `index.html` | bestanden |
| `demo.mjs` | Spielt die Demo auf beiden Wegen, mit Maus, mit Touch und im Telefonformat | bestanden |
| `adresse.mjs` | Legt V4, Demo und ganzes Spiel nacheinander unter dieselbe Adresse | bestanden, alte Stände bleiben erhalten |
| `statisch.mjs` | Prüft Quelltexte, Gegenstände, Bilder, gesperrte Wörter und die Länge der Dialogzeilen | bestanden |
| `bedienung.mjs` | Tippt und hält auf Tablet, Telefon und mit der Maus: jede Figur ansprechen und ansehen, Gegenstände benutzen, Erklärung, weggezogener Finger, verspäteter Klick | 2140 Prüfungen, keine Befunde |
| `raetsel.mjs` | Hand in sechs Umgebungen, Steintisch und Korb auf fünf Bildschirmen: Trefferflächen, Überdeckungen, Tasten, richtiger und falscher Versuch, Wegstecken | bestanden, 625 Prüfungen |
| `menue.mjs` | Hauptmenü und Tafeln auf fünf Bildschirmen, das Intro auf sechs: Dauer, Text im Bild, keine Bildkante, kein Sprung ins Menü | bestanden, 485 Prüfungen |
| `reise.mjs` | Jede Reisekarte bewegt und still, Überspringen mit einem Tipp, Lage der Linie auf der Karte | bestanden, 175 Prüfungen |
| `rueckmeldung.mjs` | Aufnehmen, Ablegen und Verbinden bei offener und geschlossener Tasche, mit und ohne Schalter | bestanden, 45 Prüfungen |
| `leben.mjs` | Bewegung in allen Räumen, Atmen, Blinzeln, Sprechen, Reaktion auf Nähe, alle Schalter, Sparsamkeit auf langsamen Geräten | bestanden, 399 Prüfungen |

Nicht geprüft: das Spiel auf einem echten Tablet und bei Netlify selbst. Touch, Bildschirmgrößen und Webserver sind hier nachgestellt. Musik und Geräusche sind gemessen, aber nicht mit dem Ohr abgehört.

## Nach V5 · Ester geht

Elf gemalte Bewegungsblätter aus ChatGPT, 88 Einzelbilder. Der Auftrag dazu steht in [CHATGPT-ESTER.md](CHATGPT-ESTER.md). Bisher stand Ester in jedem Raum einfach da oder verschwand in einer Blende.

- **Sie geht auf eigenen Füßen,** in alle acht Richtungen, um Möbel und Menschen herum. In Mostars Frachthof, an der Riva, in der Pension und auf den drei Höfen kommt sie hinter Jakov herein und geht an ihren Platz. Reden kann sie dabei, und ansprechen lässt sie sich auch schon.
- **Kapitel I:** Sie verlässt den Saal durch die Tür. In der Restaurierung steht sie mit dem Ausgabebuch in der Hand, fährt mit dem Finger über die Zeile und blättert um. Nach dem Geständnis geht sie mit Lejlas Schlüssel hinaus, kommt mit der Platte zurück und hält sie Jakov hin. Zum Leuchttisch geht sie voraus.
- **Mostar:** Sie geht selbst an den Wandapparat, und Jakov macht ihr Platz. Im Hof bei Nacht schleicht sie geduckt mit.
- **Dritter Hof und Ruine:** Beim Schlag vom See duckt sie sich. Während Jakov Dr. Veit beschäftigt, zieht sie hinter dessen Rücken Stück für Stück den Stift aus der Säule.
- **Wenn sie wartet,** streicht sie eine Strähne zurück, putzt das Objektiv, prüft das Licht, stemmt die Hand in die Hüfte, wechselt die Platte oder sieht sich um. Auf der Riva bleibt die Kamera in Ruhe, und ab den Höfen wechselt sie keine Platten mehr, weil nur drei übrig sind.
- **Mit „Lauftempo: Schnell“** rennt sie. Wem ein Gang in einer Szene zu lange dauert, der tippt, dann geht es dreimal so schnell.
- **Dabei berichtigt:** Im Saal tritt Jakov aus der Tür, bevor sie hinausgeht. Wem er etwas gibt, den sieht er dabei an. Den Bleistift im Saal und den Frachtblock in Mostar nimmt er vom Tisch, statt davor zu knien.
- **Feldbuch:** „Die Sage“ und „Andere Wege“ öffnen wieder. Seit den Ruhebewegungen hatten zwei Funktionen denselben Namen. `tests/statisch.mjs` meldet das jetzt.
- **Rennen:** Die Beine laufen nicht mehr schneller, als beide vorankommen.
- **Noch nicht benutzt:** wie sie etwas aufhebt und wie sie schiebt. Dafür gibt es noch keine Szene.
- **Technik:** `geht`, `esterAb` und `kommtMit` in `src/js/bewegung.js`. `tools/bewegung.py` gleicht Esters Farben nach Stoffen an: Jacke, Rock, Bluse, Haut und Haar einzeln. `tests/bewegung.mjs` prüft jetzt beide.

## Nach V5 · Jakov bewegt sich

Zehn gemalte Bewegungsblätter aus ChatGPT, 80 Einzelbilder. Der Auftrag dazu steht in [CHATGPT-JAKOV.md](CHATGPT-JAKOV.md).

- **Wenn er wartet,** reibt er sich den Nacken, rückt die Tasche zurecht, schreibt ins Notizbuch, verschränkt die Arme oder lockert das Halstuch. Von vorn sieht er sich um oder fährt sich durchs Haar. Draußen in der Kälte haucht er in die Hände, in Archiv, Restaurierung, Druckerei, Post und Kontor liest er einen Zettel.
- **Wenn er etwas anfasst,** richtet sich der Griff nach der Höhe: Am Boden kniet er, über dem Kopf streckt er sich. Gibt er jemandem etwas, holt er es aus der Tasche und hält es hin. An Seilwinde und Presse zieht er mit dem ganzen Gewicht, und das Handrad am Brunnen wirft ihn einen Schritt zurück, solange der Stift fehlt.
- **Mit „Lauftempo: Schnell“** rennt er, außer genau auf uns zu oder von uns weg.
- **Im Hof bei Nacht** schleicht er geduckt und hockt hinter jeder Deckung.
- **Am Grenzstein** stemmt er sich gegen den Stein. Der Schlag vom See holt ihn auf Hände und Knie.
- **Noch ohne neue Bilder:** der See. Dort trägt er den Verband, und bis es diese Blätter gibt, bleiben die alten Haltungen.
- **Technik:** `src/js/bewegung.js`, `tools/bewegung.py` (löst den grünen Grund, gleicht die Farben jedes Bilds an die ruhige Haltung an) und `tests/bewegung.mjs`. „Atmosphäre und Animationen“ schaltet auch das ab.

## Nach V5 · Ruhebewegungen und stille Hintergründe

Bisher sprang alle drei Sekunden irgendeine Figur in ihre Sprechhaltung, auch wenn niemand redete. Diese Uhr ist weg.

- **Eine Geste alle 8 bis 15 Sekunden,** nie zwei zugleich, nie dieselbe zweimal nacheinander. Ansprechen oder Losgehen beendet sie sofort.
- **Lejla** neigt den Kopf, fährt mit dem Finger zwei Zeilen entlang, hebt kurz die Schultern. Kommt sie im Auftakt mit der Bronzehand aus den Reihen zurück, steht sie einen Moment da und dreht sie.
- **Ester** berührt ihre Nase, rückt den Kameragurt zurecht, beugt sich leicht vor. Selten macht sie ein Foto.
- **Jakov** verlagert das Gewicht, schiebt die Hände in die Hosentaschen, sieht sich um. In Archiv, Saal, Restaurierung und am Leuchttisch hebt er müde die Schultern. Mit dem Verband am See bleiben die Hände draußen.
- **Dr. Veit** hält an der Brücke jetzt das gefaltete Blatt, von dem der Text spricht, und bewegt es ein wenig. Den Kopf senkt er nur selten.
- **Rahela** streicht die Hände am Kleid ab. Eine Schürze ist ihr nicht gemalt.
- **Dora** schiebt die Hände tiefer in die Manteltaschen. Alle anderen neigen den Kopf oder wechseln das Standbein.
- **Brunnen:** Ringe, wo die Fäden ins Becken fallen, und Tropfen aus dem nassen Baum. Hält das Handrad, versiegt das Wasser, und das Becken steht. Nach dem Griff ins Gitter läuft es wieder. Die gemalten Wasserfäden bewegten sich schon vorher, lagen aber hinter dem Ausschnitt des Brunnens und waren nicht zu sehen.
- **Vortragssaal:** Das Projektorlicht atmet auf Leinwand und Parkett, solange der Projektor läuft. Einzelne Zuhörer neigen den Kopf, neun im vollen Saal, drei am Ende.
- **Archiv:** mehr Staub im Licht, und selten zieht eine schwere Wolke am Fenster vorbei. Dann dunkelt auch der Fleck auf dem Boden.
- **Roter See, Prolog und Felsenschacht:** Tief unten hebt sich sehr langsam etwas Dunkles unter der Fläche und sinkt wieder.
- **Technik:** `src/js/ruhe.js` und `src/css/ruhe.css`. Gesten sind Ausschnitte der gemalten Tafeln, bewegt werden nur Lage, Drehung, Größe und Deckkraft. Ein neues Bild: `court-still.webp`, von `tools/flicken.py` aus dem Gartenbild gemacht. Ein Satz am Handrad sagt jetzt, dass der Pegel unter dem Gitter sinkt.
- **Abschalten:** „Atmosphäre und Animationen“ in den Einstellungen, wie bisher.

## Nach V5 · Was Jakov selbst angeht

Am Anfang war zu leise, warum ihn die Sache betrifft. Keine neuen Rätsel und Szenen, nur Zeilen und Feldbuch:

- **22. März:** Dass der Stift im Handgelenk fehlt, bemerkte bisher nur, wer die Hand nach Veits Besuch noch einmal ansah. Jetzt merkt Jakov es spätestens beim Einpacken, und beide Male fällt Veits Name. Selbst nachzusehen bleibt ein anderer Weg im Feldbuch.
- **25. März:** Ester nennt die Uhrzeit ihrer Aufnahme, fünf nach sechs. Um fünf nach sechs hat Jakov vor achtzig Leuten den See umgedreht. Also stand dort einer an seiner Stelle.
- **Ausgabebuch:** Jakov braucht die Platte von 1937, um zu zeigen, was auf der neuen nicht stimmt. Mit falschem Namen beweist sie nichts.
- **Brunnen:** Lejla sagt, wohin das Wasser etwas mitnimmt. Nachsehen muss man selbst. Zum leeren Handrad gibt es eine Notiz, die auf den Laufzettel im Archiv verweist.
- **Offene Fragen:** zwei nach dem Vortrag, je nachdem, ob man den Stift schon vermisst, und eine neue am Morgen.

## Nach V5 · Karten im ganzen Spiel, alle Kapitel offen

**Karten**

- **Mostar und Split** haben jetzt eine Ortskarte wie Sarajevo. Es sind Jakovs eigene Skizzen auf dem alten Papier, darunter liegt die Landkarte mit einem roten Ring um die Stadt. Vier Orte je Stadt, mit Lampe, Rotstift und Weg. Die Türen im Bild funktionieren weiter.
- **Schlösser gelten auch auf der Karte:** Nikos Kontor steht auf „Eintritt nach Anruf“, dann auf „Abgeschlossen“, und mit dem Schlüssel in der Tasche schließt Jakov auf. Der Tabakladen und der Weg dem Boten nach erscheinen erst, wenn es sie gibt.
- **Ab Roško Polje** zeichnet er mit: das Dorf, die drei Höfe, den See, jede Nacht ein Stück. Was noch kommt, steht nicht darauf. Wählen kann man hier nichts, denn zurück geht es nicht.
- **Gavans Höfe** haben einen Plan, der Raum für Raum entsteht. Draußen auf dem Sims geht ein roter Punkt mit.
- **Keine Karte** gibt es im Auftakt, in der Rückblende, bei David, an der Schwelle und im Epilog.
- Neu: `src/js/ortsblaetter.js`, zwei Aufträge, die es nur schöner machen (`plan-mostar`, `plan-split`). `tests/ortskarte.mjs` prüft 18 Lagen auf fünf Bildschirmen. Im Durchlauf gehen fünf der zehn Reisen in Mostar und Split über die Karte, und die Suche nach Sackgassen springt auch dort von Ort zu Ort.

**Kapitel**

- Im Hauptmenü stehen alle Kapitel offen. Wo man schon war, gelten die Entscheidungen von damals. Wer weiter vorn einsteigt, bekommt den geraden Weg dorthin: Ester begleitet Jakov, sie hat die Berichtigung, der Beweis ging mit der Post. Tasche, Feldbuch und Sage sind vollständig.
- `tests/altstaende.mjs` schlägt jedes Kapitel ohne Spielstand auf und sieht nach, ob nichts fehlt.

**Rätsel**

- Hand, Steintisch, Korb und Korrekturbogen aus der Nähe waren schon überall eingebaut, vom Auftakt bis an die letzte Tür. Daran hat sich nichts geändert.

## Nach V5 · Die Ortskarte von Sarajevo

- **Kein Fenster mehr mit Bild und Kacheln:** Wer in Sarajevo „Orte“ öffnet, sieht Jakovs Stadtplan. Er füllt den ganzen Bildschirm und klappt beim Öffnen am gemalten Falz auf.
- **Kapitel I** spielt ganz im Landesmuseum. Darum liegt auf dem Stadtplan ein zweites Blatt: der Lageplan mit vier Häusern um den botanischen Garten. Man tippt direkt in den Raum. Die Anordnung mit vier Pavillons, Terrassen und Garten entspricht dem wirklichen Museum, die Verteilung der Räume ist erfunden.
- **Kapitel II und III:** Die Orte stehen als Tintenzeichen in den Gassen der Stadt. Was noch zu ist, ist blass und gestrichelt.
- **Zeigen und wählen:** Die Lampe wandert mit, der Name wird mit Rotstift unterstrichen, und ein roter Strich wächst von „Hier bist du“ bis zur Tür. Es ist derselbe Stift wie auf der Reisekarte.
- **Jedes Kapitel hat sein Licht:** Gewitterschatten über der Stadt und Sonne im Garten, später Nachmittag, Nacht.
- **Bedienung:** Maus, Finger, Pfeiltasten mit Eingabe. Schließen mit dem Kreuz, mit Escape, mit M oder durch Tippen auf den Ort, an dem man steht.
- **Neu:** `plan-blatt.webp`, das leere alte Blatt. `tools/planblatt.py` schneidet es aus der gemalten Reisekarte.
- **Tempo:** Ohne Grafikkarte gemessen 60 Bilder in der Sekunde, solange die Karte liegt. Die Szene darunter steht so lange still.
- Neu: `tests/ortskarte.mjs` prüft alle Orte, Wege und Arten zu schließen auf fünf Bildschirmen.

## Nach V5 · Hauptmenü und Intro

- **Ein Gedanke für alles:** Licht kommt nur aus der angelehnten Tür. Der Schriftzug ist auf der Türseite hell und wirft den Schatten von ihr weg. Wer einen Punkt wählt, zieht das Licht unter das Wort, und die gemalte Tür leuchtet mit.
- **Schrift:** Almendra (SIL Open Font License, drei Dateien, 29 KB) für Titel, Menü, Tafeln und Intro. „Fortsetzen“ nennt das Kapitel. Hauptpunkte und Nebenpunkte sind in Größe und Abstand getrennt.
- **Hintergrund:** dasselbe Gemälde, aber später am Abend. Die Dämmerung ist mit dem Bild multipliziert statt darübergelegt. Die Felsen vorn rechts sind eine eigene Ebene und bewegen sich mit der Maus weiter als das Bild dahinter. Jakov hat eine warme Kante und einen Schatten, beides aus dem Türlicht.
- **Fußzeile:** Versionsnummer und „© by FG“. Der Offline-Zustand steht nur noch da, wenn es etwas zu sagen gibt.
- **Tafeln:** Einstellungen, Kapitel, Spielstände, Steuerung und Pause sind keine Kästen mehr. Die Schalter zeigen beide Möglichkeiten, die geltende ist angeleuchtet. Die Tafel bleibt beim Umlegen stehen. Pfeiltasten gehen durch Menü und Tafeln.
- **Intro:** statt eines Standbilds eine Kamerafahrt von 34 Sekunden durch das Titelbild, ohne Schnitt. Sie beginnt im Dunkeln am Türspalt, zeigt den See und endet dort, wo das Menü steht. Sie läuft beim ersten Öffnen von selbst, danach über „Intro ansehen“. Tippen blättert weiter, „Überspringen“ und Escape führen sofort ins Menü.
- **Tempo:** Ohne Grafikkarte gemessen schafft das neue Menü 52 Bilder in der Sekunde, das alte schaffte 60.

## Nach V5 · Rätsel aus der Nähe

- **Kein Fenster mehr:** Hand, Steintisch und Korbwaage stehen ohne Kasten und ohne Rahmen im Bild. Überschrift, Knöpfe und Lichtfleck sind dieselben wie im Hauptmenü.
- **Die Hand** sitzt in einer gemalten Steinwand. Der Lichtfleck darum ist derselbe Stein, nur heller. Man tippt die Finger selbst an. Ihre Namen stehen um die Hand herum und sind mit feinen Linien verbunden. Ein krummer Finger hat Licht hinter dem Namen, und die Linie knickt mit ihm ein. Die fünf Formularknöpfe sind weg.
- **Je nach Ort eine andere Wand:** heller Stein am See, Metall am Beschlag, Projektorlicht im Saal, Himmel bei der Grabung.
- **Der Steintisch** ist der gemalte Tisch aus Gavans Sommerhof, nah herangeholt (`sommerhof-tisch.webp`). Die Mulden im Bild sind die Knöpfe.
- **Die Waage** hängt am Seil, die sechs Leute stehen daneben ohne Kästen.
- **Sitzt die Hand,** sinkt sie in den Stein, bevor es weitergeht. Ein Fehlversuch ruckt kurz. Ohne „Atmosphäre und Animationen“ entfällt beides.
- **Lesetext** in Lora (SIL Open Font License, zwei Dateien, 33 KB).
- Behoben: „Werkzeug hierlassen“ stand am Korb schon da, bevor es etwas bewirkte.
- Neu: `tests/raetsel.mjs` prüft Trefferflächen, Überdeckungen, Tastatur und alle Ausgänge auf fünf Bildschirmen.
- Behoben in den Prüfungen: Der Ausgang zum Tabakladen heißt im Spiel „Zum Tabakladen“, die Testspielerin suchte noch den alten Namen. `tests/statisch.mjs` gleicht jetzt alle Namen ab.

## Nach V5 · Die gemalten Bilder

- Nikos Kontor ist da. David, Selma, Irma, Emil und Else haben jeweils ein Gesicht und drei Haltungen. Damit sind alle sechs aus dem Keller gemalt. Sead sitzt an der Brücke auf der Mauer. Der Hut des Boten ist nicht mehr zu eng, sondern zu schön, und der Umschlag steckt in seinem Mantel. Vuks Mann sitzt ihm im Café mit der Zeitung gegenüber. Der Junge am zweiten Hof hat das Halfter in der Hand. An der Tür steht Jakov jetzt neben dem Korporal statt vor ihm. Ob dessen Uniform stimmt, ist nicht belegt, siehe ASSETS_TODO.md. Auch die Bergleute, das Pferd in der Stube und Ester im Sommer 1937 sind da. Das Pferd schaut im Spiel nach links, zur Haustür. Die ersten drei gemalten Räume sind der Vortragssaal, der gedeckte Tisch in drei Zuständen und die Stube mit dem Pferd. Böden, Wege und Trefferflächen sind nach den Gemälden neu vermessen. Im Saal liegt die Bronzehand jetzt auf dem Pult, Veits Bleistift auf dem Tuch. Im ersten Hof verschwindet die Decke von der Truhe, hängt dann vor dem Fenster, und die Kerze wirft Licht auf das Feld über dem Herd. Veits Pflöcke sind mitgemalt. Wer sie herauszieht, sieht einen Flicken aus dem Gemälde selbst (`tools/pflock.py`). Ein Auftrag kam dazu: `pferdehof-offen`, die offene Tür, in der der Korporal steht. Gemalt sind außerdem der fast leere Saal, die Nacht auf der Bank in beiden Haltungen und Katas Küche am Morgen des 6. April. Veit sitzt im fast leeren Saal noch auf seinem Platz und verschwindet von dort, sobald er aufsteht. Irma hat eine eigene Haltung und eine eigene Tasche. Neu dazu: die Grabung im Sommer 1937, die Landkarte, der Stadtplan von Sarajevo und die graue Passhülle. Wege und Orte liegen auf den gemalten Karten dort, wo Küste, Flüsse und Brücken gemalt sind, Esters Dampfer fährt zwischen den Inseln durch. Die letzte Aufschrift des Spiels steht auf dem gemalten Etikett. Das Huhn bleibt nach der ersten Fahrt im Korb sitzen. Wege, Tippflächen und Licht im Kontor folgen dem Gemälde.
- **Mostar, Split und die Nachtfahrt** sind gemalt: das ausgeräumte Kontor, der Tabakladen, die Brücke, das Café, beide Stellen an der Riva und die Straße mit Wagen, Karren, Steinen und Schranke. Wer fährt, sieht die Straße jetzt über der Motorhaube.
- **Die Höfe und der See** sind gemalt: der Grenzstein bei Tag und mit Feuerschein, die Backstube unter dem Hühnerstall, Gavans Vorhof, Sommerhof und Winterhof und der Schacht mit dem Korb. Türen gehen dort sichtbar auf und fallen zu, das Wasser steigt in der gemalten Rinne, und im Sommerhof zeigt der Lichtstreifen auf die richtige von sieben Mulden. Im Dunkeln unter dem Stall brennt die Kerze erst, wenn Irma sie anzündet.
- **Die Hand aus der Nähe** ist gemalt, die aus Bronze und Jakovs eigene. Ist ein Finger krumm, sieht man darunter seine leere Rinne im Stein. An der letzten Tür liegt die Mulde andersherum.
- **Die drei Zeichen** der Sage stehen jetzt in den Steinfeldern der Räume, sobald man sie gefunden hat. Im zweiten und dritten Hof und im Sommerhof sieht man sie gleich.
- **Der Vortragssaal leert sich in drei Stufen:** voll, zwölf Leute, fünf Leute. Die Zahlen in den Sätzen sind daran angepasst.
- **Veits Motor** steht gemalt auf seinem Karren vor der Winde. Man geht um ihn herum, und Ester steht daneben statt darin. Gemalt sind auch der Wandapparat an der Laderampe, das Laken über dem Schlüsselbrett, die Ausgabebücher in der Restaurierung und der Förderkorb.
- **Neun Gegenstände** in der Tasche haben eigene Bilder, von der Passhülle bis zur Kohle.
- Behoben: Die graue Passhülle lag im Epilog unsichtbar hinter dem gemalten Tisch. Jetzt liegt sie sichtbar auf der Tischkante, und Ester steht daneben.
- Fehlt von einem gemalten Raum noch ein zweiter Zustand, steht so lange der Raum selbst da, etwas dunkler und mit dem Hinweis „fehlt noch“. Bisher sprang das Bild auf einen ganz anderen Raum.
- David sagte am 6. April, er habe den Schuh wieder an. Kurz vorher hält er ihn in der Hand, und so ist er auch gemalt. Jetzt kommt er noch nicht hinein.
- Selma trägt Kopftuch, also steckt der platte Hut in ihrer Tasche. Auf dem Sims steht Davids Schuh neben ihm, und jede der Schwestern hat ihre eigene Tasche. Emil trägt keine Krawatte, also bürstet er im Dunkeln den Hut. Elses Schlüssel hängt überall am Hals.
- Der April im Werbekalender zeigt kein Auto mehr, sondern nur die Straße.
- `tools/bild.py` bringt Bilder aus dem Bildgenerator auf Maß: Köpfe, Räume, und Figuren samt Freistellen und Einteilen in Felder. Figuren stimmt es auf das warme Licht der alten Figurentafeln ab. Was in einen vorhandenen Raum hineingemalt ist, löst es heraus.
- `tools/flicken.py` schneidet Türen, leeren Stuhl und unbeleuchtete Kerze aus den Gemälden selbst.

## Noch offen

- 4 von 86 Bildern aus [ASSETS_TODO.md](ASSETS_TODO.md). Drei sind nur schöner, nicht nötig: die gemalten Pläne von Museum, Mostar und Split (`plan-museum`, `plan-mostar`, `plan-split`). Papier und Plan liegen schon im Spiel, die Zeichnung darauf kommt aus dem Code. Das vierte ist das Archiv im Morgengrauen. Bis dahin steht dort der alte Nachtraum, mit `tools/morgen.py` auf sechs Uhr früh gestellt: heller Streifen über den Dächern, graues Licht im Gang.
- Eine Fachperson liest einmal die vier spaniolischen Sätze, bevor das Spiel veröffentlicht wird. Sie stehen in [DESIGN 7.4](DESIGN.md#74-die-spaniolischen-sätze).
- Ein Probelauf auf einem echten Tablet und bei Netlify.
- Die Markierungen der Phasen fehlen auf GitHub, dort ließen sie sich aus meiner Umgebung nicht anlegen. Auf deinem Rechner genügen im geklonten Projekt diese Zeilen:

```
git tag gavan-v5-phase1 927cff9
git tag gavan-v5-phase2 7c87911
git tag gavan-v5-phase3 8b03bc3
git tag gavan-v5-phase4 05b2a26
git tag gavan-v5-phase5 dc18dcc
git tag gavan-v5-phase6 79c2a8e
git push origin gavan-v5-phase1 gavan-v5-phase2 gavan-v5-phase3 gavan-v5-phase4 gavan-v5-phase5 gavan-v5-phase6
```
