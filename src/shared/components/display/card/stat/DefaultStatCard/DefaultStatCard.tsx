import React from "react";
import { Link } from "react-router-dom";
import styles from "./DefaultStatCard.module.scss";
import clsx from "clsx";
import { DefaultStatCardProps } from "./types";
import { FaArrowTrendUp } from "react-icons/fa6";
import { LuArrowUpRight } from "react-icons/lu";

const DefaultStatCard: React.FC<DefaultStatCardProps> = ({
  title,
  totalCount,
  completedCount,
  completedLabel,
  trend,
  icon: Icon,
  variant,
  to,
}) => {
  const resolvedLabel =
    completedLabel ??
    (typeof completedCount === "number" ? String(completedCount) : null);

  const content = (
    <>
      <div className={styles.cardHeader}>
        <div className={styles.iconWrapper}>
          {Icon && <Icon color="currentColor" size={24} />}
        </div>
        {to && (
          <div className={styles.linkIndicator} aria-hidden="true">
            <LuArrowUpRight size={15} color="currentColor" />
          </div>
        )}
      </div>

      <div className={styles.cardContent}>
        <span className={styles.title}>{title}</span>
        <span className={styles.totalCount}>{totalCount}</span>
        {resolvedLabel && (
          <span className={styles.completedLabel}>{resolvedLabel}</span>
        )}
      </div>

      {trend && (
        <div className={styles.cardFooter}>
          <div className={styles.trend}>
            {trend.startsWith("+") && (
              <FaArrowTrendUp size={13} color="currentColor" />
            )}
            <span className={styles.trendText}>{trend}</span>
          </div>
        </div>
      )}
    </>
  );

  const className = clsx(styles.card, styles[variant], to && styles.cardLink);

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
