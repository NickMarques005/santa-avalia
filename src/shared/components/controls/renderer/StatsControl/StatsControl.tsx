import React from "react";
import clsx from "clsx";
import styles from "./StatsControl.module.scss";
import { StatsControlProps } from "./types";

const StatsControl: React.FC<StatsControlProps> = ({
  stats,
  className,
}) => {
  return (
    <div className={clsx(styles.statsGrid, className)}>
      {stats.map((stat) => (
        <div key={stat.id} className={styles.statCard}>
          <span className={styles.statLabel}>{stat.label}</span>
          <span
            className={clsx(
              styles.statValue,
              stat.showWarning && styles.warning
            )}
          >
            {stat.value}
          </span>
        </div>
      ))}
    </div>
  );
};

export default StatsControl;