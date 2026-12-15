import { ReactNode } from "react";

export interface FloatingCardProps {
  // Inclinação em graus
  rotate?: number;
  // Posição na entrada escalonada
  order?: number;
  className?: string;
  children: ReactNode;
}
