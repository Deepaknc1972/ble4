import type {CompartmentDefinition} from '../types/compartment';

import LeftBottomLightBlue from '../assets/doors7/7LeftBottomLightBlue.png';
import LeftBottom from '../assets/doors7/7LeftBottom.png';
import LeftMiddleLightBlue from '../assets/doors7/7LeftMiddleLightBlue.png';
import LeftMiddle from '../assets/doors7/7LeftMiddle.png';
import LeftTopLightBlue from '../assets/doors7/7LeftTopLightBlue.png';
import LeftTop from '../assets/doors7/7LeftTop.png';
import RightBottomLightBlue from '../assets/doors7/7RightBottomLightBlue.png';
import RightBottom from '../assets/doors7/7RightBottom.png';
import RightMiddle1LightBlue from '../assets/doors7/7RightMiddle1LightBlue.png';
import RightMiddle1 from '../assets/doors7/7RightMiddle1.png';
import RightMiddle2LightBlue from '../assets/doors7/7RightMiddle2LightBlue.png';
import RightMiddle2 from '../assets/doors7/7RightMiddle2.png';
import RightTopLightBlue from '../assets/doors7/7RightTopLightBlue.png';
import RightTop from '../assets/doors7/7RightTop.png';

/**
 * Seven-compartment registry aligned to Base7.svg (750×1250 canvas).
 * Bounds match each door SVG's PNG placement on the shared Base7 canvas
 * (regenerate via scripts/generateCompartmentBounds.py).
 */
export const COMPARTMENT_DEFINITIONS: Record<number, CompartmentDefinition> = {
  1: {
    id: 1,
    doorImage: LeftTop,
    doorImageActive: LeftTopLightBlue,
    bounds: {x: 24, y: 14, width: 341, height: 304},
    hitMaskKey: '7LeftTop',
    hinge: 'right',
    openRotation: 110,
  },
  2: {
    id: 2,
    doorImage: LeftMiddle,
    doorImageActive: LeftMiddleLightBlue,
    bounds: {x: 24, y: 321, width: 341, height: 611},
    hitMaskKey: '7LeftMiddle',
    hinge: 'right',
    openRotation: 110,
  },
  3: {
    id: 3,
    doorImage: LeftBottom,
    doorImageActive: LeftBottomLightBlue,
    bounds: {x: 28, y: 938, width: 337, height: 309},
    hitMaskKey: '7LeftBottom',
    hinge: 'right',
    openRotation: 110,
  },
  4: {
    id: 4,
    doorImage: RightTop,
    doorImageActive: RightTopLightBlue,
    bounds: {x: 376, y: 13, width: 341, height: 304},
    hitMaskKey: '7RightTop',
    hinge: 'left',
    openRotation: -110,
  },
  5: {
    id: 5,
    doorImage: RightMiddle1,
    doorImageActive: RightMiddle1LightBlue,
    bounds: {x: 376, y: 322, width: 342, height: 290},
    hitMaskKey: '7RightMiddle1',
    hinge: 'left',
    openRotation: -110,
  },
  6: {
    id: 6,
    doorImage: RightMiddle2,
    doorImageActive: RightMiddle2LightBlue,
    bounds: {x: 376, y: 616, width: 342, height: 315},
    hitMaskKey: '7RightMiddle2',
    hinge: 'left',
    openRotation: -110,
  },
  7: {
    id: 7,
    doorImage: RightBottom,
    doorImageActive: RightBottomLightBlue,
    bounds: {x: 376, y: 938, width: 341, height: 309},
    hitMaskKey: '7RightBottom',
    hinge: 'left',
    openRotation: -110,
  },
};

/** Default demo configuration — all seven compartments. */
export const DEFAULT_COMPARTMENTS = [
  {id: 1},
  {id: 2},
  {id: 3},
  {id: 4},
  {id: 5},
  {id: 6},
  {id: 7},
] as const;

/** Ids extracted from DEFAULT_COMPARTMENTS for BLE simulator button generation. */
export const DEFAULT_COMPARTMENT_IDS = DEFAULT_COMPARTMENTS.map(
  compartment => compartment.id,
);
