import { IconType } from "react-icons";

export interface CompactDefaultStatCardProps {
  title: string;
  // Texto (ex.: "—") quando o número ainda não existe — carregando ou indisponível
  totalCount: number | string;
  completedLabel?: string;
  // Variação do período ("+12%", "-3", "Sem alterações") — mesmo contrato do DefaultStatCard.
  trend?: string;
  trendLabel?: string;
  icon: IconType;
  to?: string;
  /** Troca o número por um skeleton enquanto o dado não chegou (mantém título/ícone). */
  isLoading?: boolean;
}
