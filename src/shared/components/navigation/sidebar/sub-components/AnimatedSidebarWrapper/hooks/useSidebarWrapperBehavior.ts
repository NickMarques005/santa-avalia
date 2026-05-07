// useSidebarWrapperBehavior.ts
import { useEffect, useRef, RefObject, useCallback } from "react";

interface UseSidebarWrapperBehaviorArgs {
  isOpen: boolean;
  onClose: () => void;
  closeOnEscape?: boolean;
  closeOnOverlayClick?: boolean;
  lockScroll?: boolean;
  restoreFocus?: boolean;
}

export const useSidebarWrapperBehavior = ({
  isOpen,
  onClose,
  closeOnEscape = true,
  closeOnOverlayClick = true,
  lockScroll = true,
  restoreFocus = true,
}: UseSidebarWrapperBehaviorArgs) => {
  const containerRef = useRef<HTMLElement | null>(null);
  const previousActiveRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!closeOnEscape || !isOpen) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose, closeOnEscape]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    if (restoreFocus && typeof document !== "undefined") {
      previousActiveRef.current = document.activeElement as HTMLElement | null;
    }

    const focusFirst = () => {
      try {
        const el = containerRef.current;
        if (!el) return;
        const selector =
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';
        const first = el.querySelector<HTMLElement>(selector);
        first?.focus();
      } catch (err) {
        console.warn(err);
      }
    };

    if (typeof document !== "undefined") {
      if (lockScroll) {
        document.body.style.overflow = "hidden";
      }
      setTimeout(focusFirst, 50);
    }

    return () => {
      if (typeof document !== "undefined") {
        if (lockScroll) {
          document.body.style.overflow = "";
        }
        if (restoreFocus && previousActiveRef.current) {
          try {
            previousActiveRef.current.focus();
          } catch {
            // ignore
          }
          previousActiveRef.current = null;
        }
      }
    };
  }, [isOpen, lockScroll, restoreFocus]);

  const handleOverlayClick = useCallback(() => {
    if (closeOnOverlayClick) onClose();
  }, [closeOnOverlayClick, onClose]);

  return {
    containerRef: containerRef as RefObject<HTMLElement>,
    handleOverlayClick,
  };
};