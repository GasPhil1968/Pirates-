#!/usr/bin/env python3
"""Türen, eine Kerze und ein leerer Stuhl. Manche Räume sind nur in einem Zustand gemalt, im Spiel
gehen die Türen auf und zu, die Kerze geht aus, und Veit steht auf. Gavans Höfe haben dasselbe Steintor, deshalb passt das
Türblatt des einen in das Tor des anderen. Dieses Werkzeug nimmt nur Farbe aus den Gemälden selbst
und speichert durchsichtige Flicken in voller Bühnengröße nach src/assets:

   vorhof-zu        die Felstür nach draußen ist zugefallen   (Blatt der inneren Tür, gespiegelt)
   vorhof-offen     die innere Tür steht offen                (Durchgang aus dem Sommerhof)
   sommerhof-zu     der Durchgang rechts ist verschlossen     (Blatt aus dem Vorhof, ohne Mulde)
   winterhof-zu     der Stein vor der letzten Tür             (dasselbe Blatt, ohne Mulde)
   winterhof-tuer   die letzte Tür mit ihrer Mulde
   keller-aus, keller-offen-aus   die Kerze auf der Kiste brennt nicht (ganze Bilder)

   saal-platz       Veits Stuhl ohne Veit, aus saal-halb
   court-still      der Brunnen ohne fallendes Wasser, wenn das Handrad hält

   python3 -I tools/flicken.py

Nach jedem neu gemalten Raum noch einmal aufrufen. Braucht Pillow, NumPy und OpenCV.
Alle Maße in Punkten der Bühne von 960 × 540."""
from pathlib import Path
import cv2
import numpy as np
from PIL import Image

ORDNER = Path(__file__).resolve().parent.parent / 'src' / 'assets'
K = 1672 / 960
lade = lambda n: np.asarray(Image.open(ORDNER / f'{n}.webp').convert('RGB')).astype(np.float32)
punkte = lambda p: np.array([(x * K, y * K) for x, y in p], np.float32)


def maske(form, umriss, weich=1.0):
    m = np.zeros(form[:2], np.uint8)
    cv2.fillPoly(m, [np.round(punkte(umriss)).astype(np.int32)], 255, cv2.LINE_AA)
    return cv2.GaussianBlur(m, (0, 0), weich * K).astype(np.float32) / 255 if weich else m.astype(np.float32) / 255


def speichere(name, farbe, deckung):
    d = np.round(np.clip(deckung, 0, 1) * 255).astype(np.uint8)
    p = np.where(d[..., None] > 0, np.clip(farbe, 0, 255), 0).astype(np.uint8)
    b = Image.fromarray(p).convert('RGBA')
    b.putalpha(Image.fromarray(d))
    ziel = ORDNER / f'{name}.webp'
    b.save(ziel, 'WEBP', quality=88, method=6, exact=True)
    print(f'{ziel.name}: {ziel.stat().st_size / 1024:.0f} KB')


def ton(farbe, von, nach, feld_von, feld_nach):
    """Überträgt Helligkeit und Farbe: Der linke Torpfosten sieht danach in beiden Bildern gleich aus."""
    lab = lambda b: cv2.cvtColor((b / 255).astype(np.float32), cv2.COLOR_RGB2LAB)
    def mass(b, f):
        a = lab(b)[maske(b.shape, f, 0) > .5]
        return a.mean(0), a.std(0)
    (m1, s1), (m2, s2) = mass(von, feld_von), mass(nach, feld_nach)
    f = s2 / s1
    f[1:] = np.clip(f[1:], .6, 1.5)
    return np.clip(cv2.cvtColor(((lab(farbe) - m1) * f + m2).astype(np.float32), cv2.COLOR_LAB2RGB), 0, 1) * 255


def setze(bild, von, nach):
    m = cv2.getPerspectiveTransform(punkte(von), punkte(nach))
    return cv2.warpPerspective(bild, m, (bild.shape[1], bild.shape[0]), flags=cv2.INTER_CUBIC)


vorhof, sommer, winter = lade('vorhof'), lade('sommerhof'), lade('winterhof')
TOR = [(709, 123), (787, 106.5), (787, 322), (785.5, 329), (725, 300), (709, 300)]
PFOSTEN = [(695, 124), (707, 122), (707, 298), (695, 298)]
PFOSTEN_W = [(786, 136), (797, 134), (797, 326), (786, 326)]
# Das Blatt ohne Mulde: die Hand mit Stein von weiter unten zugedeckt
hand = np.round(maske(vorhof.shape, [(742, 174), (773, 174), (773, 224), (742, 224)], 0) * 255).astype(np.uint8)
quelle = np.roll(vorhof, -round(56 * K), 0)
y, x = np.nonzero(hand)
mitte = (int(x.min() + x.max()) // 2, int(y.min() + y.max()) // 2)
glatt = cv2.seamlessClone(quelle.astype(np.uint8), vorhof.astype(np.uint8), hand, mitte, cv2.NORMAL_CLONE).astype(np.float32)

speichere('vorhof-offen', ton(sommer, sommer, vorhof, PFOSTEN, PFOSTEN) * .3 + sommer * np.array([.5, .46, .44]), maske(vorhof.shape, TOR, .5))
speichere('sommerhof-zu', ton(glatt, vorhof, sommer, PFOSTEN, PFOSTEN) * np.array([1, .94, .88]), maske(sommer.shape, TOR, .5))

ECKEN = [(709, 123), (787, 106.5), (787, 322), (709, 300)]
ZIEL = [(799.5, 135.5), (867, 118), (867, 363), (799.5, 329)]
for name, blatt in (('winterhof-zu', glatt), ('winterhof-tuer', vorhof)):
    farbe = setze(ton(blatt, vorhof, winter, PFOSTEN, PFOSTEN_W), ECKEN, ZIEL)
    speichere(name, farbe, maske(winter.shape, [(799.5, 135.5), (867, 118), (867, 361), (838, 346), (799.5, 328)], .5))

# Die Felstür fällt zu: gespiegeltes Blatt, dazu verschwindet das Abendlicht von Pfosten und Boden
blatt = setze(vorhof, [(787, 114), (734, 125), (734, 303), (787, 321)], [(120.5, 137), (158.5, 144), (158.5, 312), (120.5, 343)])
leibung = maske(vorhof.shape, [(119, 133), (158, 140), (212, 143), (218, 150), (215, 318), (201, 314), (158, 311), (158, 146), (119, 139)], 2)
boden = maske(vorhof.shape, [(118, 346), (158, 311), (212, 318), (300, 322), (322, 330), (270, 372), (225, 402), (190, 402)], 9)
schatten = np.clip(np.maximum(leibung, boden), 0, 1)
farbe = vorhof * np.array([.5, .52, .66])
m = maske(vorhof.shape, [(120.5, 137), (158.5, 144), (158.5, 312), (120.5, 344)], .5)[..., None]
speichere('vorhof-zu', farbe * (1 - m) + blatt * np.array([.82, .82, .9]) * m, np.maximum(schatten * .88, m[..., 0]))

# Die Kerze ist aus: ganze Bilder, damit auch die Kulissen davor stimmen. Flamme und Hof weg,
# der warme Kreis auf Kiste und Boden gedämpft, das Wachs blasser, ein kalter Docht
for name in ('keller', 'keller-offen'):
    b = lade(name)
    flamme = np.round(maske(b.shape, [(663, 406), (661, 392), (666, 376), (677, 360), (688, 376), (693, 392), (691, 406), (684, 406.5), (670, 406.5)], 0) * 255).astype(np.uint8)
    ohne = cv2.inpaint(b.astype(np.uint8), flamme, 7, cv2.INPAINT_TELEA)
    oben = tuple(int(v) for v in np.round(punkte([(678.5, 402)])[0]))
    unten = tuple(int(v) for v in np.round(punkte([(678, 409)])[0]))
    cv2.line(ohne, unten, oben, (70, 52, 48), 2, cv2.LINE_AA)
    gy, gx = np.mgrid[:b.shape[0], :b.shape[1]] / K
    schein = np.clip(1.15 - np.hypot((gx - 678) / 190, (gy - 412) / 120), 0, 1)
    schein = (schein * schein * (3 - 2 * schein))[..., None]
    wachs = maske(b.shape, [(668, 407), (687, 407), (688, 420), (697, 432), (690, 440), (664, 440), (660, 432), (668, 424)], 1.2)[..., None]
    grau = ohne.mean(2, keepdims=True) * np.array([1.04, 1, .93])
    ohne = ohne * (1 - wachs * .6) + grau * .8 * wachs * .6
    Image.fromarray(np.clip(ohne * (1 - schein * (1 - np.array([.52, .56, .72]))), 0, 255).astype(np.uint8)).save(ORDNER / f'{name}-aus.webp', 'WEBP', quality=86, method=6)
    print(f'{name}-aus.webp: {(ORDNER / f"{name}-aus.webp").stat().st_size / 1024:.0f} KB')

# Veit ist aufgestanden: sein Stuhl, wie er in saal-halb gemalt ist. Ausgeschnitten wird nur, wo sich die Bilder dort unterscheiden
mit, ohne = lade('saal-leer'), lade('saal-halb')
d = np.abs(cv2.GaussianBlur(mit, (0, 0), 2) - cv2.GaussianBlur(ohne, (0, 0), 2)).max(2)
d = ((d > 14) & (maske(mit.shape, [(820, 352), (948, 352), (948, 540), (800, 540), (800, 500), (820, 480)], 0) > .5)).astype(np.uint8) * 255
d = cv2.morphologyEx(d, cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (31, 31)))
d = cv2.dilate(d, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (9, 9)))
# Die Sitze der beiden Stühle daneben waren von Veit verdeckt. Der hintere bekommt den Sitz seines
# linken Nachbarn, beim vorderen wird das sichtbare Stück Sitz nach rechts verlängert
platz = np.where(d[..., None] > 0, ohne, mit)
B = [(774, 517), (797.5, 517), (797.5, 540), (774, 540)]
for quelle, feld in (
        (np.roll(mit, (round(-11 * K), round(82 * K)), (0, 1)), [(805, 436), (822, 433.5), (843, 461), (805, 468)]),
        (setze(mit, B, [(774, 517), (822, 517), (822, 540), (774, 540)]), [(796, 518), (815, 516.5), (823, 530), (823, 541), (796, 541)])):
    m = maske(mit.shape, feld, .8)
    platz = platz * (1 - m[..., None]) + quelle * m[..., None]
    d = np.maximum(d, np.round(m * 255).astype(np.uint8))
speichere('saal-platz', platz, cv2.GaussianBlur(d, (0, 0), 2).astype(np.float32) / 255)


# Das Handrad hält: kein Wasser mehr aus der Schale und aus den drei Läufen. Alles, was die
# Fäden verdeckt haben, kommt aus demselben Gemälde: Beet, Busch, Mauer und Wellen von
# nebenan, die linke Säulenkante aus der rechten. Punkte in einer Lupe mit drei Punkten je
# Bildpunkt, Ursprung (1132, 322).
b = lade('court').astype(np.uint8)
H, W = b.shape[:2]


def m(punkte, weich=.8):
    e = np.zeros((H, W), np.uint8)
    cv2.fillPoly(e, [np.array([((x / 3 + 1132) * 16, (y / 3 + 322) * 16) for x, y in punkte], np.int32)], 255, cv2.LINE_AA, 4)
    return (cv2.GaussianBlur(e, (0, 0), weich) if weich else e).astype(np.float32) / 255


def leg(unten, oben, wo):
    return unten * (1 - wo[..., None]) + oben * wo[..., None]


def schieb(q, dx, dy):
    return np.roll(q, (round(dy / 3), round(dx / 3)), (0, 1))


def oeffne(q, n):
    return cv2.morphologyEx(q.astype(np.uint8), cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_RECT, (n, 1))).astype(np.float32)


still = b.astype(np.float32)
# 1. Fäden: waagrecht öffnen nimmt jedes Helle, das schmaler ist als der Kern, und lässt Laub und Schatten stehen
luft = m([(60, 40), (100, 28), (150, 100), (210, 160), (330, 200), (345, 215), (318, 310), (318, 420), (40, 420), (60, 200)])
luft2 = m([(575, 190), (690, 130), (770, 35), (808, 40), (812, 440), (600, 440), (585, 320)])
schale = [m([(190, 45), (228, 48), (228, 175), (190, 160)]), m([(292, 65), (338, 68), (338, 200), (292, 190)]), m([(608, 70), (636, 66), (636, 165), (608, 180)]), m([(660, 55), (700, 50), (700, 135), (660, 150)]), m([(740, 35), (800, 20), (805, 80), (740, 110)])]
o = cv2.GaussianBlur(oeffne(b, 13), (0, 0), .9)
for e in (luft, luft2):
    still = leg(still, o, e)
o2 = cv2.GaussianBlur(oeffne(b, 11), (0, 0), .9)
for e in schale:
    still = leg(still, o2, e)
# 2. linke Säulenkante aus der rechten gespiegelt (Achse x = 445 in der Lupe)
achse = 445 / 3 + 1132
sp = np.zeros_like(still)
xs = np.round(2 * achse - np.arange(W)).astype(int)
ok = (xs >= 0) & (xs < W)
sp[:, ok] = still[:, xs[ok]]
still = leg(still, sp * np.array([.93, .93, .96]), m([(302, 308), (348, 304), (352, 478), (296, 478)], 1))
# 3. drei Läufe: die bemooste Wand aus den Lücken dazwischen
nah = still.copy()
for p, dx, dy in (([(1146, 352), (1206, 346), (1180, 505), (1118, 505)], -52, -6), ([(1238, 366), (1302, 360), (1268, 530), (1206, 530)], -55, -14), ([(1336, 372), (1408, 372), (1372, 570), (1296, 570)], 52, 14)):
    still = leg(still, schieb(nah, dx, dy), m(p, 1.4))
wand = m([(1140, 345), (1414, 366), (1392, 566), (1118, 500)], 0) > .5
hell = cv2.cvtColor(np.clip(still, 0, 255).astype(np.uint8), cv2.COLOR_RGB2LAB)[..., 0] > 88
still = cv2.inpaint(np.clip(still, 0, 255).astype(np.uint8), cv2.dilate((wand & hell).astype(np.uint8), np.ones((3, 3), np.uint8)), 3, cv2.INPAINT_TELEA).astype(np.float32)
for p in ([(1162, 338), (1214, 331), (1217, 352), (1204, 368), (1160, 374)], [(1254, 356), (1305, 349), (1308, 368), (1296, 384), (1252, 386)], [(1340, 372), (1400, 362), (1410, 366), (1408, 392), (1338, 404)]):
    still = leg(still, np.broadcast_to(np.array([38, 28, 30], np.float32), still.shape), m(p, 1.5) * .92)
# 4. Hinter den Fäden geht links das Blumenbeet weiter und rechts der dunkle Busch
quelle = b.astype(np.float32)
still = leg(still, schieb(quelle, 262, 2) * .9, m([(58, 62), (92, 40), (138, 112), (212, 166), (334, 200), (340, 216), (318, 262), (58, 262)], 2))
still = leg(still, schieb(quelle, -190, 196) * .86, m([(598, 196), (690, 140), (776, 52), (800, 30), (816, 60), (836, 150), (830, 285), (700, 274), (584, 262)], 2))
# 5. Wasser: die ruhigen Wellen vom linken Beckenrand und vom dunklen rechten Ende
for p, dx, dy in (([(36, 332), (180, 322), (180, 480), (30, 486), (20, 420)], 150, 0), ([(160, 322), (312, 318), (312, 470), (380, 486), (160, 488)], 290, -6),
                ([(584, 324), (704, 334), (704, 496), (560, 490), (584, 468)], 690, 4), ([(684, 332), (770, 342), (836, 360), (846, 430), (836, 500), (684, 498)], 842, -5)):
    still = leg(still, schieb(quelle, dx, dy), m(p, 2.2))
for p, dx, dy in (([(1058, 488), (1120, 482), (1206, 512), (1196, 548), (1100, 536)], 172, 62), ([(1186, 512), (1290, 540), (1290, 584), (1186, 560)], 268, 84), ([(1276, 548), (1392, 566), (1384, 612), (1290, 610)], 388, 112)):
    still = leg(still, schieb(quelle, dx, dy), m(p, 1.4))
# Spiegelungen der Fäden vorn im Becken
o3 = oeffne(still, 9)
for p in ([(66, 486), (230, 486), (230, 560), (66, 540)], [(636, 490), (806, 490), (806, 584), (636, 584)]):
    still = leg(still, o3, m(p, 2) * .85)
# Das stehende Becken ist flacher gezeichnet als das bewegte
ruhig = m([(-330, 395), (-180, 335), (40, 316), (312, 312), (584, 318), (760, 336), (968, 392), (1060, 470), (1392, 566), (1384, 606), (1290, 606), (1110, 540), (900, 580), (560, 592), (200, 572), (-120, 520), (-330, 430)], 2)
still = leg(still, cv2.GaussianBlur(still, (0, 0), sigmaX=3, sigmaY=1.1), ruhig * .55)
# 6. Linke Säulenkante zuletzt, damit sie vor dem Wasser steht
still = leg(still, sp * np.array([.93, .93, .96]), m([(313, 308), (348, 304), (352, 478), (313, 470)], .7))
d = np.clip(cv2.dilate((np.abs(still - b).max(2) > 2).astype(np.uint8), np.ones((3, 3), np.uint8)), 0, 1).astype(np.float32)
speichere('court-still', still, cv2.GaussianBlur(d, (0, 0), 1.1))
