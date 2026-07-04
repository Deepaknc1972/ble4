import {
  useCallback,
  useImperativeHandle,
  useMemo,
  useRef,
  type ForwardedRef,
} from 'react';

import type {ResolvedCompartment} from '../types/compartment';
import type {DoorRef} from '../types/door';
import type {MedicineBoxRef} from '../types/medicineBox';

/**
 * Registers per-door refs and exposes the imperative MedicineBox API.
 * Used by BLE simulator, automation, and future GATT command handlers.
 */
export function useMedicineBoxImperativeHandle(
  ref: ForwardedRef<MedicineBoxRef>,
  resolvedCompartments: ResolvedCompartment[],
) {
  const doorRefs = useRef<Record<number, DoorRef | null>>({});

  const registerDoorRef = useCallback(
    (id: number, doorRef: DoorRef | null) => {
      doorRefs.current[id] = doorRef;
    },
    [],
  );

  const openCompartment = useCallback((id: number) => {
    doorRefs.current[id]?.open();
  }, []);

  const closeCompartment = useCallback((id: number) => {
    doorRefs.current[id]?.close();
  }, []);

  const toggleCompartmentAtPoint = useCallback((id: number) => {
    doorRefs.current[id]?.toggle();
  }, []);

  const openAll = useCallback(() => {
    resolvedCompartments.forEach(({id}) => {
      doorRefs.current[id]?.open();
    });
  }, [resolvedCompartments]);

  const closeAll = useCallback(() => {
    resolvedCompartments.forEach(({id}) => {
      doorRefs.current[id]?.close();
    });
  }, [resolvedCompartments]);

  const imperativeApi = useMemo<MedicineBoxRef>(
    () => ({
      openCompartment,
      closeCompartment,
      openAll,
      closeAll,
    }),
    [closeAll, closeCompartment, openAll, openCompartment],
  );

  useImperativeHandle(ref, () => imperativeApi, [imperativeApi]);

  return {registerDoorRef, toggleCompartmentAtPoint};
}
