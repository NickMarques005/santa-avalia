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
  maxHeight?: number | string;
}

export const useBasePopoverBehavior = ({
  isOpen,
  onClose,
  triggerRef,
  placement = "bottom-end",
  autoPosition = true,
  maxWidth,
  maxHeight: maxHeightProp,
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

  const { maxHeight: calculatedMaxHeight, maxWidth: calculatedMaxWidth, contentWidth } = usePopoverDimensions({
    x,
    y,
    placement: resolvedPlacement ?? placement,
    maxWidth,
    floatingRef,
  });

  // Resolve o maxHeight final: se ambos existem, usa o menor
  const resolvedMaxHeight = (() => {
    if (calculatedMaxHeight && maxHeightProp !== undefined) {
      const propPx = typeof maxHeightProp === "number" ? maxHeightProp : parseFloat(maxHeightProp);
      return Math.min(calculatedMaxHeight, propPx);
    }
    if (maxHeightProp !== undefined) {
      return typeof maxHeightProp === "number" ? maxHeightProp : parseFloat(maxHeightProp);
    }
    return calculatedMaxHeight;
  })();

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
    ...(typeof resolvedMaxHeight === "number" && { maxHeight: `${resolvedMaxHeight}px` }),
    ...(typeof calculatedMaxWidth === "number" && { maxWidth: `${calculatedMaxWidth}px` }),
  };

  return {
    setFloatingRef,
    floatingStyle,
    resolvedPlacement,
    update,
    floatingRef,
    referenceRef,
    dimensions: { maxHeight: resolvedMaxHeight, maxWidth: calculatedMaxWidth, contentWidth },
  } as const;
};