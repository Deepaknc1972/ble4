import type {CompartmentDefinition} from './compartment';

/** Imperative API exposed by each door layer. */
export interface DoorRef {
  open: () => void;
  close: () => void;
  toggle: () => void;
}

export interface DoorProps {
  definition: CompartmentDefinition;
  canvasWidth: number;
  canvasHeight: number;
  designWidth: number;
  designHeight: number;
  onPress: () => void;
  onOpenChange?: (open: boolean) => void;
}
