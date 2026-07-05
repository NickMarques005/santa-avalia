import React from "react";
import clsx from "clsx";
import styles from "./MemberStatCard.module.scss";
import { IconType } from "react-icons";

export interface MemberStatCardProps {
  icon: IconType;
  iconSize?: number;
  value: number | string;
  label: string;
  subLabel?: string;
  // Cor do accent — define a identidade visual do card
  accentColor: string;
  // Variação de tendência opcional (ex: +3 esta semana)
  trend?: {
    value: string;
    positive?: boolean;
  };
  className?: string;
}

const MemberStatCard: React.FC<MemberStatCardProps> = ({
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
      {/* Accent bar lateral */}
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

export default MemberStatCard;
