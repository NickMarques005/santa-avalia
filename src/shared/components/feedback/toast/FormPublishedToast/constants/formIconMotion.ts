import type { Variants } from "framer-motion";

/**
 * Momento do "pulo" do ícone, contado a partir do Lottie pronto.
 */
export const FORM_ICON_CELEBRATE_DELAY_S = 1.28;

/** Entrada: cresce inclinado e assenta com mola (camada externa). */
export const formIconEnterVariants: Variants = {
  hidden: { opacity: 0, scale: 0.6, rotate: -14 },
  visible: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: {
      opacity: { duration: 0.25, ease: "easeOut" },
      default: { type: "spring", stiffness: 260, damping: 16, mass: 0.9 },
    },
  },
};

/** "Pop" sutil quando o confete estoura: cresce um tiquinho, sobe 2px e assenta (com rotação). */
export const formIconCelebrateVariants: Variants = {
  rest: { y: 0, scale: 1 },
  celebrate: {
    y: [0, -0.5, 0, 0],
    scale: [1, 1.035, 0.995, 1],
    rotate: [1, -1.5, 0, 0],
    transition: {
      delay: FORM_ICON_CELEBRATE_DELAY_S,
      duration: 0.42,
      times: [0, 0.4, 0.75, 1],
      // Por trecho: sobe macio, desce macio, micro-assentamento.
      ease: ["easeOut", "easeInOut", "easeOut"],
    },
  },
};
