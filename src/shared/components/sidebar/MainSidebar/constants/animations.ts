import { Variants } from "framer-motion";

export const backdropVariants: Variants = {
  hidden: { opacity: 0, transition: { duration: 0.18 } },
  visible: { opacity: 1, transition: { duration: 0.22 } },
  exit: { opacity: 0, transition: { duration: 0.16 } },
};

export const sidebarVariants: Variants = {
  hidden: { x: "-100%", opacity: 0, transition: { duration: 0.22, ease: "easeOut" } },
  visible: { x: "0%", opacity: 1, transition: { duration: 0.28, ease: "easeOut" } },
  exit: { x: "-100%", opacity: 0, transition: { duration: 0.22, ease: "easeIn" } },
};
