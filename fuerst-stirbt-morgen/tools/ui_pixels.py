#!/usr/bin/env python3
"""ui_pixels.py – zeichnet die Pixel-Bausteine der Oberfläche (2.6) und legt sie unter game/img/ui/ ab.

Alles im Raster der Welt bzw. der Schrift: ein Bildpunkt der PNG = ein Welt- oder Schriftpixel, im Spiel ganzzahlig
und ohne Glättung vergrößert. Farben aus der Grundpalette: Tusche/Anthrazit, Indigo, Weißpapier, dunkles Holz, wenig Zinnober.
  zeiger.png      Fadenkreuz (Spielzeiger)          zeiger_hot.png  Zeiger über einem Gegenstand (Ecken, Zinnoberpunkt)
  ring.png        Klammern um den angepeilten Gegenstand (15×15 Weltpixel)
  rahmen.png      9-Teil-Rahmen der Tafeln (dunkel, Indigo-Lichtkante, gestufte Ecken)
  rahmen_hell.png derselbe Rahmen für Papierflächen (Dokumente, Notizbuch)
  reiter.png      Rahmen für Reiter und Knöpfe (schmal, Holzkante)
"""
import os
from PIL import Image

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'game', 'img', 'ui')
K = (7, 8, 12, 255)          # Kontur
W = (233, 234, 230, 255)     # Weißpapier
W2 = (195, 198, 194, 255)
SHU = (200, 74, 48, 255)     # Zinnober (sparsam)
IND = (52, 70, 108, 255); IND2 = (34, 48, 79, 255)
CH = (18, 21, 27, 240); CH2 = (26, 30, 38, 244)
WOOD = (42, 34, 29, 255); WOOD2 = (64, 50, 40, 255)
T = (0, 0, 0, 0)

def outline(px, w, h):
    """Dunkle Kontur um alle gesetzten hellen Pixel (8er-Nachbarschaft)."""
    on = {(x, y) for y in range(h) for x in range(w) if px[x, y][3] and px[x, y] != K}
    for (x, y) in on:
        for dx in (-1, 0, 1):
            for dy in (-1, 0, 1):
                q = (x + dx, y + dy)
                if 0 <= q[0] < w and 0 <= q[1] < h and q not in on and px[q][3] == 0: px[q] = K

def zeiger():
    im = Image.new('RGBA', (11, 11), T); p = im.load(); c = 5
    for i in range(0, 3): p[c, i] = W; p[c, 10 - i] = W; p[i, c] = W; p[10 - i, c] = W
    p[c, c] = W; outline(p, 11, 11); return im

def zeiger_hot():
    im = Image.new('RGBA', (11, 11), T); p = im.load()
    for (x0, y0, sx, sy) in ((1, 1, 1, 1), (9, 1, -1, 1), (1, 9, 1, -1), (9, 9, -1, -1)):
        for k in range(3): p[x0 + sx * k, y0] = W; p[x0, y0 + sy * k] = W
    p[5, 5] = SHU; outline(p, 11, 11); return im

def ring():
    n = 15; im = Image.new('RGBA', (n, n), T); p = im.load()
    for (x0, y0, sx, sy) in ((1, 1, 1, 1), (n - 2, 1, -1, 1), (1, n - 2, 1, -1), (n - 2, n - 2, -1, -1)):
        for k in range(4): p[x0 + sx * k, y0] = W; p[x0, y0 + sy * k] = W
        p[x0 + sx, y0 + sy] = W2
    outline(p, n, n); return im

def rahmen(fill, fill2, rim, rim2):
    """9×9, Ecken 3×3: Kontur, gestufte Ecke, Lichtkante oben/links, Schattenkante unten/rechts."""
    n = 9; im = Image.new('RGBA', (n, n), T); p = im.load()
    for y in range(n):
        for x in range(n):
            if (x, y) in ((0, 0), (n - 1, 0), (0, n - 1), (n - 1, n - 1)): continue          # gestufte Ecken
            edge = x == 0 or y == 0 or x == n - 1 or y == n - 1 or (x, y) in ((1, 1), (n - 2, 1), (1, n - 2), (n - 2, n - 2))
            if edge: p[x, y] = K; continue
            if y == 1 or x == 1: p[x, y] = rim
            elif y == n - 2 or x == n - 2: p[x, y] = rim2
            else: p[x, y] = fill
    return im

def reiter():
    n = 9; im = Image.new('RGBA', (n, n), T); p = im.load()
    for y in range(n):
        for x in range(n):
            if (x, y) in ((0, 0), (n - 1, 0), (0, n - 1), (n - 1, n - 1)): continue
            if x == 0 or y == 0 or x == n - 1 or y == n - 1: p[x, y] = K
            elif y == n - 2: p[x, y] = WOOD2
            elif y == 1: p[x, y] = IND
            else: p[x, y] = IND2
    return im

if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    zeiger().save(os.path.join(OUT, 'zeiger.png')); zeiger_hot().save(os.path.join(OUT, 'zeiger_hot.png')); ring().save(os.path.join(OUT, 'ring.png'))
    rahmen(CH2, CH, IND, (12, 14, 19, 255)).save(os.path.join(OUT, 'rahmen.png'))
    rahmen((226, 228, 223, 255), (216, 218, 213, 255), (244, 245, 242, 255), (180, 183, 178, 255)).save(os.path.join(OUT, 'rahmen_hell.png'))
    reiter().save(os.path.join(OUT, 'reiter.png'))
    print('UI-Pixel:', sorted(os.listdir(OUT)))
