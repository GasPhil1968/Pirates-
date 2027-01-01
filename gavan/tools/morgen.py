"""Macht aus der Regennacht im Archiv sechs Uhr früh:  python3 -I tools/morgen.py <nachtbild> [ziel]

Es wird nichts dazugemalt. Himmel, Hang, Stadt und Gang sind dieselben Pinselstriche, nur
aufgehellt und entfärbt, am stärksten über dem Hang, wo es im März zuerst hell wird.
Gedacht für das Nachtbild aus V4, aus dem der Mond schon entfernt ist. Ein neu gemaltes
`archive` ersetzt das Ergebnis und braucht dieses Werkzeug nicht.
Braucht Pillow und NumPy. Alle Punkte gelten für 1672×941."""
import sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

FENSTER = [(60, 415), (62, 150), (72, 105), (95, 55), (130, 18), (165, -5), (335, -5), (362, 30), (380, 78), (386, 120), (387, 305), (62, 408)]
HANG = [(55, 232), (100, 212), (130, 200), (190, 180), (245, 162), (292, 148), (293, 139), (314, 137), (316, 128), (329, 126), (331, 135), (348, 136), (349, 130), (360, 130), (361, 138), (392, 131)]
STADT = [(55, 308), (160, 288), (235, 268), (268, 245), (340, 240), (392, 222)]
GANG = [(1452, 54), (1624, 62), (1624, 372), (1450, 345)]
OBERLICHT = [(1462, 40), (1480, 5), (1490, -5), (1596, -5), (1614, 20), (1620, 54)]
KALT = [[(0, 560), (150, 495), (330, 700), (60, 760), (0, 700)], [(540, 355), (680, 345), (940, 430), (900, 500), (760, 480)],
        [(50, 410), (400, 300), (440, 320), (75, 450)], [(405, 30), (455, 110), (455, 330), (415, 310)], [(465, 120), (605, 250), (605, 320), (465, 290)]]


def maske(groesse, flaechen, weich):
    m = Image.new('L', groesse)
    d = ImageDraw.Draw(m)
    for f in flaechen:
        d.polygon(f, fill=255)
    return np.asarray(m.filter(ImageFilter.GaussianBlur(weich)), float) / 255


def farbe(h):
    return np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], float)


def misch(bild, neu, anteil):
    return bild + (neu - bild) * anteil[..., None]


def verlauf(t, stufen):
    return np.stack([np.interp(t, [s[0] for s in stufen], [farbe(s[1])[k] for s in stufen]) for k in range(3)], -1)


def morgen(bild):
    a = np.asarray(bild.convert('RGB'), float)
    h, w = a.shape[:2]
    g = (w, h)
    y, x = np.mgrid[0:h, 0:w].astype(float)
    hell = a @ [.3, .59, .11]
    blau = np.clip((a[..., 2] - a[..., 0] - 14) / 34, 0, 1)          # Himmel und Ferne, nicht Rahmen und Lampen
    glas = maske(g, [FENSTER], .8) * blau
    grat = np.interp(x, [p[0] for p in HANG], [p[1] for p in HANG])
    dach = np.interp(x, [p[0] for p in STADT], [p[1] for p in STADT])
    himmel = np.clip((grat - y) / 2.4 + .5, 0, 1)
    fern = np.clip((dach - y) / 46 + .5, 0, 1) * (1 - himmel)
    # Himmel: oben noch grau, ein heller Streifen über dem Hang. Wolken und Regen bleiben als Zeichnung stehen.
    licht = verlauf(np.clip((grat - y) / 190, 0, 1), [(0, '#d9c9bd'), (.1, '#c3bcc2'), (.3, '#9ba6b9'), (.62, '#74839f'), (1, '#586685')])
    grund = np.asarray(Image.fromarray(hell.clip(0, 255).astype('uint8')).filter(ImageFilter.GaussianBlur(26)), float)
    zug = np.clip(hell - 74, -40, 70) * .34 + np.clip(hell - grund, -40, 60) * .22
    neu = misch(a, licht + zug[..., None], himmel)
    # Hang und Stadt: Dunst, nach unten weniger
    neu = misch(neu, farbe('#8e9ab0') * .62 + a * .62, fern * .8)
    unten = (1 - himmel) * (1 - fern)
    neu = misch(neu, farbe('#8a95aa') * .34 + a * .98, unten * .8)
    aus = misch(a, neu, glas)
    # Der Gang: Draußen wird es grau, der Marmor verliert das Blau
    gang = maske(g, [GANG, OBERLICHT], .8) * np.clip((a[..., 2] - a[..., 0] + 6) / 30, 0, 1)
    nacht = np.clip((92 - hell) / 50, 0, 1) * np.clip((330 - y) / 60, 0, 1)
    grau = hell[..., None] * np.array([.95, 1.0, 1.1])
    aus = misch(aus, misch(grau * 1.2 + 9, farbe('#7f8ca3') * .66 + a * .62, nacht * .8), gang * .74)
    # Was durchs Fenster auf Wand, Sims und Dielen fällt, ist Tageslicht und kein Mond mehr
    fleck = maske(g, KALT, 14) * np.clip((a[..., 2] - a[..., 0] + 4) / 26, 0, 1)
    return Image.fromarray(misch(aus, grau * 1.16 + 4, fleck * .7).clip(0, 255).astype('uint8'))


if __name__ == '__main__':
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    ziel = Path(sys.argv[2]) if len(sys.argv) > 2 else Path(__file__).resolve().parents[1] / 'src/assets/archive.webp'
    bild = Image.open(sys.argv[1])
    assert bild.size == (1672, 941), 'erwartet 1672×941'
    fertig = morgen(bild)
    fertig.save(ziel, **({'quality': 86, 'method': 6} if ziel.suffix == '.webp' else {}))
    print(f'{ziel.name}: {ziel.stat().st_size // 1024} KB')
