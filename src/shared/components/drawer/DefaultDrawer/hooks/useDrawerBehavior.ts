import { useEffect, useRef } from "react";

interface UseDrawerBehaviorArgs {
  onClose: () => void;
  open: boolean;
  trapFocus: (el: HTMLElement | null) => void;
}

export const useDrawerBehavior = ({ onClose, open, trapFocus }: UseDrawerBehaviorArgs) => {

  const containerRef = useRef<HTMLDivElement | null>(null);
  // ESC to close
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  // focus trap minimal + lock scroll with scrollbar compensation
  useEffect(() => {
    if (!open) return;
    trapFocus(containerRef.current);

    const prevOverflow = document.body.style.overflow;
    const prevPad = document.body.style.paddingRight || "";
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPad;
    };
  }, [open]);

  return { containerRef };
};
