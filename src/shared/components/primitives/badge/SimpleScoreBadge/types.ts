export type ScoreBadgeVariant = "success" | "warning" | "danger" | "neutral";
export interface SimpleScoreBadgeProps {
  icon?: ReactNode; // Nome do ícone (opcional, pode ser inferido pelo percentual)
  /** Pontuação obtida (ex: 7.5) */
  earnedPoints: number;
  /** Pontuação mínima (ex: 5) */
  averageScore?: number;
  /** Pontuação máxima possível (ex: 10) */
  maxPoints: number;
  /** Percentual de acerto (0–100) */
  percentage: number;
  /** Tamanho do badge */
  size?: "sm" | "md" | "lg";
  /** Casas decimais exibidas */
  decimalPlaces?: number;
  className?: string;
}