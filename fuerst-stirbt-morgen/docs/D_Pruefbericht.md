# Prüfbericht – Fassung 1.0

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
