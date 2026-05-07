import React from "react";
import styles from "./DefaultStatCard.module.scss";
import clsx from "clsx";
import { DefaultStatCardProps } from "./types";
import { FaArrowTrendUp, FaArrowUpRightFromSquare } from "react-icons/fa6";

const DefaultStatCard: React.FC<DefaultStatCardProps> = ({
  title,
  totalCount,
  completedCount,
  trend,
  icon: Icon,
  variant,
  onViewMore,
}) => {
  return (
    <div className={clsx(styles.card, styles[variant])}>
      <div className={styles.cardHeader}>
        <div className={styles.iconWrapper}>
          {Icon && <Icon color={"currentColor"} size={24} />}
        </div>
        <div className={styles.headerActions}>
          <button
            className={styles.viewMoreBtn}
            aria-label={`Ver mais ${title}`}
            onClick={(e) => {
              e.stopPropagation();
              onViewMore?.();
            }}
            type="button"
          >
            <FaArrowUpRightFromSquare size={14} color="#6b7280" />
          </button>
        </div>
      </div>

      <div className={styles.cardContent}>
        <div className={styles.countContainer}>
          <span className={styles.totalCount}>{totalCount}</span>
          {typeof completedCount === "number" && (
            <span className={styles.completedCount}>/ {completedCount}</span>
          )}
        </div>

        <span className={styles.title}>{title}</span>
      </div>

      {trend && (
        <div className={styles.cardFooter}>
          <div className={styles.trend}>
            {trend.startsWith("+") && (
              <FaArrowTrendUp size={14} color="currentColor" />
            )}
            <span className={styles.trendText}>{trend}</span>
          </div>
        </div>
      )}
    </div>
  );
};
export default DefaultStatCard;
