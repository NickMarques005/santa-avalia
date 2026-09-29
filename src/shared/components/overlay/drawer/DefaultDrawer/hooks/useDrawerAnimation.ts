import { Variants } from "framer-motion";
import { DefaultDrawerProps } from "../types";

export const useDrawerAnimation = () => {
  const drawerVariants = (
    side: DefaultDrawerProps["side"] = "left"
  ): Variants => {
    // opacity acompanha o slide pra evitar o "pop" de ver o painel ainda
    // renderizado no canto da tela um frame antes de sumir do DOM.
    if (side === "bottom") {
      return {
        hidden: { y: "100%", opacity: 0 },
        visible: { y: 0, opacity: 1 },
        exit: { y: "100%", opacity: 0 },
      };
    }
    const xHidden = side === "left" ? "-100%" : "100%";
    return {
      hidden: { x: xHidden, opacity: 0 },
      visible: { x: 0, opacity: 1 },
      exit: { x: xHidden, opacity: 0 },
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
