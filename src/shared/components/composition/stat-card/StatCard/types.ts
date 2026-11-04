import { IconType } from "react-icons";

export interface StatCardProps {
  icon: IconType;
  iconSize?: number;
  value: number | string;
  label: string;
  subLabel?: string;
  // Cor do accent — define a identidade visual do card
  accentColor: string;
  // Variação de tendência opcional (ex: +3 esta semana)
  trend?: {
    value: string;
    positive?: boolean;
  };

  /** Troca o valor por um skeleton enquanto o dado não chegou (mantém título/ícone). */
  isLoading?: boolean;
  className?: string;
}
