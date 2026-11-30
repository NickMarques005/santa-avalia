import React from "react";
import styles from "./LiveHeaderMetricBar.module.scss";

interface LiveHeaderMetricBarProps {
  label: string;
  done: number;
  total: number;
}

const percent = (part: number, total: number) => (total > 0 ? Math.min(100, Math.round((part / total) * 100)) : 0);

// Linha "rótulo + X/Y + barra" dos popovers de detalhe do header ao vivo.
const LiveHeaderMetricBar: React.FC<LiveHeaderMetricBarProps> = ({ label, done, total }) => {
  const value = percent(done, total);

  return (
    <div className={styles.metric}>
      <div className={styles.head}>
        <span className={styles.label}>{label}</span>
        <span className={styles.value}>
          {done}/{total}
          <span className={styles.percent}>{value}%</span>
        </span>
      </div>
      <span
        className={styles.track}
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label}
      >
        <span className={styles.fill} style={{ width: `${value}%` }} />
      </span>
    </div>
  );
};

export default LiveHeaderMetricBar;
