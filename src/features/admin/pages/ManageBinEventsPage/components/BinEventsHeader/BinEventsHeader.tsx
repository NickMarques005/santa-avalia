import React from "react";
import styles from "./BinEventsHeader.module.scss";

export interface BinEventsHeaderProps {
  title?: string;
  subtitle?: string;
}

const BinEventsHeader: React.FC<BinEventsHeaderProps> = ({
  title = "Lixeira de Eventos",
  subtitle = "Eventos excluídos que podem ser restaurados ou removidos permanentemente",
}) => {
  return (
    <div className={styles.pageHeader}>
      <div className={styles.headerTitle}>
        <div className={styles.titleGroup}>
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.subtitle}>{subtitle}</p>
        </div>
      </div>
    </div>
  );
};

export default BinEventsHeader;
