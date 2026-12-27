#!/usr/bin/env python3
"""Actualizar la lista incluida y la caché tras modificar carpetas de mapas.

Ejecutar desde cualquier directorio: python3 tools/update_maps.py
No descarga datos ni modifica los mapas.
"""
from pathlib import Path
import json
import re

root = Path(__file__).resolve().parent.parent
folders = ('localmaps', 'maps')
allowed = re.compile(r'^[a-zA-Z0-9_-]+\.js$')
files = {}
for folder in folders:
    directory = root / folder
    if not directory.is_dir():
        raise SystemExit(f'Falta la carpeta {folder}/')
    files[folder] = sorted(path.name for path in directory.glob('*.js') if allowed.fullmatch(path.name))
if 'valencia.js' not in files['localmaps']:
    raise SystemExit('Falta el mapa inicial localmaps/valencia.js')
manifest = root / 'assets/js/maps-manifest.js'
manifest.write_text('// Lista de respaldo para el primer inicio y para uso sin conexión.\n'
                    + 'window.BUNDLED_MAP_FILES = '
                    + json.dumps(files, ensure_ascii=False, indent=2) + ';\n', encoding='utf-8')
assets = [path.relative_to(root).as_posix() for path in root.rglob('*')
          if path.is_file() and (path.suffix in ('.js', '.css', '.png', '.webmanifest')
                                 or path.name == 'mini_railway_scores.json')
          and path.name != 'sw.js']
urls = ['./', './index.html', './account.html', './admin.html', './leaderboard.html', './sw.js']
urls += ['./' + name for name in sorted(assets)]
worker = root / 'sw.js'
text = worker.read_text(encoding='utf-8')
replacement = 'const FILES = ' + json.dumps(urls, ensure_ascii=False) + ';'
text, changed = re.subn(r'const FILES\s*=\s*\[[^\]]+\];', lambda _: replacement, text, count=1)
if changed != 1:
    raise SystemExit('No se encontró la lista de caché en sw.js')
worker.write_text(text, encoding='utf-8')
print(f"Lista actualizada: {len(files['localmaps'])} mapas locales y {len(files['maps'])} nacionales.")
