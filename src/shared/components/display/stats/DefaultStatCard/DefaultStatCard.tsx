import React from "react";
import { Link } from "react-router-dom";
import styles from "./DefaultStatCard.module.scss";
import clsx from "clsx";
import { DefaultStatCardProps } from "./types";
import SkeletonBox from "@/shared/components/feedback/skeleton/box/SkeletonBox";
import { LuArrowDown, LuArrowUp, LuArrowUpRight } from "react-icons/lu";

type TrendTone = "positive" | "negative" | "neutral";

const getTrendTone = (trend: string): TrendTone => {
  if (trend.startsWith("+")) return "positive";
  if (trend.startsWith("-")) return "negative";
  return "neutral";
};

const DefaultStatCard: React.FC<DefaultStatCardProps> = ({
  title,
  totalCount,
  completedCount,
  completedLabel,
  trend,
  trendLabel,
  icon: Icon,
  to,
  isLoading,
}) => {
  const resolvedLabel =
    completedLabel ??
    (typeof completedCount === "number" ? String(completedCount) : null);

  const trendTone = trend ? getTrendTone(trend) : null;

  const content = (
    <>
      <div className={styles.cardHeader}>
        <div className={styles.iconWrapper}>
          {Icon && <Icon color="currentColor" size={22} />}
        </div>
        {to && (
          <div className={styles.linkIndicator} aria-hidden="true">
            <LuArrowUpRight size={15} color="currentColor" />
          </div>
        )}
      </div>

      <div className={styles.cardContent}>
        <span className={styles.title}>{title}</span>
        <span className={styles.totalCount}>
          {isLoading ? <SkeletonBox width="2.5em" height="1.05em" radius="8px" /> : totalCount}
        </span>
        {resolvedLabel && !isLoading && (
          <span className={styles.completedLabel}>{resolvedLabel}</span>
        )}
      </div>

      {(trend || trendLabel) && !isLoading && (
        <div className={styles.cardFooter}>
          {trend && trendTone && (
            <span className={clsx(styles.trend, styles[`trend-${trendTone}`])}>
              {trendTone === "positive" && <LuArrowUp size={14} />}
              {trendTone === "negative" && <LuArrowDown size={14} />}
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

export default DefaultStatCard;
