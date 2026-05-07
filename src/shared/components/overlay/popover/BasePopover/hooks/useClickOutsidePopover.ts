import { useEffect } from "react";

export const useClickOutsidePopover = ({
  isOpen,
  onClose,
  floatingRef,
  triggerRef,
}: {
  isOpen: boolean;
  onClose?: () => void;
  floatingRef: React.RefObject<HTMLElement | null>;
  triggerRef?: React.RefObject<HTMLElement | null>;
}) => {
  useEffect(() => {
    if (!isOpen) return;

    const handleClick = (event: MouseEvent) => {
      const target = event.target as Node;

      if (
        floatingRef.current &&
        !floatingRef.current.contains(target) &&
        triggerRef?.current &&
        !triggerRef.current.contains(target)
      ) {
        onClose?.();
      }
    };

    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [isOpen, onClose, floatingRef, triggerRef]);
}