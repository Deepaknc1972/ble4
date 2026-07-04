/** Original Figma/export canvas size — all compartment bounds are relative to this. */
export const DESIGN_WIDTH = 750;
export const DESIGN_HEIGHT = 1250;

export const BOX_ASPECT_RATIO = DESIGN_WIDTH / DESIGN_HEIGHT;

/** Uniform padding around the medicine box on HomeScreen. */
export const SCREEN_PADDING = 10;

/** Default sizing ratios when MedicineBox fills available screen space. */
export const DEFAULT_WIDTH_RATIO = 1;
export const DEFAULT_HEIGHT_RATIO = 1;

/** Reserved vertical space for the BLE simulator panel on HomeScreen. */
export const BLE_SIMULATOR_PANEL_HEIGHT = 168;
/** @deprecated Use {@link SCREEN_PADDING} — kept for backwards compatibility. */
export const HOME_SCREEN_VERTICAL_PADDING = SCREEN_PADDING * 2;
/** Maximum compartments the registry and simulator are designed to support. */
export const MAX_SUPPORTED_COMPARTMENTS = 7;

/** How many compartment pairs (O/C) per row in the BLE simulator grid. */
export const BLE_COMPARTMENTS_PER_ROW = 2;
