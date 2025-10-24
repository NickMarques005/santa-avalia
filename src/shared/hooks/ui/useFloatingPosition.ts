import { useLayoutEffect } from "react";
import {
  useFloating,
  offset,
  shift,
  autoUpdate,
  Placement,
  limitShift,
} from "@floating-ui/react";

export interface UseFloatingPositionOptions {
  triggerRef?: React.RefObject<HTMLElement | null>;
  placement?: Placement;
  autoPosition?: boolean;
  offsetDistance?: number;
}

export const useFloatingPosition = ({
  triggerRef,
  placement = "bottom-end",
  autoPosition = true,
  offsetDistance = 12,
}: UseFloatingPositionOptions) => {
  const floating = useFloating({
    placement,
    strategy: "fixed",
    middleware: [
      offset(offsetDistance),
      shift({
        padding: 12,
        limiter: limitShift(),
      }),
    ],
    whileElementsMounted: autoPosition ? autoUpdate : undefined,
  });

  const { refs, update } = floating;

  useLayoutEffect(() => {
    const el = triggerRef?.current ?? null;
    refs.setReference(el);

    if (el && update) {
      requestAnimationFrame(() => {
        try {
          update();
        } catch (err) {
          console.error("[useFloatingPosition] Update error:", err);
        }
      });
    }
  }, [triggerRef?.current, refs, update]);

  return {
    ...floating,
    setFloatingRef: refs.setFloating,
    floatingRef: refs.floating,
    referenceRef: refs.reference,
  };
}