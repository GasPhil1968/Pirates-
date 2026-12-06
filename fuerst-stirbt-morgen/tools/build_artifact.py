#!/usr/bin/env python3
"""Erzeugt eine Einzelseite (alles inline, ohne Service Worker und Manifest) für ein claude.ai-Artefakt."""
import os, re, sys, base64
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); G = os.path.join(ROOT, 'game')
out = sys.argv[1]
html = open(os.path.join(G, 'index.html'), encoding='utf-8').read()
css = open(os.path.join(G, 'css', 'game.css'), encoding='utf-8').read()
css = re.sub(r'url\(\.\./fonts/([^)]+\.woff2)\)', lambda m: 'url(data:font/woff2;base64,' + base64.b64encode(open(os.path.join(G, 'fonts', m.group(1)), 'rb').read()).decode() + ')', css)
css = re.sub(r'url\(\.\./img/([^)]+\.png)\)', lambda m: 'url(data:image/png;base64,' + base64.b64encode(open(os.path.join(G, 'img', m.group(1)), 'rb').read()).decode() + ')', css)   # 2.6: Pixelrahmen, Zeiger
body = html[html.index('<body>') + 6: html.index('</body>')]
def inl(m):
    src = open(os.path.join(G, m.group(1)), encoding='utf-8').read().replace('</script', '<\\/script')
    return '<script>\n' + src + '\n</script>'
body = re.sub(r'<script src="([^"]+)"></script>', inl, body)
page = ('<title>Der Fürst stirbt erst morgen</title>\n'
        '<meta name="description" content="Point-and-Click-Adventure im Japan der ausgehenden Sengoku-Zeit. Für Erwachsene.">\n'
        '<style>\n' + css + '\n</style>\n' + body)
open(out, 'w', encoding='utf-8').write(page)
print(out, len(page) // 1024, 'KB')
