import { useCallback, useRef, useState } from "react";

export const useSelectDropdown = () => {
  const containerRef = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);

  const toggleOpen = () => setOpen((prev) => !prev);
  const close = useCallback(() => setOpen(false), []);

  return {
    open,
    toggleOpen,
    close,
    containerRef,
  };
};