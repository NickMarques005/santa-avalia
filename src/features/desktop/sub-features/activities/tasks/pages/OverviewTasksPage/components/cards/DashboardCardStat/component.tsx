import React from "react";
import styles from "./DashboardCardStat.module.scss";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import { DashboardCardStatProps } from "./types";

const DashboardCardStat: React.FC<DashboardCardStatProps> = ({ title, value, note, icon, variant = "red" }) => {
  return (
    <div className={`${styles.card} ${styles[`variant-${variant}`]}`}>
      <div className={styles.content}>
        <div>
          <h4 className={styles.title}>{title}</h4>
          <div className={styles.value}>{value}</div>
          {note && <div className={styles.note}>{note}</div>}
        </div>

        <div className={styles.iconWrap}>
          <div className={styles.iconInner}>
            {icon && <BaseIcon name={icon} size={18} color="white" />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardCardStat;