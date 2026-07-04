import type {ImageSourcePropType} from 'react-native';

import type {CompartmentDefinition} from '../types/compartment';

/** Picks the door PNG based on open state only. */
export function resolveDoorImageSource(
  definition: CompartmentDefinition,
  isOpen: boolean,
): ImageSourcePropType {
  return isOpen ? definition.doorImageActive : definition.doorImage;
}
