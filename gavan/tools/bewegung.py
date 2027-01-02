#!/usr/bin/env python3
"""Macht aus einem Bewegungsblatt (ChatGPT, acht Figuren auf Grün, 1536 × 1024) eine Tafel des Spiels.

   python3 -I tools/bewegung.py <Name der Tafel> <Bilddatei>

Der Grund wird entfernt, das Raster aus 4 × 2 Feldern von 384 × 512 bleibt, wie es ist. Die
Sohlen stehen auf 489 und die Füße um 192. ChatGPT malt Hose und Weste von Bild zu Bild etwas
anders, darum bekommt jedes Feld die Farben der ruhigen Haltung (couple, von vorn jakovDepth).
Bei Ester (ester-…) geht das nach Stoffen: Rock, Jacke, Bluse, Haut und Haar werden einzeln
verglichen, weil man von hinten weder Bluse noch Gesicht sieht.
Was eine Tafel bedeutet, steht in src/js/bewegung.js."""
import sys
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage
sys.path.insert(0, str(Path(__file__).resolve().parent))
from bild import ZIEL, freistellen


VON_VORN = ['jakov-ruhe-4']


def glieder(c):
    r, g, b = (c / 255).T
    return np.stack([np.ones_like(r), r, g, b, r * r, g * g, b * b, r * g, r * b, g * b], 1)


def angleichen(feld, vorbild):
    """Verschiebt die Farben eines Felds auf die Verteilung der ruhigen Haltung. Die Zuordnung
    wird über viele Schnitte durch den Farbraum gesucht und dann durch eine glatte Kurve
    ersetzt, damit keine Flecken entstehen."""
    w = np.random.default_rng(7)
    da = feld[..., 3] > 230
    x = w.permutation(feld[da][:, :3])[:12000]
    y = w.permutation(vorbild[vorbild[..., 3] > 230][:, :3])
    y = y[np.linspace(0, len(y) - 1, len(x)).astype(int)]
    z = x.copy()
    for _ in range(40):
        q = np.linalg.qr(w.normal(size=(3, 3)))[0]
        a, b = z @ q, y @ q
        d = np.zeros_like(a)
        for k in range(3):
            d[np.argsort(a[:, k]), k] = np.sort(b[:, k]) - np.sort(a[:, k])
        z += .6 * d @ q.T
    G = glieder(x)
    kurve = np.linalg.solve(G.T @ G + np.eye(10) * 3, G.T @ (z - x))
    f = feld[..., :3].reshape(-1, 3)
    feld[..., :3] = np.clip(f + glieder(f) @ kurve, 0, 255).reshape(feld[..., :3].shape)


def stoffe(c):
    """Esters Farben einzeln: Jacke, Rock, Bluse, Haut, Dunkles (Haar, Schuhe, Kamera)."""
    r, g, b = c.T
    hell = c.max(1)
    jacke = ((g > r + 6) | (b > r + 7)) & (hell > 42)
    haut = (r > 165) & (r - b > 45) & (r > g + 20)
    bluse = ~haut & (r > 95) & (r - b > 62)
    rock = ~haut & ~bluse & (r > 62) & (r > g * 1.3)
    return [jacke, rock, bluse, haut, ~(jacke | rock | bluse | haut) & (hell < 75)]


def angleichen_nach_stoffen(feld, vorbild):
    """Jeder Stoff bekommt die hellen, mittleren und dunklen Töne der ruhigen Haltung. Aus den
    Paaren wird eine glatte Kurve durch den Farbraum, die für das ganze Feld gilt."""
    a, v = (q[q[..., 3] > 230][:, :3] for q in (feld, vorbild))
    x, y = [], []
    # Der Rock ist überall groß im Bild. An ihm wird der Farbstich des Blatts gemessen, damit
    # auch auf gelblichen Blättern jeder Stoff erkannt wird.
    rock = (a[:, 0] > 60) & (a[:, 0] < 130) & (a[:, 0] > a[:, 1] * 1.15) & (a[:, 0] - a[:, 2] < 62)
    grob = np.clip(a * np.median(v[stoffe(v)[1]], 0) / np.median(a[rock], 0), 0, 255)
    for m, n in zip(stoffe(grob), stoffe(v)):
        if m.sum() < 400:
            continue
        for q, w in ((a[m], x), (v[n], y)):
            q = q[np.argsort(q @ [.3, .59, .11])]
            w.extend(s.mean(0) for s in np.array_split(q[len(q) // 20:len(q) - len(q) // 20], 8))
    x, y = np.array(x), np.array(y)
    G = glieder(x)
    kurve = np.linalg.solve(G.T @ G + np.eye(10) * .05, G.T @ (y - x))
    f = feld[..., :3].reshape(-1, 3)
    feld[..., :3] = np.clip(f + np.clip(glieder(f) @ kurve, -40, 40), 0, 255).reshape(feld[..., :3].shape)


def saeubern(p):
    """Nimmt den letzten grünen Schimmer vom Rand: Dort darf kein Punkt grüner sein als die
    Fläche, zu der er gehört. Lose Krümel verschwinden."""
    a = p[..., 3]
    marke, n = ndimage.label(a > 20, np.ones((3, 3)))
    mengen = ndimage.sum_labels(np.ones_like(a), marke, range(n + 1))
    p[mengen[marke] < 60, 3] = 0
    tief = ndimage.distance_transform_edt(p[..., 3] > 235)
    innen = tief > 4
    _, (y, x) = ndimage.distance_transform_edt(~innen, return_indices=True)
    f = p[..., :3]
    stich = f[..., 1] - (f[..., 0] + f[..., 2]) / 2
    rand = (tief <= 4) & (p[..., 3] > 0)
    f[..., 1][rand] = np.minimum(stich, stich[y, x] + 2)[rand] + ((f[..., 0] + f[..., 2]) / 2)[rand]


def main():
    name, datei = sys.argv[1:3]
    bild = Image.open(datei)
    if bild.size != (1536, 1024):
        sys.exit(f'Erwartet werden 1536 × 1024, das Bild hat {bild.width} × {bild.height}')
    p = freistellen(bild)
    for i in range(8):
        a = p[i // 4 * 512:i // 4 * 512 + 512, i % 4 * 384:i % 4 * 384 + 384, 3] > 100
        if not a.any() or a[:, [0, -1]].any() or a[[0, -1]].any():
            sys.exit(f'Feld {i + 1} ist leer, oder die Figur ragt über den Rand')
    ester = name.startswith('ester-')
    tafel, rand = ('couple', (0, 543, 411, 1086)) if ester else ('jakovDepth', (0, 0, 256, 378)) if name in VON_VORN else ('couple', (0, 0, 354, 543))
    vorbild = np.asarray(Image.open(ZIEL / f'{tafel}.webp').convert('RGBA').crop(rand)).astype(float)
    if ester:
        saeubern(p)
    for i in range(8):
        (angleichen_nach_stoffen if ester else angleichen)(p[i // 4 * 512:i // 4 * 512 + 512, i % 4 * 384:i % 4 * 384 + 384], vorbild)
    ziel = ZIEL / f'{name}.webp'
    Image.fromarray(p.round().astype(np.uint8), 'RGBA').save(ziel, quality=88, method=6, alpha_quality=95)
    print(f'{name}: {ziel.stat().st_size // 1024} KB')


if __name__ == '__main__':
    main()
