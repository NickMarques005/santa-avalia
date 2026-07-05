import React from "react";
import clsx from "clsx";
import styles from "./MemberInlineStatCard.module.scss";
import { IconType } from "react-icons";

export interface MemberInlineStatCardProps {
  icon: IconType;
  iconSize?: number;
  count: number;
  label: string;
  subLabel?: string;
  accentColor: string;
  compact?: boolean;
}

const MemberInlineStatCard: React.FC<MemberInlineStatCardProps> = ({
  icon: Icon,
  iconSize = 14,
  count,
  label,
  subLabel,
  accentColor,
  compact = false,
}) => {
  return (
    <div
      className={clsx(styles.card, compact && styles.compact)}
      style={{ "--accent": accentColor } as React.CSSProperties}
    >
      <div className={styles.iconWrapper}>
        <Icon size={compact ? 12 : iconSize} color={accentColor} />
      </div>
      <div className={styles.body}>
        <span className={styles.value}>{count}</span>
        <span className={styles.label}>{label}</span>
        {subLabel && !compact && <span className={styles.sub}>{subLabel}</span>}
      </div>
    </div>
  );
};

export default MemberInlineStatCard;
