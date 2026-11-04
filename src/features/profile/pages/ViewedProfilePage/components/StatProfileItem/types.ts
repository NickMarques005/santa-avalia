import type { ReactNode } from "react";
import { IconType } from "react-icons";

export interface StatProfileItemProps {
  icon: IconType;
  label: string;
  value?: number | string;
  /** Linha de apoio sob o valor (ex.: "1 em andamento"). */
  hint?: ReactNode;
  /** 0–100: mostra uma barra de progresso entre o valor e o apoio. */
  progress?: number;
  className?: string;
}
