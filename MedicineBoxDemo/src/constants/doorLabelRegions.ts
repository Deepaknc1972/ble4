/** Auto-generated label anchors — run scripts/generateDoorLabelRegions.py to refresh. */
import type {DoorHitMaskKey} from './doorHitMasks';

/** Normalized anchor box within each door PNG (0–1). */
export interface DoorLabelRegion {
  x: number;
  y: number;
  width: number;
  height: number;
}

export type DoorLabelCenterMode = 'viewport' | 'region';

export const DOOR_LABEL_CENTER_MODE: Record<DoorHitMaskKey, DoorLabelCenterMode> = {
  '7LeftTop': 'region',
  '7LeftMiddle': 'region',
  '7LeftBottom': 'region',
  '7RightTop': 'region',
  '7RightMiddle1': 'region',
  '7RightMiddle2': 'region',
  '7RightBottom': 'region',
  '4LeftTop': 'viewport',
  '4LeftBottom': 'viewport',
  '4RightTop': 'viewport',
  '4RightBottom': 'viewport',
};

export const DOOR_LABEL_REGIONS: Record<DoorHitMaskKey, DoorLabelRegion> = {
  '7LeftTop': { x: 0.4348, y: 0.3488, width: 0.4967, height: 0.3813 },
  '7LeftMiddle': { x: 0.34, y: 0.2907, width: 0.58, height: 0.4186 },
  '7LeftBottom': { x: 0.4262, y: 0.2647, width: 0.5043, height: 0.3833 },
  '7RightTop': { x: 0.0712, y: 0.3521, width: 0.495, height: 0.3813 },
  '7RightMiddle1': { x: 0.0827, y: 0.289, width: 0.5783, height: 0.4186 },
  '7RightMiddle2': { x: 0.0827, y: 0.29, width: 0.5783, height: 0.42 },
  '7RightBottom': { x: 0.0694, y: 0.2647, width: 0.5035, height: 0.3833 },
  '4LeftTop': { x: 0, y: 0, width: 1, height: 1 },
  '4LeftBottom': { x: 0, y: 0, width: 1, height: 1 },
  '4RightTop': { x: 0, y: 0, width: 1, height: 1 },
  '4RightBottom': { x: 0, y: 0, width: 1, height: 1 },
};

export const DEFAULT_DOOR_LABEL_REGION: DoorLabelRegion = {
  x: 0,
  y: 0,
  width: 1,
  height: 1,
};

export function getDoorLabelRegion(
  hitMaskKey?: DoorHitMaskKey,
): DoorLabelRegion {
  if (!hitMaskKey) {
    return DEFAULT_DOOR_LABEL_REGION;
  }

  return DOOR_LABEL_REGIONS[hitMaskKey] ?? DEFAULT_DOOR_LABEL_REGION;
}

/** Resolved anchor for centering compartment text on a door PNG. */
export function getDoorLabelAnchor(
  hitMaskKey?: DoorHitMaskKey,
): DoorLabelRegion {
  if (!hitMaskKey) {
    return DEFAULT_DOOR_LABEL_REGION;
  }

  const mode = DOOR_LABEL_CENTER_MODE[hitMaskKey] ?? 'region';

  if (mode === 'viewport') {
    return DEFAULT_DOOR_LABEL_REGION;
  }

  return getDoorLabelRegion(hitMaskKey);
}
