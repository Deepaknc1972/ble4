import {useCallback, useRef, useState} from 'react';

export interface UseDoorStateParams {
  onToggle?: () => void;
  onOpenChange?: (open: boolean) => void;
}

/** Tracks open/closed state for a compartment door (no animation). */
export function useDoorState({onToggle, onOpenChange}: UseDoorStateParams) {
  const isOpen = useRef(false);
  const [isOpenState, setIsOpenState] = useState(false);

  const setOpen = useCallback(
    (open: boolean) => {
      if (isOpen.current === open) {
        return;
      }

      isOpen.current = open;
      setIsOpenState(open);
      onOpenChange?.(open);
    },
    [onOpenChange],
  );

  const open = useCallback(() => setOpen(true), [setOpen]);
  const close = useCallback(() => setOpen(false), [setOpen]);

  const handlePress = useCallback(() => {
    setOpen(!isOpen.current);
    onToggle?.();
  }, [onToggle, setOpen]);

  return {handlePress, open, close, isOpen: isOpenState};
}
