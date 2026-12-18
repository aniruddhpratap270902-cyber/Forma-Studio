"""Before/after comparison sheets for Yuna validation renders.

Usage: python tools/yuna_compare.py validation/yuna
Reads <dir>/before/*.png and <dir>/after/*.png, writes <dir>/compare-*.png
(top row: before, bottom row: after) and <dir>/six-angles.png.
"""
import sys
from pathlib import Path
from PIL import Image, ImageDraw

root = Path(sys.argv[1])
H = 520

def load(p):
    im = Image.open(p).convert('RGB')
    return im.resize((int(im.width * H / im.height), H))

def label(im, text):
    d = ImageDraw.Draw(im)
    d.rectangle((0, 0, 8 * len(text) + 12, 22), fill=(20, 20, 20))
    d.text((6, 5), text, fill=(240, 240, 240))
    return im

def grid(rows, out):
    w = max(sum(i.width for i in r) for r in rows)
    sheet = Image.new('RGB', (w, H * len(rows)), (235, 232, 226))
    for y, r in enumerate(rows):
        x = 0
        for im in r:
            sheet.paste(im, (x, y * H)); x += im.width
    sheet.save(out)
    print('wrote', out)

groups = {
    'angles': ['front', 'three-quarter-left', 'three-quarter-right', 'profile-left', 'profile-right', 'back'],
    'closeups': ['eyes', 'lips', 'nose', 'hairline', 'portrait'],
}
for name, views in groups.items():
    views = [v for v in views if (root / 'before' / f'{v}.png').exists() and (root / 'after' / f'{v}.png').exists()]
    grid([[label(load(root / 'before' / f'{v}.png'), f'before {v}') for v in views],
          [label(load(root / 'after' / f'{v}.png'), f'after {v}') for v in views]], root / f'compare-{name}.png')
six = groups['angles']
grid([[label(load(root / 'after' / f'{v}.png'), v) for v in six[:3]],
      [label(load(root / 'after' / f'{v}.png'), v) for v in six[3:]]], root / 'six-angles.png')
anim = root / 'animation'
if anim.exists():
    names = [n for n in ['neutral', 'blink', 'smile', 'talk', 'brow'] if (anim / f'{n}.png').exists()]
    grid([[label(load(anim / f'{n}.png'), n) for n in names]], root / 'animation-sheet.png')
