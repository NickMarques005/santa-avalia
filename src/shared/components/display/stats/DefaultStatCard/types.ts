import { IconType } from "react-icons";

export interface DefaultStatCardProps {
  title: string;
  // Texto (ex.: "—") quando o número ainda não existe — carregando ou indisponível
  totalCount: number | string;
  completedCount?: number;
  completedLabel?: string;
  // Variação do período ("+12%", "-3", "Sem alterações"). O prefixo define o tom:
  // "+" verde com seta pra cima, "-" vermelho com seta pra baixo, o resto neutro.
  trend?: string;
  // Legenda curta debaixo da variação ("em relação ao mês anterior").
  trendLabel?: string;
  icon: IconType;
  to?: string;
  /** Troca o número por um skeleton enquanto o dado não chegou (mantém título/ícone). */
  isLoading?: boolean;
}
