#!/usr/bin/env python3
"""Generate active-tint PNGs for the 4-compartment door assets."""

from __future__ import annotations

from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
DOORS_DIR = ROOT / 'src/assets/doors'

DOORS = ['LeftTop', 'LeftBottom', 'RightTop', 'RightBottom']


def tint_black(img: Image.Image) -> Image.Image:
    px = img.load()
    width, height = img.size
    for y in range(height):
        for x in range(width):
            r, g, b, a = px[x, y]
            if a == 0:
                continue
            value = int(min(255, 0.12 * r + 0.12 * g + 0.12 * b + 18))
            px[x, y] = (value, value, value, a)
    return img


def main() -> None:
    for name in DOORS:
        source = DOORS_DIR / f'{name}.png'
        img = Image.open(source).convert('RGBA')
        tint_black(img.copy()).save(DOORS_DIR / f'{name}LightBlue.png')
        print(f'{name}.png → {name}LightBlue.png ({img.size[0]}x{img.size[1]})')


if __name__ == '__main__':
    main()
