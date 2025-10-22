import { Variants } from "framer-motion";
import { DefaultDrawerProps } from "../types";

export const useDrawerAnimation = () => {
  const drawerVariants = (
    side: DefaultDrawerProps["side"] = "left"
  ): Variants => {
    if (side === "bottom") {
      return {
        hidden: { y: "100%" },
        visible: { y: 0 },
        exit: { y: "100%" },
      };
    }
    const xHidden = side === "left" ? "-100%" : "100%";
    return {
      hidden: { x: xHidden },
      visible: { x: 0 },
      exit: { x: xHidden },
    };
  };

  const trapFocus = (container: HTMLElement | null) => {
    if (!container) return;
    const focusable = container.querySelector<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    focusable?.focus();
  };

  return {
    trapFocus,
    drawerVariants,
  };
};
