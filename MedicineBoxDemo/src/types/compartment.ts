import type {ImageSourcePropType} from 'react-native';

import type {DoorHitMaskKey} from '../constants/doorHitMasks';

/** Supported hinge positions for a compartment door. */
export type HingeSide = 'left' | 'right';

/** Compartment identifier. Numeric so the registry can scale beyond four doors. */
export type CompartmentId = number;

/** Bounding box of a door within the design canvas (800×900 coordinate space). */
export interface DoorBounds {
  x: number;
  y: number;
  width: number;
  height: number;
}

/** Door bounds scaled to the rendered medicine-box size on screen. */
export interface ScaledDoorBounds {
  left: number;
  top: number;
  width: number;
  height: number;
}

/** Static definition for a single compartment (assets + animation metadata). */
export interface CompartmentDefinition {
  id: CompartmentId;
  doorImage: ImageSourcePropType;
  /** Black tint shown while the compartment is open / selected. */
  doorImageActive: ImageSourcePropType;
  /** Viewport for the door image layer. */
  bounds: DoorBounds;
  /** Alpha mask derived from the door PNG for shaped touch targets. */
  hitMaskKey: DoorHitMaskKey;
  hinge: HingeSide;
  openRotation: number;
}

/** Runtime compartment instance supplied by the parent screen. */
export interface Compartment {
  id: CompartmentId;
}

/** Compartment definition paired with its runtime id after registry lookup. */
export interface ResolvedCompartment {
  id: CompartmentId;
  definition: CompartmentDefinition;
}
