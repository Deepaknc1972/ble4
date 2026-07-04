import type {DoorHitMask, DoorHitMaskKey} from '../constants/doorHitMasks';
import {DOOR_HIT_MASKS} from '../constants/doorHitMasks';
import type {CompartmentDefinition, ResolvedCompartment} from '../types/compartment';
import {scaleDoorBounds} from './scaleBounds';

interface DecodedDoorHitMask {
  width: number;
  height: number;
  bytes: Uint8Array;
  bitLength: number;
}

const decodedMaskCache = new Map<DoorHitMaskKey, DecodedDoorHitMask>();

/** Compartments checked first win when PNG regions overlap on the canvas. */
export const DOOR_TOUCH_PRIORITY_7 = [1, 2, 3, 4, 5, 6, 7] as const;
export const DOOR_TOUCH_PRIORITY_4 = [1, 2, 3, 4] as const;

function decodeMask(mask: DoorHitMask): DecodedDoorHitMask {
  const bitLength = mask.width * mask.height;
  const binary = atob(mask.data);
  const bytes = new Uint8Array(binary.length);

  for (let index = 0; index < binary.length; index += 1) {
    bytes[index] = binary.charCodeAt(index);
  }

  return {width: mask.width, height: mask.height, bytes, bitLength};
}

function getDecodedMask(key: DoorHitMaskKey): DecodedDoorHitMask {
  const cached = decodedMaskCache.get(key);

  if (cached) {
    return cached;
  }

  const decoded = decodeMask(DOOR_HIT_MASKS[key]);
  decodedMaskCache.set(key, decoded);
  return decoded;
}

function readMaskBit(decoded: DecodedDoorHitMask, index: number): boolean {
  if (index < 0 || index >= decoded.bitLength) {
    return false;
  }

  return ((decoded.bytes[index >> 3] >> (index & 7)) & 1) === 1;
}

/**
 * Returns true when a touch point falls on a non-transparent pixel of the door PNG.
 * Coordinates are relative to the rendered door viewport (0…width, 0…height).
 */
export function isPointOnDoorImage(
  hitMaskKey: DoorHitMaskKey,
  localX: number,
  localY: number,
  viewWidth: number,
  viewHeight: number,
): boolean {
  if (
    viewWidth <= 0 ||
    viewHeight <= 0 ||
    localX < 0 ||
    localY < 0 ||
    localX > viewWidth ||
    localY > viewHeight
  ) {
    return false;
  }

  const decoded = getDecodedMask(hitMaskKey);
  const maskX = Math.min(
    decoded.width - 1,
    Math.floor((localX / viewWidth) * decoded.width),
  );
  const maskY = Math.min(
    decoded.height - 1,
    Math.floor((localY / viewHeight) * decoded.height),
  );
  const index = maskY * decoded.width + maskX;

  return readMaskBit(decoded, index);
}

function isPointOnCompartment(
  canvasX: number,
  canvasY: number,
  canvasWidth: number,
  canvasHeight: number,
  definition: CompartmentDefinition,
  designWidth: number,
  designHeight: number,
): boolean {
  const {left, top, width, height} = scaleDoorBounds(
    definition.bounds,
    canvasWidth,
    canvasHeight,
    designWidth,
    designHeight,
  );

  if (
    canvasX < left ||
    canvasX > left + width ||
    canvasY < top ||
    canvasY > top + height
  ) {
    return false;
  }

  return isPointOnDoorImage(
    definition.hitMaskKey,
    canvasX - left,
    canvasY - top,
    width,
    height,
  );
}

/** Finds the top-priority compartment whose PNG alpha contains the canvas point. */
export function findCompartmentAtPoint(
  canvasX: number,
  canvasY: number,
  canvasWidth: number,
  canvasHeight: number,
  compartments: ResolvedCompartment[],
  priority: readonly number[] = DOOR_TOUCH_PRIORITY_7,
  designWidth = 750,
  designHeight = 1250,
): number | null {
  const byId = new Map(compartments.map(entry => [entry.id, entry]));

  for (const id of priority) {
    const entry = byId.get(id);

    if (!entry) {
      continue;
    }

    if (
      isPointOnCompartment(
        canvasX,
        canvasY,
        canvasWidth,
        canvasHeight,
        entry.definition,
        designWidth,
        designHeight,
      )
    ) {
      return id;
    }
  }

  return null;
}
