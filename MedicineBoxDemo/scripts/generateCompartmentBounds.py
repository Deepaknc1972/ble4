#!/usr/bin/env python3
"""Derive compartment bounds from door SVG placement on the Base7 canvas (750×1250)."""

from __future__ import annotations

import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / 'src/assets'

DESIGN_WIDTH = 750
DESIGN_HEIGHT = 1250

DOORS = {
    'TopLeft7': 1,
    'LeftMiddle7': 2,
    'LeftBottom7': 3,
    'RightTop7': 4,
    'RightMiddle1': 5,
    'RightMiddle2': 6,
    'RightBottom7': 7,
}


def parse_bounds(svg_name: str) -> dict[str, int]:
    text = (ASSETS / f'{svg_name}.svg').read_text(encoding='utf-8')
    img = re.search(r'<image\s+width="(\d+)"\s+height="(\d+)"', text)
    use = re.search(r'<use[^>]+href="#img1"\s+x="([^"]+)"\s+y="([^"]+)"', text)
    if not img or not use:
        raise ValueError(f'Could not parse placement in {svg_name}.svg')

    x = int(float(use.group(1)))
    y = int(float(use.group(2)))
    width = int(img.group(1))
    height = int(img.group(2))

    if x + width > DESIGN_WIDTH or y + height > DESIGN_HEIGHT:
        raise ValueError(f'{svg_name}.svg bounds exceed {DESIGN_WIDTH}×{DESIGN_HEIGHT}')

    return {'x': x, 'y': y, 'width': width, 'height': height}


def format_bounds(bounds: dict[str, int]) -> str:
    return (
        f"{{x: {bounds['x']}, y: {bounds['y']}, "
        f"width: {bounds['width']}, height: {bounds['height']}}}"
    )


def main() -> None:
    for svg_name, compartment_id in DOORS.items():
        bounds = parse_bounds(svg_name)
        print(f'{svg_name} (id {compartment_id}): {format_bounds(bounds)}')


if __name__ == '__main__':
    main()
