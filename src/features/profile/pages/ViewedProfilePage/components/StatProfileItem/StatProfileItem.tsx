import React from "react";
import clsx from "clsx";
import styles from "./StatProfileItem.module.scss";
import { StatProfileItemProps } from "./types";

const StatProfileItem: React.FC<StatProfileItemProps> = ({
  icon: Icon,
  label,
  value = 0,
  className,
}) => {
  return (
    <div
      className={clsx(styles.statItem, className)}
      role="group"
      aria-label={`${label}: ${value}`}
    >
      <div className={styles.topBar} aria-hidden />

      <div className={styles.inner}>
        <div className={styles.labelRow}>
          <span className={styles.label}>{label}</span>
          <div className={styles.iconWrap} aria-hidden>
            {Icon && <Icon size={16} color="currentColor" />}
          </div>
        </div>

        <div className={styles.valueRow}>
          <span className={styles.value}>{value}</span>
        </div>
      </div>
    </div>
  );
};

export default StatProfileItem;
