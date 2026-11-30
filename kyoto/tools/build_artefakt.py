#!/usr/bin/env python3
"""Baut eine einzelne Seite für ein claude.ai-Artefakt: CSS, Schriften (als data:-URIs) und alle Skripte inline,
ohne Service Worker. Aufruf: python3 tools/build_artefakt.py <ausgabe.html>"""
import base64, os, re, sys
W = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
html = open(os.path.join(W, 'index.html'), encoding='utf-8').read()
css = open(os.path.join(W, 'css/spiel.css'), encoding='utf-8').read() + '\n' + open(os.path.join(W, 'css/stil.css'), encoding='utf-8').read()
def font(m):
    p = os.path.join(W, 'css', m.group(1))
    return 'url(data:font/woff2;base64,' + base64.b64encode(open(p, 'rb').read()).decode() + ')'
css = re.sub(r"url\(([^)]+\.woff2)\)", font, css)
body = html[html.index('<body>') + 6:html.index('</body>')]
def skript(m):
    src = open(os.path.join(W, m.group(1)), encoding='utf-8').read()
    return '<script>\n/* ' + m.group(1) + ' */\n' + src.replace('</script', '<\\/script') + '\n</script>'
body = re.sub(r'<script src="([^"]+)"></script>', skript, body)
out = '<title>Die achte Schale von Kyōto</title>\n<meta name="theme-color" content="#0b0a0d">\n<style>\n' + css + '\nhtml, body { background: #0b0a0d; }\n</style>\n<script>window.KYO_ARTEFAKT = true;</script>\n' + body
open(sys.argv[1], 'w', encoding='utf-8').write(out)
print(sys.argv[1], len(out.encode()) // 1024, 'KB')
