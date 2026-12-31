# Gavans letzter Gast · Änderungen

Stand: V5 in Arbeit. Phase 1 und 2 sind fertig und geprüft, dazu gibt es eine Demo mit Kapitel I. Die Phasen 3 bis 6 liegen als Entwurf in [DESIGN.md](DESIGN.md) und warten auf Freigabe.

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

## Demo mit Kapitel I

- Als einzelne Datei: `node tools/build.mjs --demo 1`
- Als vollständige Auslieferung für Netlify: `node tools/build.mjs --demo 1 --netlify --zip <datei.zip>`
- Die Demo endet mit einer eigenen Tafel und hat eigene Spielstände. Kommt später das ganze Spiel unter dieselbe Adresse, löst es die Demo ab. Beim ersten Besuch danach erscheint noch einmal die Demo, ab dem zweiten das ganze Spiel. Stände aus V4 bleiben erhalten.

## Entwurf für die Phasen 3 bis 6

- [DESIGN.md](DESIGN.md): Kapitelplan, alle Dialoge der Phase 3 im Wortlaut, Raum- und Rätselpläne, Wegeplan, Stimmenblatt, Belege.
- [ASSETS_TODO.md](ASSETS_TODO.md): ein Auftrag für jedes fehlende Bild, mit Lageskizzen in `entwurf/skizzen/`.

## Prüfstand

Gefahren am 31. Dezember 2026 auf den fertigen Auslieferungen. Ganzes Spiel: Fassung `12f35273a8f7`. Demo: `335e50e1a078`.

| Prüfung | Was sie tut | Ergebnis |
| --- | --- | --- |
| `durchlauf.mjs` | Vier Reisen durch alle sieben Kapitel, zwei davon mit Touch, auf allen Lösungswegen und zu allen Enden | bestanden, acht Schlusstafeln, keine Konsolenfehler |
| `sackgassen.mjs` | 28 Läufe spielen erst wahllos drauflos und lösen das Kapitel dann aus genau diesem Stand | keine Sackgasse |
| `altstaende.mjs` | Öffnet echte Spielstände aus V4 | alle 22 Fälle bestanden |
| `offline.mjs` | Spielt ohne Netz, auch aus der einzelnen `index.html` | bestanden |
| `demo.mjs` | Spielt die Demo auf beiden Wegen, mit Maus, mit Touch und im Telefonformat | bestanden |
| `adresse.mjs` | Legt V4, Demo und ganzes Spiel nacheinander unter dieselbe Adresse | bestanden, alte Stände bleiben erhalten |
| `statisch.mjs` | Prüft Quelltexte, Gegenstände und Bilder | bestanden |

Nicht geprüft: das Spiel auf einem echten Tablet und bei Netlify selbst. Touch, Bildschirmgrößen und Webserver sind hier nachgestellt.

## Noch offen

- Phase 3 bis 6. Davon ist nichts eingebaut.
- Alle 78 Bilder aus [ASSETS_TODO.md](ASSETS_TODO.md).
- Das Spiel nennt sich bis Phase 6 „V5 in Arbeit“.
- Die beiden Markierungen fehlen auf GitHub, dort ließen sie sich aus meiner Umgebung nicht anlegen. Auf deinem Rechner genügen im geklonten Projekt drei Zeilen:

```
git tag gavan-v5-phase1 927cff9
git tag gavan-v5-phase2 7c87911
git push origin gavan-v5-phase1 gavan-v5-phase2
```
