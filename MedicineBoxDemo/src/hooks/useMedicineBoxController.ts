import {useCallback, useRef} from 'react';

import type {MedicineBoxRef} from '../types/medicineBox';

/** HomeScreen-level hook: medicine-box ref and imperative door controls. */
export function useMedicineBoxController() {
  const medicineBoxRef = useRef<MedicineBoxRef>(null);

  const openCompartment = useCallback(
    (id: number) => medicineBoxRef.current?.openCompartment(id),
    [],
  );

  const closeCompartment = useCallback(
    (id: number) => medicineBoxRef.current?.closeCompartment(id),
    [],
  );

  const openAll = useCallback(() => medicineBoxRef.current?.openAll(), []);

  const closeAll = useCallback(() => medicineBoxRef.current?.closeAll(), []);

  return {
    medicineBoxRef,
    openCompartment,
    closeCompartment,
    openAll,
    closeAll,
  };
}
