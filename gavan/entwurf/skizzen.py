# Zeichnet aus raeume.json je Raum eine Lageskizze nach skizzen/ und prüft die Maße.
# Aufruf: python3 entwurf/skizzen.py    (braucht Pillow; für Spiel und Build unnötig)
import json, os
from PIL import Image, ImageDraw, ImageFont

ORT = os.path.dirname(os.path.abspath(__file__))
SCHRIFT = os.path.join(ORT, '..', 'src', 'schriften', 'Lato-%s.ttf')
Z = 2
fett = lambda n: ImageFont.truetype(SCHRIFT % 'Bold', n * Z)
normal = lambda n: ImageFont.truetype(SCHRIFT % 'Regular', n * Z)
GRUND, BODEN, LINIE, DING, TEXT = (244, 241, 234), (214, 226, 205), (93, 120, 84), (92, 84, 120), (40, 38, 48)
FIG, HELL, SPERR, BEDIENUNG = (178, 84, 52), (238, 205, 188), (196, 186, 166), (120, 150, 190)
ROT, BLAU = (190, 60, 50), (60, 96, 160)
# Dialogkasten, Knöpfe unten links, Knöpfe oben rechts
RAENDER = ((91, 12, 778, 112), (14, 475, 176, 55), (851, 12, 94, 45))
SITZT = ('sitzt', 'sitzen', 'Vuks Mann', 'Emil, Else')


def innen(p, poly):
    x, y = p
    c = False
    for i in range(len(poly)):
        (x1, y1), (x2, y2) = poly[i - 1], poly[i]
        if (y1 > y) != (y2 > y) and x < (x2 - x1) * (y - y1) / (y2 - y1) + x1:
            c = not c
    return c


def einfach(poly):
    """Schneidet sich der Umriss selbst?"""
    def seite(a, b, c):
        return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
    n = len(poly)
    for i in range(n):
        for j in range(i + 2, n):
            if i == 0 and j == n - 1:
                continue
            a, b, c, d = poly[i], poly[(i + 1) % n], poly[j], poly[(j + 1) % n]
            if seite(a, b, c) * seite(a, b, d) < 0 and seite(c, d, a) * seite(c, d, b) < 0:
                return False
    return True


def teile(boden, sperren, luft=14):
    """Zahl der getrennten Bodenstücke, wenn jeder etwas Abstand zu Möbeln hält."""
    def frei(x, y):
        return innen((x, y), boden) and not any(
            innen((x + a, y + b), p) for p in sperren for a, b in ((0, 0), (luft, 0), (-luft, 0), (0, luft / 2), (0, -luft / 2)))
    offen = {(x, y) for x in range(5, 960, 10) for y in range(5, 540, 10) if frei(x, y)}
    zahl = 0
    while offen:
        rand, gross = [offen.pop()], 1
        while rand:
            x, y = rand.pop()
            for n in ((x + 10, y), (x - 10, y), (x, y + 10), (x, y - 10)):
                if n in offen:
                    offen.remove(n)
                    rand.append(n)
                    gross += 1
        zahl += gross > 12
    return zahl


def hoehe(figur, y):
    (y0, h0), (y1, h1) = figur
    return h0 + (h1 - h0) * (y - y0) / (y1 - y0)


def pruefe(k, r):
    fehler = []
    for n, x, y, w, h in r['dinge']:
        if x < 0 or y < 0 or x + w > 960 or y + h > 540:
            fehler.append(f'{n} ragt aus dem Bild')
    boden = r.get('boden')
    if boden:
        if not einfach(boden):
            fehler.append('Umriss des Bodens schneidet sich')
        if teile(boden, list(r.get('sperren', {}).values())) != 1:
            fehler.append('Boden zerfällt in getrennte Stücke')
        for n, x, y in r.get('figuren', []):
            if n.startswith('Jakov'):
                if not innen((x, y), boden):
                    fehler.append(f'{n} steht neben dem Boden')
                for s, p in r.get('sperren', {}).items():
                    if innen((x, y), p):
                        fehler.append(f'{n} steht in {s}')
    p = r.get('platzhalter', {}).get('boden')
    if p and not einfach(p):
        fehler.append('Umriss des Platzhalters schneidet sich')
    return [f'{k}: {f}' for f in fehler]


def schrift(d, x, y, w, h, text):
    t = fett(12)
    zeilen = ['']
    for wort in text.split(' '):
        v = (zeilen[-1] + ' ' + wort).strip()
        if d.textlength(v, font=t) > max(w - 6, 40) * Z and zeilen[-1]:
            zeilen.append(wort)
        else:
            zeilen[-1] = v
    schmal = w < 44
    for i, z in enumerate(zeilen):
        tw = d.textlength(z, font=t) / Z
        lx = min(max(x + (w / 2 - tw / 2 if schmal else 5), 4), 956 - tw)
        ly = max(y + (h / 2 - 7 if schmal and h < 90 else 3), 22) + i * 14
        d.text((lx * Z, ly * Z), z, font=t, fill=TEXT, anchor='la', stroke_width=3, stroke_fill='white')


def mensch(d, x, y, h, name):
    k, b = h * .13, h * .12
    d.rounded_rectangle([(x - b) * Z, (y - h + k * 1.05) * Z, (x + b) * Z, y * Z], radius=b * Z * .8, fill=HELL, outline=FIG, width=Z)
    d.ellipse([(x - k / 2) * Z, (y - h) * Z, (x + k / 2) * Z, (y - h + k) * Z], fill=HELL, outline=FIG, width=Z)
    t = fett(11)
    w = d.textlength(name, font=t)
    d.rounded_rectangle([x * Z - w / 2 - 6, (y + 3) * Z, x * Z + w / 2 + 6, (y + 19) * Z], radius=6, fill='white')
    d.text((x * Z, (y + 11) * Z), name, font=t, fill=FIG, anchor='mm')


def gestrichelt(d, x, y, w, h):
    for a in range(int(x), int(x + w), 10):
        e = min(a + 5, x + w)
        for yy in (y, y + h):
            d.line([(a * Z, yy * Z), (e * Z, yy * Z)], fill=BEDIENUNG, width=Z)
    for a in range(int(y), int(y + h), 10):
        e = min(a + 5, y + h)
        for xx in (x, x + w):
            d.line([(xx * Z, a * Z), (xx * Z, e * Z)], fill=BEDIENUNG, width=Z)


def zeichne(k, r):
    i = Image.new('RGB', (960 * Z, 540 * Z), GRUND)
    d = ImageDraw.Draw(i)
    if r.get('boden'):
        d.polygon([(x * Z, y * Z) for x, y in r['boden']], fill=BODEN, outline=LINIE, width=2 * Z)
        for p in r.get('sperren', {}).values():
            d.polygon([(x * Z, y * Z) for x, y in p], fill=SPERR, outline=(140, 128, 104), width=Z)
    for n, x, y, w, h in r['dinge']:
        d.rectangle([x * Z, y * Z, (x + w) * Z, (y + h) * Z], outline=DING, width=3)
    for n, x, y in r.get('figuren', []):
        h = hoehe(r['figur'], y) * (.72 if any(s in n for s in SITZT) else 1)
        mensch(d, x, y, h, n)
    for n, x, y, h in r.get('sitzend', []):
        d.rounded_rectangle([(x - 46) * Z, (y + 52) * Z, (x + 46) * Z, (y + h + 60) * Z], radius=30 * Z, fill=HELL, outline=FIG, width=Z)
        d.ellipse([(x - 25) * Z, y * Z, (x + 25) * Z, (y + 56) * Z], fill=HELL, outline=FIG, width=Z)
        d.text((x * Z, (y + 120) * Z), n, font=fett(13), fill=FIG, anchor='mm')
    for ding in r['dinge']:
        schrift(d, *ding[1:], ding[0])
    if 'orte' in r:
        alle = dict(r['orte'])
        neben = r['nebenkarte']
        x, y, w, h = neben['feld']
        d.rectangle([x * Z, y * Z, (x + w) * Z, (y + h) * Z], outline=DING, width=3)
        d.text(((x + w / 2) * Z, (y + 14) * Z), 'Nebenkarte Zavelim', font=fett(12), fill=TEXT, anchor='mm')
        for farbe, ton in (('rot', ROT), ('blau', BLAU)):
            for weg in r['linien'][farbe]:
                d.line([tuple(q * Z for q in alle[n]) for n in weg], fill=ton, width=3 * Z)
        for orte, gross in ((alle, 6), (neben['orte'], 4)):
            for n, (x, y) in orte.items():
                d.ellipse([(x - gross) * Z, (y - gross) * Z, (x + gross) * Z, (y + gross) * Z], fill=FIG)
                t = f'{n} {x}, {y}' if gross == 6 else n
                d.text(((x + 10) * Z, (y - 9 if gross == 6 else y) * Z), t, font=fett(12 if gross == 6 else 11), fill=TEXT, anchor='lm', stroke_width=3, stroke_fill=GRUND)
        x, y, w, h = r['satz']
        gestrichelt(d, x, y, w, h)
        d.text(((x + w / 2) * Z, (y + h / 2) * Z), 'Meer. Hier steht im Spiel ein Satz.', font=normal(12), fill=TEXT, anchor='mm')
    elif r.get('boden'):
        for rand in RAENDER:
            gestrichelt(d, *rand)
    zeile = r['titel'] + ' · nur Lage, kein Bildstil'
    if 'figur' in r:
        (y0, h0), (y1, h1) = r['figur']
        zeile += f' · Figur {h0} hoch bei y {y0}, {h1} bei y {y1}'
    w = d.textlength(zeile, font=normal(11))
    d.rectangle([480 * Z - w / 2 - 8, 0, 480 * Z + w / 2 + 8, 19 * Z], fill='white')
    d.text((480 * Z, 10 * Z), zeile, font=normal(11), fill=TEXT, anchor='mm')
    i = i.resize((1280, 720), Image.LANCZOS).quantize(24, dither=Image.Dither.NONE)
    i.save(os.path.join(ORT, 'skizzen', k + '.png'), optimize=True)


if __name__ == '__main__':
    raeume = json.load(open(os.path.join(ORT, 'raeume.json'), encoding='utf8'))
    os.makedirs(os.path.join(ORT, 'skizzen'), exist_ok=True)
    fehler = [f for k, r in raeume.items() for f in pruefe(k, r)]
    for k, r in raeume.items():
        zeichne(k, r)
    print(f'{len(raeume)} Skizzen, {len(fehler)} Beanstandungen')
    print('\n'.join(fehler))
    raise SystemExit(bool(fehler))
