import React from "react";
import clsx from "clsx";
import { IconType } from "react-icons";
import styles from "./OverviewFormStatCard.module.scss";

export type StatCardTone = "red" | "green" | "amber" | "violet";

interface OverviewFormStatCardProps {
  icon: IconType;
  tone?: StatCardTone;
  value: number | string;
  label: string;
  onClick?: () => void;
  className?: string;
}

const OverviewFormStatCard: React.FC<OverviewFormStatCardProps> = ({
  icon: Icon,
  tone = "red",
  value,
  label,
  onClick,
  className,
}) => {
  return (
    <div
      className={clsx(styles.card, className)}
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      <div className={clsx(styles.iconTile, styles[`tone-${tone}`])}>
        <Icon size={18} />
      </div>
      <div className={styles.info}>
        <span className={styles.value}>{value}</span>
        <span className={styles.label}>{label}</span>
      </div>
    </div>
  );
};

export default OverviewFormStatCard;
