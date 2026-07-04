#!/usr/bin/env python3
"""Build alpha hit masks from door PNG assets for shaped touch targets."""

from __future__ import annotations

import base64
import json
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
DOORS7_DIR = ROOT / 'src/assets/doors7'
DOORS4_DIR = ROOT / 'src/assets/doors'

DOORS7 = [
    '7LeftTop',
    '7LeftMiddle',
    '7LeftBottom',
    '7RightTop',
    '7RightMiddle1',
    '7RightMiddle2',
    '7RightBottom',
]

DOORS4 = {
    '4LeftTop': 'LeftTop',
    '4LeftBottom': 'LeftBottom',
    '4RightTop': 'RightTop',
    '4RightBottom': 'RightBottom',
}

ALPHA_THRESHOLD = 24
DOWNSAMPLE = 2


def build_mask(path: Path) -> dict:
    img = Image.open(path).convert('RGBA')
    width, height = img.size
    mask_width = (width + DOWNSAMPLE - 1) // DOWNSAMPLE
    mask_height = (height + DOWNSAMPLE - 1) // DOWNSAMPLE
    bits: list[int] = []

    for my in range(mask_height):
        for mx in range(mask_width):
            x0 = mx * DOWNSAMPLE
            y0 = my * DOWNSAMPLE
            x1 = min(x0 + DOWNSAMPLE, width)
            y1 = min(y0 + DOWNSAMPLE, height)
            opaque = any(
                img.getpixel((x, y))[3] > ALPHA_THRESHOLD
                for y in range(y0, y1)
                for x in range(x0, x1)
            )
            bits.append(1 if opaque else 0)

    packed = bytearray((len(bits) + 7) // 8)
    for index, bit in enumerate(bits):
        if bit:
            packed[index >> 3] |= 1 << (index & 7)

    return {
        'width': mask_width,
        'height': mask_height,
        'sourceWidth': width,
        'sourceHeight': height,
        'data': base64.b64encode(packed).decode('ascii'),
    }


def write_ts(masks: dict[str, dict]) -> None:
    keys = ' | '.join(f"'{name}'" for name in masks)
    lines = [
        '/** Auto-generated from door PNG alpha channels — run scripts/generateDoorHitMasks.py to refresh. */',
        f'export type DoorHitMaskKey = {keys};',
        '',
        'export interface DoorHitMask {',
        '  width: number;',
        '  height: number;',
        '  sourceWidth: number;',
        '  sourceHeight: number;',
        '  data: string;',
        '}',
        '',
        'export const DOOR_HIT_MASKS: Record<DoorHitMaskKey, DoorHitMask> = {',
    ]

    for key, mask in masks.items():
        lines.extend(
            [
                f"  '{key}': {{",
                f"    width: {mask['width']},",
                f"    height: {mask['height']},",
                f"    sourceWidth: {mask['sourceWidth']},",
                f"    sourceHeight: {mask['sourceHeight']},",
                f"    data: '{mask['data']}',",
                '  },',
            ]
        )

    lines.append('};')
    (ROOT / 'src/constants/doorHitMasks.ts').write_text('\n'.join(lines) + '\n')


def main() -> None:
    masks = {
        name: build_mask(DOORS7_DIR / f'{name}.png') for name in DOORS7
    }
    for key, file_stem in DOORS4.items():
        masks[key] = build_mask(DOORS4_DIR / f'{file_stem}.png')

    json_path = ROOT / 'src/constants/doorHitMasks.generated.json'
    json_path.write_text(json.dumps(masks, indent=2))
    write_ts(masks)
    print(f'Wrote {json_path.name} and doorHitMasks.ts for {len(masks)} doors')


if __name__ == '__main__':
    main()
