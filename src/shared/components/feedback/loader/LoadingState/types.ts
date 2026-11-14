import type { ReactNode } from "react";

export interface LoadingStateProps {
  title: string;
  description?: string;
  /** Ícone no centro do anel; sem ícone, só o anel. */
  icon?: ReactNode;
  /** Cor de destaque do anel e do ícone. */
  color?: string;
  size?: "sm" | "md";
  className?: string;
}
