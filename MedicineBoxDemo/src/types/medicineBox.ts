import type {Compartment} from './compartment';
import type {MedicineBoxVariant} from '../constants/medicineBoxProfiles';

/** Imperative controller for programmatic open/close (BLE, automation, tests). */
export interface MedicineBoxRef {
  openCompartment: (id: number) => void;
  closeCompartment: (id: number) => void;
  openAll: () => void;
  closeAll: () => void;
}

export interface MedicineBoxProps {
  /** Box layout variant — seven-compartment (Device 1) or four-compartment (Device 2). */
  variant?: MedicineBoxVariant;
  /** Compartments to render. Unknown ids are ignored with a dev warning. */
  compartments: Compartment[];
  /** Called when a compartment door is tapped. */
  onCompartmentPress?: (id: number) => void;
  maxWidth?: number;
  maxHeight?: number;
}
