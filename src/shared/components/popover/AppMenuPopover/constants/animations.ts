import { Variants } from "framer-motion";

export const popoverVariants: Variants = {
  hidden: { opacity: 0, scale: 0.98, transition: { duration: 0.14 } },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.16, when: "beforeChildren", staggerChildren: 0.02 },
  },
  exit: { opacity: 0, scale: 0.98, transition: { duration: 0.12 } },
};

export const sectionVariants: Variants = {
  hidden: { opacity: 0, y: 6 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.18 } },
};

export const itemVariants: Variants = {
  hidden: { opacity: 0, x: 8 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.18 } },
};