#!/usr/bin/env python3
"""pixelfont.py – baut die Hausschrift „Fuerst Pixel“ (eigener Entwurf, frei für das Spiel) aus Pixelbildern.

Raster: 1 Schriftpixel = 100 Einheiten, Geviert 13 px (1300 Einheiten): Oberlänge 10 (Versal 8 + Lücke + Umlautpunkt),
Unterlänge 3. Versalhöhe 8, x-Höhe 6. Proportional, Vorschub = Breite + 1. Jeder gesetzte Pixel wird ein Quadrat
(benachbarte werden zu Rechtecken zusammengefasst), daher bleiben die Kanten bei ganzzahliger Vergrößerung scharf.
Zwei Schnitte: Regular (1-px-Striche) und Bold (jeder Pixel um einen nach rechts verbreitert, Vorschub +1).

Ausgabe: game/fonts/fuerstpixel-regular.woff2/.ttf, fuerstpixel-bold.woff2/.ttf
Aufruf:  python3 tools/pixelfont.py [--preview pfad.png]
"""
import os, sys
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen

U = 100            # Einheiten je Schriftpixel
ASC, DESC = 10, 3  # Zeilen über / unter der Grundlinie

# Jede Glyphe: (oberste Zeile, [Zeilen von oben nach unten]). Zeile 1 sitzt direkt auf der Grundlinie, 0 / -1 / -2 darunter.
G = {}
def g(ch, top, rows):
    G[ch] = (top, [r for r in rows.split()])

# ---------------------------------------------------------------- Versalien (Höhe 8)
g('A', 8, "..#.. .#.#. .#.#. #...# ##### #...# #...# #...#")
g('B', 8, "####. #...# #...# ####. #...# #...# #...# ####.")
g('C', 8, ".###. #...# #.... #.... #.... #.... #...# .###.")
g('D', 8, "###.. #..#. #...# #...# #...# #...# #..#. ###..")
g('E', 8, "#### #... #... ###. #... #... #... ####")
g('F', 8, "#### #... #... ###. #... #... #... #...")
g('G', 8, ".###. #...# #.... #.... #.### #...# #...# .###.")
g('H', 8, "#...# #...# #...# ##### #...# #...# #...# #...#")
g('I', 8, "### .#. .#. .#. .#. .#. .#. ###")
g('J', 8, "..### ...#. ...#. ...#. ...#. #..#. #..#. .##..")
g('K', 8, "#...# #..#. #.#.. ##... ##... #.#.. #..#. #...#")
g('L', 8, "#... #... #... #... #... #... #... ####")
g('M', 8, "#.....# ##...## #.#.#.# #..#..# #.....# #.....# #.....# #.....#")
g('N', 8, "#...# ##..# ##..# #.#.# #.#.# #..## #..## #...#")
g('O', 8, ".###. #...# #...# #...# #...# #...# #...# .###.")
g('P', 8, "####. #...# #...# #...# ####. #.... #.... #....")
g('Q', 8, ".###. #...# #...# #...# #...# #...# #..#. .##.#")
g('R', 8, "####. #...# #...# #...# ####. #.#.. #..#. #...#")
g('S', 8, ".###. #...# #.... .##.. ...#. ....# #...# .###.")
g('T', 8, "##### ..#.. ..#.. ..#.. ..#.. ..#.. ..#.. ..#..")
g('U', 8, "#...# #...# #...# #...# #...# #...# #...# .###.")
g('V', 8, "#...# #...# #...# #...# .#.#. .#.#. .#.#. ..#..")
g('W', 8, "#.....# #.....# #.....# #..#..# #..#..# #.#.#.# ##...## #.....#")
g('X', 8, "#...# #...# .#.#. ..#.. ..#.. .#.#. #...# #...#")
g('Y', 8, "#...# #...# .#.#. .#.#. ..#.. ..#.. ..#.. ..#..")
g('Z', 8, "##### ....# ...#. ..#.. ..#.. .#... #.... #####")

# ---------------------------------------------------------------- Gemeine (x-Höhe 6, Ober-/Unterlänge 2)
g('a', 6, ".###. ....# .#### #...# #...# .####")
g('b', 8, "#.... #.... ####. #...# #...# #...# #...# ####.")
g('c', 6, ".### #... #... #... #... .###")
g('d', 8, "....# ....# .#### #...# #...# #...# #...# .####")
g('e', 6, ".###. #...# ##### #.... #...# .###.")
g('f', 8, "..## .#.. .#.. #### .#.. .#.. .#.. .#..")
g('g', 6, ".#### #...# #...# #...# #...# .#### ....# .###.")
g('h', 8, "#.... #.... ####. #...# #...# #...# #...# #...#")
g('i', 8, "# . # # # # # #")
g('j', 8, "..# ... ..# ..# ..# ..# ..# ..# #.# .#.")
g('k', 8, "#... #... #..# #.#. ##.. #.#. #..# #..#")
g('l', 8, "#. #. #. #. #. #. #. .#")
g('m', 6, "###.##. #..#..# #..#..# #..#..# #..#..# #..#..#")
g('n', 6, "####. #...# #...# #...# #...# #...#")
g('o', 6, ".###. #...# #...# #...# #...# .###.")
g('p', 6, "####. #...# #...# #...# #...# ####. #.... #....")
g('q', 6, ".#### #...# #...# #...# #...# .#### ....# ....#")
g('r', 6, "#.## ##.. #... #... #... #...")
g('s', 6, ".###. #.... .###. ....# #...# .###.")
g('t', 7, ".#.. #### .#.. .#.. .#.. .#.. ..##")
g('u', 6, "#...# #...# #...# #...# #..## .##.#")
g('v', 6, "#...# #...# #...# .#.#. .#.#. ..#..")
g('w', 6, "#.....# #.....# #..#..# #..#..# #.#.#.# .#...#.")
g('x', 6, "#...# .#.#. ..#.. ..#.. .#.#. #...#")
g('y', 6, "#...# #...# #...# #...# #...# .#### ....# .###.")
g('z', 6, "##### ...#. ..#.. .#... #.... #####")
g('ß', 8, ".##.. #..#. #..#. #.#.. #..#. #...# #...# #.##.")

# ---------------------------------------------------------------- Ziffern
g('0', 8, ".###. #...# #..## #.#.# #.#.# ##..# #...# .###.")
g('1', 8, ".#. ##. .#. .#. .#. .#. .#. ###")
g('2', 8, ".###. #...# ....# ...#. ..#.. .#... #.... #####")
g('3', 8, ".###. #...# ....# ..##. ....# ....# #...# .###.")
g('4', 8, "...#. ..##. .#.#. #..#. ##### ...#. ...#. ...#.")
g('5', 8, "##### #.... #.... ####. ....# ....# #...# .###.")
g('6', 8, "..##. .#... #.... ####. #...# #...# #...# .###.")
g('7', 8, "##### ....# ...#. ...#. ..#.. ..#.. ..#.. ..#..")
g('8', 8, ".###. #...# #...# .###. #...# #...# #...# .###.")
g('9', 8, ".###. #...# #...# #...# .#### ....# ...#. .##..")

# ---------------------------------------------------------------- Satzzeichen
g('.', 1, "#")
g(',', 1, ".# #.")
g(':', 5, "# . . . #")
g(';', 5, ".# .. .. .. .# #.")
g('!', 8, "# # # # # # . #")
g('?', 8, ".###. #...# ....# ...#. ..#.. ..#.. ..... ..#..")
g('-', 4, "###")
g('–', 4, "#####")
g('—', 4, "########")
g('_', 0, "#####")
g('…', 1, "#.#.#")
g('(', 8, "..# .#. #.. #.. #.. #.. #.. .#. ..#")
g(')', 8, "#.. .#. ..# ..# ..# ..# ..# .#. #..")
g('[', 8, "### #.. #.. #.. #.. #.. #.. #.. ###")
g(']', 8, "### ..# ..# ..# ..# ..# ..# ..# ###")
g('"', 8, "#.# #.#")
g("'", 8, "# #")
g('„', 1, ".#.# .#.# #.#.")      # tief, 99-Form (zwei Kommas)
g('“', 8, ".#.# #.#. #.#.")      # hoch, 66-Form (deutsches Schlusszeichen)
g('”', 8, ".#.# .#.# #.#.")      # hoch, 99-Form
g('‚', 1, ".# .# #.")
g('‘', 8, ".# #. #.")
g('’', 8, ".# .# #.")
g('«', 5, "...... .#..#. #..#.. .#..#. ......")
g('»', 5, "...... .#..#. ..#..# .#..#. ......")
g('‹', 5, "... .#. #.. .#. ...")
g('›', 5, "... .#. ..# .#. ...")
g('/', 8, "....# ....# ...#. ..#.. ..#.. .#... #.... #....")
g('+', 6, "..#.. ..#.. ##### ..#.. ..#..")
g('=', 5, "#### .... ####")
g('*', 7, "..#.. #.#.# .###. #.#.# ..#..")
g('&', 8, ".##.. #..#. #..#. .##.. #.#.# #..#. #..#. .##.#")
g('%', 8, "##..# ##..# ...#. ..#.. ..#.. .#... #..## #..##")
g('#', 7, ".#.#. ##### .#.#. .#.#. ##### .#.#.")
g('<', 6, "...# ..#. .#.. #... .#.. ..#. ...#")
g('>', 6, "#... .#.. ..#. ...# ..#. .#.. #...")
g('·', 4, "#")
g('×', 6, "#...# .#.#. ..#.. .#.#. #...#")
g('±', 7, "..#.. ..#.. ##### ..#.. ..#.. ..... #####")
g('½', 8, "#.... #...# #..#. ..#.. .#... #.##. ...#. ..##.")
g('→', 5, "..#.. ...#. ##### ...#. ..#..")
g('↔', 5, ".#...#. #.....# ####### #.....# .#...#.")
g('✓', 6, "....# ...#. #..#. #.#.. .#... .#...")
g('◆', 6, "..#.. .###. ##### .###. ..#..")
g('◇', 6, "..#.. .#.#. #...# .#.#. ..#..")
g('♥', 6, ".#.#. ##### ##### .###. ..#..")
g('°', 8, ".#. #.# .#.")
g('@', 8, ".###. #...# #.### #.#.# #.### #.... #...# .###.")
g('|', 8, "# # # # # # # # # #")

# ---------------------------------------------------------------- Umlaute und Längen (aus den Grundformen + Zeichen darüber)
def over(base, mark, top_new):
    top, rows = G[base]; w = len(rows[0])
    m = mark.ljust(w, '.')[:w] if len(mark) >= w else mark.center(w, '.')
    pad = top_new - top - 1
    G_rows = [m] + ['.' * w] * pad + rows
    return (top_new, G_rows)
def dots(w): return ''.join('#' if i in (1, w - 2) else '.' for i in range(w))
def bar(w):  return ''.join('#' if 0 < i < w - 1 else '.' for i in range(w))
for b, n in (('a', 'ä'), ('o', 'ö'), ('u', 'ü')): G[n] = over(b, dots(len(G[b][1][0])), 8)
for b, n in (('A', 'Ä'), ('O', 'Ö'), ('U', 'Ü')): G[n] = over(b, dots(len(G[b][1][0])), 10)
for b, n in (('a', 'ā'), ('o', 'ō'), ('u', 'ū'), ('e', 'ē'), ('i', 'ī')): w = len(G[b][1][0]); G[n] = over(b, bar(w) if w > 2 else '#' * w, 8)
for b, n in (('A', 'Ā'), ('O', 'Ō'), ('U', 'Ū'), ('E', 'Ē'), ('I', 'Ī')): G[n] = over(b, bar(len(G[b][1][0])), 10)
G['é'] = over('e', '...#.', 8); G['è'] = over('e', '.#...', 8); G['à'] = over('a', '.#...', 8); G['á'] = over('a', '...#.', 8)
G['É'] = over('E', '..#.', 10); G['ç'] = (6, G['c'][1] + ['.#..', '#...'])
G['ï'] = (8, ['#.#', '...', '.#.', '.#.', '.#.', '.#.', '.#.', '.#.'])

SPACE = 3          # Wortabstand (Vorschub)

DERIVED = set('äöüÄÖÜāōūēīĀŌŪĒĪéèàáÉçï')
def smear(rows): return [''.join('#' if (i < len(r) and r[i] == '#') or (i > 0 and r[i - 1] == '#') else '.' for i in range(len(r) + 1)) for r in rows]
def bold_set():
    """Fetter Schnitt: senkrechte Striche 2 px, waagrechte 1 px – die kräftige Spielschrift. Punkte und Anführungen behalten ihre Lücken."""
    B = {c: (t, smear(rows)) for c, (t, rows) in G.items() if c not in DERIVED}
    ov = {'…': (1, ["##.##.##"]), '„': (1, [".##..##", ".##..##", "##..##."]), '“': (8, [".##..##", "##..##.", "##..##."]),
          '”': (8, [".##..##", ".##..##", "##..##."]), '‚': (1, [".##", ".##", "##."]), '‘': (8, [".##", "##.", "##."]),
          '’': (8, [".##", ".##", "##."]), '"': (8, ["##.##", "##.##"]), '«': (5, [".##..##", "##..##.", ".##..##"]),
          '»': (5, ["##..##.", ".##..##", "##..##."]), '‹': (5, [".##", "##.", ".##"]), '›': (5, ["##.", ".##", "##."]),
          ',': (1, [".##", "##."]), ';': (5, [".##", "...", "...", "...", ".##", "##."])}
    B.update(ov)
    def ov2(base, mark, top_new):
        top, rows = B[base]; w = len(rows[0]); pad = top_new - top - 1
        return (top_new, [mark.center(w, '.')[:w]] + ['.' * w] * pad + rows)
    for b, n in (('a', 'ä'), ('o', 'ö'), ('u', 'ü')): w = len(B[b][1][0]); B[n] = ov2(b, '##' + '.' * (w - 4) + '##', 8)
    for b, n in (('A', 'Ä'), ('O', 'Ö'), ('U', 'Ü')): w = len(B[b][1][0]); B[n] = ov2(b, '##' + '.' * (w - 4) + '##', 10)
    for b, n in (('a', 'ā'), ('o', 'ō'), ('u', 'ū'), ('e', 'ē'), ('i', 'ī')): w = len(B[b][1][0]); B[n] = ov2(b, '.' + '#' * (w - 2) + '.' if w > 3 else '#' * w, 8)
    for b, n in (('A', 'Ā'), ('O', 'Ō'), ('U', 'Ū'), ('E', 'Ē'), ('I', 'Ī')): w = len(B[b][1][0]); B[n] = ov2(b, '.' + '#' * (w - 2) + '.', 10)
    B['é'] = ov2('e', '...##.', 8); B['è'] = ov2('e', '.##...', 8); B['à'] = ov2('a', '.##...', 8); B['á'] = ov2('a', '...##.', 8)
    B['É'] = ov2('E', '..##.', 10); B['ç'] = (6, B['c'][1] + ['.##..', '##...']); B['ï'] = (8, ['##.##', '.....'] + B['ı' if 'ı' in B else 'i'][1][2:] if False else ['##.##', '.....', '.##..', '.##..', '.##..', '.##..', '.##..', '.##..'])
    return B

def glyph_rects(rows, top, bold):
    """Pixelzeilen -> zusammengefasste Rechtecke (x0, y0, x1, y1) in Schriftpixeln, y nach oben."""
    h = len(rows); w = len(rows[0])
    grid = [[c == '#' for c in r] for r in rows]
    rects = []
    for j in range(h):           # waagrechte Läufe, dann senkrecht zusammenfassen, wo gleich
        i = 0
        while i < w:
            if grid[j][i]:
                k = i
                while k < w and grid[j][k]: k += 1
                rects.append([i, j, k, j + 1]); i = k
            else: i += 1
    merged = []
    for r in rects:
        for m in merged:
            if m[0] == r[0] and m[2] == r[2] and m[3] == r[1]: m[3] = r[3]; break
        else: merged.append(list(r))
    out = []
    for x0, j0, x1, j1 in merged:   # Zeile j (von oben) -> Pixelzeile row = top - j; Unterkante y = (row - 1)
        y_top = top - j0; y_bot = top - j1
        out.append((x0, y_bot, x1, y_top))
    return out, w

def build(bold, path_ttf, path_woff2):
    name = 'Fuerst Pixel'; style = 'Bold' if bold else 'Regular'
    GS = bold_set() if bold else G
    chars = sorted(GS.keys())
    order = ['.notdef', 'space'] + ['u%04X' % ord(c) for c in chars]
    fb = FontBuilder(ASC * U + DESC * U, isTTF=True)
    fb.setupGlyphOrder(order)
    cmap = {32: 'space', 0xA0: 'space'}
    for c in chars: cmap[ord(c)] = 'u%04X' % ord(c)
    fb.setupCharacterMap(cmap)
    glyphs, metrics = {}, {}
    def draw(rects):
        pen = TTGlyphPen(None)
        for x0, y0, x1, y1 in rects:
            pen.moveTo((x0 * U, y0 * U)); pen.lineTo((x0 * U, y1 * U)); pen.lineTo((x1 * U, y1 * U)); pen.lineTo((x1 * U, y0 * U)); pen.closePath()
        return pen.glyph()
    nd = [(0, 0, 4, 8)]
    pen = TTGlyphPen(None); glyphs['.notdef'] = draw([(0, 0, 4, 1), (0, 7, 4, 8), (0, 1, 1, 7), (3, 1, 4, 7)]); metrics['.notdef'] = (5 * U, 0)
    glyphs['space'] = TTGlyphPen(None).glyph(); metrics['space'] = ((SPACE + (1 if bold else 0)) * U, 0)
    for c in chars:
        top, rows = GS[c]
        rects, w = glyph_rects(rows, top, bold)
        gn = 'u%04X' % ord(c); glyphs[gn] = draw(rects)
        metrics[gn] = ((w + 1) * U, 0)
    fb.setupGlyf(glyphs)
    fb.setupHorizontalMetrics(metrics)
    fb.setupHorizontalHeader(ascent=ASC * U, descent=-DESC * U, lineGap=0)
    fb.setupNameTable({'familyName': name, 'styleName': style, 'uniqueFontIdentifier': name + ' ' + style + ' 1.0', 'fullName': name + ' ' + style,
                       'psName': 'FuerstPixel-' + style, 'version': 'Version 1.000', 'copyright': 'Eigener Entwurf für „Der Fürst stirbt erst morgen“',
                       'licenseDescription': 'Frei verwendbar unter der SIL Open Font License 1.1'})
    fb.setupOS2(sTypoAscender=ASC * U, sTypoDescender=-DESC * U, sTypoLineGap=0, usWinAscent=ASC * U, usWinDescent=DESC * U,
                sxHeight=6 * U, sCapHeight=8 * U, usWeightClass=700 if bold else 400, fsSelection=(0x20 if bold else 0x40), achVendID='FSMP')
    fb.setupPost(isFixedPitch=0, underlinePosition=-U, underlineThickness=U)
    fb.setupHead(unitsPerEm=(ASC + DESC) * U, macStyle=1 if bold else 0)
    fb.font['head'].flags |= 0x0008   # ganzzahlige ppem bevorzugen
    fb.save(path_ttf)
    fb.font.flavor = 'woff2'; fb.save(path_woff2)

def preview(path, text_lines, scale=3, GS=None):
    from PIL import Image
    GS = GS or G
    lines = []
    W = 0
    for t in text_lines:
        x = 0; cols = []
        for ch in t:
            if ch == ' ': x += SPACE + (1 if GS is not G else 0); continue
            top, rows = GS.get(ch, GS['?'])
            cols.append((x, top, rows)); x += len(rows[0]) + 1
        lines.append(cols); W = max(W, x)
    H = len(lines) * (ASC + DESC + 3)
    im = Image.new('RGB', ((W + 4) * scale, (H + 4) * scale), (16, 18, 26)); px = im.load()
    for li, cols in enumerate(lines):
        base = 2 + li * (ASC + DESC + 3) + ASC   # Bildzeile der Grundlinie (Zeile 1 liegt eine darüber)
        for x, top, rows in cols:
            for j, r in enumerate(rows):
                for i, c in enumerate(r):
                    if c != '#': continue
                    yy = base - (top - j); xx = 2 + x + i
                    for a in range(scale):
                        for b in range(scale):
                            px[xx * scale + a, yy * scale + b] = (233, 230, 218)
    im.save(path)

if __name__ == '__main__':
    root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'game', 'fonts')
    for bold in (False, True):
        st = 'bold' if bold else 'regular'
        src = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'schrift'); os.makedirs(src, exist_ok=True)
        build(bold, os.path.join(src, 'fuerstpixel-%s.ttf' % st), os.path.join(root, 'fuerstpixel-%s.woff2' % st))
    print('Glyphen:', len(G) + 1)
    if '--preview' in sys.argv:
        out = sys.argv[sys.argv.index('--preview') + 1]
        preview(out, ['„Wer öffnete die Tür?“ – „Woher weißt du das?“', 'ÄÖÜ äöü ß Bunzō Gonsuke Ōkubo … 0123456789',
                      'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz', 'Und du bestellst immer einen Bogen mehr, als du brauchst.',
                      'Für den Fall, dass jemand Interessantes kommt. (Schreibstube) 3½ ± × → ✓ ◆ ◇ ♥ «»‹›'])
        preview(out.replace('.png', '_bold.png'), ['„Wer öffnete die Tür?“ – „Woher weißt du das?“', 'ÄÖÜ äöü ß Bunzō Gonsuke Ōkubo … 0123456789',
                      'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz', 'Und du bestellst immer einen Bogen mehr, als du brauchst.'], GS=bold_set())
        print('Vorschau', out)
