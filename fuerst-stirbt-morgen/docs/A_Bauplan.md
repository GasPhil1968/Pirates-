# Der Fürst stirbt erst morgen – interner Bauplan

## 1. Was ich aus der Referenz übernehme (Gezeitenherz 1.1.0)

| Beobachtung in der Referenz | Umsetzung hier |
| --- | --- |
| Eigene Engine, 320 × 200 Canvas, oben 144 Zeilen Welt | 320 × 144 indizierter Weltpuffer; die unteren 56 Zeilen sind eine HTML-Leiste im selben Seitenverhältnis (scharfe Schrift auf dem iPad, gut antippbar) |
| Indizierte Palette mit Rampen, Bayer-Dithering, Licht = Rampe hoch/runter | Eigene Palette (Lack, Zinnober, Indigo, Papier, Kiefer, Gold, Hauttöne, Nachtblau) mit Rampen, `heller/dunkler`, Lichtfelder, Nacht-LUT |
| Vordergrundebenen mit Tiefen-y, Figuren nach y sortiert | Raum-`ebenen` mit Grundlinie, Akteure und Ebenen gemeinsam sortiert |
| Figuren aus Posen gerechnet, animiert | Prozedurales Figuren-Rig (Hüfte, Rumpf, Kopf, Arme, Beine, Schwert) mit Posen-Interpolation, Gewändern nach Figur, persönlicher Geste je Hauptfigur |
| Klick auf Boden: Gang; Klick auf Ding: Menü mit sinnvollen Verben; Figur geht zum Standpunkt und dreht sich zum Ziel | genauso; nur wirksame Verben erscheinen; „Welches?“ bei dicht beieinanderliegenden Zielen |
| Kamera folgt horizontal in breiten Räumen | genauso (Bühne, Steg, Galerie, Tor sind breiter als der Schirm) |
| Inventar: antippen, kombinieren, ziehen | genauso; Ziehen auf Hotspot, Figur oder anderes Ding |
| Gespräche mit Porträts, gestufte Tipps, Aufgaben, Zeigen, Spielstände | genauso, dazu zwei Kreuzverhöre (Akt II, Akt V), Notizbuch, Kino („Zwischensequenzen“) für Filme und Kämpfe |
| Ton im Browser erzeugt, Service Worker für offline | WebAudio-Synthese (Koto, Shakuhachi, Taiko, Shamisen), `sw.js` mit Inhaltsprüfsumme |

Alle Figuren, Orte, Rätsel, Dialoge, Grafiken, Musikstücke und Animationen sind neu.

## 2. Die Wahrheit hinter der Intrige

**Personen.** Ren Hayami (31, Rōnin) · Mizuhara Tadaoki (alter Fürst, verschwunden) · Mizuhara Tadamasa (sein jüngerer Bruder, jetziger Fürst, eitel, theaterverliebt) · Sugino Ukon (Tadamasas Schwager, Kanzler und Verweser – der Täter) · Sōma Daigo (Rens Waffenbruder, heute Hauptmann der Torwache) · Yasuda Kaede (Samurai-Witwe, Speicherverwalterin) · Ayame (Papierhändlerin, Shinobi) · Kiri (Maskenschnitzerin) · Suzu (Schauspielerin) · Kotarō (Page) · Gonsuke (Herold) · Bunzō (Schreiber) · Tome (Fährfrau) · Shinkichi (junger Torwächter) · Matsuzō (Lampenwärter) · Tada-san (Antiquitätenhändler in der Gegenwart).

**Das erste Hochwasser (vor drei Jahren).** Tadaoki hatte entdeckt, dass Sugino Reis aus den Speichern flussabwärts an fremde Heere verkauft. In der Flutnacht befahl er Ren, das Tor zu verlassen und die Familien am Fluss zu retten – aus Mitleid, aber auch, um Ren aus der Gefahr zu nehmen: Er wollte Sugino am Tor allein zur Rede stellen. Sugino kam mit Bewaffneten und stach Tadaoki nieder. Daigo sah es vom Torturm. Der verwundete Tadaoki trug die Familienmaske bei sich (von Kiri geschnitzt, sein Zeichen innen: Mond über drei Wellen). Als Daigo sich abwandte, setzte Tadaoki sie im Dunkeln auf und war fort. Die Maske fiel ins Wasser und bekam einen Riss. Eine Stunde später kam Ren zurück, fand die Maske im Wasser, Blut am Torpfosten, hörte Suginos Leute mit Fackeln, duckte sich in die Dunkelheit, hob die Maske vors Gesicht – und stand in der Gegenwart. Die Maske blieb wieder im Wasser zurück; der Hof fand sie am Morgen und legte sie zu den Theaterrequisiten.

**Warum Daigo schwieg.** Sugino ließ alle Zeugen der Nacht verschwinden. Hätte Daigo vor Gericht den Befehl erwähnt, hätte Sugino angenommen, dass Tadaoki Ren eingeweiht hatte, und Ren getötet. Ein Feigling wird verbannt, ein Mitwisser stirbt. Daigo log, damit Ren lebt, und blieb in Suginos Nähe, um drei Jahre lang Beweise zu sammeln. Er ist Ayames geheime Quelle. Innen im Ärmel trägt er bis heute das Abzeichen der alten Wache.

**Wer heute von den gesperrten Speichern profitiert.** Sugino. Er hält die Speicher „wegen der Trauerzeit“ verschlossen und verkauft den Reis nachts per Boot an Händler flussabwärts. In den Frachtbüchern stehen als Empfänger Männer, die in der ersten Flut ertrunken sind. Die Idee hat er Kaede gestohlen: Sie gibt seit zwei Jahren heimlich kleine Mengen an Flutfamilien aus und verbucht sie auf Tote. Sugino hat die Masche entdeckt und im großen Stil fortgesetzt. Eine lückenlose Aufklärung träfe deshalb auch Kaede und die Familien.

**Warum der Fürst seine Beerdigung probt.** Offiziell will Tadamasa sehen, wer ehrlich um ihn weint (Eitelkeit und Angst). Sugino hat ihm eingeredet, ein Scheintod würde einen Attentäter hervorlocken und zugleich die Trauerzeit erzwingen, in der die Speicher geschlossen bleiben. In Wahrheit ist es Suginos Probe für den echten Tod: Am Morgen der Beerdigung soll der betäubte Fürst auf der Bahre liegen, und Sugino herrscht als Vormund für Tadamasas kleinen Sohn. „Der Fürst stirbt erst morgen“ ist Suginos Satz zu seinem Mann (Akt IV).

**Was bei der zweiten Probe geschah.** Während des Umbaus nahm Sugino dem Fürsten den Prunkmantel ab („damit er nicht knittert“) und ließ ihn mit betäubtem Tee durch die Bühnenklappe tragen. Ein Doppelgänger im Mantel legte sich auf die Bahre und stieg vor dem Heben des Schirms hinten hinaus. Der ehrliche Lampenwärter Matsuzō sah von seinem Platz nur die Ärmelstickerei und schwört, der Fürst sei selbst gegangen. Damit gilt das Verschwinden als freiwilliger Rückzug, und Sugino regiert. Der Bewaffnete, der nach dem Pagen griff, war Daigo mit Tuch vor dem Gesicht: Er wollte Kotarō, der die Klappe gesehen hatte, vor Suginos Leuten in Sicherheit bringen. Ren hielt ihn für einen Entführer.

**Wer der Antiquitätenhändler ist.** Tada-san ist Tadaoki. Er kam in der Flutnacht eine Stunde vor Ren am selben Ort an, überlebte im Krankenhaus und baute sich in drei Jahren ein Leben als Händler auf. Er hat Ren die Stelle am Theater verschafft, ohne sich zu zeigen, aus Scham, weil er geflohen ist. Als er die alte, reparierte Maske ersteigert, legt er sie für Ren ins Fenster und wendet sich im richtigen Augenblick ab. Sein Laden steht dort, wo früher die Hinterbühne der Burg war.

**Hinweise in Akt I fürs zweite Durchspielen.** Tada verbeugt sich wie ein Samurai, hat eine Narbe am Schlüsselbein, kennt Rens Namen, sagt über die Maske „Sie tut nichts, solange einer zusieht. Sagt man.“ und „Mein kleiner Bruder hätte den Laden geliebt. Alles, was nach Bühne riecht.“ Sein Ladenname ist der Anfang von Tadaoki. Auf der Bühne weint Sugino „wie bei der Hochzeit“, also bestellt. Der Maskierte flüstert dem Pagen zu: „Komm mit, sonst holen sie dich.“ Das Ärmelfutter trägt das Zeichen der alten Wache. Die Fährfrau stellt eine zweite Schale hin, weil sie weiß, wer die Kinder trug.

## 3. Die Regel der Maske

> **Ungesehen aufgesetzt, bringt die Maske ihren Träger im selben Augenblick an denselben Ort – in der anderen Zeit. Die Maske selbst bleibt zurück und fällt dort zu Boden, wo eben noch ein Gesicht war.**

- **Beobachten (Akt I, Gegenwart):** Ren setzt die Maske unter Tadas Blick auf, und nichts geschieht. Tada geht Tee holen („Ich sehe Sie nicht an. Versprochen.“), Ren setzt sie wieder auf und ist fort. Hinter dem Schirm drückt ihm Suzu dieselbe Maske in die Hand, aber jünger: Sie hat den Riss und noch keine Reparatur.
- **Verstehen (Akt II):** Kiri erkennt ihre Arbeit und die Reparatur, die sie noch nicht gemacht hat. Ren nennt ihr die Reihenfolge der Einlagen (Lösung des Gegenwartsrätsels: Welle, Mond, Kiefer), sie führt die Reparatur aus. Ihr Handwerkerspruch lautet: „Eine Maske lügt nur, wenn keiner hinsieht.“
- **Selbst ausprobieren (Akt IV):** Ins versiegelte Archiv kommt Ren nur durch die Zeit. Ayame dreht sich um und zählt, Ren setzt die Maske auf, und sie bleibt bei Ayame liegen. Er steht nachts in Tadas Laden; dort liegt die alte Maske mit einem Zettel auf dem Tresen. Er geht in den Hinterraum, der dort steht, wo das Archiv war, sorgt dafür, dass auch die Ladenkatze nicht hinsieht, und kehrt zurück ins Archiv.
- **Bewusst anwenden (Akt V):** Sugino hat die Maske an sich genommen und will am Tor in die andere Zeit fliehen, sobald ihn keiner ansieht. Ren sorgt mit Spiegel, Gong und Herold dafür, dass ihn alle ansehen. Danach entscheidet Ren selbst, ob er ungesehen geht.
- **Schleife:** In jedem Ende bleibt die reparierte Maske im Feudalzeit-Japan. Sie wandert 430 Jahre durch die Hände, bis Tada sie ersteigert. Es gibt nie zwei Exemplare in derselben Zeit, außer der älteren und der jüngeren Fassung desselben Stücks.

## 4. Akte, Räume, Rätsel (Abhängigkeiten)

Räume (15): Laden Tada (Gegenwart, Abend/Nacht) · Bühne im Burghof (breit; Probe, Morgenlicht, Duell-Rückbesuch) · Unterbühne · Stadtplan · Maskenwerkstatt · Papierhandlung · Speichersteg (breit) · Fährhütte · Hof im Hochwasser · Küche des Hauses Yasuda · Garderobe · Schreibstube · Duellhof · Nächtliche Galerie (breit) · Archiv · Altes Burgtor (breit; Akt I/II verwehrt, Akt V Konvoi).

**Akt I – Die leere Bahre**
1. *Die Maske im Laden* (Gegenwart): Drei Holzeinlagen auf der Innenseite drehen. Die Reihenfolge steht im Hängerollbild („Erst steigt die Welle, dann der Mond, die Kiefer bleibt“). Ergebnis: Das Zeichen Mond über drei Wellen erscheint. Dann die Regel beobachten.
2. *Sichtachsen der Probe:* Durch den Spalt sehen, mit Kotarō sprechen, den Requisitenwagen verschieben. Vom Spalt aus sieht man das Kopfende erst, wenn der Wagen steht. Merken: Von Platz 1 sieht man den Ärmel, von Platz 3 das Kopfende. Erste Probe erleben, beim Aufsetzen des Fürsten „weiterspielen“ (Wahl der Trauergeste, mit Folgen für den Humor). Zweite Probe: Der Schirm hebt sich, die Bahre ist leer. Weil Ren das Kopfende im Blick hat, sieht er die frisch geölte Bodenklappe.
3. *Kampf 1 (Schattenspiel)*. Danach das Ärmelfutter aus der Dielenritze holen: mit den Essstäbchen aus der Totenreis-Schale (Fehlversuche: Finger, Schwert, Fächer) oder alternativ durch Kotarō mit seinen dünnen Fingern. Abzeichen der alten Wache. Ende Akt I.

**Akt II – Reis für die Toten** (zwei Wege in beliebiger Reihenfolge, dazu der Augenzeuge und die Reparatur)
4. *Der ehrliche Augenzeuge:* Matsuzō schwört. Im Morgenlicht zeigen die Matten Druckstellen. Kissen auf die Abdrücke legen, Schirm auf die Kerbe schieben, sich auf Matsuzōs Platz setzen: Nahansicht mit Ärmelstickerei, Gesicht und Füße verdeckt. Neue Frage: „Wer hatte während des Umbaus den Mantel in der Hand?“ Antwort: Sugino.
5. *Weg A Papier:* Lieferzettel (von Kaede oder aus Bunzōs Papierkorb) gegen Ayames Laterne halten zeigt das Wasserzeichen „Mondhase“. Ayame verrät erst, wer es kauft, wenn Ren ihr sachlich etwas Gleichwertiges bietet (Bunzōs Schriftprobe) oder sie flirtend „liest“. Ergebnis: Mondhase-Papier gibt es erst seit dem Frühling, Käufer ist Suginos Schreibstube.
6. *Weg B Fluss:* Am Steg schlägt ein leeres Boot an den Pfosten. Säcke mit dem „Witwenknoten“. Mit Tomes Boot zum Hof im Hochwasser: Familie Haruno bekam Reis in Säcken mit diesem Knoten. Tomes Knotenschnur zeigt mit rotem Faden das Laternenfest; von dort zählen bis zum dicksten Knoten = höchster Pegel = 9. Tag des 10. Monats, an dem laut Zettel die Fähre fuhr.
7. *Die Unstimmigkeit beweisen* (**Kreuzverhör** bei Kaede): Kaede liest drei Sätze aus dem Buch; Ren widerlegt sie mit Gegenständen oder Notizbuch-Spuren. Zettel datiert auf den 9. Tag des 10. Monats im Vorjahr → Papier erst seit Frühling; Fähre am selben Tag → höchster Pegel; *(freiwillig)* vierzig Ballen an die Witwe → ein Sack mit Kaedes eigenem Knoten. Kaede legt ihr echtes Buch offen und gesteht ihre heimlichen Ausgaben (Rückblende „Kaede zählt“).
8. *Die Reparatur:* Kiri braucht Hautleim (Nikawa), aus der alten, gerissenen Trommelhaut in Suzus Garderobe gekocht in Kaedes Küche, Rens Angabe der Reihenfolge und Pflöcke aus dem Holz der Maske. Die liegen im **Himitsu-bako** ihres toten Meisters Jōun: vier Wächter-Plättchen, ein Gedicht der Jahreszeiten auf dem Deckel, ein Wandschirm, der Wächter und Jahreszeiten verbindet. Im Kästchen liegt auch Jōuns Brief: „Flick sie so, dass man es sieht. Ein Riss, den man versteckt, bricht wieder.“ Rückblende „Der Meister schnitzt die Augen zuletzt“. Danach ist die Maske ganz.

**Akt III – Der falsche Sieger**
9. *Das Siegesgedicht:* In Bunzōs Schreibstube liegt ein fertiges Gedicht auf Rens Sieg. Gonsuke trägt Suginos Text im Ärmel. Ablenkung durch Suzu (sie macht Suginos Stimme nach), wenn Ren mit ihr flirtet oder ihr sachlich die Rückgabe ihrer Spielerlaubnis anbietet. Dann Gedicht in Gonsukes Ärmel tauschen. Folge: Der Hof jubelt Ren zu. Ohne Tausch bleibt der Hof kühl; das ist keine Sackgasse.
10. *Kampf 2 (Duell)*. Daigo lässt sein Schwert auffällig weit gleiten. Wer es erkennt, wählt den Gedanken direkt. Sonst: Bunzōs Kassenbuch („bezahlt von Sōma“) und Gonsukes Aussage („Er hat gesagt, lies laut“). Zusätzlich passt das Ärmelfutter in Daigos zerrissenen Ärmel. Freiwillige Szene mit Suzu (Verbeugung).

**Akt IV – Die Nacht der zwei Brüder**
11. *Signale durch die Papierwand:* Ren und Ayame vereinbaren Schattenzeichen (Fuchs = Gefahr, Kranich = frei, Faust = Licht). Ren warnt sie vor der Wache, deutet ihr Faust-Zeichen und rückt die Laterne an die Wand, damit sie lesen kann. Ayame findet den Plan, lockt die Wache aus eigenem Antrieb weg und stößt auf die eiserne Tür.
12. *Durch die Zeit:* Ayame zählt, Ren setzt die Maske auf. In Tadas Laden bei Nacht liegt die alte Maske mit Zettel. Die Katze schaut zu: mit der Teeschale oder dem Wollknäuel ablenken, dann im Hinterzimmer aufsetzen. Im Archiv findet Ren Tadamasa gefangen, dazu Tadaoki's Erlass aus der Flutnacht. Daigo kommt mit Essen, und die Wahrheit über die Brüder und das falsche Zeugnis kommt heraus.
13. *Rückzug und Entscheidung:* Suginos Männer schütten Lampenöl ins Archiv; Kotarō und Bunzō (Zeugen) werden im Gang bedroht. Wahl A: vor die Zeugen stellen (Ayame rettet die halbe Urkunde und verbrennt sich die Hand). Wahl B: die Urkunde sichern (Bunzō wird verschleppt, Ayame verletzt). **Kampf 3** in zwei Fassungen. Sugino nimmt die Maske an sich.

**Akt V – Der Eid am offenen Tor**
14. *Durchs Tor:* Shinkichi verweigert den Durchgang wie in Akt I. Lösung: Tomes Zeugnis (A) oder der Erlass mit dem Siegel (B); jeweils zusätzlich der Satz seines Vaters, den Ren richtigstellt. B: Bunzō vom Konvoiwagen befreien (Seil, Messer aus der Werkstatt).
15. **Kampf 4** gegen Daigo, gleiche Bildkomposition wie Akt III; diesmal hält er das Schwert am Boden fest.
16. *Alle Augen:* Sugino mit Maske will ungesehen fliehen. Spiegel aus der Garderobe in die Morgensonne halten, Gonsuke zum Ausrufen bringen, Gong schlagen. Sobald alle hinsehen, steht Sugino maskiert und lächerlich da. Danach die Bahre öffnen: Tadamasa lebt. **Kreuzverhör vor dem Hof:** Sugino verteidigt sich mit vier Sätzen (List mit Zustimmung des Fürsten, leere Speicher, Kaedes Buchungen, Haupthaus in der Flutnacht); Ren widerlegt sie mit Plan, Knoten, Bestellbuch und Erlass. Rückblende „Suginos Rechnung“.
17. *Entscheidungen:* Zeugnis (ganze oder schützende Wahrheit), Namen (Daigo, Kaede), Reis und Beweise an Kaede, Tadamasa oder die Flussfamilien, Zeit (bleiben oder gehen).

## 5. Enden

- **Das offene Tor** (bleiben, ganze Wahrheit): Daigo gesteht öffentlich und wird verbannt, nicht getötet. Kaedes Familien treten für sie ein. Ren übernimmt die Torwache, und das Tor bleibt offen.
- **Das stille Siegel** (bleiben, schützende Wahrheit): Sugino fällt. Daigo und Kaede bleiben unbehelligt und tragen ihre Schuld still. Ren gilt am Tor weiter als Feigling, aber am Fluss stellt man ihm eine Schale hin.
- **Die andere Zeit** (gehen, Zeugnis je nach Wahl): Ren geht ungesehen durch das offene Tor und steht im Theater. Im Laden erkennt er Tada-san als Tadaoki.
- **Beziehungsfolgen:** Die Frau mit den meisten Herzen und einer vollzogenen Nacht (Kiri, Ayame, Suzu oder Kaede) bekommt beim Bleiben einen eigenen Abschluss und beim Gehen ein Wiedersehen über die Jahrhunderte: Kiris geschnitzte Figur liegt in Tadas Laden, Ayames Papierhaus existiert noch, Suzus Truppe hat einen Namen im Theaterlexikon, Kaedes Name steht auf einem Reisfeldschrein. Freundschaft führt zu einem eigenen, vollständigen Abschluss mit Daigo und Kotarō.
- Wahl in Akt IV: andere Beweise in Akt V (Zeugen oder Siegel), andere Dialoge (Ayames Hand, Bunzōs Befreiung) und andere Epilogsätze.

## 6. Speicher- und Zustandsmodell

`GS = { akt, raum, pos, flags{}, inv[], herz{kiri,ayame,suzu,kaede}, nacht{}, wahl4:'zeugen'|'urkunde', zeugnis, name, reis, zeit, notizen[], tippStufe{}, spielMs }`. Autosave bei jedem Raumwechsel und nach jeder großen Entscheidung, dazu drei manuelle Plätze. Kampfszenen setzen ihren Endzustand über eine eigene `ende(GS)`-Funktion, die beim Ansehen und beim Überspringen identisch aufgerufen wird.

Hat der Raum eines geladenen Stands eine `resume`-Funktion, läuft sie nach dem Einblenden als gewöhnliches Skript weiter (das Laden wartet nicht auf sie). Bisher hat nur das Tor in Akt V eine: Ein Stand von direkt nach der Entlarvung spielt den Anschlag vom Torbau; ein Stand an der offenen Bahre setzt beim Verhör, beim Zeugnis, bei Daigos Bitte, beim Reis, beim Urteil oder bei der Zeitwahl ein – je nachdem, was er schon enthält (`a5.verhoer`, `zeugnis`, `daigoWahl`, `reis`, `a5.urteil`, `zeit`). Schon Entschiedenes wird nicht noch einmal gefragt, schon Gesehenes nicht wiederholt.

## 7. Fassung 2.0 – Zwischensequenzen, Kämpfe, Rätsel, Japan

**Zwischensequenzen** (`engine/cine.js`, Bilder in `art/cineart.js`, Abläufe in `content/cines.js`). Eine Sequenz ist eine Liste von Einstellungen: gemalter Hintergrund (darf breiter als der Schirm sein), Kamerafahrt, eine bewegte, pixelscharfe Ebene (Figuren, Regen, Großaufnahmen), Untertitel mit Sprecher, Geräusche, Musikwechsel, Blitz, Erschütterung und Übergang (Schnitt, Blende, Tusche, Weiß). Breitbildbalken, Farbton je Sequenz (Erinnerung, Sommer, Winter, Morgengrauen). Tippen springt weiter, „Überspringen“ beendet.

**Kino** („Zwischensequenzen“ auf dem Titelbild und unter „Innehalten“, `UI.kino` in `ui.js`, `G.playKino` in `engine.js`). Ein Programmheft in Akten: sieben Filme und acht Kämpfe in der Reihenfolge der Geschichte (Kämpfe k3a/k3b als „eine von zwei Fassungen“, k7 „nur in einem Zweig“), je mit Standbild (`CINE.still`: eine typische Einstellung, `thumb` in der Sequenz; `G.fightStill`: ein Kampfbild ohne Ton und ohne Spielzustand) und Länge (`CINE.len`, `G.fightLen` mit Zeitlupe, Trefferstopps und Einschnitten). Abgespielt wird als Wiederholung ohne Folgen für den Spielstand; danach öffnet sich die Liste wieder, das zuletzt Gesehene ist markiert. „Alle der Reihe nach“ spielt alles am Stück, Kämpfe gehen dabei von selbst weiter, „Alle beenden“ bricht ab. Alles ist von Anfang an frei – ohne Markierung „noch nicht erreicht“ und ohne Rückfrage (seit 2.1.1); nur der Einleitungssatz sagt, dass spätere Akte den Fall verraten. Abgespielt wird nur vom Titelbild oder aus der ruhenden Welt (`G.kinoFrei`): Wer mitten in einem Gespräch, einem Kampf oder einer Szene innehält, sieht die Liste mit einem Hinweis, aber gesperrt – ein Film über einem laufenden Gespräch würde dessen Textstreifen verdecken. Während der Wiedergabe öffnet sich „Innehalten“ nicht (`UI.menu` prüft `G.kinoOn`), Esc überspringt auch Kämpfe.

| Sequenz | Akt | Erzählt | Figur entwickelt sich |
| --- | --- | --- | --- |
| Die Flutnacht | I | Befehl am Tor, Kinder durch den Fluss, das leere Tor, die Maske im Wasser, der Sprung auf die Bühne, Daigos Aussage vor Gericht | Ren: die Schuld, mit der er lebt |
| Kaede zählt | II | die Nacht, in der ihr Mann ans Tor ging und nicht zurückkam; wie sie begann, Fehlendes den Toten zuzuschreiben | Kaede: Trauer wird zu stillem Widerstand („Fällst du siebenmal, steh achtmal auf.“) |
| Der Meister schnitzt die Augen zuletzt | II | Kiri als Lehrling bei Jōun, das Kästchen, der Satz vom Warten | Kiri: Ungeduld wird zu sichtbarer Reparatur |
| Hanazawa | III | Ren und Daigo als Jungen auf dem Ochsen im Fluss – „Ich lass nicht los.“ | Daigo: das Versprechen hinter seinem Schweigen |
| Was Daigo vom Turm sah | IV | die Flutnacht aus Daigos Sicht | Daigo: warum er log |
| Morgengrauen | V | der Morgen, an dem der Fürst sterben soll | Ren: Rückkehr ans Tor |
| Suginos Rechnung | V | Sugino als hungerndes Kind vor vollen, verschlossenen Speichern – „Wer zählt, der herrscht.“ | Sugino: woher sein Rechnen kommt |

**Kämpfe als Film.** Die Kämpfe sind lange, choreografierte Sequenzen (`choreo.js`, `fights2.js`) mit Kamerafahrten, Zeitlupe, Schlieren und gemalten Großaufnahmen (Griff ans Schwert, Klinge, Blutstropfen, fallendes Blatt, die Hand, die loslässt oder festhält, Lampenöl, Wurfstern). In der Geschichte laufen sie ohne Eingabe ab und gehen danach von selbst weiter; „Weiter“ und „Noch einmal“ gibt es nur beim Wiederansehen in der Galerie. Die Endzustände (`ende()`) sind unverändert, Ansehen und Überspringen führen zum selben Spielstand.

**Kreuzverhör** (`content/raetsel.js`, Oberfläche in `ui.js`). Eine Aussage nach der anderen steht im Dialogstreifen, darüber die Reiter ‹ · Nachhaken · Beweis vorlegen · › und ein stiller Reiter mit Nummer und Geduld (auf schmalen Streifen stehen die Geduld-Rauten am Namensreiter, damit die Aussage selbst den Platz bekommt). „Beweis vorlegen“ zeigt Gegenstände aus dem Beutel und Spuren aus dem Notizbuch nebeneinander. Ein Treffer setzt einen Zinnoberstempel 矛盾 („Widerspruch“) mit Klanghölzern, ein Fehlgriff kostet Geduld (drei Rauten) und bekommt eine eigene Entgegnung. Fortschritt wird im Spielstand gehalten (`vh.<id>`), widerlegte Sätze bleiben widerlegt. Akt II: Kaede, drei Sätze (einer freiwillig). Akt V: Sugino vor dem Hof, vier Sätze; nach drei Abbrüchen entscheidet Tadamasa, damit es keine Sackgasse gibt. Ein Spielstand mitten in der Szene setzt über `room.resume` vor dem Hof wieder ein.

**Himitsu-bako.** Ein Rätselkästchen aus Yosegi-Holzmosaik im Regal der Werkstatt (Nahansicht `kasten`): vier Plättchen mit den Wächtern der Himmelsrichtungen (Schildkröte mit Schlange, Vogel, weißer Tiger, Drache), auf dem Deckel ein Gedicht der Jahreszeiten (Winter, Sommer, Herbst, Frühling). Der Wandschirm in der Werkstatt (Nahansicht `byobu`, vier Silberblatt-Tafeln) ordnet jedem Wächter Jahreszeit und Himmelsrichtung zu. Lösung: in der Reihenfolge des Gedichts drücken. Falsche Folgen setzen das Kästchen zurück; nach drei Fehlern ein Wink.

**Japan.** Aktkarten mit senkrechtem Aktzeichen (第一幕 … 第五幕), Titel und einem Haiku je Akt; Hyōshigi-Klanghölzer zum Aktbeginn und beim Widerspruch. Kanji nur dort, wo sie etwas bedeuten (Aktzahl, Siegel der Spuren, Stempel, 待 im Deckel). Die Kanji-Schrift ist eine Teilmenge von Shippori Mincho (57 Zeichen, OFL).

## 8. Fassung 2.2 – Text im Bild, Bedienung tritt zurück

Hergeleitet aus dem Vergleich mit zwei fremden Adventure-Videos (`E_Trailervergleich.md`).

**Sprechzeile im Bild** (`#say`; `worldLine`, `sayChunks`, `placeSay`, `sayFollow` in `ui.js`).
- Was eine sichtbare Figur im Spiel sagt, steht in einem schmalen dunklen Kasten über ihrem Kopf: höchstens 25 em bzw. die halbe Bildbreite, Schrift in der Stimmfarbe (`cast.js` → `voice`), Zipfel zum Kopf.
- Die Kopfposition liefert `G.speakerPos(id)`. Der Kasten folgt der Figur, bleibt im Bild und verliert den Zipfel, wenn oben kein Platz ist.
- Zu lange Sätze werden an Satzgrenzen (notfalls Komma, Strichpunkt, Gedankenstrich) in Stücke von höchstens vier Zeilen geteilt; „›“ zeigt, dass es weitergeht.
- Lesezeit je Stück: 650 ms + 52 ms je Zeichen, mindestens 1,3 s, mal Texttempo. Ein einzelnes Stück behält die Dauer der Engine.
- Im Streifen bleiben: Erzähler, Antworten zur Wahl, Kreuzverhör, Stimmen ohne Figur im Bild (`sayAllowed`) und alles, wenn Einstellungen → Gespräche auf „im Streifen“ steht (`SET.rede`). Der Gesprächsverlauf bekommt jede Zeile.

**Bedienung tritt zurück** (`hudQuiet`, `#wrap.spricht`).
- Solange jemand spricht, dimmen Register und Fächer am Desktop auf 40 % und verschwinden auf dem Handy; der Ortsname blendet aus.
- Die Bedienung kommt 420 ms nach dem letzten Satz zurück, damit sie zwischen zwei Sätzen nicht flackert.

**Einblendungen weichen aus.**
- Die Ortskarte steht oben (8 %) und blendet aus, sobald die erste Sprechzeile kommt.
- Die Fundkarte („In den Beutel“, Spuren) weicht auf den Boden aus, wenn sie eine Sprechzeile berühren würde (`clueDodge`).
- Das Namensschild am Zeiger tritt zurück, solange der Handlungszettel offen ist.
- Der erste Bedienhinweis wartet, bis niemand spricht.

**Gegenstand in der Hand** (`heldMarks`).
- Alle Stellen außer Ausgängen sind markiert und benannt, bis der Gegenstand benutzt oder abgelegt ist.
- Die Marken folgen der Kamera und treten zurück, solange gesprochen wird.
- Auch die Markierungen von „Alle Stellen zeigen“ (langes Drücken, Taste H) tragen jetzt Namen. So bekommt Touch die Auskunft, die die Maus beim Überfahren erhält.

**Ansehen ist sichtbar** (`lookPose` in `engine.js`).
- Bei „Ansehen“ eines Dings in Reichweite beugt sich Ren (Ding in Brusthöhe) oder hockt sich hin (Ding am Boden), 1,3 s lang.
- Figuren, Ausgänge und Gegenstände aus dem Beutel sind ausgenommen.
- Gehen hebt die Pose sofort auf.

**Stimmfarben.** Tada `#b7c3dd` statt Creme, damit er sich von Rens gebrochenem Weiß unterscheidet. Regel für neue Figuren: Stimmfarbe in Ton und Helligkeit verschieden von Ren und den anderen Figuren im Raum; Rot und Orange bleiben Gefahr und Spuren vorbehalten.

## 9. Fassung 2.3 – Inventar, Gespräche, Bild

Hergeleitet in `F_KathyRain_Redesign.md`. Zustände und Spielstände bleiben unverändert. Neu in `GS.seen` sind nur Merker: `q:npc:k` (Antwort gefragt), `t:npc` (Beutelstand beim letzten Gespräch) und `z:npc:item` (gezeigt). Ältere Stände laden ohne Umbau.
- **In der Hand** (`UI.holdItem`, `G.useHeld`):
  - Ein Gegenstand bleibt in der Hand, bis er benutzt, abgelegt oder durch Kombinieren verbraucht ist.
  - Fehlversuche (kein Handler) legen ihn wieder in die Hand. Ein Boden-Tipp läuft hin.
  - Auf Figuren: `G.showItemTo` setzt den Gezeigt-Chip an die Sprechzeile.
- **Ansehen** (`lookAt`): Ren sagt den Satz, dazu kurz `#itemcard`. Das alte Fenster `#inspect` wird nicht mehr geöffnet.
- **Antworttafel** (`showChoice`, `placeChoice`, `pickChoice`, `presentItem`):
  - Platzierung nach Punkten aus Fläche, Bedienelementen, Köpfen, Körpern und Abstand zu Ren (`G.actorBoxes`).
  - 320 ms taub nach dem Erscheinen.
  - „Zeigen“ unterbricht das Gespräch nicht: Die Tafel kommt nach der Reaktion zurück.
- **Band oben auf dem Handy** (`#dbox.oben`): zwischen Fächer und Registern. Breite und Höhe richten sich nach dem Text (`fitBox`). Die Kreuzverhör-Leiste liegt darunter.
- **Glättung je Raum:** `smooth: 'fein'` (zwei schwächere Durchgänge) für Räume mit dünnen Rätselgegenständen.



## 10. Fassung 2.4 – Bildsprache, Inventar, Gespräche

- **Räume** können ohne Laufzeit-Glättung gezeichnet werden (`smooth:'aus'`) und eine Lichtquelle tragen (`light:{x,y,shaft}`); Figuren bekommen davon Lichtkante, Schattenseite und Schattenrichtung. Materialhelfer `FS.mat` (Holz, Papier, Lack, Lichtbahn).
- **Neu gezeichnet:** Schreibstube (Akt III, Mittag, Shoji-Licht, Wandschirm als Bühne für den Herold) und Archivgewölbe (Akt IV, Nacht, Öllampe, Mondschlitz). Hotspot-IDs, Rätsel und Texte sind unverändert; nur Rechtecke und Standpunkte sind angepasst. Spielstände aus 2.3 laden.
- **API:** `A.greifZu(x, y, {dann, halt})` (Ren greift sichtbar, wählt Hocke/Beugen/Stehen/Hochgreifen nach Höhe), `A.ruf(id, text, [x, y], wer)` (unsichtbarer Sprecher an einem Weltpunkt).
- **Gesprächsoptionen** können `thema` (Kurzname), `notiz` (Regex auf Notizbucheinträge) und `item` (Beweis) tragen; `A.wahl(opts, {nach})` öffnet Nachfragen mit Brotkrume. Das Notizbuch bietet bei offener Wahl „{Figur} fragen: {Thema}“ an.
- **Aktionssatz:** Hotspots können `satz:{item:'…'}` tragen; sonst „{Ding} {Dativ der Figur} zeigen“ (`cast.dat`) bzw. „{Ding} an der/am … benutzen“ (Dativregel `G.datOrt`).

## 11. Fassung 2.5 – Verhör in drei Ansichten

- **Themenblatt** (`#wahl.themen`): Es entsteht automatisch, wenn alle Einträge `thema` haben, oder mit `A.wahl(…, {ansicht:'themen'})`. Einträge mit `art` (`person`, `ort`, `ding`, `spur`) werden gruppiert.
- **Fragentafel** (`#wahl.fragen`):
  - So breit wie ihr Inhalt, bevorzugt unten in der Mitte.
  - Die Platzwahl hält Köpfe und Oberkörper der Figuren frei.
  - Beide Porträts stehen dabei im Band (`#band.waehlt`).
- **Band:** Sichtbar ist nur, wer spricht; der Platz des anderen bleibt leer. Der Text ist linksbündig.
- **Verhör:**
  - Mit `A.wahl(opts, {fragen:true, nach:'Thema'})` spricht Ren die gewählte Zeile wörtlich.
  - `einmal:true` zieht eine Frage zurück, sobald sie gestellt ist.
  - Bleibt nur „Zurück“, erscheint keine Tafel.
- **Inszenierung:** `A.npcHaltung(id, pose, {x|dx, ms})` wechselt weich Haltung und Ort einer Figur und hält beides danach. Neue Haltung: `seizaAbwehr`.
- **Durchtipp-Schutz:** Ein Eintrag zählt nur, wenn der Druck auf genau diesem Eintrag nach dem Erscheinen der Tafel begann. Tastatur und Programm sind ausgenommen. Zusätzlich gibt es die Sperrzeit von 320 ms.
- **Beispiel:** Bunzō (Akt III), Thema „Lieferzettel“, mit den Merkern `a3.bunzoWackelt` und `a3.bunzoMund`.

Beschreibung und Prüfungen: `H_Verhoer_Gespraechsansichten.md`.

## 12. Fassung 2.6 – Gang, Schrift, Pixelraster

- **Gang** (`figure.js` „Gang“, `engine.js` `updActor`/`poseOf`):
  - Feste Hüfthöhe; Zwei-Knochen-Beine, Fußziele in ganzen Weltpixeln.
  - `FS.gaitStart`, `gaitMove` (liefert den Fußkontakt für den Schrittklang), `gaitStop`, `gaitTick` (Ausgleichsschritte), `gaitApply` (Beine, Hüfte, Armschwung in die Pose).
  - Die Phase rückt nach Strecke vor, nicht nach Zeit. `GA` enthält Schrittverhältnis, Hub, Fersenhub und Überblendzeiten.
  - Sitzen, Bücken oder ein Sprung von mehr als drei Schrittweiten setzen den Gang zurück; `loadRoom` und `platz` ebenso.
- **Schrift:**
  - `tools/pixelfont.py` erzeugt `game/fonts/fuerstpixel-regular|bold.woff2`; nach einer Glyphenänderung neu ausführen.
  - CSS-Größen nur über `--t-s`, `--t-b`, `--t-t`, `--t-h`, gesetzt in `UI.font()` / `fontTiers()` in ganzen Gerätepixeln.
  - Zeilenhöhen `--lh` und `--lh2`; Kontur `--out`, 1 Schriftpixel = `--px1`.
- **Pixelraster:**
  - `layout()` vergrößert die Welt in ganzen Gerätepixeln; `pxFit(native, wunsch)` macht dasselbe für Porträts (`porGrid`) und Gegenstandsbilder (`--ico`).
  - `WORLD.post`: keine Glättung. `snapPal(out, grade, kx)` setzt jeden Pixel auf die Raumpalette, mit einem Dither, das an der Welt verankert ist.
  - UI-Bausteine aus `tools/ui_pixels.py` (`game/img/ui/`): Rahmen als `border-image` im Maß `--fpx`, Zeiger `#zeiger` im Maß `--zpx`.
- **Regeln für neue Oberfläche:** keine Verläufe (höchstens gestufte Bänder), keine Rundungen, keine weichen Schatten. Text nur in Fuerst Pixel, Kanji in Shippori.

Beschreibung, Messungen und Grenzen: `I_Gang_Schrift_Pixelkunst.md`.

