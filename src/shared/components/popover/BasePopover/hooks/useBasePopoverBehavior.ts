import { useEffect, useLayoutEffect, useState } from "react";
import {
  useFloating,
  offset,
  flip,
  shift,
  autoUpdate,
  Placement,
} from "@floating-ui/react";
import { useClickOutsidePopover } from "./useClickOutsidePopover";

export interface UseFloatingPopoverOptions {
  isOpen: boolean;
  onClose?: () => void;
  triggerRef?: React.RefObject<HTMLElement | null>;
  placement?: Placement;
  autoPosition?: boolean;
}

export const useBasePopoverBehavior = ({
  isOpen,
  onClose,
  triggerRef,
  placement = "bottom-end",
  autoPosition = true,
}: UseFloatingPopoverOptions) => {
  const {
    x,
    y,
    strategy,
    refs,
    update,
    placement: resolvedPlacement,
  } = useFloating({
    placement,
    middleware: [offset(12), flip(), shift({ padding: 12 })],
    whileElementsMounted: autoPosition ? autoUpdate : undefined,
  });

  useLayoutEffect(() => {
    const el = triggerRef?.current ?? null;
    console.log("[useBasePopoverBehavior] setReference:", el);
    refs.setReference(el);

    if (el && update) {
      requestAnimationFrame(() => {
        console.log(
          "[useBasePopoverBehavior] calling update() after setReference"
        );
        try {
          update();
        } catch (err) {
          console.error(err);
        }
      });
    }
  }, [triggerRef?.current, refs, update]);

  useEffect(() => {
    if (isOpen && update) update();
  }, [isOpen, update]);

  useClickOutsidePopover({
    isOpen,
    onClose,
    floatingRef: refs.floating,
    triggerRef,
  });

  const [maxHeightPx, setMaxHeightPx] = useState<number | undefined>(undefined);
  const [maxWidthPx, setMaxWidthPx] = useState<number | undefined>(undefined);

  useLayoutEffect(() => {
    if (typeof window === "undefined") return;

    const compute = () => {
      const padding = 12;
      const vpHeight = window.innerHeight;
      const vpWidth = window.innerWidth;

      const top = typeof y === "number" ? y : 0;
      const left = typeof x === "number" ? x : 0;
      const rp = String(resolvedPlacement ?? placement);

      // Calcular maxHeight disponível
      let availableHeight = vpHeight - top - padding;
      if (rp.startsWith("top")) {
        availableHeight = top - padding;
      } else if (rp.startsWith("left") || rp.startsWith("right")) {
        availableHeight = vpHeight - padding * 2;
      }

      if (isFinite(availableHeight) && availableHeight > 0) {
        const fallbackMaxHeight = vpHeight - 24;
        const finalHeight = Math.min(
          Math.max(0, Math.floor(availableHeight)),
          fallbackMaxHeight
        );
        setMaxHeightPx(finalHeight);
      } else {
        setMaxHeightPx(undefined);
      }

      // Calcular maxWidth disponível
      let availableWidth = vpWidth - left - padding;
      if (rp.startsWith("left")) {
        availableWidth = left - padding;
      } else if (rp.startsWith("top") || rp.startsWith("bottom")) {
        // Para top/bottom, considerar espaço a partir da posição x
        availableWidth = vpWidth - left - padding;
      }

      if (isFinite(availableWidth) && availableWidth > 0) {
        const fallbackMaxWidth = vpWidth - 24;
        const finalWidth = Math.min(
          Math.max(0, Math.floor(availableWidth)),
          fallbackMaxWidth
        );
        setMaxWidthPx(finalWidth);
      } else {
        setMaxWidthPx(undefined);
      }
    };

    compute();

    const onResize = () => compute();
    window.addEventListener("resize", onResize);
    window.addEventListener("orientationchange", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("orientationchange", onResize);
    };
  }, [x, y, resolvedPlacement, placement]);

  const floatingStyle: React.CSSProperties = {
    position: strategy,
    left: x ?? 0,
    top: y ?? 0,
    ...(typeof maxHeightPx === "number"
      ? { maxHeight: `${maxHeightPx}px` }
      : {}),
    ...(typeof maxWidthPx === "number"
      ? { maxWidth: `${maxWidthPx}px` }
      : {}),
  };

  return {
    setFloatingRef: refs.setFloating,
    floatingStyle,
    resolvedPlacement,
    update,
    floatingRef: refs.floating,
    referenceRef: refs.reference,
  } as const;
};