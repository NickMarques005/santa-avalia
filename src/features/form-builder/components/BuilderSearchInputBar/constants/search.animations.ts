import { Variants } from "framer-motion";

export const BUILDER_SEARCH_RESULTS_LIST_ANIMATION: Variants = {
  initial: { opacity: 0, y: -8, height: 0 },
  animate: { opacity: 1, y: 0, height: "auto" },
  exit: { opacity: 0, y: -8, height: 0 },
};
