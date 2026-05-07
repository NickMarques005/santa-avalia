import { Variants } from "framer-motion";

export const sectionVariants: Variants = {
  hidden:   {},
  visible:  {},
} as const;

export const backgroundVariants: Variants = {
  hidden:  { x: '-100%' },
  visible: { x: 0, transition: { duration: 0.8, ease: 'easeOut' } },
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
    transition: { delay: 3.6, duration: 0.7, ease: 'easeOut' },
  },
} as const;