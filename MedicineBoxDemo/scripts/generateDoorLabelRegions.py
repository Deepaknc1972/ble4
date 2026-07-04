#!/usr/bin/env python3
"""Compute label anchor regions for 7-compartment door PNGs."""

from __future__ import annotations

from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
DOORS_DIR = ROOT / 'src/assets/doors7'
ALPHA_THRESHOLD = 24

DOORS: dict[str, dict[str, str]] = {
    '7LeftTop': {'side': 'left'},
    '7LeftMiddle': {'side': 'left'},
    '7LeftBottom': {'side': 'left'},
    '7RightTop': {'side': 'right'},
    '7RightMiddle1': {'side': 'right'},
    '7RightMiddle2': {'side': 'right'},
    '7RightBottom': {'side': 'right'},
}

TEXT_WIDTH_RATIO = 0.58
TEXT_HEIGHT_RATIO = 0.42
TEXT_VERTICAL_INSET_RATIO = 0.29
LEFT_TEXT_START_RATIO = 0.34
RIGHT_TEXT_START_RATIO = 0.08


def panel_bbox(img: Image.Image) -> tuple[int, int, int, int]:
    """Visible door panel at the vertical band where labels are shown."""
    width, height = img.size
    band_top = int(height * 0.28)
    band_bottom = int(height * 0.72)

    column_hits = [
        sum(
            1
            for y in range(band_top, band_bottom)
            if img.getpixel((x, y))[3] >= ALPHA_THRESHOLD
        )
        for x in range(width)
    ]
    max_hits = max(column_hits)
    column_threshold = max_hits * 0.45
    active_columns = [
        index for index, hits in enumerate(column_hits) if hits >= column_threshold
    ]
    min_x, max_x = active_columns[0], active_columns[-1]

    row_hits = [
        sum(
            1
            for x in range(min_x, max_x + 1)
            if img.getpixel((x, y))[3] >= ALPHA_THRESHOLD
        )
        for y in range(height)
    ]
    max_row_hits = max(row_hits)
    row_threshold = max_row_hits * 0.45
    active_rows = [
        index for index, hits in enumerate(row_hits) if hits >= row_threshold
    ]
    min_y, max_y = active_rows[0], active_rows[-1]

    return min_x, min_y, max_x, max_y


def compute_region(name: str, config: dict[str, str]) -> dict[str, float]:
    img = Image.open(DOORS_DIR / f'{name}.png').convert('RGBA')
    width, height = img.size
    min_x, min_y, max_x, max_y = panel_bbox(img)

    panel_w = max_x - min_x + 1
    panel_h = max_y - min_y + 1
    text_w = panel_w * TEXT_WIDTH_RATIO
    text_h = panel_h * TEXT_HEIGHT_RATIO
    text_y = min_y + panel_h * TEXT_VERTICAL_INSET_RATIO

    if config['side'] == 'left':
        text_x = min_x + panel_w * LEFT_TEXT_START_RATIO
    else:
        text_x = min_x + panel_w * RIGHT_TEXT_START_RATIO

    return {
        'x': round(text_x / width, 4),
        'y': round(text_y / height, 4),
        'width': round(text_w / width, 4),
        'height': round(text_h / height, 4),
    }


def write_ts(regions: dict[str, dict[str, float]]) -> None:
    lines = [
        '/** Auto-generated label anchors — run scripts/generateDoorLabelRegions.py to refresh. */',
        "import type {DoorHitMaskKey} from './doorHitMasks';",
        '',
        '/** Normalized anchor box within each door PNG (0–1). */',
        'export interface DoorLabelRegion {',
        '  x: number;',
        '  y: number;',
        '  width: number;',
        '  height: number;',
        '}',
        '',
        "export type DoorLabelCenterMode = 'viewport' | 'region';",
        '',
        'export const DOOR_LABEL_CENTER_MODE: Record<DoorHitMaskKey, DoorLabelCenterMode> = {',
    ]

    for key in DOORS:
        lines.append(f"  '{key}': 'region',")

    lines.extend(
        [
            '};',
            '',
            'export const DOOR_LABEL_REGIONS: Record<DoorHitMaskKey, DoorLabelRegion> = {',
        ]
    )

    for key, region in regions.items():
        lines.append(
            f"  '{key}': {{ x: {region['x']}, y: {region['y']}, width: {region['width']}, height: {region['height']} }},"
        )

    lines.extend(
        [
            '};',
            '',
            'export const DEFAULT_DOOR_LABEL_REGION: DoorLabelRegion = {',
            '  x: 0,',
            '  y: 0,',
            '  width: 1,',
            '  height: 1,',
            '};',
            '',
            'export function getDoorLabelRegion(',
            '  hitMaskKey?: DoorHitMaskKey,',
            '): DoorLabelRegion {',
            '  if (!hitMaskKey) {',
            '    return DEFAULT_DOOR_LABEL_REGION;',
            '  }',
            '',
            '  return DOOR_LABEL_REGIONS[hitMaskKey] ?? DEFAULT_DOOR_LABEL_REGION;',
            '}',
            '',
            '/** Resolved anchor for centering compartment text on a door PNG. */',
            'export function getDoorLabelAnchor(',
            '  hitMaskKey?: DoorHitMaskKey,',
            '): DoorLabelRegion {',
            '  if (!hitMaskKey) {',
            '    return DEFAULT_DOOR_LABEL_REGION;',
            '  }',
            '',
            "  const mode = DOOR_LABEL_CENTER_MODE[hitMaskKey] ?? 'region';",
            '',
            "  if (mode === 'viewport') {",
            '    return DEFAULT_DOOR_LABEL_REGION;',
            '  }',
            '',
            '  return getDoorLabelRegion(hitMaskKey);',
            '}',
        ]
    )
    (ROOT / 'src/constants/doorLabelRegions.ts').write_text('\n'.join(lines) + '\n')


def main() -> None:
    regions = {name: compute_region(name, config) for name, config in DOORS.items()}
    write_ts(regions)
    for key, region in regions.items():
        print(key, region)


if __name__ == '__main__':
    main()
