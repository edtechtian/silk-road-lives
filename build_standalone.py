"""Embed CSS, scripts and original SVGs into one offline HTML file. Stdlib only."""
import base64
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent
html = (ROOT / 'index.html').read_text(encoding='utf-8')
html = html.replace('<link rel="stylesheet" href="styles.css">', '<style>\n' + (ROOT / 'styles.css').read_text(encoding='utf-8') + '\n</style>')
assets = {p.stem: 'data:image/svg+xml;base64,' + base64.b64encode(p.read_bytes()).decode('ascii') for p in sorted((ROOT / 'assets').glob('*.svg'))}
scripts = '<script>window.LivesAssets=' + json.dumps(assets) + ';</script>\n'
for src in re.findall(r'<script defer src="([^"]+)"></script>', html):
    scripts += '<script>\n' + (ROOT / src).read_text(encoding='utf-8').replace('</script', '<\\/script') + '\n</script>\n'
html = re.sub(r'  <script defer src="[^"]+"></script>\n', '', html)
html = html.replace('</body>', scripts + '</body>')
target = ROOT / 'Silk Road Lives.html'
target.write_text(html, encoding='utf-8')
print(f'Built {target.name}: {target.stat().st_size:,} bytes; no internet or server needed.')
