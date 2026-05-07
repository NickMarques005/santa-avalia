import { Transition, Variants } from "framer-motion";

/** Slide entra/sai com spring horizontal + leve escala */
export const slideVariants: Variants = {
  enter: (dir: number) => ({
    x: dir > 0 ? "55%" : "-55%",
    opacity: 0,
    scale: 0.95,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    transition: {
      x: { type: "spring", stiffness: 220, damping: 28 },
      opacity: { duration: 0.3 },
      scale: { duration: 0.4 },
    },
  },
  exit: (dir: number) => ({
    x: dir > 0 ? "-35%" : "35%",
    opacity: 0,
    scale: 0.93,
    transition: {
      x: { type: "spring", stiffness: 220, damping: 28 },
      opacity: { duration: 0.22 },
    },
  }),
};


export const SPRING_CARD_ANIMATION = { type: "spring", stiffness: 240, damping: 30 } as const;

/**
 * Entrada única ao montar — sobe de baixo com fade limpo.
 * Acontece uma só vez, sem loop nem idle depois.
 */
export const mascotEntryVariants: Variants = {
  initial: { y: 56, opacity: 0 },
  animate: { y: 0, opacity: 1 },
};

export const mascotEntryTransition: Transition = {
  y: { type: "spring", stiffness: 160, damping: 24, mass: 0.85 },
  opacity: { duration: 0.28, ease: "easeOut" },
};

/**
 * Retorna o animate do mascote para cada troca de slide.
 * Inclina na direção do movimento e volta para neutro com spring.
 * Passar como `animate` direto no motion.div — não usa variants para
 * poder reagir dinamicamente à direção sem remontagem do componente.
 *
 * @param direction  1 = avançando, -1 = voltando, 0 = repouso (inicial)
 */
export function getMascotSlideReaction(direction: number) {
  if (direction === 0) {
    return {
      rotate: 0,
      x: 0,
      transition: { duration: 0 }, // estado inicial, sem transição
    };
  }

  // Fase 1: tilt imediato na direção do slide
  // Framer-motion não permite keyframes diretos nesse padrão,
  // então usamos dois estados sequenciais via useEffect no componente.
  return {
    rotate: direction > 0 ? 3.5 : -3.5,
    x: direction > 0 ? 5 : -5,
    transition: {
      rotate: { type: "spring", stiffness: 260, damping: 12 },
      x: { type: "spring", stiffness: 260, damping: 12 },
    },
  };
}

/** Estado de repouso — aplicado depois da reação com delay via useEffect */
export const mascotRestState = {
  rotate: 0,
  x: 0,
  transition: {
    rotate: { type: "spring", stiffness: 120, damping: 16, delay: 0.15 },
    x: { type: "spring", stiffness: 120, damping: 16, delay: 0.15 },
  },
};