import type {FC} from 'react';
import type {SvgProps} from 'react-native-svg';

import BaseSvg from '../assets/Base.svg';
import Base7Svg from '../assets/Base7.svg';
import {
  COMPARTMENT_DEFINITIONS,
  DEFAULT_COMPARTMENTS,
  DEFAULT_COMPARTMENT_IDS,
} from './compartments';
import {
  COMPARTMENT_DEFINITIONS_4,
  DEFAULT_COMPARTMENTS_4,
  DEFAULT_COMPARTMENT_IDS_4,
} from './compartments4';
import type {CompartmentDefinition} from '../types/compartment';

export type MedicineBoxVariant = 'seven' | 'four';

export interface MedicineBoxProfile {
  variant: MedicineBoxVariant;
  label: string;
  designWidth: number;
  designHeight: number;
  aspectRatio: number;
  BaseSvg: FC<SvgProps>;
  compartmentDefinitions: Record<number, CompartmentDefinition>;
  defaultCompartments: ReadonlyArray<{id: number}>;
  defaultCompartmentIds: readonly number[];
  touchPriority: readonly number[];
}

export const MEDICINE_BOX_PROFILES: Record<MedicineBoxVariant, MedicineBoxProfile> = {
  seven: {
    variant: 'seven',
    label: '7-Compartment',
    designWidth: 750,
    designHeight: 1250,
    aspectRatio: 750 / 1250,
    BaseSvg: Base7Svg,
    compartmentDefinitions: COMPARTMENT_DEFINITIONS,
    defaultCompartments: DEFAULT_COMPARTMENTS,
    defaultCompartmentIds: DEFAULT_COMPARTMENT_IDS,
    touchPriority: [1, 2, 3, 4, 5, 6, 7],
  },
  four: {
    variant: 'four',
    label: '4-Compartment',
    designWidth: 800,
    designHeight: 900,
    aspectRatio: 800 / 900,
    BaseSvg: BaseSvg,
    compartmentDefinitions: COMPARTMENT_DEFINITIONS_4,
    defaultCompartments: DEFAULT_COMPARTMENTS_4,
    defaultCompartmentIds: DEFAULT_COMPARTMENT_IDS_4,
    touchPriority: [1, 2, 3, 4],
  },
};

export function getMedicineBoxProfile(
  variant: MedicineBoxVariant,
): MedicineBoxProfile {
  return MEDICINE_BOX_PROFILES[variant];
}
