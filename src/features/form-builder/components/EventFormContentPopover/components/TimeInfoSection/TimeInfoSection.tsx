import React from "react";
import styles from "./TimeInfoSection.module.scss";
import { TimeInfoSectionProps } from "./types";

const TimeInfoSection: React.FC<TimeInfoSectionProps> = ({
  createdAt,
  updatedAt,
  formatDate,
}) => {
  return (
    <section className={styles.sectionInfo}>
      <h4 className={styles.sectionTitle}>Informações</h4>
      <div className={styles.timePairs}>
        <div className={styles.timeItem}>
          <span className={styles.timeLabel}>Criado em</span>
          <span className={styles.timeValue}>{formatDate(createdAt)}</span>
        </div>
        <div className={styles.timeItem}>
          <span className={styles.timeLabel}>Atualizado em</span>
          <span className={styles.timeValue}>{formatDate(updatedAt)}</span>
        </div>
      </div>
    </section>
  );
};

export default TimeInfoSection;
