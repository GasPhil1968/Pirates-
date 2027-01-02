#!/usr/bin/env python3
"""Bringt ein Bild aus dem Bildgenerator auf das Maß, das in ASSETS_TODO.md steht.

   python3 -I tools/bild.py <Name des Auftrags> <Bilddatei>

kopf-*   quadratisch, 512 × 512
figur-*  grüner oder magentafarbener Grund wird entfernt, jede Haltung bekommt ein Feld
         von 384 × 512, Scheitel der ersten Haltung bei 10, Sohlen bei 500
         (figur-pferd: Felder von 640 × 512, beide Haltungen an den Hufen ausgerichtet)
strasse-* grüner Grund wird entfernt. Der Wagen bleibt so groß wie ein Raum, die Hindernisse
         werden 512 × 512
lab-buecher, truck-apparat, inn-laken, ruin-motor
         sind in das vorhandene Raumbild hineingemalt. Behalten wird nur, was sich vom Raum
         unterscheidet, durchsichtig in voller Bühnengröße
hand-*, korb
         einfarbiger Grund wird entfernt, das Feld bleibt, wie es ist: 1024 × 1024, Korb 768 × 768
ding-*   einfarbiger Grund wird entfernt, der Gegenstand füllt ein Feld von 384 × 384
relief-* 768 × 576, der Rand läuft ins Durchsichtige
sommerhof-tisch
         der Steintisch aus der Nähe, geschnitten aus derselben Vorlage wie sommerhof
plan-museum, plan-mostar, plan-split
         Jakovs Pläne auf dem alten Blatt. Umriss und Größe kommen von plan-blatt.webp, damit Namen
         und rote Linien auf der gemalten Zeichnung sitzen
karte    2576 × 1449, denn die Reisekarte zeigt in den Nächten nur ein Viertel davon
sonst    Raum, 1672 × 941
Das Ergebnis liegt danach in src/assets/<Name>.webp. Braucht Pillow und NumPy."""
import sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageOps

ZIEL = Path(__file__).resolve().parent.parent / 'src' / 'assets'
NACHTRAG = {'lab-buecher': 'lab', 'truck-apparat': 'truck', 'inn-laken': 'inn', 'ruin-motor': 'ruin'}


def freistellen(bild, rahmen=False):
    """Löst die Figur vom einfarbigen Grund. Die Randpunkte sind Mischungen aus beiden:
    der Farbstich sagt, wie viel Grund darin steckt, und dieser Anteil wird herausgerechnet."""
    p = np.asarray(bild.convert('RGB')).astype(float)
    ecke = np.concatenate([p[:30, :30].reshape(-1, 3), p[:30, -30:].reshape(-1, 3)])
    if rahmen:
        # Der Grund liegt in der Mitte und nicht am Rand: alles nehmen, was sehr grün ist.
        ecke = p[(p[..., 1] > 200) & (p[..., 0] < 60) & (p[..., 2] < 60)]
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


def ausschnitt(bild, masse, rahmen=False):
    """Ein Gegenstand ohne Grund. Verkleinert wird mit eingerechneter Deckung, damit kein
    Grün in die Kanten läuft."""
    p = freistellen(bild, rahmen)
    p[..., :3] *= p[..., 3:] / 255
    q = np.dstack([np.asarray(Image.fromarray(p[..., k].astype(np.float32)).resize(masse, Image.LANCZOS)) for k in range(4)])
    a = np.clip(q[..., 3:], 0, 255)
    return Image.fromarray(np.dstack([np.clip(q[..., :3] / np.maximum(a / 255, .02), 0, 255), a]).round().astype(np.uint8), 'RGBA')


def nachtrag(bild, raum):
    """Was in dem neuen Bild anders ist als im Raum. Das Rauschen der Übermalung liegt unter 25,
    ein neuer Gegenstand weit darüber."""
    alt = Image.open(ZIEL / f'{raum}.webp').convert('RGB')
    neu = bild.convert('RGB').resize(alt.size, Image.LANCZOS)
    weich = lambda b, r: b.filter(ImageFilter.GaussianBlur(r))
    d = np.abs(np.asarray(weich(alt, 2)).astype(int) - np.asarray(weich(neu, 2))).max(2)
    kern = Image.fromarray((d > 34).astype(np.uint8) * 255).filter(ImageFilter.MaxFilter(13))
    # Vom größten Unterschied aus: was weiter als 70 Punkte davon entfernt liegt, ist Rauschen.
    y, x = np.unravel_index(d.argmax(), d.shape)
    probe = kern.copy()
    ImageDraw.floodfill(probe, (int(x), int(y)), 128)
    y, x = np.nonzero(np.asarray(probe) == 128)
    feld = np.zeros(d.shape, bool)
    feld[max(0, y.min() - 70):y.max() + 70, max(0, x.min() - 70):x.max() + 70] = True
    kern = Image.fromarray((feld & (np.asarray(kern) > 0)).astype(np.uint8) * 255)
    # Löcher schließen: alles, was vom Rand aus nicht zu erreichen ist, gehört dazu.
    rand = ImageOps.expand(kern, 1, 0)
    ImageDraw.floodfill(rand, (0, 0), 128)
    kern = Image.fromarray((np.asarray(rand)[1:-1, 1:-1] != 128).astype(np.uint8) * 255)
    deckung = weich(kern.filter(ImageFilter.MinFilter(5)), 1.6)
    p = np.where(np.asarray(deckung)[..., None] > 0, np.asarray(neu), 0).astype(np.uint8)
    fertig = Image.fromarray(p).convert('RGBA')
    fertig.putalpha(deckung)
    print('Ausschnitt:', deckung.getbbox(), 'von', alt.size)
    return fertig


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
    elif name in NACHTRAG:
        neu = nachtrag(bild, NACHTRAG[name])
    elif name == 'strasse-wagen':
        neu = ausschnitt(bild, (1672, 941), True)
    elif name == 'strasse-schranke':
        # Nur Böcke und Balken. Das gemalte Stück Boden würde auf der Straße schweben.
        halb = [[(300, 990), (375, 990), (331, 1168), (264, 1165)], [(462, 990), (530, 990), (572, 1167), (512, 1170)],
                [(303, 1006), (518, 1010), (521, 1066), (304, 1060)], [(395, 990), (447, 990), (432, 1106), (378, 1102)],
                [(445, 990), (562, 990), (565, 1016), (445, 1014)], [(548, 990), (609, 990), (638, 1103), (594, 1107)]]
        maske = Image.new('L', (1932, 1932))
        d = ImageDraw.Draw(maske)
        d.rectangle((0, 0, 1932, 992), fill=255)
        for v in halb:
            d.polygon(v, fill=255)
            d.polygon([(1932 - x, y) for x, y in v], fill=255)
        neu = ausschnitt(bild, (1024, 1024))
        neu.putalpha(Image.fromarray(np.minimum(np.asarray(neu)[..., 3], np.asarray(maske.filter(ImageFilter.GaussianBlur(1.2)).resize((1024, 1024), Image.LANCZOS)))))
        # Die Füße stehen so tief im Feld wie die Räder des Karrens.
        m = 1024 / 1932
        neu = neu.crop(tuple(round(v * m) for v in (230, 1312 - 1472, 1702, 1312))).resize((512, 512), Image.LANCZOS)
    elif name.startswith('strasse-'):
        neu = ausschnitt(bild, (512, 512))
    elif name == 'strasse':
        # Ausschnitt unten: Die Straße muss durch die Frontscheibe zu sehen sein, über der Motorhaube.
        b, h = bild.size
        neu = bild.convert('RGB').crop((round(b * .2), round(h * .28), round(b * .92), h)).resize((1672, 941), Image.LANCZOS)
    elif name.startswith('hand-') or name == 'korb':
        neu = ausschnitt(bild, (768, 768) if name == 'korb' else (1024, 1024))
    elif name.startswith('ding-'):
        da = freistellen(bild)[..., 3] > 60
        x, y = np.flatnonzero(da.mean(0) > .002), np.flatnonzero(da.mean(1) > .002)
        halb = max(x[-1] - x[0], y[-1] - y[0]) * .53
        mx, my = (x[0] + x[-1]) / 2, (y[0] + y[-1]) / 2
        grund = bild.convert('RGB').getpixel((8, 8))
        gross = ImageOps.expand(bild.convert('RGB'), 400, grund)
        neu = ausschnitt(gross.crop(tuple(round(v + 400) for v in (mx - halb, my - halb, mx + halb, my + halb))), (384, 384))
        if name == 'ding-feder':
            # Im feinen Flaum steckt noch Grün vom Grund
            p = np.asarray(neu).astype(float)
            p[..., 1] = np.minimum(p[..., 1], .62 * p[..., 0] + .38 * p[..., 2])
            neu = Image.fromarray(p.round().astype(np.uint8), 'RGBA')
    elif name.startswith('relief-'):
        neu = ImageOps.fit(bild.convert('RGB'), (768, 576), Image.LANCZOS, bleed=.02).convert('RGBA')
        gy, gx = np.mgrid[:576, :768]
        rand = np.minimum(np.minimum(gx, 767 - gx) / 84, np.minimum(gy, 575 - gy) / 64)
        rand = np.clip(rand, 0, 1)
        neu.putalpha(Image.fromarray((rand * rand * (3 - 2 * rand) * 255).round().astype(np.uint8)))
    elif name == 'sommerhof-tisch':
        m = bild.width / 960
        neu = bild.convert('RGB').crop(tuple(round(v * m) for v in (268, 246, 692, 484.5)))
    elif name in ('plan-museum', 'plan-mostar', 'plan-split'):
        # Das Blatt liegt hell auf dunklem Grund. Gesucht wird sein Rand, den Umriss gibt das leere Blatt vor.
        blatt = Image.open(ZIEL / 'plan-blatt.webp').convert('RGBA')
        hell = np.asarray(bild.convert('L').filter(ImageFilter.MedianFilter(5))) > 70
        x, y = np.flatnonzero(hell.mean(0) > .3), np.flatnonzero(hell.mean(1) > .3)
        b = np.asarray(blatt)[..., 3] > 128
        u, v = np.flatnonzero(b.mean(0) > .3), np.flatnonzero(b.mean(1) > .3)
        mx, my = (x[-1] - x[0]) / (u[-1] - u[0]), (y[-1] - y[0]) / (v[-1] - v[0])
        links, oben = x[0] - u[0] * mx, y[0] - v[0] * my
        neu = bild.convert('RGB').transform(blatt.size, Image.EXTENT, (links, oben, links + blatt.width * mx, oben + blatt.height * my), Image.BICUBIC).convert('RGBA')
        neu.putalpha(blatt.getchannel('A'))
    else:
        neu = ImageOps.fit(bild.convert('RGB'), (2576, 1449) if name == 'karte' else (1672, 941), Image.LANCZOS)
    ziel = ZIEL / f'{name}.webp'
    neu.save(ziel, quality=88, method=6, alpha_quality=95)
    print(f'{name}: {bild.width}×{bild.height} → {neu.width}×{neu.height}, {ziel.stat().st_size // 1024} KB')


if __name__ == "__main__":
    main()
