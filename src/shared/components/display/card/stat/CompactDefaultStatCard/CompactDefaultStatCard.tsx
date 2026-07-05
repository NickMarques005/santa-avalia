import React from "react";
import { Link } from "react-router-dom";
import styles from "./CompactDefaultStatCard.module.scss";
import clsx from "clsx";
import { CompactDefaultStatCardProps } from "./types";
import { FaArrowTrendUp } from "react-icons/fa6";
import { LuArrowUpRight } from "react-icons/lu";

const CompactDefaultStatCard: React.FC<CompactDefaultStatCardProps> = ({
  title,
  totalCount,
  completedLabel,
  trend,
  icon: Icon,
  variant,
  to,
}) => {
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
        <span className={styles.totalCount}>{totalCount}</span>
        <span className={styles.title}>{title}</span>
      </div>

      {/* Linha secundária: completedLabel + trend */}
      {completedLabel && (
        <>
          <div className={styles.metaRow}>
            {completedLabel && (
              <span className={styles.completedLabel}>{completedLabel}</span>
            )}
          </div>
        </>
      )}
      {trend && (
        <div className={styles.cardFooter}>
          {trend && (
            <div className={styles.trend}>
              {trend.startsWith("+") && (
                <FaArrowTrendUp size={11} color="currentColor" />
              )}
              <span className={styles.trendText}>{trend}</span>
            </div>
          )}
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

export default CompactDefaultStatCard;
