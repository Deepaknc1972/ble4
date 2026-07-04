import type {MedicineBoxVariant} from '../constants/medicineBoxProfiles';
import {getMedicineBoxProfile} from '../constants/medicineBoxProfiles';
import type {
  Compartment,
  CompartmentDefinition,
  ResolvedCompartment,
} from '../types/compartment';

/** Looks up a compartment definition by id and box variant. */
export function getCompartmentDefinition(
  id: number,
  variant: MedicineBoxVariant = 'seven',
): CompartmentDefinition | undefined {
  return getMedicineBoxProfile(variant).compartmentDefinitions[id];
}

/**
 * Resolves runtime compartment list → renderable definitions.
 * Skips unknown ids (with __DEV__ warning) so partial configs fail gracefully.
 */
export function resolveCompartments(
  compartments: Compartment[],
  variant: MedicineBoxVariant = 'seven',
): ResolvedCompartment[] {
  return compartments.reduce<ResolvedCompartment[]>((resolved, compartment) => {
    const {id} = compartment;
    const definition = getCompartmentDefinition(id, variant);

    if (!definition) {
      if (__DEV__) {
        console.warn(
          `[MedicineBox] No definition for compartment id=${id} (${variant}).`,
        );
      }
      return resolved;
    }

    resolved.push({id, definition});
    return resolved;
  }, []);
}

/** Splits an array into fixed-size chunks — used for BLE simulator button rows. */
export function chunkArray<T>(items: T[], chunkSize: number): T[][] {
  const chunks: T[][] = [];

  for (let index = 0; index < items.length; index += chunkSize) {
    chunks.push(items.slice(index, index + chunkSize));
  }

  return chunks;
}

/** BLE-style labels matching hardware command format (e.g. C1O, C2C). */
export function formatBleCommandLabel(
  compartmentId: number,
  action: 'open' | 'close',
): string {
  return `C${compartmentId}${action === 'open' ? 'O' : 'C'}`;
}
