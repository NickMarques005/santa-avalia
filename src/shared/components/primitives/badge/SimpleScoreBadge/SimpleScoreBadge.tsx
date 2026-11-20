import { FC, useMemo } from "react";
import clsx from "clsx";
import styles from "./SimpleScoreBadge.module.scss";
import type { IconType } from "react-icons";
import { FaAward } from "react-icons/fa";
import { LuMinus, LuStar, LuTrendingDown } from "react-icons/lu";
import { SimpleScoreBadgeProps, ScoreBadgeVariant } from "./types";

/**
 * Determina a variante visual com base no percentual obtido e na média (opcional).
 */
function resolveVariant(percentage: number, averagePercentage?: number): ScoreBadgeVariant {
  if (averagePercentage !== undefined && averagePercentage > 0) {
    if (percentage >= averagePercentage + 10) return "success";
    if (percentage >= averagePercentage) return "warning";
    return "danger";
  }
  if (percentage >= 70) return "success";
  if (percentage >= 50) return "warning";
  return "danger";
}
function resolveIcon(variant: ScoreBadgeVariant): IconType {
  switch (variant) {
    case "success":
      return FaAward;
    case "warning":
      return LuMinus;
    case "danger":
      return LuTrendingDown;
    default:
      return LuStar;
  }
}
const ICON_SIZES: Record<NonNullable<SimpleScoreBadgeProps["size"]>, number> = {
  sm: 11,
  md: 14,
  lg: 17
};
export const SimpleScoreBadge: FC<SimpleScoreBadgeProps> = ({
  earnedPoints,
  maxPoints,
  averageScore,
  percentage,
  size = "md",
  decimalPlaces = 2,
  className
}) => {
  // Converte averageScore (pontos absolutos) para percentual — comparação justa
  const averagePercentage = useMemo(() => {
    if (averageScore == null || maxPoints <= 0) return undefined;
    return Math.min(100, Math.max(0, averageScore / maxPoints * 100));
  }, [averageScore, maxPoints]);
  const variant = useMemo(() => resolveVariant(percentage, averagePercentage), [percentage, averagePercentage]);
  const Icon = resolveIcon(variant);
  const iconSize = ICON_SIZES[size];
  const fmt = (n: number) => Number.isInteger(n) ? String(n) : n.toFixed(decimalPlaces);
  const tooltipLabel = averagePercentage !== undefined ? `${fmt(earnedPoints)} de ${fmt(maxPoints)} pts (${Math.round(percentage)}%) — Média: ${Math.round(averagePercentage)}%` : `${fmt(earnedPoints)} de ${fmt(maxPoints)} pts (${Math.round(percentage)}%)`;
  return <div className={clsx(styles.badge, styles[size], styles[variant], className)} title={tooltipLabel}>
      <span className={styles.iconWrapper}>
        <Icon size={iconSize} color="currentColor" />
      </span>

      <span className={styles.content}>
        <span className={styles.score}>{fmt(earnedPoints)}</span>
        <span className={styles.separator}>/</span>
        <span className={styles.max}>{fmt(maxPoints)}</span>
        <span className={styles.percentage}>({Math.round(percentage)}%)</span>
      </span>
    </div>;
};
SimpleScoreBadge.displayName = "SimpleScoreBadge";
export default SimpleScoreBadge;