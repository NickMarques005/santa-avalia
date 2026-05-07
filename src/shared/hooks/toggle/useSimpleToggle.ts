import { useState, useCallback } from "react";

export interface UseSimpleToggleReturn {
  isOpen: boolean;
  toggle: () => void;
  open: () => void;
  close: () => void;
  setIsOpen: (value: boolean) => void;
}

/**
 * Hook simples para gerenciar estado de toggle/collapse
 */
export const useSimpleToggle = (
  initialState: boolean = false
): UseSimpleToggleReturn => {
  const [isOpen, setIsOpen] = useState(initialState);

  const toggle = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  const open = useCallback(() => {
    setIsOpen(true);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
  }, []);

  return {
    isOpen,
    toggle,
    open,
    close,
    setIsOpen,
  };
};