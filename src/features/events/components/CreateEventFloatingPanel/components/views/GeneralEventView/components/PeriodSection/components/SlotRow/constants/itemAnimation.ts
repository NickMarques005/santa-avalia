import { type Variants } from "framer-motion";

export const itemAnimationVariants: Variants = {
  initial: { opacity: 0, scale: 0.96, y: 6 },
  animate: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: "spring", stiffness: 360, damping: 28 },
  },
  exit: { opacity: 0, scale: 0.96, y: 6, transition: { duration: 0.18 } },
};