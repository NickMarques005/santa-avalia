import type { Variants } from 'framer-motion';

// Entrada dos cards — o delayChildren de 0.2s dá tempo ao browser de
// finalizar o paint dos cards (incluindo imagens) antes de começar a animar.
// Sem esse buffer, o Framer compete com o paint e causa o jank visível.
export const cardEntryVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay:    0.2 + index * 0.14, // 200ms base + stagger por card
      duration: 0.48,
      ease:     [0.22, 1, 0.36, 1],
    },
  }),
};

// Hover: levanta o card suavemente
export const cardHoverVariants: Variants = {
  rest: {
    y: 0,
    scale: 1,
    transition: { type: 'spring', stiffness: 240, damping: 22, mass: 0.7 },
  },
  hover: {
    y: -7,
    scale: 1.015,
    transition: { type: 'spring', stiffness: 240, damping: 22, mass: 0.7 },
  },
};

// Overlay do vídeo (fade in suave)
export const videoOverlayVariants: Variants = {
  rest:  { opacity: 0 },
  hover: { opacity: 1, transition: { duration: 0.38, ease: 'easeOut' } },
};

// Imagem do card (fade out suave no hover)
export const imageVariants: Variants = {
  rest:  { opacity: 1 },
  hover: { opacity: 0, transition: { duration: 0.38, ease: 'easeOut' } },
};

// Sublinhado decorativo (scaleX de 0 a 1)
export const underlineVariants: Variants = {
  rest:  { scaleX: 0, opacity: 0 },
  hover: { scaleX: 1, opacity: 1, transition: { duration: 0.32, ease: 'easeOut' } },
};