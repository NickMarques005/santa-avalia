import React from "react";
import styles from "./InitialEvaluationHeader.module.scss";
import { FcApproval } from "react-icons/fc";
import { InitialEvaluationHeaderProps } from "./types";
import { LuClipboardList } from "react-icons/lu";

const InitialEvaluationHeader: React.FC<InitialEvaluationHeaderProps> = ({
  title = "Minhas Avaliações",
  subtitle = "Gerencie e acompanhe suas avaliações",
  icon: Icon = LuClipboardList,
  statLabel = "Avaliações",
  statValue = 0,
}) => {
  return (
    <header className={styles.header}>
      <div className={styles.headerTitle}>
        <div className={styles.iconContainer}>
          {Icon && <Icon size={24} color="#fff" />}
        </div>
        <div className={styles.titleGroup}>
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.subtitle}>{subtitle}</p>
        </div>
      </div>

      <div className={styles.headerActions}>
        <div className={styles.statCard}>
          <div className={styles.statIconContainer}>
            <FcApproval />
          </div>
          <div className={styles.statInfo}>
            <span className={styles.statValue}>{statValue}</span>
            <span className={styles.statLabel}>{statLabel}</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default InitialEvaluationHeader;
