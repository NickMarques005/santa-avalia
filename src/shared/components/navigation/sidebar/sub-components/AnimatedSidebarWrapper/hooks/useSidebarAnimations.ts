import { Variants } from "framer-motion";
import { SidebarAnimationType, SidebarPosition } from "../types";

interface UseSidebarAnimationsArgs {
  animationType: SidebarAnimationType;
  position: SidebarPosition;
  slideDistance?: number;
}

export const useSidebarAnimations = ({
  animationType,
  position,
  //slideDistance = 320,
}: UseSidebarAnimationsArgs) => {
  const backdropVariants: Variants = {
    hidden: { opacity: 0, transition: { duration: 0.18 } },
    visible: { opacity: 1, transition: { duration: 0.22 } },
    exit: { opacity: 0, transition: { duration: 0.16 } },
  };

  const getSidebarVariants = (): Variants => {
    //const dist = typeof slideDistance === "number" ? slideDistance : 320;

    switch (animationType) {
      case "slide-fade-left":
        return {
          hidden: {
            x: "-100%",
            opacity: 0,
            transition: { duration: 0.22, ease: "easeOut" },
          },
          visible: {
            x: "0%",
            opacity: 1,
            transition: { duration: 0.28, ease: "easeOut" },
          },
          exit: {
            x: "-100%",
            opacity: 0,
            transition: { duration: 0.22, ease: "easeIn" },
          },
        };

      case "slide-fade-right":
        return {
          hidden: {
            x: "100%",
            opacity: 0,
            transition: { duration: 0.22, ease: "easeOut" },
          },
          visible: {
            x: "0%",
            opacity: 1,
            transition: { duration: 0.28, ease: "easeOut" },
          },
          exit: {
            x: "100%",
            opacity: 0,
            transition: { duration: 0.22, ease: "easeIn" },
          },
        };

      case "slide-fade-bottom":
        return {
          hidden: {
            y: "100%",
            opacity: 0,
            transition: { duration: 0.22, ease: "easeOut" },
          },
          visible: {
            y: "0%",
            opacity: 1,
            transition: { duration: 0.28, ease: "easeOut" },
          },
          exit: {
            y: "100%",
            opacity: 0,
            transition: { duration: 0.22, ease: "easeIn" },
          },
        };

      case "fade":
        return {
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { duration: 0.24, ease: "easeOut" },
          },
          exit: { opacity: 0, transition: { duration: 0.18, ease: "easeIn" } },
        };

      case "scale-fade":
        return {
          hidden: { scale: 0.95, opacity: 0 },
          visible: {
            scale: 1,
            opacity: 1,
            transition: { duration: 0.26, ease: [0.22, 1, 0.36, 1] },
          },
          exit: {
            scale: 0.95,
            opacity: 0,
            transition: { duration: 0.18, ease: "easeIn" },
          },
        };

      default:
        // Default para slide-fade baseado na posição
        if (position === "right") {
          return {
            hidden: {
              x: "100%",
              opacity: 0,
              transition: { duration: 0.22, ease: "easeOut" },
            },
            visible: {
              x: "0%",
              opacity: 1,
              transition: { duration: 0.28, ease: "easeOut" },
            },
            exit: {
              x: "100%",
              opacity: 0,
              transition: { duration: 0.22, ease: "easeIn" },
            },
          };
        }
        return {
          hidden: {
            x: "-100%",
            opacity: 0,
            transition: { duration: 0.22, ease: "easeOut" },
          },
          visible: {
            x: "0%",
            opacity: 1,
            transition: { duration: 0.28, ease: "easeOut" },
          },
          exit: {
            x: "-100%",
            opacity: 0,
            transition: { duration: 0.22, ease: "easeIn" },
          },
        };
    }
  };

  const sidebarVariants = getSidebarVariants();

  return {
    backdropVariants,
    sidebarVariants,
  };
};
