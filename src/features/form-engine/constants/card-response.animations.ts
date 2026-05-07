import { Variants } from "framer-motion";

export const cardSlideInVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
    scale: 0.98,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.4,
      ease: [0.25, 0.46, 0.45, 0.94], // easeOutQuad
    },
  },
  exit: {
    opacity: 0,
    y: -20,
    scale: 0.98,
    transition: {
      duration: 0.3,
      ease: [0.55, 0.085, 0.68, 0.53], // easeInQuad
    },
  },
};

/**
 * Animação de aparecimento com deslize horizontal (da esquerda)
 */
export const cardSlideInLeftVariants: Variants = {
  hidden: {
    opacity: 0,
    x: -30,
    scale: 0.98,
  },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
  exit: {
    opacity: 0,
    x: 30,
    scale: 0.98,
    transition: {
      duration: 0.3,
      ease: [0.55, 0.085, 0.68, 0.53],
    },
  },
};

/**
 * Animação de aparecimento com deslize horizontal (da direita)
 */
export const cardSlideInRightVariants: Variants = {
  hidden: {
    opacity: 0,
    x: 30,
    scale: 0.98,
  },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
  exit: {
    opacity: 0,
    x: -30,
    scale: 0.98,
    transition: {
      duration: 0.3,
      ease: [0.55, 0.085, 0.68, 0.53],
    },
  },
};

/**
 * Animação suave de fade
 */
export const cardFadeVariants: Variants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.4,
      ease: "easeOut",
    },
  },
  exit: {
    opacity: 0,
    transition: {
      duration: 0.3,
      ease: "easeIn",
    },
  },
};

/**
 * Animação de escala suave
 */
export const cardScaleVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.4,
      ease: [0.34, 1.56, 0.64, 1], // easeOutBack
    },
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    transition: {
      duration: 0.3,
      ease: "easeIn",
    },
  },
};