# Oberfläche: Hauptmenü, Intro, Ortskarte und Rätsel aus der Nähe

Warum die Bildschirme so aussehen, wie sie aussehen, und wo der Code dafür steht. Was sich wann geändert hat, steht im [CHANGELOG](CHANGELOG.md).

Ein Gedanke gilt überall: **Das Licht kommt aus dem Bild.** Im Hauptmenü kommt es aus der angelehnten Tür, in den Rätseln fällt es auf das, was man gerade in der Hand hat, und auf der Ortskarte wandert die Lampe zu dem Ort, auf den man zeigt. Ausgewählt ist, was im Licht liegt. Kästen, Rahmen und Schalterfarben braucht es dann nicht.

| Bildschirm | Aufbau | Aussehen |
| --- | --- | --- |
| Hauptmenü, Tafeln, Einstellungen | `menu()`, `config()` in `src/js/menue.js`, Ebenen in `src/js/titelbild.js` | `src/css/menue.css` |
| Intro | `src/js/vorspiel.js` | `src/css/vorspiel.css` |
| Ortskarte | `travel()` in `src/js/ortskarte.js`, Orte in Sarajevo in `src/js/kapitel/sarajevo.js`, alles ab Mostar in `src/js/ortsblaetter.js` | `src/css/ortskarte.css` |
| Hand | `stelleHand()` in `src/js/hand.js` | `src/css/hand.css` |
| Steintisch | `steintisch()` in `src/js/kapitel/gavan.js` | `src/css/raetsel.css` |
| Korb mit Waage | `korbtisch()` in `src/js/kapitel/rettung.js` | `src/css/raetsel.css` |

## Rätsel aus der Nähe

### Warum es nach Formular aussah

- **Die Szene war weg.** Ein Kasten mit Rahmen und Schatten lag über dem Spiel. Die Mulde war ein Bild in einem Formular statt ein Ort.
- **Die Finger standen in einer Tabelle.** Fünf gleich große Kästchen in einer Reihe, darin Name und Zustand. Das ist der Aufbau einer Tabellenzeile.
- **Hand und Knöpfe gehörten nicht zusammen.** Man sah oben die Hand an und drückte unten auf ein Wort. Die Hand war nur die Anzeige.
- **Alles war gleich wichtig.** Fünf Finger, drei Gelenkstellungen und zwei Handlungen hatten dieselbe Form und denselben Rahmen.
- **Der Text stand in einer grauen Fläche** in der Schrift der Bedienung statt in einer Leseschrift.

### Plan

1. Kasten weg. Der Stein füllt den Bildschirm, das Licht zeigt, wo man hinsehen soll.
2. Die Hand selbst wird bedient. Die Namen stehen um sie herum, dort, wo der Finger hinzeigt.
3. Der Zustand zeigt sich dreifach: am gemalten Finger, an der Linie und am Licht hinter dem Namen. Das Wort „krumm“ oder „gestreckt“ bleibt für alle, die Farben schlecht unterscheiden.
4. Genau eine Handlung trägt Licht. „Zurück“ steht leise daneben.
5. Überschrift, Knöpfe und Lichtfleck kommen aus dem Hauptmenü, damit es ein Spiel bleibt.
6. Spielregeln, Prüfung der Lösung, Tasten und Aufrufe bleiben gleich.

### Der Aufbau

```html
<section class="raetsel handtisch stein mitZeichen">
  <i class="wand"></i>                      <!-- der Stein, fast ohne Licht, füllt den Bildschirm -->
  <div class="handfeld">                    <!-- Quadrat, alles darin in Prozent des Handbildes -->
    <i class="lichtung"></i>                <!-- derselbe Stein, beleuchtet, Mulde genau unter der Hand -->
    <div class="steinfeld"><i></i></div>    <!-- das Zeichen der Sage, in den Stein gehauen -->
    <div class="bronze">…</div>             <!-- Ballen und fünf Finger, jeder Finger antippbar -->
    <svg class="ranken">…</svg>             <!-- fünf Linien vom Namen zur Fingerspitze -->
    <button data-finger="0"><b>Daumen</b><small>gestreckt</small></button>   <!-- … bis 4 -->
  </div>
  <div class="handwerk">…</div>             <!-- Überschrift, Satz, Einsetzen, Zurück -->
</section>
```

Name und gemalter Finger rufen dieselbe Funktion auf. Zeigt die Maus auf das eine, leuchtet auch das andere:

```js
for(const reihe of [all('[data-finger]'),all('.finger')])reihe.forEach((e,i)=>{
 e.onclick=()=>beuge(i);
 const nah=an=>{for(const k of [all('[data-finger]')[i],all('.finger')[i],all('.ranken path')[i]])k?.classList.toggle('nah',an)};
 e.onpointerenter=p=>p.pointerType==='mouse'&&nah(true);
 e.onpointerleave=()=>nah(false)
});
```

`stelleHand()` nimmt dieselben Angaben wie bisher. Nur `mulde` heißt jetzt `grund` und sagt, worauf die Hand liegt: `stein`, `andersherum`, `metall`, `glatt`, `strahl` oder `sonne`.

### Die Handgriffe im CSS

**Ein Gemälde, zweimal benutzt.** Wand und Lichtfleck sind dieselbe Datei. Ein Verlauf wird mit ihr multipliziert, darum bleibt jeder Riss sichtbar. Die Maske lässt das Licht auslaufen.

```css
.wand{                                   /* dunkel, nah herangeholt */
  background:linear-gradient(90deg,#1b1136,#0f0922),var(--stein) 1% 14%/330% auto;
  background-blend-mode:multiply}
.lichtung{                               /* hell, an der richtigen Stelle */
  background:radial-gradient(ellipse 44% 80% at 43% 40%,#fff6e4,#b58f93 64%,#4a3468),var(--stein) 50%/100% 100%;
  background-blend-mode:multiply;
  mask:radial-gradient(ellipse 46% 74% at 50% 50%,#000 46%,#000a 68%,transparent)}
```

Für Metall wird nur der Verlauf messingfarben. Eine zweite Textur ist nicht nötig.

**Gravur.** Das Feld bekommt einen Schatten oben links und eine helle Kante unten rechts, das Licht kommt also von oben links. Das Zeichen darin mischt sich mit `hard-light` in den Stein und nimmt dessen Farbe an.

```css
.steinfeld{box-shadow:inset .3cqw .42cqw .5cqw #150b2cd9,   /* Kante im Schatten */
                      inset -.14cqw -.16cqw .1cqw #ffe9c84d} /* Kante im Licht */
.steinfeld i{mix-blend-mode:hard-light;filter:grayscale(1) contrast(1.2)}
```

**Linien, die sich zeichnen.** `pathLength="1"` macht jede Linie rechnerisch gleich lang. Eine Regel genügt für alle fünf.

```css
.ranken path{stroke-dasharray:1 1}
.ranken path.zieht{animation:rankt .42s}
@keyframes rankt{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
```

**Zustand als Licht.** Hinter jedem Namen liegt derselbe Lichtfleck wie hinter einem Menüpunkt. Er wird nur ein- und ausgeblendet.

```css
.handfeld [data-finger]::before{opacity:0;transform:scaleX(.55);
  background:radial-gradient(closest-side,#ffb44da8,#f78f387a 38%,#d860343d 68%,transparent)}
.handfeld [data-finger].krumm::before{opacity:1;transform:none}
```

### Tisch und Korb

- **Steintisch:** Die Kamera geht an den Tisch aus dem Gemälde des Sommerhofs heran (`sommerhof-tisch.webp`, aus dem Original geschnitten, deshalb scharf). Die Knöpfe sind unsichtbar und liegen genau auf den gemalten Mulden. Eine Mulde bekommt beim Antippen einen Lichtrand.
- **Korb:** Die Waage hängt am Seil und schaukelt, wenn es zu viel wird. Wer mitfährt, steht im Licht, die anderen stehen etwas dunkler daneben.

### Leistung

- Kein Canvas, keine Bibliothek, kein Bild nur für die Oberfläche außer dem Tisch (92 KB).
- Bewegt werden fast nur `transform` und `opacity`. Weichzeichner über dem ganzen Bild gibt es nicht.
- Schatten und Masken werden einmal gezeichnet und bleiben stehen, solange sich nichts ändert.
- Ist „Atmosphäre und Animationen“ ausgeschaltet, entfallen alle Bewegungen.

## Ortskarte

### Warum es nach Dashboard aussah

- **Kacheln statt Orte.** Ein Panoramabild, darunter vier gleich große Karten mit Vorschaubild. So sieht eine Startseite aus. Wo etwas liegt, erfuhr man nicht.
- **Das Bild passte nicht zur Auswahl.** In Kapitel I liegen alle vier Orte im Landesmuseum, das Panorama zeigte aber die Stadt.
- **Dunkler Kasten, goldener Rahmen.** Menü und Rätsel hatten beides längst nicht mehr.

### Der Entwurf

Jakovs Stadtplan liegt unter der Lampe, und er arbeitet darauf mit Rotstift.

1. Der gemalte Stadtplan füllt den Bildschirm. Er klappt beim Öffnen am gemalten Falz auf.
2. In Kapitel I liegt der Lageplan des Museums darauf. Jeder Raum ist als Ganzes die Tippfläche.
3. In Kapitel II und III stehen Tintenzeichen in den Gassen.
4. Die Lampe wandert zum gezeigten Ort, der Rotstift zieht den Weg dorthin.
5. Kapitel, Datum und Wetter stehen links im Schatten, ohne Kasten.

Ab Kapitel IV hat Jakov keinen gedruckten Plan mehr. Er zeichnet selbst, auf dasselbe Papier, und darunter liegt die Landkarte mit einem roten Ring um die Gegend.

| Blatt | Was man darauf tut |
| --- | --- |
| Mostar, Split | Ort antippen, Jakov geht hin. Schlösser gelten wie an der Tür: Der Kontorschlüssel schließt auch von der Karte aus auf, dem Boten folgt man erst mit dem Umschlag. |
| Wanderskizze (VI bis VIII) | Ansehen. Jede Nacht kommt ein Stück Weg, ein Hof, ein Berg dazu. Zurück geht es nicht, deshalb ist nichts zu wählen. |
| Gavans Höfe | Ansehen. Jeder Raum wird erst gezeichnet, wenn man ihn betreten hat. Der rote Punkt vor der Mauer ist, wer draußen mitgeht. |

Im Auftakt, in der Rückblende, bei David, an der Schwelle und im Epilog gibt es keine Karte.

### Der Aufbau

`kartenblatt()` sagt, welches Blatt aufliegt, wo Jakov ist und was offen steht. `travel()` zeichnet nur noch, was es dort bekommt. Alles, was man verschieben möchte, steht in Tabellen: für Sarajevo am Anfang von `ortskarte.js`, für den Rest in `ortsblaetter.js`.

```js
// Stadtplan, Maße auf dem Gemälde von 960 × 540
cafe:{at:[590,337],weg:[[590,337],[587,305],[581,278],[578,254]],wort:'unten',bild:'…'}
// Lageplan, Maße auf dem Blatt von 1000 × 678
lab:{raum:[700,275,252,245],weg:[[730,336],[648,339]]}
```

- `weg` führt von der Tür bis auf die Hauptgasse oder in den Garten. `gassenweg()`, `gartenweg()` und `astweg()` setzen daraus jeden Weg zusammen, einzeln gezeichnet ist keiner.
- Ein neuer Ort braucht eine Zeile hier, in Sarajevo dazu einen Eintrag in `routeSet` und `coordinates`, sonst einen in `geh`.
- Orte in der Stadt liegen zwischen x 130 und 830, y 60 und 480. Nur dieser Teil ist auf jedem Bildschirm zu sehen.

### Die Handgriffe im CSS

```css
/* Die Lampe ist ein einziger Verlauf. Verschoben wird er, nicht neu gezeichnet. */
.lampe{width:200%;height:200%;background:radial-gradient(…);transition:transform .7s}
/* pathLength=1: Jeder Weg wächst gleich lang, egal wie weit er ist. */
.gang path{stroke-dasharray:1 1.2;animation:gangzieht .5s both}
/* Ein Rotstift ist nicht gerade. */
.ort b::after{background:var(--rot);clip-path:polygon(0 62%,30% 18%,72% 0,…);transform:scaleX(0)}
```

Die Farben je Tageszeit stehen als vier Variablen in `.nachmittag` und `.nacht`. Wer es heller mag, senkt `--rand2` und `--rand3`.

### Was gemalt ist und was nicht

Gemalt sind der Stadtplan, die Landkarte und das leere Blatt. Mauern, Dächer, Fluss, Berge, Zeichen und der Rotstift sind Striche aus dem Code. Für drei Blätter gibt es Aufträge: [`plan-museum`](ASSETS_TODO.md#plan-museum--lageplan-des-landesmuseums), [`plan-mostar` und `plan-split`](ASSETS_TODO.md#plan-mostar--jakovs-skizze-von-mostar). Die Wanderskizze und Gavans Höfe wachsen mit dem Spielstand und bleiben deshalb Striche. Liegt ein Bild da, ersetzt es die Striche von selbst, Namen und rote Linien bleiben.

`feder(zahl)` zeichnet von Hand, aber immer gleich: Die Zahl bestimmt das Zittern. Wer eine andere Hand möchte, ändert sie.

## Hauptmenü

**Vorher:** Der Titel lag wie ein Aufkleber auf dem Bild, alle Punkte waren gleich groß, und die Einstellungen waren ein Kasten mit Kippschaltern.

- **Licht aus der Tür.** Der Schriftzug ist auf der Türseite hell und wirft den Schatten von ihr weg. Wählt man einen Punkt, gleitet das Licht unter das Wort, und die gemalte Tür leuchtet mit.
- **Drei Ebenen.** Gemälde, Fels vorn und Jakov bewegen sich verschieden weit mit der Maus. Der Fels ist aus demselben Gemälde geschnitten.
- **Dämmerung** wird multipliziert statt darübergelegt. Fels und See behalten ihre Struktur.
- **Rangfolge.** „Fortsetzen“ und „Neues Spiel“ sind groß, der Rest steht kleiner darunter.
- **Kapitel:** Alle stehen offen. Wo man schon war, gelten die eigenen Entscheidungen. Sonst beginnt das Kapitel mit `geraderWeg` aus `src/js/kern.js`: Was die Geschichte verlangt, ist entschieden, was man übersehen kann, fehlt.
- **Fußzeile** mit Versionsnummer und „© by FG“, gebaut in `menu()`.
- **Einstellungen** zeigen beide Möglichkeiten nebeneinander. Die geltende ist angeleuchtet. Der Lautstärkeregler ist ein Licht auf einer Leine.

## Intro

Eine Kamerafahrt von 34 Sekunden durch das Titelbild, ohne Schnitt. Sie beginnt im Dunkeln am Türspalt, zeigt den See und endet genau dort, wo das Menü steht.

- Der Zeitplan steht als Liste in `vorspiel.js`, die Fahrten sind CSS-Übergänge. Kein Skript rechnet bei jedem Bild mit.
- Sie läuft beim ersten Öffnen von selbst, danach über „Intro ansehen“.
- Tippen blättert weiter. „Überspringen“ und Escape führen sofort ins Menü.
- Ohne Animationen steht das Bild, und nur Licht und Text wechseln.

## Schriften

| Schrift | Wofür | Größe |
| --- | --- | --- |
| Almendra | Titel, Menü, Überschriften, Namen der Finger | 29 KB, drei Dateien |
| Lora Regular | Sätze in den Rätseln | 33 KB, zwei Dateien |
| Lato | Zustand und kleine Angaben | war schon da |

Beide neuen Schriften stehen unter der SIL Open Font License und liegen im Spiel, es wird nichts nachgeladen. Wer es altertümlicher möchte, nimmt für die Überschriften IM Fell DW Pica. Ruhiger und breiter wäre Vollkorn.

## Prüfungen

```
node tests/menue.mjs      Hauptmenü, Tafeln, Intro
node tests/raetsel.mjs    Hand, Steintisch, Korb
node tests/ortskarte.mjs  Ortskarte in allen Kapiteln
```
