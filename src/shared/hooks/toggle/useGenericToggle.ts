import { useState, useCallback, RefObject } from "react";
import { useRefStore } from "../ui/store/useRefStore";


export interface GenericToggleReturn {
  isOpen: boolean;
  toggle: () => void;
  open: () => void;
  close: () => void;
  triggerRef: RefObject<HTMLElement>;
  ref: (element: HTMLElement | null) => void;
}

export function useGenericToggle(
  initialState = false,
  refKey = "default"
): GenericToggleReturn {
  const [open, setOpen] = useState(initialState);
  const refStore = useRefStore();

  const toggle = useCallback(() => {
    setOpen((prev) => !prev);
  }, []);

  const openPanel = useCallback(() => {
    setOpen(true);
  }, []);

  const closePanel = useCallback(() => {
    setOpen(false);
  }, []);

  return {
    isOpen: open,
    toggle,
    open: openPanel,
    close: closePanel,
    triggerRef: refStore.getTriggerRef(refKey),
    ref: refStore.getRefCallback(refKey),
  };
}