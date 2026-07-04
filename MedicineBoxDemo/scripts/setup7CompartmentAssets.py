#!/usr/bin/env python3
"""Extract door PNGs from 7-compartment SVGs and generate tint variants."""

from __future__ import annotations

import base64
import io
import re
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / 'src/assets'
DOORS_DIR = ASSETS / 'doors7'

# SVG source file → doors7 PNG base name (matches hit-mask keys).
DOORS = {
    'TopLeft7': '7LeftTop',
    'LeftMiddle7': '7LeftMiddle',
    'LeftBottom7': '7LeftBottom',
    'RightTop7': '7RightTop',
    'RightMiddle1': '7RightMiddle1',
    'RightMiddle2': '7RightMiddle2',
    'RightBottom7': '7RightBottom',
}


def extract_png(svg_name: str) -> Image.Image:
    text = (ASSETS / f'{svg_name}.svg').read_text(encoding='utf-8')
    match = re.search(r'href="data:image/png;base64,([^"]+)"', text)
    if not match:
        raise ValueError(f'No embedded PNG in {svg_name}.svg')
    return Image.open(io.BytesIO(base64.b64decode(match.group(1)))).convert('RGBA')


def tint_green(img: Image.Image) -> Image.Image:
    px = img.load()
    w, h = img.size
    for y in range(h):
        for x in range(w):
            r, g, b, a = px[x, y]
            if a == 0:
                continue
            nr = int(min(255, 0.08 * r + 0.22 * g + 0.06 * b + 8))
            ng = int(min(255, 0.12 * r + 0.72 * g + 0.10 * b + 18))
            nb = int(min(255, 0.05 * r + 0.28 * g + 0.05 * b + 6))
            px[x, y] = (nr, ng, nb, a)
    return img


def tint_orange(img: Image.Image) -> Image.Image:
    px = img.load()
    w, h = img.size
    for y in range(h):
        for x in range(w):
            r, g, b, a = px[x, y]
            if a == 0:
                continue
            nr = int(min(255, 0.35 * r + 0.45 * g + 0.08 * b + 55))
            ng = int(min(255, 0.18 * r + 0.42 * g + 0.05 * b + 18))
            nb = int(min(255, 0.05 * r + 0.12 * g + 0.05 * b + 4))
            px[x, y] = (nr, ng, nb, a)
    return img


def tint_black(img: Image.Image) -> Image.Image:
    """Dark black tint for open/selected compartment doors."""
    px = img.load()
    w, h = img.size
    for y in range(h):
        for x in range(w):
            r, g, b, a = px[x, y]
            if a == 0:
                continue
            nr = int(min(255, 0.12 * r + 0.12 * g + 0.12 * b + 18))
            ng = int(min(255, 0.12 * r + 0.12 * g + 0.12 * b + 18))
            nb = int(min(255, 0.12 * r + 0.12 * g + 0.12 * b + 18))
            px[x, y] = (nr, ng, nb, a)
    return img


def main() -> None:
    DOORS_DIR.mkdir(parents=True, exist_ok=True)
    for svg_name, png_name in DOORS.items():
        img = extract_png(svg_name)
        img.save(DOORS_DIR / f'{png_name}.png')
        tint_green(img.copy()).save(DOORS_DIR / f'{png_name}Green.png')
        tint_orange(img.copy()).save(DOORS_DIR / f'{png_name}LowStock.png')
        tint_black(img.copy()).save(DOORS_DIR / f'{png_name}LightBlue.png')
        print(f'{svg_name}.svg → {png_name}.png ({img.size[0]}x{img.size[1]})')


if __name__ == '__main__':
    main()
