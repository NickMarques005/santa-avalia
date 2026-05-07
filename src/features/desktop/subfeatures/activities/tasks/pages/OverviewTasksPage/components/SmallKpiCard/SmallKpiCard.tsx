import React from "react";
import styles from "./SmallKpiCard.module.scss";
import { SmallKpiCardProps } from "./types";

const SmallKpiCard: React.FC<SmallKpiCardProps> = ({ label, value, note }) => {
  return (
    <div className={`${styles.card}`}>
      <span className={styles.corner} aria-hidden />

      <div className={styles.inner}>
        <div className={styles.left}>
          <div className={styles.label}>{label}</div>
          <div className={styles.value}>{value}</div>
          {note && <div className={styles.note}>{note}</div>}
        </div>
      </div>
    </div>
  );
};

export default SmallKpiCard;
