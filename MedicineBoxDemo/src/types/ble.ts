/** BLE simulator panel callbacks — mirrors future GATT/command handling. */
export interface BleSimulatorPanelProps {
  /** Compartment ids to render command buttons for (supports up to 7). */
  compartmentIds: number[];
  onOpenAll: () => void;
  onCloseAll: () => void;
  onOpenCompartment: (id: number) => void;
  onCloseCompartment: (id: number) => void;
}

/** Parsed BLE-style compartment command (for future real BLE integration). */
export type BleCompartmentAction = 'open' | 'close';

export interface BleCompartmentCommand {
  compartmentId: number;
  action: BleCompartmentAction;
}
