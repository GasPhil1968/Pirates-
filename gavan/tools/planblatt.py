#!/usr/bin/env python3
"""Leeres Blatt für den Lageplan auf der Ortskarte (src/assets/plan-blatt.webp).

Auf der gemalten Reisekarte liegt rechts unten ein kleines Blatt mit dem Hang des Zavelim.
Dieses Blatt wird ausgeschnitten, gerade gerichtet und geleert: Rand, Knicke und Ecken bleiben,
die Mitte bekommt die Farbe des Randes und das Korn einer leeren Stelle derselben Karte.

  python3 tools/planblatt.py            braucht Pillow, numpy und scipy
"""
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage as nd

assets = Path(__file__).resolve().parent.parent / 'src/assets'
karte = Image.open(assets / 'karte.webp').convert('RGB')
X, Y = 1710, 835                                   # linke obere Ecke des Ausschnitts
bild = np.asarray(karte.crop((X, Y, 2576, Y + 614))).astype(float)
hell = nd.gaussian_filter(bild.mean(2), 1)

# 1. Umriss: grobe Ecken von Hand, die genaue Kante ist die Stelle mit dem stärksten Sprung ins Helle.
grob = [(30, 62), (425, 44), (800, 22), (828, 548), (640, 553), (250, 573), (60, 582)]
mitte = np.array([430, 305.])
kante = []
for (ax, ay), (bx, by) in zip(grob, grob[1:] + grob[:1]):
    laenge = np.hypot(bx - ax, by - ay)
    nx, ny = (by - ay) / laenge, -(bx - ax) / laenge
    if np.dot([nx, ny], mitte - [ax, ay]) < 0:
        nx, ny = -nx, -ny                          # zeigt nach innen
    ab, lage = np.arange(-9, 10), []
    for t in np.arange(0, 1, 2 / laenge):
        x, y = ax + (bx - ax) * t, ay + (by - ay) * t
        profil = nd.map_coordinates(hell, [y + ny * ab, x + nx * ab], order=1, mode='nearest')
        sprung = np.diff(profil)
        lage.append(ab[np.argmax(sprung)] + 1 if sprung.max() > 7 else 0)
    lage = nd.gaussian_filter1d(nd.median_filter(np.array(lage, float), 15, mode='nearest'), 1.2)
    for t, d in zip(np.arange(0, 1, 2 / laenge), lage):
        kante.append((ax + (bx - ax) * t + nx * (d + 1), ay + (by - ay) * t + ny * (d + 1)))
maske = Image.new('L', (bild.shape[1] * 4, bild.shape[0] * 4))
ImageDraw.Draw(maske).polygon([(x * 4, y * 4) for x, y in kante], fill=255)
maske = np.asarray(maske.resize((bild.shape[1], bild.shape[0]), Image.LANCZOS)).astype(float) / 255

# 2. Gemaltes: alles, was weiter als einen Fingerbreit vom Rand liegt.
abstand = nd.distance_transform_edt(maske > .5)
gemalt = abstand > 17
# Ecken mit Knick bleiben ganz stehen.
for ex, ey in [(48, 78), (790, 42), (812, 528), (74, 566)]:
    yy, xx = np.mgrid[:bild.shape[0], :bild.shape[1]]
    gemalt &= np.hypot(xx - ex, yy - ey) > 44

# 3. Grundton: vom sauberen Rand aus in die Mitte fortgesetzt (Laplace, erst grob, dann fein).
rand = (maske > .99) & ~gemalt & (abstand > 4)
grund = np.zeros_like(bild)
gewicht = np.zeros(bild.shape[:2])
for s in (90, 45, 22, 11, 6):
    w = nd.gaussian_filter(rand.astype(float), s)
    f = np.stack([nd.gaussian_filter(bild[..., c] * rand, s) for c in range(3)], 2) / np.maximum(w, 1e-9)[..., None]
    a = np.clip(w / .12, 0, 1)[..., None] if gewicht.any() else 1
    grund, gewicht = grund * (1 - a) + f * a, gewicht + w
grund = np.stack([nd.gaussian_filter(grund[..., c], 9) for c in range(3)], 2)

# 4. Korn und Flecken: leere Stelle oben auf der Karte, nur die Abweichung von ihrer eigenen Farbe.
leer = np.asarray(karte.crop((900, 78, 1060, 260)).resize((bild.shape[1], bild.shape[0]), Image.BICUBIC)).astype(float)
korn = leer - np.stack([nd.gaussian_filter(leer[..., c], 90) for c in range(3)], 2)
korn = nd.gaussian_filter(korn, (1.6, 1.6, 0))
rng = np.random.default_rng(1941)
fein = nd.gaussian_filter(rng.normal(0, 1, bild.shape[:2]), .8) * 4.2
wolke = nd.gaussian_filter(rng.normal(0, 1, bild.shape[:2]), 34); wolke *= 3.6 / wolke.std()
blatt = grund + korn * .42 + (fein + wolke)[..., None] * [1, .97, .84]

# Der Falz der Vorlage: ein heller und ein dunkler Strich, leicht schief.
yy, xx = np.mgrid[:bild.shape[0], :bild.shape[1]]
falz = 424 + (yy - 44) * .045
blatt += (np.exp(-((xx - falz) / 1.1) ** 2) * -16 + np.exp(-((xx - falz - 2.4) / 1.6) ** 2) * 9)[..., None]

weich = np.clip(nd.gaussian_filter(gemalt.astype(float), 5), 0, 1)[..., None]
fertig = np.clip(bild * (1 - weich) + blatt * weich, 0, 255)

# 5. Gerade richten, auf Maß bringen, freistellen.
rgba = Image.fromarray(np.dstack([fertig, maske * 255]).astype('uint8'), 'RGBA')
rgba = rgba.resize((rgba.width * 3 // 2, rgba.height * 3 // 2), Image.LANCZOS).rotate(-2.75, Image.BICUBIC, expand=True)
rgba = rgba.crop(rgba.getchannel('A').point(lambda v: 255 if v > 40 else 0).getbbox())
rgba = rgba.filter(ImageFilter.UnsharpMask(1.2, 60, 2))
rgba.save(assets / 'plan-blatt.webp', quality=80, alpha_quality=88, method=6)
print(rgba.size, (assets / 'plan-blatt.webp').stat().st_size // 1024, 'KB')
