import type {CompartmentDefinition} from '../types/compartment';

import LeftBottomLightBlue from '../assets/doors/LeftBottomLightBlue.png';
import LeftBottom from '../assets/doors/LeftBottom.png';
import LeftTopLightBlue from '../assets/doors/LeftTopLightBlue.png';
import LeftTop from '../assets/doors/LeftTop.png';
import RightBottomLightBlue from '../assets/doors/RightBottomLightBlue.png';
import RightBottom from '../assets/doors/RightBottom.png';
import RightTopLightBlue from '../assets/doors/RightTopLightBlue.png';
import RightTop from '../assets/doors/RightTop.png';

/** Four-compartment registry aligned to Base.svg (800×900 canvas). */
export const COMPARTMENT_DEFINITIONS_4: Record<number, CompartmentDefinition> = {
  1: {
    id: 1,
    doorImage: LeftTop,
    doorImageActive: LeftTopLightBlue,
    bounds: {x: 24, y: 23, width: 381, height: 433},
    hitMaskKey: '4LeftTop',
    hinge: 'right',
    openRotation: 110,
  },
  2: {
    id: 2,
    doorImage: LeftBottom,
    doorImageActive: LeftBottomLightBlue,
    bounds: {x: 19, y: 441, width: 375, height: 448},
    hitMaskKey: '4LeftBottom',
    hinge: 'right',
    openRotation: 110,
  },
  3: {
    id: 3,
    doorImage: RightTop,
    doorImageActive: RightTopLightBlue,
    bounds: {x: 25, y: 23, width: 749, height: 473},
    hitMaskKey: '4RightTop',
    hinge: 'left',
    openRotation: -110,
  },
  4: {
    id: 4,
    doorImage: RightBottom,
    doorImageActive: RightBottomLightBlue,
    bounds: {x: 326, y: 23, width: 448, height: 866},
    hitMaskKey: '4RightBottom',
    hinge: 'left',
    openRotation: -110,
  },
};

export const DEFAULT_COMPARTMENTS_4 = [{id: 1}, {id: 2}, {id: 3}, {id: 4}] as const;

export const DEFAULT_COMPARTMENT_IDS_4 = DEFAULT_COMPARTMENTS_4.map(
  compartment => compartment.id,
);
