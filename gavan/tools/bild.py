#!/usr/bin/env python3
"""Bringt ein Bild aus dem Bildgenerator auf das Maß, das in ASSETS_TODO.md steht.

   python3 -I tools/bild.py <Name des Auftrags> <Bilddatei>

kopf-*   quadratisch, 512 × 512
figur-*  grüner oder magentafarbener Grund wird entfernt, jede Haltung bekommt ein Feld
         von 384 × 512, Scheitel der ersten Haltung bei 10, Sohlen bei 500
         (figur-pferd: Felder von 640 × 512, beide Haltungen an den Hufen ausgerichtet)
karte    2576 × 1449, denn die Reisekarte zeigt in den Nächten nur ein Viertel davon
sonst    Raum, 1672 × 941
Das Ergebnis liegt danach in src/assets/<Name>.webp. Braucht Pillow und NumPy."""
import sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageOps

ZIEL = Path(__file__).resolve().parent.parent / 'src' / 'assets'


def freistellen(bild):
    """Löst die Figur vom einfarbigen Grund. Die Randpunkte sind Mischungen aus beiden:
    der Farbstich sagt, wie viel Grund darin steckt, und dieser Anteil wird herausgerechnet."""
    p = np.asarray(bild.convert('RGB')).astype(float)
    ecke = np.concatenate([p[:30, :30].reshape(-1, 3), p[:30, -30:].reshape(-1, 3)])
    grund = np.median(ecke, axis=0)
    r, g, b = p[..., 0], p[..., 1], p[..., 2]
    gruen = grund[1] > grund[0]
    stich = g - np.maximum(r, b) if gruen else np.minimum(r, b) - g
    voll = grund[1] - max(grund[0], grund[2]) if gruen else min(grund[0], grund[2]) - grund[1]
    if voll < 120:
        sys.exit(f'Kein reiner grüner oder magentafarbener Grund, sondern {grund.astype(int)}')
    a = np.clip((1 - stich / voll - .08) / .84, 0, 1)
    farbe = np.clip((p - (1 - a[..., None]) * grund) / np.maximum(a[..., None], .05), 0, 255)
    if gruen:
        farbe[..., 1] = np.minimum(farbe[..., 1], np.maximum(farbe[..., 0], farbe[..., 2]) + 6)
    return np.dstack([farbe, a * 255])


def abstimmen(p):
    """Bringt die Figur in das Licht des Spiels. Gemessen an den alten Figurentafeln: dort
    sind die Schatten violett und die Lichter rötlich, auf grünem Grund gemalte Figuren
    haben dagegen überall etwas zu viel Grün."""
    hell = np.clip(p[..., :3] @ [.3, .59, .11] / 170, 0, 1)[..., None]
    schatten, lichter = np.array([1, .83, 1.14]), np.array([1.05, .92, .9])
    p[..., :3] = np.clip(p[..., :3] * (schatten * (1 - hell) + lichter * hell), 0, 255)
    return p


def haltungen(da):
    """Zusammenhängende Flächen auf einem groben Raster, von links nach rechts. Loses
    wie ein Schnürsenkel oder ein Schuh daneben gehört zur nächstgelegenen Figur."""
    k = max(1, da.shape[1] // 500)
    h, b = da.shape[0] // k, da.shape[1] // k
    grob = da[:h * k, :b * k].reshape(h, k, b, k).any((1, 3))
    marke, mengen = np.zeros((h, b), int), []
    for start in zip(*np.nonzero(grob)):
        if marke[start]:
            continue
        nr, stapel, menge = len(mengen) + 1, [start], []
        marke[start] = nr
        while stapel:
            y, x = stapel.pop()
            menge.append((y, x))
            for v, u in ((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)):
                if 0 <= v < h and 0 <= u < b and grob[v, u] and not marke[v, u]:
                    marke[v, u] = nr
                    stapel.append((v, u))
        mengen.append(np.array(menge))
    gross = [i for i, m in enumerate(mengen) if len(m) > .2 * max(map(len, mengen))]
    gross.sort(key=lambda i: mengen[i][:, 1].mean())
    for i, m in enumerate(mengen):
        if i not in gross and len(m) > 2:
            naechste = min(gross, key=lambda j: np.hypot(*(mengen[j][::7] - m.mean(0)).T).min())
            marke[tuple(m.T)] = naechste + 1
    fein = np.pad(marke.repeat(k, 0).repeat(k, 1), ((0, da.shape[0] - h * k), (0, da.shape[1] - b * k)))
    return [fein == i + 1 for i in gross]


def figuren(bild, feld=384, tier=False):
    p = abstimmen(freistellen(bild))
    masken, felder, masse = haltungen(p[..., 3] > 20), [], []
    for maske in masken:
        da = maske & (p[..., 3] > 100)
        x, y = np.flatnonzero(da.any(0)), np.flatnonzero(da.any(1))
        felder.append((x[0], x[-1] + 1))
        masse.append((y[0], y[-1] + 1))
    oben, unten = masse[0]
    m = 490 / (unten - oben)
    blatt = Image.new('RGBA', (feld * len(felder), 512))
    p[..., :3] *= p[..., 3:] / 255
    for i, ((x0, x1), (y0, y1)) in enumerate(zip(felder, masse)):
        fuss = np.flatnonzero((masken[i] & (p[..., 3] > 100))[int(y1 - (unten - oben) * .1):y1, x0:x1].any(0)) + x0
        steht = tier or y1 - y0 > .8 * (unten - oben)
        mitte = (fuss[0] + fuss[-1]) / 2 if steht else (x0 + x1) / 2
        links, rechts = (mitte - x0) * m, (x1 - mitte) * m
        if links + rechts > feld - 4:
            sys.exit(f'Haltung {i + 1} ist zu breit für ein Feld: {links + rechts:.0f} von {feld}')
        ort = feld / 2 + max(0, links - feld / 2 + 2) - max(0, rechts - feld / 2 + 2)
        rand = 4
        teil = (p * masken[i][..., None])[max(0, y0 - rand):y1 + rand, max(0, x0 - rand):x1 + rand]
        hoehe, breite = teil.shape[:2]
        kanal = [Image.fromarray(teil[..., k].astype(np.float32)).resize((round(breite * m), round(hoehe * m)), Image.LANCZOS) for k in range(4)]
        q = np.dstack([np.asarray(k) for k in kanal])
        a = np.clip(q[..., 3:], 0, 255)
        q = np.dstack([np.clip(q[..., :3] / np.maximum(a / 255, .02), 0, 255), a]).round().astype(np.uint8)
        blatt.paste(Image.fromarray(q, 'RGBA'), (round(feld * i + ort - links - rand * m), round(500 - (unten - max(0, y0 - rand)) * m)))
        print(f'Haltung {i + 1}: {round((y1 - y0) * m)} hoch, {round(links + rechts)} breit, Versatz {round(ort - feld / 2)}')
    return blatt


def main():
    name, datei = sys.argv[1:3]
    bild = ImageOps.exif_transpose(Image.open(datei))
    if name == 'figur-pferd':
        neu = figuren(bild, 640, True)
    elif name.startswith('figur-'):
        neu = figuren(bild)
    elif name.startswith('kopf-'):
        # Ein Hundertstel rundum fällt weg: dort malt der Generator manchmal eine dunkle Leiste.
        neu = ImageOps.fit(bild.convert('RGB'), (512, 512), Image.LANCZOS, bleed=.01)
    else:
        neu = ImageOps.fit(bild.convert('RGB'), (2576, 1449) if name == 'karte' else (1672, 941), Image.LANCZOS)
    ziel = ZIEL / f'{name}.webp'
    neu.save(ziel, quality=88, method=6, alpha_quality=95)
    print(f'{name}: {bild.width}×{bild.height} → {neu.width}×{neu.height}, {ziel.stat().st_size // 1024} KB')


main()
