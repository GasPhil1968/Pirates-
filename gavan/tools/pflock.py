#!/usr/bin/env python3
"""Veits Holzpflöcke sind in die Höfe hineingemalt, im Spiel lassen sie sich herausziehen.
Dieses Werkzeug deckt den Pflock mit Farbe aus seiner nächsten Umgebung zu und speichert nur
diesen Flicken, durchsichtig in voller Bühnengröße, als src/assets/<Bild>-ohnepflock.webp.

   python3 -I tools/pflock.py

Nach jedem neu gemalten Hof noch einmal aufrufen. Braucht Pillow, NumPy und OpenCV.
Maße in Punkten eines Bildes von 2000 × 1125. Jeder Hof hat eine Liste von Stücken: Umriss
und Versatz zu der Stelle, aus der die Farbe kommt (None: nur verwischen). Wand, Fußlinie und Boden sind getrennt."""
from pathlib import Path
import cv2
import numpy as np
from PIL import Image, ImageFilter

ORDNER = Path(__file__).resolve().parent.parent / 'src' / 'assets'
HOF1 = [
    ([(1379, 590), (1410, 590), (1411, 608), (1406, 628), (1375, 628)], (0, -40)),
    ([(1375, 624), (1406, 624), (1396, 668), (1367, 666)], (0, -75)),
    ([(1364, 662), (1396, 662), (1394, 680), (1364, 680)], (24, 1)),
    ([(1348, 677), (1410, 677), (1410, 690), (1396, 700), (1348, 698)], (-50, 0)),
]
BILDER = {
    'tischhof': HOF1, 'tischhof-abend': HOF1[:3] + [(HOF1[3][0], None)], 'tischhof-decke': HOF1,
    'pferdehof': [
        ([(1146, 568), (1176, 568), (1177, 584), (1164, 646), (1137, 646)], (4, -80)),
        ([(1174, 588), (1201, 588), (1200, 649), (1170, 649)], (0, -85)),
        ([(1134, 643), (1202, 645), (1202, 660), (1134, 658)], (170, 14)),
        ([(1112, 657), (1202, 659), (1192, 679), (1112, 681)], (90, 6)),
    ],
    'grenzhof': [
        ([(461, 528), (492, 528), (501, 594), (473, 594)], (-31, 0)),
        ([(473, 592), (502, 592), (509, 646), (481, 646)], (29, 5)),
        ([(481, 644), (509, 644), (512, 667), (485, 667)], (33, 0)),
        ([(354, 657), (458, 668), (488, 661), (512, 665), (549, 663), (551, 695), (500, 697), (458, 689), (354, 682)], (0, 32)),
    ],
}

BILDER['pferdehof-offen'] = BILDER['pferdehof']
BILDER['grenzhof-schein'] = BILDER['grenzhof']

for name, stuecke in BILDER.items():
    datei = ORDNER / f'{name}.webp'
    if not datei.exists():
        continue
    bild = np.asarray(Image.open(datei).convert('RGB'))
    k = bild.shape[1] / 2000
    masken = []
    for umriss, _ in stuecke:
        m = np.zeros(bild.shape[:2], np.uint8)
        cv2.fillPoly(m, [np.array([(x * k, y * k) for x, y in umriss], np.int32)], 255)
        masken.append(m)
    alles = np.maximum.reduce(masken)
    p = cv2.inpaint(bild, alles, 4, cv2.INPAINT_TELEA)
    for m, (_, versatz) in zip(masken, stuecke):
        if not versatz:
            continue
        dx, dy = versatz
        quelle = np.roll(bild, (-round(dy * k), -round(dx * k)), (0, 1))
        y, x = np.nonzero(m)
        p = cv2.seamlessClone(quelle, p, m, (int(x.min() + x.max()) // 2, int(y.min() + y.max()) // 2), cv2.NORMAL_CLONE)
    deckung = Image.fromarray(cv2.dilate(alles, np.ones((7, 7), np.uint8))).filter(ImageFilter.GaussianBlur(1.5))
    flicken = Image.fromarray(np.where(np.asarray(deckung)[..., None] > 0, p, 0).astype(np.uint8)).convert('RGBA')
    flicken.putalpha(deckung)
    ziel = ORDNER / f'{name}-ohnepflock.webp'
    flicken.save(ziel, 'WEBP', quality=88, method=6, exact=True)
    print(f'{ziel.name}: {ziel.stat().st_size / 1024:.0f} KB')
