# Prüfbericht – Fassung 1.3 (gestalterische Überarbeitung)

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
