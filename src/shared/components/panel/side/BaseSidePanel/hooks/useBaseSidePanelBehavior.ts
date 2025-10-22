import { useEffect, useRef, useState } from "react";

interface UseBaseSidePanelBehaviorProps {
  isOpen: boolean;
  onClose?: () => void;
  triggerRef?: React.RefObject<HTMLElement | null>;
  animationExitDuration?: number;
  closeOnOutsideClick?: boolean;
}

export function useBaseSidePanelBehavior({
  isOpen,
  onClose,
  triggerRef,
  animationExitDuration = 300,
  closeOnOutsideClick = true,
}: UseBaseSidePanelBehaviorProps) {
  const [show, setShow] = useState(false);
  const sidePanelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let timeout: NodeJS.Timeout;

    if (isOpen) {
      setShow(true);
    } else {
      timeout = setTimeout(() => setShow(false), animationExitDuration);
    }

    return () => clearTimeout(timeout);
  }, [isOpen, animationExitDuration]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (!closeOnOutsideClick) return;
      const target = event.target as Node;

      const clickedOutsidePanel = !sidePanelRef.current?.contains(target);
      const clickedOutsideTrigger =
        !triggerRef?.current || !triggerRef.current.contains(target);

      if (clickedOutsidePanel && clickedOutsideTrigger) {
        onClose?.();
      }
    }

    if (show) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [show, onClose, triggerRef, closeOnOutsideClick]);

  return { show, sidePanelRef };
}