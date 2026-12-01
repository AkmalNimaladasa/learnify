#!/usr/bin/env python3
"""Learnify build: rebuild Shukr Quest, regenerate question bank + collectible cards, stamp the service worker."""
import json, re, pathlib, hashlib, subprocess
R = pathlib.Path(__file__).parent
subprocess.run(['python3', 'build.py'], cwd=R / 'shukr', check=True)
subprocess.run(['node', 'tools/extract.js'], cwd=R, check=True)
course = json.loads((R / 'build-cache.json').read_text()); (R / 'build-cache.json').unlink()
cards = []
leg_code = {'start', 'ai', 'fde', 'sys'}
for t in course['tracks']:
    for i, l in enumerate(t['lessons']):
        r = 'l' if (t['id'] in leg_code and i == len(t['lessons']) - 1) else 'e2' if i == len(t['lessons']) - 1 else 'r' if i % 3 == 1 else 'c'
        cards.append({'id': 'c-' + l['id'], 'w': 'code', 'r': r, 'e': t['icon'], 'n': l['name'][:28], 'd': t['name'] + ': ' + (l.get('blurb') or 'a lesson in this track')[:140]})
EM = '🌐🗄️📦🔔🔐⚙️📱🧩🛰️☁️🔑🧪'
for i, line in enumerate(l for l in (R / 'shukr/lessons/09-glossary.md').read_text().splitlines()):
    m = re.match(r'\|\s*\*\*(.+?)\*\*\s*\|\s*(.+?)\s*\|\s*$', line)
    if not m: continue
    n = len([c for c in cards if c['w'] == 'shukr'])
    r = 'l' if n % 23 == 11 else 'e2' if n % 7 == 3 else 'r' if n % 3 == 1 else 'c'
    cards.append({'id': 's-%d' % n, 'w': 'shukr', 'r': r, 'e': '🌙' if r == 'l' else EM[n % len(EM)], 'n': m.group(1)[:28], 'd': re.sub(r'`([^`]*)`', r'\1', m.group(2))[:160]})
(R / 'cards.js').write_text('window.CARDS=' + json.dumps(cards, ensure_ascii=False) + ';\n')
from collections import Counter
print('cards', len(cards), Counter(c['r'] for c in cards))
files = ['index.html', 'qbank.js', 'cards.js', 'manifest.webmanifest', 'shukr/index.html'] + [str(p.relative_to(R)) for p in sorted((R / 'code').rglob('*')) if p.is_file() and p.suffix in ('.js', '.css', '.html')]
h = hashlib.sha256(b''.join((R / f).read_bytes() for f in files)).hexdigest()[:10]
(R / 'sw.js').write_text((R / 'tools/sw.template.js').read_text().replace('__VERSION__', h))
print('sw version', h)
