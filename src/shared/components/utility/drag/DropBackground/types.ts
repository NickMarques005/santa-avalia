import type React from "react";

export interface DropBackgroundProps {
  // Variante maior — mesmo papel do antigo `isSection` do form-builder.
  size?: "default" | "large";
  minHeight?: number | string;
  // Cor da borda tracejada/glow. Default é um azul neutro.
  color?: string;
  className?: string;
  children?: React.ReactNode;
}
