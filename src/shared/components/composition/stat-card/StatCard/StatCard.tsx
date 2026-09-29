import React from "react";
import clsx from "clsx";
import styles from "./StatCard.module.scss";
import { StatCardProps } from "./types";

// Card de estatística genérico (accent bar + icon wrap + valor) — movido de
// EditEventMembersPage/components/MemberStatCard pra shared, já que
// EditEventSessionsPage passou a ser um segundo consumidor real com a mesma
// forma (ver progress/RDN-3K-sessions-page-redesign-backend-sync.md).
const StatCard: React.FC<StatCardProps> = ({
  icon: Icon,
  iconSize = 20,
  value,
  label,
  subLabel,
  accentColor,
  trend,
  className,
}) => {
  return (
    <div
      className={clsx(styles.card, className)}
      style={{ "--accent": accentColor } as React.CSSProperties}
    >
      <span className={styles.accentBar} aria-hidden />

      <div className={styles.iconWrap}>
        <Icon size={iconSize} color="currentColor" />
      </div>

      <div className={styles.body}>
        <div className={styles.valueRow}>
          <span className={styles.value}>{value}</span>
          {trend && (
            <span
              className={clsx(
                styles.trend,
                trend.positive ? styles.trendUp : styles.trendDown,
              )}
            >
              {trend.value}
            </span>
          )}
        </div>
        <span className={styles.label}>{label}</span>
        {subLabel && <span className={styles.sub}>{subLabel}</span>}
      </div>
    </div>
  );
};

export default StatCard;
