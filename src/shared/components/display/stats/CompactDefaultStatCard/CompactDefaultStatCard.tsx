import React from "react";
import { Link } from "react-router-dom";
import styles from "./CompactDefaultStatCard.module.scss";
import clsx from "clsx";
import { CompactDefaultStatCardProps } from "./types";
import SkeletonBox from "@/shared/components/feedback/skeleton/box/SkeletonBox";
import { LuArrowDown, LuArrowUp, LuArrowUpRight } from "react-icons/lu";

type TrendTone = "positive" | "negative" | "neutral";

const getTrendTone = (trend: string): TrendTone => {
  if (trend.startsWith("+")) return "positive";
  if (trend.startsWith("-")) return "negative";
  return "neutral";
};

const CompactDefaultStatCard: React.FC<CompactDefaultStatCardProps> = ({
  title,
  totalCount,
  completedLabel,
  trend,
  trendLabel,
  icon: Icon,
  to,
  isLoading,
}) => {
  const trendTone = trend ? getTrendTone(trend) : null;

  const content = (
    <>
      {/* Header: ícone + seta de link */}
      <div className={styles.cardHeader}>
        <div className={styles.iconWrapper}>
          {Icon && <Icon color="currentColor" size={18} />}
        </div>
        {to && (
          <div className={styles.linkIndicator} aria-hidden="true">
            <LuArrowUpRight size={13} color="currentColor" />
          </div>
        )}
      </div>

      {/* Conteúdo: count + título */}
      <div className={styles.textGroup}>
        <span className={styles.totalCount}>
          {isLoading ? <SkeletonBox width="2.5em" height="1.1em" radius="8px" /> : totalCount}
        </span>
        <span className={styles.title}>{title}</span>
      </div>

      {completedLabel && !isLoading && (
        <div className={styles.metaRow}>
          <span className={styles.completedLabel}>{completedLabel}</span>
        </div>
      )}

      {(trend || trendLabel) && !isLoading && (
        <div className={styles.cardFooter}>
          {trend && trendTone && (
            <span className={clsx(styles.trend, styles[`trend-${trendTone}`])}>
              {trendTone === "positive" && <LuArrowUp size={12} />}
              {trendTone === "negative" && <LuArrowDown size={12} />}
              <span className={styles.trendText}>{trend}</span>
            </span>
          )}
          {trendLabel && <span className={styles.trendLabel}>{trendLabel}</span>}
        </div>
      )}
    </>
  );

  const className = clsx(styles.card, to && styles.cardLink);

  if (to) {
    return (
      <Link to={to} className={className}>
        {content}
      </Link>
    );
  }

  return <div className={className}>{content}</div>;
};

export default CompactDefaultStatCard;
