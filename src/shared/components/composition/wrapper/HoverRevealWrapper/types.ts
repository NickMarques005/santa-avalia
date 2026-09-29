import React from "react";

export type HoverRevealPosition =
  | "top-left"
  | "top-right"
  | "bottom-left"
  | "bottom-right";

export interface HoverRevealWrapperProps {
  children: React.ReactNode;
  reveal: React.ReactNode;
  position?: HoverRevealPosition;
  /** Força o slot revelado visível independente de hover/focus (ex: um dropdown interno aberto). */
  visible?: boolean;
  /** Desliga o reveal-on-hover (o slot fica sempre visível). */
  revealOnHover?: boolean;
  className?: string;
  revealClassName?: string;
  /** Impede que cliques no slot revelado disparem handlers do conteúdo por trás (ex: onClick do card). */
  stopRevealClickPropagation?: boolean;
}
