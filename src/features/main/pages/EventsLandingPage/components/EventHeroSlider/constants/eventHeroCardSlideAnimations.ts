import { Variants } from "framer-motion";

// Tween com ease-out (sem mola): mola subamortecida passa do ponto e termina oscilando em subpixel,
// o que faz texto e avatares "piscarem" no fim da entrada.
const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/** Stagger do conteúdo do slide: entra ao ficar ativo, só esmaece ao sair. */
export const contentContainerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.16 } },
  dimmed: {},
};

export const contentItemVariants: Variants = {
  hidden: { y: 14, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.5, ease: EASE_OUT } },
  dimmed: { y: 0, opacity: 0.55, transition: { duration: 0.3, ease: "easeOut" } },
};
