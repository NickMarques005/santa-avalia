import { ReactNode } from "react";

export interface ScaledStageProps {
  // Tamanho lógico da cena, em px
  width: number;
  height: number;
  // Vira data-active, para as cenas animarem quando ficam ativas
  active?: boolean;
  className?: string;
  children: ReactNode;
}
