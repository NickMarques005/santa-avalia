/**
 * Tipagem reutilizável para "lado" / "posição" de componentes UI
 * (drawers, sidebars, modals, popovers, tooltips que tenham um "lado").
 */

export type UISide = "left" | "right" | "top" | "bottom";
export type UIAxis = "x" | "y";

/**
 * Converte um lado (UISide) para o eixo correspondente (x | y).
 * left/right -> x, top/bottom -> y
 */
export const sideToAxis = (side: UISide): UIAxis => {
  return side === "left" || side === "right" ? "x" : "y";
};

export type UIPosition =
  | "bottom-right"
  | "bottom-left"
  | "top-right"
  | "top-left"
  | "bottom-center"
  | "top-center";

export type BorderUIPosition = "top-right" | "top-left" | "bottom-right" | "bottom-left";

/**
 * Alinhamentos horizontais e verticais.
 */
export type UIHorizontalAlignment = "start" | "center" | "end";
export type UIVerticalAlignment = "start" | "center" | "end";

export type Alignment = {
  horizontal?: UIHorizontalAlignment;
  vertical?: UIVerticalAlignment;
};
