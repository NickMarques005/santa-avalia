import React from "react";
import styles from "./BinUsersHeader.module.scss";
import { BinUsersHeaderProps } from "./types";

const BinUsersHeader: React.FC<BinUsersHeaderProps> = ({
  title = "Lixeira de Usuários",
  subtitle = "Usuários deletados que podem ser restaurados ou removidos permanentemente",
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

export default BinUsersHeader;