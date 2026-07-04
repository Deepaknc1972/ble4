import type {DoorBounds, ScaledDoorBounds} from '../types/compartment';

/**
 * Maps design-space door bounds to the rendered canvas size.
 * Keeps all compartments aligned when the box is responsively scaled.
 */
export function scaleDoorBounds(
  bounds: DoorBounds,
  canvasWidth: number,
  canvasHeight: number,
  designWidth: number,
  designHeight: number,
): ScaledDoorBounds {
  const scaleX = canvasWidth / designWidth;
  const scaleY = canvasHeight / designHeight;

  return {
    left: bounds.x * scaleX,
    top: bounds.y * scaleY,
    width: bounds.width * scaleX,
    height: bounds.height * scaleY,
  };
}

/** Corner radius for shadow plate derived from door size. */
export function getDoorCornerRadius(width: number, height: number): number {
  return Math.min(width, height) * 0.04;
}
