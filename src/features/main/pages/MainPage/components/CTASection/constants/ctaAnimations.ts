import { Variants } from "framer-motion";

export const sectionVariants: Variants = {
  hidden:   {},
  visible:  {},
} as const;

export const imageVariants: Variants = {
  hidden:  { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { delay: 2.2, duration: 1, ease: 'easeOut' },
  },
} as const;

export const buttonVariants: Variants = {
  hidden:  { opacity: 0, pointerEvents: 'none' as const },
  visible: {
    opacity: 1,
    pointerEvents: 'auto' as const,
    // Atraso só na entrada; a escala volta do hover sem esperar
    transition: {
      default: { delay: 3.6, duration: 0.7, ease: 'easeOut' },
      scale: { type: 'spring', stiffness: 260, damping: 20 },
    },
  },
} as const;