# Prüfbericht – Fassung 2.6 (Gang, Schrift, Pixelkunst)

## Was sich geändert hat
- **Gang:**
  - Neu gebaut um die Fußarbeit: Aufsetzen, Gewichtsverlagerung, Fersenhub, Durchgang, Schwung.
  - Feste Hüfthöhe; Fußziele in ganzen Weltpixeln.
  - Die Phase rückt nach Strecke vor, nicht nach Zeit. Das gilt in allen Richtungen, mit Anlaufen und Ausgleichsschritten beim Halten.
- **Schrift:** „Fuerst Pixel“ ist eine eigene Bitmap-Schrift, normal und fett, mit 136 Zeichen, darunter ä ö ü Ä Ö Ü ß und „“. Sie gilt überall und erscheint nur in ganzen Gerätepixeln. Gesprochene Zeilen stehen mit Pixelkontur direkt über dem Bild. Cormorant ist entfernt.
- **Pixelraster:**
  - Keine Glättung der Räume mehr. Palettenraster mit Dither, das an der Welt verankert ist.
  - Welt, Porträts und Gegenstandsbilder werden ganzzahlig vergrößert.
  - 9-Teil-Pixelrahmen, Pixelzeiger und Klammerring.
  - Keine Verläufe, Rundungen oder weichen Schatten in der Oberfläche.

Herleitung, Messungen, Grenzen: `I_Gang_Schrift_Pixelkunst.md`. Aufnahmen: `bilder/g26/`.

## Geprüft für 2.6
### Umgebung
- Chromium (Playwright) unter Linux, Desktop 1280 × 720 / 1280 × 800 mit Maus.
- Emulation „iPhone 13 quer“ (750 × 342, DPR 3) mit Touch.
- **Kein physisches Telefon, kein Safari/WebKit** (WebKit ist in dieser Umgebung nicht installiert).

### Ergebnisse

| Prüfung | Ergebnis |
| --- | --- |
| **Gang Bild für Bild** (lange Querung, zwei Schritte, Umkehr, Halt) | Kopf im gleichmäßigen Gang konstant (y 75). Standfuß: Zehenspalte 0 px Abweichung in allen vollen Schritten, 1 px einmal beim Anlaufen. 21–22 px je Schritt, 2,1 Schritte/s. ✓ |
| **Kameraschwenk** (Galerie, Steg, Tor, je 480 px) | Je Kamerapixel ändern sich im Median 0,5–1,1 % der Hintergrundpixel; der Rest sind Wasser, Laternen und Teilchen. Mit am Schirm verankertem Dither wären es 57 %. ✓ |
| **Schrift im echten Dialog**, Desktop und Telefon | „Wer öffnete die Tür?“, „Woher weißt du das?“ und die längste Frage (104 Zeichen) in der Fragentafel: scharf, gleichmäßig, Umlaute nicht abgeschnitten, keine Ersatzzeichen. `document.fonts.check` für 400 und 700 ✓. Stufen Desktop k 1/2/3/5, Telefon k 3/4/6/8. ✓ |
| **Pixelzeiger** | Mit Maus sichtbar, Klammern über Hotspots. Auf Touch-Geräten nie sichtbar, auch nicht nach einem emulierten Mausklick. ✓ |
| **Abnahmesequenz aus dem Build (dist 2.6.0)** | Querung → Kassenbuch → erste Zeile → Bunzō → „Lieferzettel“ → Antwort, ohne Schnitt, Tempo 1, keine Seitenfehler. Dazu dieselbe Sequenz aus 2.5.0 und der Vergleich. ✓ |
| **Gesamtdurchlauf (`pt_full.js`)** | Akt I–V, sieben Filme, Kämpfe k1–k6, beide Kreuzverhöre, Ende „Das offene Tor“, 805 s. Keine Konsolenfehler. ✓ |
| **Akt I + II mit Touch, iPhone 13 quer (`pt_act1.js`, `MIT2=1`)** | Bis Akt III. Keine Konsolenfehler. ✓ |
| **Kino (`pt_kino`)** | Film aus dem Hauptmenü, zurück zur Liste, zuletzt gesehener markiert. ✓ |
| **Speichern/Laden (`pt_saveload`)** | Fortsetzen nach dem Neuladen; Platz 2 stellt Bunzōs Fesseln wieder her; Ende „Die andere Zeit“. ✓ |
| **Offline (`pt_offline`)** | Offline bereit; Cache `fsm-2.6.0-…`, 51 Einträge inkl. Pixelschrift und UI-Bilder; ohne Netz neu geladen und gespielt. ✓ |
| **Artefakt (Einzelseite)** | Schrift und UI-Bilder sind als Daten eingebettet, die Schrift lädt, keine Seitenfehler. ✓ |

### Nicht geprüft
- iOS/Safari auf einem echten Gerät; das Laden der Schrift unter WebKit.
- Bildschirme mit gebrochenem DPR (z. B. Windows mit 125 %): rechnerisch abgedeckt (Größen und Bühne in Gerätepixeln), aber nicht angesehen.

# Frühere Prüfung – Fassung 2.5 (Verhör in drei Ansichten)

## Was sich geändert hat
- **Themenblatt:** Eine Seite aus Rens Notizbuch mit Stichworten, gruppiert nach Personen, Orten, Dingen und Spuren. Ren macht aus dem Stichwort die ganze Frage.
- **Fragentafel:**
  - Kompakt, so breit wie die Fragen, bevorzugt unten in der Mitte; Köpfe und Hände bleiben frei.
  - Kleine Rauten, gestellte Fragen grau, „Zurück“ zuletzt.
  - Beide Porträts stehen dabei oben in den Ecken.
- **Sprechen und Zuhören:** Sichtbar ist nur, wer spricht; die Plätze bleiben fest. Ren spricht die gewählte Frage wörtlich. Lange Antworten werden an Satzgrenzen geteilt.
- **Bunzōs Verhör:**
  - Die Anschuldigung fällt nur einmal.
  - Die Folgefrage „Wirst du vor dem Hof bezeugen …?“ erscheint erst nach seiner Enthüllung und verschwindet, sobald sie gestellt ist.
  - „Zurück“ führt aufs Themenblatt.
  - Der Zustand liegt im Spielstand.
- **Im Raum:** Bunzō weicht mit seinem Ausruf vom Pult zurück, hebt die Hände und bleibt so, bis Ren das Thema verlässt.
- **Eingabe:** Ein Eintrag zählt nur, wenn der Druck nach dem Erscheinen der Tafel auf ihm begann.

Ablauf, Regeln, Bilder und Aufnahmen: `H_Verhoer_Gespraechsansichten.md`, `bilder/g25/`.

## Geprüft für 2.5
### Umgebung
- Chromium (Playwright) unter Linux.
- Desktop 1280 × 800 mit Maus.
- Emulation „iPhone 13 quer“ und „iPad Pro 11 quer“ mit Touch.
- **Kein physisches Telefon, kein Safari/WebKit.**

### Ergebnisse

| Prüfung | Ergebnis |
| --- | --- |
| **Verhör Bunzō, Desktop und Telefon** | Themenblatt → Anschuldigung mit Zurückweichen → Fragentafel → Ren fragt → Antwort → Folgefrage → Bitte zurückgezogen → „Zurück“ zum Themenblatt. Keine Konsolenfehler. ✓ |
| **Speichern über das Menü → Seite neu laden → Laden** | Gefragtes gedämpft, erledigte Bitte und Anschuldigung bleiben zurückgezogen. ✓ |
| **Durchtipp-Schutz, Telefon (Touch über CDP)** | Weitertippen auf die künftige Zeile: nichts gewählt. Finger liegt schon, als die Tafel erscheint: nichts gewählt. Normaler Tipp: wählt. ✓ |
| **Längste Wahlzeile (104 Zeichen)** | In der Tafel auf dem Telefon: 4 Zeilen, ganze Zeile tippbar. ✓ |
| **Zu lange Liste** | Scrollt in der Tafel; Wischen wählt nichts. ✓ |
| **Anderes Gespräch (Ayame, Akt II), Desktop und Telefon** | Fragentafel neben den Figuren, „Zeigen“-Reiter, Porträts in den Ecken. ✓ |
| **Gesamtdurchlauf (`pt_full.js`)** | Akt I–V, alle sieben Filme, Kämpfe k1–k6, beide Kreuzverhöre, Ende „Das offene Tor“, 742 s. Keine Konsolenfehler. ✓ |
| **Akt I mit Touch, iPad quer (`pt_act1.js`)** | Bis Akt II. Keine Konsolenfehler. ✓ |
| **Kino, Speichern/Laden, Offline** (`pt_kino`, `pt_saveload`, `pt_offline`) | Alle bestanden; Offline-Cache `fsm-2.5.0-…`, 50 Einträge. ✓ |
| **Aufnahmen aus dem gebauten Spiel (dist 2.5.0)** | `bilder/g25/verhoer_desktop.mp4` (47 s), `verhoer_telefon.mp4` (40 s, Touch); Einzelbilder geprüft. ✓ |

# Fassung 2.4 (Bildsprache, Inventar und Gespräche)

## Was sich geändert hat
- **Bild:**
  - Schreibstube und Archivgewölbe sind neu gezeichnet: Fluchtpunkt, Vordergrund, Materialien und eine eigene Lichtquelle; keine Laufzeit-Glättung mehr.
  - Figurenlicht und Schattenrichtung kommen aus dem Raum.
  - Bunzō und Gonsuke haben neue Figuren und HD-Porträts.
- **Handlung:** Ren greift das Spielverbot sichtbar; der Herold reagiert.
- **Inventar:**
  - Aktionssatz am Ziel (Desktop am Zeiger, Touch über dem Finger).
  - Wechseln mit einem Antippen; Esc legt ab.
- **Gespräche:**
  - Unsichtbarer Sprecher am Ort der Stimme.
  - Band oben mit beiden Porträts.
  - Themen, aus denen Ren die ganze Frage stellt.
  - Nachfragen mit „Zurück“ und Merkzeichen.
  - Notizbuch → Frage mit einem Tipp.

Herleitung, Audit, Stilguide, Bilder und Eingabezählung: `G_Bildsprache_Redesign.md`, Bilder in `bilder/g24/`.

## Geprüft für 2.4
Umgebung: Chromium (Playwright) unter Linux; Desktop 1280 × 800 mit Maus, Geräteemulation iPhone 13 quer mit Touch (CDP). Bedient über die Oberfläche; Testaufbau (Akt-III-Stand, Gegenstände geben) per Debug-Schnittstelle. **Kein physisches Telefon.** Nicht geprüft: Safari/WebKit, Firefox, Ton, Menschen als Spieler.

| Prüfung | Ergebnis |
| --- | --- |
| Szenendurchlauf Schreibstube (Hinweise aus), Desktop und Telefon | Stimme hinter dem Schirm → Herold tritt vor → Kröte: Ren geht zum Pult, beugt sich, Hand am Blatt, Gonsuke reagiert → Spielverbot im Beutel → Bunzō: Themen „Seine Arbeit · Siegesgedicht · Lieferzettel“ → Notizbuch „Bunzō fragen: Lieferzettel“ → Nachfragen mit Brotkrume → zurück, „Lieferzettel“ markiert; keine Konsolenfehler ✓ |
| Inventar, voller Beutel (21), Wechseln, Abbrechen, Ziel Bunzō und Dielenritze (unterer Rand) | Satz am Ziel bzw. 74 px über dem Finger; Wechseln 1 Tipp; Esc legt ab; Desktop 2 / Telefon 3 Eingaben bis zur Handlung; keine Konsolenfehler ✓ |
| Vorher/Nachher, 5 Bildarten, gleiche Lage und Auflösung (2.3 gegen 2.4) | `bilder/g24/1…5`, keine Konsolenfehler in beiden Fassungen ✓ |
| Spielstand aus 2.3 (Schreibstube) in 2.4 geladen | Raum, Figuren, Beutel, alle Hotspot-IDs vorhanden; keine Seitenfehler ✓ |
| Gesamtdurchlauf (`pt_full.js`) | Titelbild → Akt I–V, alle sieben Filme, Kämpfe k1, k2, k3a, k4, k5, k6, beide Kreuzverhöre, Ende „Das offene Tor“ → Titelbild, 740 s, keine Konsolenfehler ✓ |
| Akt I + II Touch (`pt_act1.js`, iPhone 13 quer emuliert) | Flutnacht, Lehrer, Kaede, Hanazawa, k1, Rätselkästchen, Kreuzverhör Kaede; keine Konsolenfehler ✓ |
| Kino (`pt_kino.js`), Offline (`pt_offline.js`) | 15 Einträge, Sperre mitten im Gespräch ✓ · Cache fsm-2.4.0-f464c8c092 mit 50 Einträgen, offline neu geladen und gespielt ✓ |
| Einzeldatei (Artifact) 2.4.0 | Schreibstube und Archiv geladen, keine Seitenfehler ✓ |
| Speichern/Laden (`pt_saveload.js`) | Stände bis ins Finale, Neuladen/Fortsetzen in Akt V, Laden von Platz 2 setzt Zustand zurück, Ende „Die andere Zeit“, keine Konsolenfehler ✓ |

**Gefunden und behoben:** Der erste Gesamtdurchlauf hing am Übergang von Akt II zu Akt III. Ursache: Das Akt-Ende läuft innerhalb der letzten Handlung von Akt II. Dadurch blieb das neue Gesprächsband an das damalige Gegenüber gebunden, über Aktkarte, Raumwechsel und Akt-III-Einstieg hinweg. Behoben: Das Band endet jetzt bei jedem Raum- und Aktwechsel und wird nur genutzt, wenn das Gegenüber im Raum steht. Danach lief der Gesamtdurchlauf durch.

# Fassung 2.3 (Inventar, Gespräche und Bild neu)

## Was sich geändert hat
- **Inventar:**
  - Antippen nimmt einen Gegenstand in die Hand, ohne Detailfenster. Alle möglichen Ziele sind markiert und benannt.
  - Laufen behält den Gegenstand, ebenso ein Fehlversuch.
  - Ansehen per langem Drücken, Rechtsklick oder „Ansehen“; die Welt bleibt dabei sichtbar.
  - Auf dem Handy schließt sich die Leiste von selbst.
  - Ein voller Beutel lässt sich wischen, auch wenn der Finger auf einem Gegenstand aufsetzt.
- **Gespräche:**
  - Antworten auf einer dunklen Tafel in der Welt, neben den Figuren.
  - Zustände neu/gefragt/Ende, 320 ms Klickschutz, Tasten 1–9.
  - „Zeigen“ mitten im Gespräch; Porträt und gezeigter Gegenstand an der Sprechzeile.
  - Auf dem Handy steht das Band oben, in der Größe des Textes.
- **Bild:** keine cremefarbenen Tafeln mehr. Bühne im Burghof mit Altar als Blickpunkt, Ausgängen, Vorhang, Bodenkante, Lichtkreis, neuem Stäbchen-Symbol und feiner Glättung.
- **Bedienung und LIESMICH** auf den neuen Ablauf umgeschrieben.

Herleitung, Zeitmarken, Vorher/Nachher-Messung, Stilreferenz und Abnahmetest stehen in `F_KathyRain_Redesign.md`; Bilder in `docs/bilder/`.

## Geprüft für 2.3
Umgebung: Chromium (Playwright) unter Linux; Desktop 1280 × 800 mit Maus, Geräteemulation iPhone 13 quer mit Touch. Bedient nur über die Oberfläche. **Keine physischen Geräte.** Nicht geprüft: Safari, Firefox, Ton, Menschen als Spieler.

| Prüfung | Ergebnis |
| --- | --- |
| Abnahmetest (Hinweise aus, Spielstand aus 2.2): Spur → nehmen → Kotarō → Zeigen → Reaktion → Antwort → Ritze | Handy 13 Tipps, Desktop 11 Klicks; Reaktion mit Porträt und Gegenstand, Figur frei; Akt 2; keine Konsolenfehler ✓ |
| Vorher/Nachher, 5 Zustände, gleiche Lage und Auflösung | Klicks zum Zeigen 3 → 2 (Desktop), 4 → 3 (Handy); Ansehen verdeckt nicht mehr 100 %; Tabelle in F § 5 ✓ |
| Zweite Szene (Tadas Laden), Randfälle (längste Zeile, kürzeste, Erzähler, 10 Antworten), voller Beutel (17) | ✓, Zahlen in F § 3 und § 6 |
| Gesamtdurchlauf (`pt_full.js`) | Titelbild → Akt I–V, alle sieben Filme, Kämpfe k1, k2, k3a, k4, k5, k6, beide Kreuzverhöre, Ende „Das offene Tor“, 709 s, keine Konsolenfehler ✓ |
| Akt I Desktop, Akt I + II Touch (`pt_act1.js`) | Flutnacht, k1, Rätselkästchen, Kreuzverhör Kaede; keine Konsolenfehler ✓ |
| Kino (`pt_kino.js`), Offline (`pt_offline.js`) | 15 Einträge, Sperre mitten im Gespräch; offline neu geladen und gespielt; keine Fehler ✓ |
| Endstand (nach Wisch-Korrektur und neuem Hilfetext) | Akt I + II Touch (iPhone 13 quer, emuliert): Flutnacht, Lehrer, Kaede, Hanazawa, k1, Rätselkästchen, Kreuzverhör Kaede, keine Konsolenfehler ✓ · Offline: Cache fsm-2.3.0-64cd730c3d mit 50 Einträgen, offline neu geladen und gespielt ✓ · Speichern/Laden (`pt_saveload.js`): Stände bis ins Finale, Ende „Die andere Zeit“, keine Konsolenfehler ✓ · Einzeldatei (Artifact) 2.3.0: neues Spiel bis in Tadas Laden, keine Seitenfehler ✓ |

Die Läufe Gesamtdurchlauf, Kino und Akt I Desktop liefen mit dem Stand vor drei kleinen Korrekturen: Band-Größe, Kreuzverhör-Leiste unter dem Band und Wischen im vollen Beutel. Diese Korrekturen sind einzeln geprüft (Randfälle, Kreuzverhör, voller Beutel). Danach lief der Endstand noch einmal wie in der letzten Zeile.

# Frühere Prüfung – Fassung 2.2 (Sprechzeile im Bild, Bedienung tritt zurück)

## Was sich geändert hat
Siehe `A_Bauplan.md` § 8 und `E_Trailervergleich.md`:
- Sprechzeile über dem Kopf in der Stimmfarbe;
- Bedienung tritt beim Sprechen zurück;
- Gegenstand in der Hand markiert und benennt alle Ziele;
- Ren beugt sich und hockt sich beim Ansehen;
- Einblendungen weichen Gesichtern und Text aus.

## Geprüft für 2.2
Umgebung wie 2.3 (Desktop 1280 × 800, Emulation iPhone 13 quer). Keine physischen Geräte.

| Prüfung | Ergebnis |
| --- | --- |
| Gesamtdurchlauf (`pt_full.js`) | Akt I–V, alle sieben Filme, Kämpfe k1, k2, k3a, k4, k5, k6, beide Kreuzverhöre, Ende „Das offene Tor“ → Titelbild, 707 s, keine Konsolenfehler ✓ |
| Akt I Desktop, Akt I + II Touch (`pt_act1.js`) | Flutnacht, k1 · Touch: Flutnacht, Lehrer, Kaede, Hanazawa, Rätselkästchen, Kreuzverhör Kaede; keine Konsolenfehler ✓ |
| Kino (`pt_kino.js`) | 15 Einträge, Sperre mitten im Gespräch, Spielstand unverändert, keine Konsolenfehler ✓ |
| Offline (`pt_offline.js`) | Cache fsm-2.2.0-97c6677afc mit 50 Einträgen, offline neu geladen und gespielt, keine Seitenfehler ✓ |

# Frühere Prüfung – Fassung 2.1.1 (alle Zwischensequenzen von Anfang an frei)

## Was sich geändert hat
- Unter „Zwischensequenzen“ ist alles von Anfang an frei: Kein Eintrag ist mehr gedämpft oder als „noch nicht erreicht“ beschriftet, und vor Szenen aus späteren Akten fragt das Spiel nicht mehr nach („Vorgriff“ entfällt). Der Einleitungssatz der Liste sagt stattdessen: „Alle Filme und Kämpfe der Geschichte, von Anfang an frei. Spätere Akte verraten, wie der Fall ausgeht.“
- Unverändert: Mitten in einem Gespräch oder einer Szene bleibt die Liste gesperrt (mit Hinweis), weil die Geschichte darunter weiterliefe – Sätze blättern nach ihrer Lesezeit von selbst weiter.

## Geprüft für 2.1.1
Umgebung wie bei 2.1: Chromium (Playwright) unter Linux; Desktop 1280 × 800, Geräteemulation iPhone 13 quer, iPhone 13 hochkant (gedreht) und iPad Pro 11 quer mit Touch, nur über die Oberfläche bedient. **Nicht geprüft:** echte Geräte, Safari, Firefox, Ton.

| Prüfung | Ergebnis |
| --- | --- |
| Kino (`pt_kino.js`) auf allen vier Profilen, frischer Browser ohne gesehene Szenen | 15 Einträge, keiner gedämpft oder gesperrt, „noch nicht erreicht“ steht nirgends · „Hanazawa“ (Akt III) und „Schatten vom Dach“ (Akt V) starten sofort ohne Rückfrage · alle übrigen Schritte aus 2.1 (Esc, Rückkehr, Reihe mit „Alle beenden“, aus dem Spiel heraus mit unverändertem Spielstand, Sperre mitten im Gespräch) unverändert ✓, keine Konsolenfehler |
| Akt I am Desktop (`pt_act1.js`) | „Die Flutnacht“, Kampf k1, keine Konsolenfehler, keine Kino-Knöpfe in der Geschichte ✓ |
| Offline (`pt_offline.js`) | Cache fsm-2.1.1-d4966af2b0 mit 50 Einträgen, offline neu geladen und gespielt, keine Seitenfehler ✓ |
| Einzeldatei für den Browser-Link | Fassung 2.1.1, 15 Einträge mit Standbild, ein Film und ein Kampf abgespielt, zurück in die Liste, keine Seitenfehler ✓ |

# Frühere Prüfung – Fassung 2.1 (Zwischensequenzen im Hauptmenü)

## Was sich geändert hat
- **Menüpunkt „Zwischensequenzen“** auf dem Titelbild und unter „Innehalten“. Er ersetzt „Szenen ansehen“, das nur schon Gesehenes zeigte und bis dahin ausgegraut war. Die Liste ist ein Programmheft in Akten (第一幕 … 第五幕 mit Akttitel): alle sieben Filme und acht Kämpfe in der Reihenfolge der Geschichte, jeder Eintrag mit Standbild, Art (Film oder Kampf) und Länge. Die zwei Fassungen des Kampfs in Akt IV und Daigos letzter Gang („nur in einem Zweig“) sind gekennzeichnet.
- **Abspielen:** Antippen spielt ab, danach öffnet sich die Liste wieder und das zuletzt Gesehene ist markiert. Am Ende eines Kampfs stehen „Noch einmal“ und „Weiter“. „Alle der Reihe nach · 7 Min.“ zeigt alles am Stück, Kämpfe gehen dabei von selbst weiter, „Alle beenden“ bricht ab. Esc überspringt auch einen Kampf und führt an seinem Ende zurück in die Liste; „Innehalten“ öffnet sich während der Wiedergabe nicht.
- **Vorgriff:** Alles ist abspielbar. Was man im Spiel noch nicht erreicht hat, ist gedämpft und als „noch nicht erreicht“ beschriftet; vor dem ersten Vorgriff einer Sitzung fragt das Spiel einmal nach („Trotzdem ansehen“ oder „Zurück“).
- **Ohne Folgen:** Ansehen ändert weder den Spielstand noch die Markierung „gesehen“. Musik und Titelbild bzw. Raum kehren danach zurück. Mitten in einem Gespräch, einem Kampf oder einer Szene ist die Liste gesperrt und sagt das; sonst würde ein Film den Textstreifen des laufenden Gesprächs verdecken.
- **Kleinigkeiten:** Die Bedienungshilfe erklärt Zwischensequenzen und das neue Menü. Trennpunkte in den Listenzeilen rutschen beim Umbruch nicht mehr an den Zeilenanfang. Beim Durchsehen gefunden und behoben, bevor es je ausgeliefert war: Mit Esc ließ sich mitten in einem Kino-Kampf „Innehalten“ öffnen und von dort zum Titelbild springen – danach wäre das Kino bis zum Neuladen gesperrt geblieben. Der Testfahrer meldet einen Fehler, falls „Alle beenden“ oder „Weiter“ je in einem Kampf oder Film der Geschichte auftauchen, und trifft im gedrehten Hochkant-Bild jetzt die richtige Stelle der Welt.

## Geprüft für 2.1
Umgebung: Chromium (Playwright) unter Linux; Desktop 1280 × 800, Geräteemulation iPhone 13 quer, iPhone 13 hochkant (gedreht) und iPad Pro 11 quer, die drei Geräte mit Touch. Nur über die Oberfläche bedient. **Nicht geprüft:** echte Geräte, Safari, Firefox, Ton (im Test stumm). Die Filme und Kämpfe selbst sind gegenüber 2.0 unverändert; im Kino-Test werden sie nach kurzer Zeit übersprungen, vollständig durchgelaufen sind ein Film und zwei Kämpfe (Längenmessung). Ob Spieler das Menü auf Anhieb finden und den Vorgriff-Hinweis verstehen, ist nicht mit Menschen erprobt.

| Prüfung | Ergebnis |
| --- | --- |
| Kino (`pt_kino.js`) auf Desktop, iPhone 13 quer, iPhone 13 hochkant (gedreht), iPad Pro 11 quer | Liste mit 15 Einträgen in 5 Akten in der Reihenfolge der Geschichte, alle Standbilder gezeichnet · noch nicht erreichter Film → Hinweis „Vorgriff“ → „Trotzdem ansehen“ → Film → „Überspringen“ → zurück in der Liste, Eintrag markiert · Kampf ohne zweiten Hinweis → Esc überspringt, ohne „Innehalten“ zu öffnen → Esc → zurück in der Liste; derselbe Kampf noch einmal mit „Überspringen“ und „Weiter“ · „Alle der Reihe nach“: Film → Kampf mit „Alle beenden“ → läuft von selbst weiter zum nächsten Film → „Alle beenden“ → Liste, Titelbild bleibt · „Zurück“ → Titelmenü · im Spiel über „Innehalten“: Film, zurück ins Innehalten-Menü, Spielstand (Merker, Beutel, Gesehenes, Kämpfe) unverändert · mitten im Gespräch mit der Ladenkatze: Hinweis, alle 15 Einträge und „Alle der Reihe nach“ gesperrt, Antippen startet nichts, das Gespräch läuft danach normal zu Ende. Auf allen vier Profilen keine Konsolenfehler ✓ |
| Längenangaben | ungestört bis zum Ende gemessen: „Morgengrauen“ 17,2 s (angezeigt 0:17), „Schatten vom Dach“ 14,6 s (0:15), „Das Urteil“ 14,8 s (0:15) ✓ |
| Layout (Bilder angesehen) | Desktop und iPad: drei Spalten, alle fünf Akte ohne Scrollen · iPhone quer und hochkant: zwei Spalten, die Liste scrollt, unten blendet sie weich aus. Nachgebessert: hochkant zuerst nur eine Spalte; am Desktop lag Akt V unter der Ausblendung; Trennpunkt am Zeilenanfang |
| Rückfall Gesamtdurchlauf (`pt_full.js`) | Titelbild → Neues Spiel → Akt I–V in einer Sitzung: alle sieben Filme, Kämpfe k1, k2, k3a, k4, k5, k6, beide Kreuzverhöre, Ende „Das offene Tor“ → Titelbild, 694 s, keine Konsolenfehler; in keinem Kampf und keinem Film der Geschichte tauchten „Alle beenden“ oder „Weiter“ auf ✓. Lief mit dem Stand vor den drei letzten Kino-Sperren (mitten im Gespräch, Esc im Kino-Kampf, kein „Innehalten“ während der Wiedergabe), die nur bei laufendem Kino greifen. Akt I danach auf dem Endstand noch einmal am Desktop (`pt_act1.js`): „Die Flutnacht“, Kampf k1, keine Konsolenfehler ✓ |
| Rückfall Touch, iPad Pro 11 quer, Akt I + II (`pt_act1.js`, `MIT2=1`) | Akt I + II nur mit Touch: Filme „Die Flutnacht“, „Der Meister schnitzt die Augen zuletzt“, „Kaede zählt“, „Hanazawa“, Kampf k1, Rätselkästchen, Kreuzverhör Kaede; keine Konsolenfehler, keine Kino-Knöpfe in der Geschichte ✓ (Stand wie beim Gesamtdurchlauf) |
| Offline (`pt_offline.js`) | „Offline bereit“ erscheint, Cache fsm-2.1.0-f915ade1c4 mit 50 Einträgen, Netz getrennt, neu geladen, neues Spiel bis in Tadas Laden gespielt, keine Seitenfehler ✓ |
| Einzeldatei für den Browser-Link | Fassung 2.1.0, Kino vom Titelbild: 15 Einträge, 15 Standbilder, „Suginos Rechnung“ als Film und „Der falsche Sieger“ als Kampf abgespielt, mit Esc zurück in die Liste, keine Seitenfehler ✓ |

# Frühere Prüfung – Fassung 2.0 (Zwischensequenzen, Kämpfe, Rätsel, Japan)

## Was sich geändert hat
- **Zwischensequenzen** (`cine.js`, `cineart.js`, `cines.js`): sieben gefilmte Rückblenden und Szenen mit gemalten Hintergründen, Kamerafahrten, Untertiteln mit Sprecher, Geräuschen und Übergängen – Die Flutnacht (I), Kaede zählt und Der Meister schnitzt die Augen zuletzt (II), Hanazawa (III), Was Daigo vom Turm sah (IV), Morgengrauen und Suginos Rechnung (V). Jede zeigt, was eine Figur antreibt; die Dialoge davor und danach greifen das auf (Kiri flickt die Maske „so, dass man es sieht“, Kaedes Sprichwort, Suginos Satz vor dem Hof). Tippen springt weiter, „Überspringen“ beendet, alles Gesehene steht unter „Szenen ansehen“.
- **Kämpfe als Film:** In der Geschichte laufen die Kämpfe ohne Eingabe bis zum Ende und gehen danach von selbst weiter; gemalte Großaufnahmen (Griff ans Schwert, Klinge, Blutstropfen, Blatt, die Hand, die loslässt oder festhält, Lampenöl, Wurfstern) unterbrechen die Choreografie. „Weiter“ und „Noch einmal“ gibt es nur beim Wiederansehen.
- **Neue Rätsel:** Meister Jōuns Rätselkästchen (Himitsu-bako aus Yosegi-Holz) mit Wächter-Plättchen, Jahreszeiten-Gedicht und einem Wandschirm als Schlüssel; Kiri braucht die Pflöcke daraus für die Reparatur. Zwei Kreuzverhöre: Kaede (Akt II, ersetzt die alte Antwortwahl) und Sugino vor dem Hof (Akt V, neu). Beweise kommen aus Beutel und Notizbuch, Fehlgriffe kosten Geduld, Fortschritt bleibt erhalten, keine Sackgasse.
- **Japan:** Aktkarten mit senkrechtem 第一幕 … 第五幕, Titel und Haiku, Hyōshigi-Klanghölzer zum Aktbeginn und beim Widerspruch, Zinnoberstempel 矛盾. Die Kanji-Schrift wurde als echte WOFF2-Teilmenge neu erzeugt (57 Zeichen statt einer falsch benannten TTF, der Zeichen wie 布, 衣, 縄, 図 fehlten).
- **Kleinere Korrekturen:** Das Ortsschild verschwindet, sobald ein Kampf, eine Zwischensequenz oder eine Nahansicht beginnt (es stand bisher über dem Kampf in der Galerie). Spielstände aus dem Finale – nach der Entlarvung, an der Bahre, mitten im Verhör vor dem Hof und nach jeder Entscheidung – setzen nach dem Laden genau dort wieder ein (`room.resume`); nichts wird doppelt gefragt oder gezeigt. Vorbereitete Stände für „Akt wählen“ III und IV enthalten jetzt alle Spuren, die ein vollständiger Akt II hinterlässt. Untertitel der Zwischensequenzen liegen auf einem weichen Tuschehof und bleiben auch auf Schnee, hellem Kies und weißen Kragen lesbar.

## Geprüft für 2.0
Umgebung: Chromium (Playwright) unter Linux; Desktop 1280 × 800, Geräteemulation iPhone 13 quer und iPhone 13 hochkant (gedreht). Bedient nur über die Oberfläche (Klicken, Tippen, Tasten). **Nicht geprüft:** echte Geräte, Safari, Firefox, Ton (im Test stumm). Die Ablauf-Tests überspringen Zwischensequenzen und Kämpfe sofort (mit demselben Ergebnis wie „Überspringen“); angesehen wurden die Filme als Einzelbilder, nicht in Bewegung mit Menschen – Untertitel-Tempo, Schnitt und Wirkung sind also nicht von Spielern beurteilt. Schwierigkeit und Fairness der neuen Rätsel sind nicht mit Spielern erprobt. Kanji und Haiku sind nicht von Muttersprachlern geprüft.

| Prüfung | Ergebnis |
| --- | --- |
| Gesamtdurchlauf (`pt_full.js`) | Titelbild → Neues Spiel → Akt I–V in einer Sitzung: alle sieben Zwischensequenzen ausgelöst, Kämpfe k1, k2, k3a, k4, k5, k6, Rätselkästchen, beide Kreuzverhöre über die Oberfläche, Ende „Das offene Tor“ → Titelbild, 696 s, keine Konsolenfehler ✓. Dieser Lauf lief mit dem Stand vor zwei kleinen Korrekturen im Finale (Daigos Bitte und Suginos Rückblende gelten erst nach ihrem Ende als erledigt); diese sind danach mit `pt_finale.js` und einer weiteren Finale-Variante geprüft |
| Alle Enden und Finale-Varianten (`pt_act345.js`, `pt_saveload.js`) | „Das offene Tor“ (ganze Wahrheit, Reis an Kaede, Ren hält Daigo auf, Ren als Kaishakunin) im Gesamtdurchlauf · „Das Siegel“ (nur Sugino, Tadamasa, ein Wächter) · „Die andere Zeit“ mit Daigos Seppuku (Kampf k7) · „Das offene Tor“ mit Daigos Schweigen, Daigos Seppuku und Reis an Tadamasa · „Die andere Zeit“ nach Akt-IV-Wahl „Urkunde“ mit Speichern, Neuladen und Laden von Platz 2 (Daigos Schweigen, Familien am Fluss). Alle ohne Konsolenfehler ✓ |
| Kreuzverhör, Randfälle (Szenario-Skript: Ausgangslage per Skript gesetzt, Verhör über die Oberfläche bedient) | Kaede: freiwillige dritte Aussage zuerst widerlegt; zwei Fehlgriffe → Verhör bleibt offen; dritter → Kaede bricht ab, Widerlegtes bleibt; Neustart mit voller Geduld bei der ersten offenen Aussage, dann gelöst. Sugino: dreimal abbrechen lassen → Tadamasa entscheidet, die Zeugnis-Wahl erscheint, keine Sackgasse ✓ |
| Wiedereinstieg (`pt_resume.js`, `pt_finale.js`) | Neuladen mitten im Verhör vor dem Hof → „Fortsetzen“ → das Verhör läuft wieder bis zur Zeugnis-Wahl ✓. Finale: nach der Entlarvung (der Anschlag folgt), nach Zeugnis, Daigos Bitte, Reis, Kaishaku-Wahl und Zeitwahl jeweils neu geladen → jedes Mal genau der nächste Schritt, kein Kampf doppelt, Endzustand stimmig ✓. Bei der Fehlersuche im Code gefunden und behoben: Beim Laden aus einem Speicherplatz hätte das Spiel auf die fortgesetzte Szene gewartet und das Bild bis zu ihrem Ende verdeckt gelassen; ein Stand nach Reis- oder Zeitwahl hätte Zeugnis und Daigos Bitte noch einmal abgespielt bzw. an der offenen Bahre geendet |
| Akt II einzeln (`pt_act2.js`) | Wandschirm, ein Fehlversuch am Kästchen, Lösung, Pflöcke zu Kiri, Kreuzverhör Kaede, Zwischensequenzen „Kaede zählt“, „Der Meister schnitzt die Augen zuletzt“, „Hanazawa“, keine Konsolenfehler ✓ |
| Touch, iPhone 13 quer, Akt I + II (`pt_act1.js`) | Akt I + II nur mit Touch: Zwischensequenzen „Die Flutnacht“, „Der Meister schnitzt die Augen zuletzt“, „Kaede zählt“, „Hanazawa“, Kampf k1, Rätselkästchen, Pflöcke zu Kiri, Kreuzverhör Kaede; keine Konsolenfehler ✓ |
| Bilder | Alle 40 Einstellungen der sieben Zwischensequenzen (`cine_shots.js`) ohne Fehler; Großaufnahmen Griff, Loslassen, Festhalten; Kreuzverhör (Aussage, Beweiswahl, gewählter Beweis, Stempel 矛盾), Aktkarte, Werkstatt und Kästchen auf Desktop, iPhone quer und iPhone hochkant. Nachgebessert: Hände der Großaufnahmen neu gezeichnet; Aussage-Zähler und Geduld als stiller Reiter neben den Knöpfen, auf schmalen Streifen als Rauten am Namensreiter; Beweis-Tafel auf flachen Schirmen kompakt und so breit wie das Bild; Ortsschild nicht mehr über Kampf, Film und Nahansicht; Untertitel-Hof |
| Offline (`pt_offline.js`) | „Offline bereit“ erscheint, Cache fsm-2.0.0-4f9eeae792 mit 50 Einträgen, Netz getrennt, neu geladen, neues Spiel bis in Tadas Laden gespielt, keine Seitenfehler ✓ |

# Frühere Prüfung – Fassung 1.4 (Farb- und Oberflächen-Neuausrichtung)

## Was sich geändert hat
- **Palette an der Wurzel ersetzt** (`pix.js`): Putz und Papier sind kühles Grauweiß statt Creme, Holz ist dunkles, kühleres Naturholz statt Ocker-Braun, das frühere Ocker (Stroh, Lehm, Hellholz) ist graustichig verwittert, Blattgold gedämpft, Moos kühler, Rosé gedeckt. Indigo und Anthrazit tragen das Bild.
- **Sepia-Schleier entfernt:** Neun Räume legten mit `sc.warm` einen großflächigen Orange-Braun-Filter über das Bild – das ist gestrichen. Wärme entsteht nur noch an echten Lichtquellen: Laternen, Herdfeuer, Kerzen und Papierlampen werfen lokale, flackernde Lichtinseln (im Farbraum gerechnet, mit Abfall); alles außerhalb bleibt neutral oder kühl.
- **Materialien getrennt:** Putzwände kühl, Garderobe (Theaterviertel) in Indigo-Lack statt Rosa, Werkstatt und Fährhütte aus verwittertem Grauholz, Titelbild als Indigo-Dämmerung mit warmen Laternen, Stadtplan auf kühlem Papier.
- **Farbstimmung je Viertel und Tageszeit** neu: Schatten Richtung Indigo/Anthrazit, Tageslicht neutral, Abend blaugrau, Nacht Indigo, stärkerer Wertkontrast.
- **Kontaktschatten** unter allen Figuren: weich, nach Lichtrichtung versetzt, nur auf dem Untergrund, zum Indigo hin getönt.
- **HUD:** Die fünf runden Knöpfe sind vollständig entfernt. Tablet/Desktop: über der Welt liegt nichts; Beutel, „Notizbuch“ und „Innehalten“ liegen als Textaktionen auf einem dunklen Tuch unter dem Bild. Handy: zwei schmale hängende Indigo-Register (Notizbuch, Beutel) und ein Eselsohr für „Innehalten“. „Ein Wink“ und „Alle Stellen zeigen“ sind ins Pausenmenü gewandert; alle Stellen zeigt auch ein Langdruck auf die Welt (oder Taste H).
- **Eigene Materialien je Oberfläche:** Dialog = kühles, fast weißes Washi ohne Rahmen mit Indigo-Namensreiter · Erzähler = Tuschelavierung · Verlauf = schmales kühles Dokument über Tuschelavierung · Notizbuch = neutrales Handpapier im Indigo-Einband · Beutel und Detailansicht = dunkles Tuch · Pause = Spalte über Indigo-Lavierung (Welt rechts sichtbar) · Einstellungen, Speichern, Entscheidungen = dunkle Indigo-Tafeln · Dokumente und neue Spuren = kühles Papier mit einem Zinnoberstempel.
- **Knöpfe:** keine Holzplaketten, keine Kreise, keine Pillen mehr – Textaktionen mit feiner Unterstreichung; Zinnober nur als kleine Raute oder Linie. Dekorative Kanji auf Tafeln und Bändchen entfernt.

## Geprüft für 1.4
Umgebung: Chromium (Playwright) unter Linux; Desktop 1280 × 800, Geräteemulation iPhone 13 quer, iPhone 13 hochkant (gedreht), iPad Pro 11 quer. Nur über die Oberfläche bedient. **Nicht geprüft:** echte Geräte, Safari, Firefox, Ton (stummgeschaltet); Farbwirkung nur auf dem Testbildschirm beurteilt, nicht kalibriert.

| Prüfung | Ergebnis |
| --- | --- |
| Daumennagel-Test aller 18 Raum-/Aktbilder (`room_shots.js`) | Erster Eindruck Indigo, Anthrazit, Grauweiß, dunkles Holz; Gelb/Ocker/Creme nirgends mehr bestimmend; Wärme nur an Laternen, Herd, Kerze, Papierlampe. Nachgebessert: zu grelle Putzwände (Laden, Papierladen, Schreibstube) |
| Oberflächenbilder Desktop und iPhone quer (`ui_shots.js`, `ui_shots2.js`) | Titel, Außen- und Innenszene, Dialog, Antworten, Verlauf, Beutel, Detailansicht, Notizbuch (alle Bänder), Pause, Einstellungen, Altersabfrage, Abend, Nacht mit Dialog, große Entscheidung, Kampf. Keine runde Knopfreihe, keine Cremetafel. Nachgebessert: Pausenmenü auf flachen Schirmen zweispaltig, „Schließen“ im Notizbuch in die Bändchenleiste, Akt- und Ortskarte nicht mehr gleichzeitig, offener Dialog wird beim Kampfstart ausgeblendet, flaches Brett im Hochkant-Modus |
| Dialoghöhe (`dlg_qa.js`) | Desktop 17,5 % · iPhone quer 18,7 % · iPhone hochkant 14,9 % (liegt dort unter dem Bild, verdeckt die Welt nicht). Mausrad scrollt, Mehr-Hinweis bei Überlänge, Auswahl, Verlauf ✓ |
| Gesamtdurchlauf (`pt_full.js`) | Titelbild → Neues Spiel → Akt I–V in einer Sitzung, alle Kämpfe angesehen → Ende „Das offene Tor“ → Titelbild, 630 s, keine Konsolenfehler ✓ |
| Touch, iPhone 13 quer, Akt I + II | Akt I + II nur mit Touch (hängende Register, Beutel-Register, Detailansicht per Tipp, Antworten im flachen Streifen) ✓ keine Konsolenfehler; Akt I zusätzlich am Desktop mit der zuletzt geänderten Karten-Logik ✓ |
| Speichern/Laden, Offline | Speichern/Laden mit Fassung 1.4: Akt IV „Urkunde“ → Neuladen → „Fortsetzen“ erhält Wahl und Urkunde; Platz 2 stellt den alten Zustand her; weiter bis Ende „Die andere Zeit“ ✓. Offline: Cache fsm-1.4.0 (46 Einträge), Netz getrennt, neu geladen, gespielt ✓ |

# Frühere Prüfung – Fassung 1.3 (gestalterische Überarbeitung)

## Was sich geändert hat
- **Gestaltungssystem „Sumi & Washi“:** Tusche, handgeschöpftes Papier, Lackholz, Indigo-Tuch, Zinnober nur als Siegel. Schriften Shippori Mincho (Titel, Text) und Cormorant Garamond (Erzähler, Notizen), beide OFL, im Spiel enthalten.
- **Welt:** Hintergründe werden einmal je Raum kantenerhaltend geglättet (das grobe Raster verschwindet, Figuren bleiben pixelscharf), Farbstimmung je Viertel und Tageszeit, Randabdunklung, Nebel und Dunst mit echter Transparenz, Vögel, Glühwürmchen, Staub im Licht, fallende Blätter. Jeder Raum bekam Ausstattung (Lichtbahnen, Umgebungsverdeckung, Ruß, Rollbilder, Kommode, Werkzeugbrett, Papierstapel, Gartenfenster, Namako-Mauer, geharkter Kies, Kiefernschatten auf den nächtlichen Shoji), Passanten mit eigener Garderobe und Vordergrund-Schilf am Fluss. Jedes Viertel hat eigene Klangereignisse (Shishi-odoshi, Windglöckchen, Geta, Händlerrufe, Shamisen, Meißel, Wasser, Ruder, Tempelglocke, Grillen …). Der Stadtplan ist eine Tuschekarte mit gesetzten Ortsnamen.
- **Titelbild:** neu gemalt (Burgstadt in der Dämmerung, Burg im Dunst, Laternen, Banner, Ren von hinten), randlos; Menü als Pinselzeilen.
- **Dialog:** Streifen fester Höhe (Handy höchstens 22 % der Bildhöhe), Text scrollt innen (Wischen, Mausrad, Pfeiltasten) mit Hinweis auf weiteren Text, Verlauf (録 / L), Namensreiter, Porträt mit sechs Ausdrücken, Antworten als Pinselzeilen mit Siegelpunkt; auf dem Handy zweispaltig.
- **Notizbuch** als zentrales Werkzeug: Der Fall · Personen · Orte (Tuscheskizze des Raums) · Spuren · Fragen · Randnotizen; Vermutungen werden durchgestrichen, Widersprüche als Fäden, „neu“-Punkte, Meldung „Neue Spur“.
- **Beutel** mit Detailansicht (Betrachten, Benutzen, Benutzen mit …, Kombinieren, Zurück), Pausenmenü „Innehalten“ über der verschwommenen Szene, Tusche-Übergänge, Ortsschild und sparsame Ortskarten, Pinselkreis statt Dauerleuchten, eigene Mauszeiger.
- **Layout:** Die Welt füllt den Schirm. Ist darunter Platz (Tablet, Desktop), liegen Dialog und Beutel auf einem Brett unter dem Bild, sonst flach darüber. Hochkant: Bitte ums Drehen oder gedrehtes Bild.

## Geprüft für 1.3
Umgebung wie bisher: Chromium (Playwright) unter Linux; Desktop 1280 × 800 sowie Geräteemulation iPad Pro 11 quer, iPhone 13 quer und iPhone 13 hochkant (mit Touch). Alle Durchläufe bedienen das Spiel nur über die Oberfläche. **Nicht geprüft:** echte Geräte (iPad, iPhone, Android), Safari und Firefox, Ton (stummgeschaltet), die Raumbilder wurden nur in Chromium angesehen.

| Prüfung | Ergebnis |
| --- | --- |
| Gesamtdurchlauf (`pt_full.js`, Desktop 1280 × 800) | Titelbild → Neues Spiel → Akt I–V in einer Sitzung, alle Kämpfe angesehen (auch der 44-s-Duellkampf) → Ende „Das offene Tor“ → Titelbild, 626 s, keine Konsolenfehler ✓ |
| Speichern/Laden (`pt_saveload.js`) | Akt IV mit Wahl „Urkunde“ → Seite neu geladen → „Fortsetzen“: Wahl und Urkunde erhalten; Platz 2 gespeichert, Bunzō befreit, Platz 2 geladen: Bunzō wieder gefesselt; weiter bis Ende „Die andere Zeit“ ✓ |
| Offline (`pt_offline.js`) | online bis „Offline bereit ✓“ (Cache fsm-1.3.0, 46 Einträge inkl. Schriften), Netz getrennt, neu geladen, neues Spiel gespielt ✓ keine Fehler |
| Touch, iPhone 13 quer (`pt_act1.js`, `MIT2=1`) | Akt I + II nur mit Touch: Siegelknopf „Beutel“ blendet den Beutel ein, Detailansicht per Tipp, Ziehen ins Bild, Antworten im flachen Streifen ✓ keine Konsolenfehler |
| Akt III–V Variante (`FROM=3 SKIP=1 WAHL4=urkunde ENDE=still,tadamasa,bleiben`) | Ende „Das stille Siegel“, Urteil, Reis an den Fürsten, bleiben ✓ keine Konsolenfehler |
| Dialog (`dlg_qa.js`): Anteil an der Bildhöhe | Desktop 18,5 % · iPhone 13 quer 21,9 % · iPhone 13 hochkant (gedreht) 22,1 %. Kurz, mittel, lang, sehr lang, mit/ohne Porträt, Erzähler: „mehr“-Hinweis bei Überlänge ✓, Mausrad scrollt ✓, Auswahl mit 5 Antworten ✓, Verlauf ✓, keine Fehler |
| Oberflächenbilder (`ui_shots.js`) | Titel, Dialog, Spiel, Markierungen, Notizbuch (alle Bänder), Pause auf Desktop, iPad Pro 11 quer, iPhone 13 quer, iPhone 13 hochkant (gedreht) angesehen; Überlappung Titel/Menü auf flachen Schirmen gefunden und behoben |
| Raumbilder (`room_shots.js`) | alle 18 Raum-/Aktkombinationen angesehen; zu dichter Morgennebel und Nebel in der Fährhütte gefunden und behoben |
| Bildrate | Speichersteg mit Passanten, Nebel, Schilf: 60 fps im Mittel (p95 16,8 ms) in Chromium headless; Farbstimmung 0,3 ms je Bild |
| Gefundene und behobene Fehler | Tafeln auf dem Titelbild lagen unter der Titelebene (nicht klickbar); Detailansicht schloss sich beim Tippen sofort wieder (Touch-Klick); Testfahrer wartete kürzer als der 44-s-Kampf in Akt III; der Bildrahmen ließ sich durch Fokus auf ausgeblendete Knöpfe verschieben (jetzt hart gesperrt); Kämpfe zeigten noch das alte grobe Raster (jetzt geglättet, weiterhin 60 fps) |

# Frühere Prüfung – Fassung 1.0

Alle Durchläufe bedienen das Spiel ausschließlich über die Oberfläche: Klicks und Touch-Taps auf die Spielwelt, Kontextmenüs, Dialogknöpfe, das Inventar (Antippen und Ziehen) und die Tafeln. Die Testschnittstelle `window.FSDBG` liefert nur Positionen und Zustände zum Prüfen. Sie verändert nichts. Für „Akt wählen“ startet das Spiel einen vorbereiteten Stand, so wie ihn auch Spieler über das Titelbild bekommen.

Umgebung: Chromium (Playwright) unter Linux, Desktop 1280 × 800, dazu die Geräteemulation „iPad Pro 11 landscape“ (Touch). Texttempo im Test auf schnell gestellt; Sätze werden nach 0,2 s weggetippt.

## Tatsächlich durchgespielt

| Lauf | Weg | Ergebnis |
| --- | --- | --- |
| Gesamtdurchlauf (`pt_full.js`) | Titelbild → Neues Spiel → Akt I–V in einer Sitzung, Zustand wird natürlich weitergereicht; Akt IV: Zeugen; Freundschaft; Zeugnis ganz, Reis an Kaede, bleiben | Abspann „Das offene Tor“, zurück zum Titelbild, 487 s, keine Fehler |
| Akt I (`pt_act1.js`) | Maskenrätsel mit Fehlversuch (von links gelesen), Regel unter Tadas Blick, Zeitreise, beide Proben, Kampf angesehen, Futter mit Totenstäbchen | ✓ |
| Akt I, Kampf übersprungen | wie oben, Schattenkampf übersprungen | ✓ gleicher Endzustand |
| Akt I + II per Touch (iPad-Emulation) | Taps, Kontextmenüs, Inventar per Tippen, Kissen per Touch-Ziehen auf den Abdruck | ✓ keine Fehler |
| Akt II (`pt_act2.js`) | Augenzeuge mit falschem Platz und richtigem Platz (Ziehen), Kiri, Trommelhaut, Herd (sachlich), Reparatur mit erst falscher (von links), dann richtiger Reihenfolge, Laterne, Ayame sachlich, Bunzō weggelockt, Korb, Schriftprobe, Suppe, Knotenschnur, Boot, Familie, Reisbällchen, Zählen, Tor/Daigo, Nachweis erst falsch, dann richtig | ✓ |
| Akt III–V Variante A | sachlicher Weg zu Suzu (Spielverbot), Herold-Tausch, Duell angesehen, Absicht erkannt; Akt IV Zeugen, Kampf angesehen; Akt V Tome, Daigo „Ochse“, Spiegel von Suzu, Gong, Herold | ✓ |
| Akt III–V Variante B | Akt IV Urkunde, Kampf 3b und 4 übersprungen, Bunzō befreit, Urkunde bei Shinkichi, Suzu-Nachtszene ausgelöst, Ayame-Weg in den letzten Stunden; Zeugnis still, Reis an den Fürsten, bleiben | Ende „Das stille Siegel“ ✓ |
| Akt IV–V mit Beziehung | Flirt mit Ayame, Nacht mit Ayame (Zustand `night.ayame` geprüft); Zeugen; Kämpfe übersprungen; Zeugnis ganz, Familien, gehen | Ende „Die andere Zeit“ mit Ayames Geschenk ✓ |
| Akt III–V Freundschaft/Kaede | alle Kämpfe übersprungen (auch das Duell); Zeugnis still, Reis an Kaede, bleiben | Ende „Das stille Siegel“, Suzu als „nahegekommen“ ✓ |
| Akt V, Epilog mit Bildern | Zeugnis ganz, Reis Kaede, gehen | Epilog im Laden (Tadas Erkennung, Chronik-Geschenk bei Freundschaft), Abspann ✓ |
| Speichern/Laden (`pt_saveload.js`) | Akt IV mit Wahl „Urkunde“ → Autosave → **Seite neu geladen** → „Fortsetzen“: Akt V, Wahl und Inventar (inkl. Urkunde) erhalten. Danach manuell auf Platz 2 gespeichert, Bunzō befreit, Platz 2 geladen: Bunzō wieder gefesselt. Danach weiter bis zum Ende | ✓ |
| Offline (`pt_offline.js`) | online geladen bis „Offline bereit ✓“ (26 Dateien im Cache), dann Netz getrennt, Seite neu geladen, neues Spiel gestartet und gespielt | ✓ keine Fehler |
| Kampf-Galerie | alle Kämpfe vom Titelbild aus abgespielt, übersprungen, „Weiter“ führt zurück zum Titelbild | ✓ (ein dabei gefundener Fehler, die fehlende Rückkehr zum Titelbild, ist behoben) |

Abgedeckt sind damit: alle drei Enden, beide Wahlen in Akt IV, ein vollständig freundschaftlicher Weg, eine vertiefte Beziehung mit Nacht (Ayame), Speichern und Laden nach der folgenreichen Entscheidung, das Überspringen aller vier Kämpfe (K1, K2, K3a/K3b, K4) und das vollständige Ansehen aller Kämpfe.

## Prüfbilder
Figuren-Prüfblatt (alle Figuren in zehn Posen), Montagen aller Räume, Kampf-Zwischenstände (Akt III und Akt V in derselben Komposition, geteiltes Bild in Akt IV) und die vier Nachtszenen wurden angesehen und mehrfach nachgebessert. Korrigiert wurden unter anderem die Frontansicht, beschnittene Schirmkiefern, die vertauschte Nachtfärbung im geteilten Kampf, Daigos festgehaltenes Schwert und die Nachtszenen mit Originalfarben ohne Schwerter.

## Nicht oder nur teilweise getestet
- **Echtes iPad:** nicht getestet, es stand kein Gerät zur Verfügung. Geprüft wurde nur in der Chromium-Emulation „iPad Pro 11 landscape“ mit Touch-Ereignissen. Safari-spezifisches Verhalten (WebAudio-Freischaltung, „Zum Home-Bildschirm“, Speicherlöschung durch Safari) ist ungeprüft.
- **Andere Browser:** nur Chromium. Firefox und Safari wurden nicht automatisiert geprüft.
- **Ton:** In den Tests waren Musik und Geräusche stummgeschaltet. Der Ton-Code wird ausgeführt, klanglich abgehört wurde er nicht.
- **Nachtszenen von Kiri und Kaede** sowie die Einstellung „intime Szenen: nur andeuten“ wurden nicht automatisch durchlaufen; der Code teilt sich die Ablaufsteuerung mit den geprüften Szenen. Die Suzu-Nachtszene wurde im Variantenlauf ausgelöst, ihr Zustand aber nicht eigens protokolliert.
- **Nicht jede Kombination:** Alle Dialogzweige, Fehlversuche und Gegenstandskombinationen einzeln durchzuklicken war nicht möglich. Die Hauptwege und je eine Alternative pro Rätsel sind geprüft.
- **Spielzeit:** Die Angabe in `C_Spielzeit.md` ist eine begründete Schätzung, keine Messung mit Menschen.
