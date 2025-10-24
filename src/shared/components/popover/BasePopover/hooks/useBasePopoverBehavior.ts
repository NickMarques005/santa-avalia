import { useEffect } from "react";
import { Placement } from "@floating-ui/react";
import { useClickOutsidePopover } from "./useClickOutsidePopover";
import { useFloatingPosition } from "@/shared/hooks/ui/useFloatingPosition";
import { usePopoverDimensions } from "@/shared/hooks/ui/popover/usePopoverDimensions";

export interface UseBasePopoverBehaviorOptions {
  isOpen: boolean;
  onClose?: () => void;
  triggerRef?: React.RefObject<HTMLElement | null>;
  placement?: Placement;
  autoPosition?: boolean;
  maxWidth?: number | string;
}

export const useBasePopoverBehavior = ({
  isOpen,
  onClose,
  triggerRef,
  placement = "bottom-end",
  autoPosition = true,
  maxWidth,
}: UseBasePopoverBehaviorOptions) => {
  const {
    x,
    y,
    strategy,
    placement: resolvedPlacement,
    update,
    setFloatingRef,
    floatingRef,
    referenceRef,
  } = useFloatingPosition({
    triggerRef,
    placement,
    autoPosition,
  });

  const { maxHeight, maxWidth: calculatedMaxWidth, contentWidth } = usePopoverDimensions({
    x,
    y,
    placement: resolvedPlacement ?? placement,
    maxWidth,
    floatingRef,
  });

  useEffect(() => {
    if (isOpen && update) {
      requestAnimationFrame(() => update());
    }
  }, [isOpen, update]);

  useClickOutsidePopover({
    isOpen,
    onClose,
    floatingRef,
    triggerRef,
  });

  const floatingStyle: React.CSSProperties = {
    position: strategy,
    left: x ?? 0,
    top: y ?? 0,
    ...(typeof maxHeight === "number" && { maxHeight: `${maxHeight}px` }),
    ...(typeof calculatedMaxWidth === "number" && { maxWidth: `${calculatedMaxWidth}px` }),
  };

  return {
    setFloatingRef,
    floatingStyle,
    resolvedPlacement,
    update,
    floatingRef,
    referenceRef,
    dimensions: { maxHeight, maxWidth: calculatedMaxWidth, contentWidth },
  } as const;
};