import {useMemo} from 'react';

import type {MedicineBoxVariant} from '../constants/medicineBoxProfiles';
import type {Compartment, ResolvedCompartment} from '../types/compartment';
import {resolveCompartments} from '../utils/compartmentRegistry';

/** Memoized registry lookup — avoids re-resolving on unrelated parent re-renders. */
export function useResolvedCompartments(
  compartments: Compartment[],
  variant: MedicineBoxVariant = 'seven',
): ResolvedCompartment[] {
  return useMemo(
    () => resolveCompartments(compartments, variant),
    [compartments, variant],
  );
}
