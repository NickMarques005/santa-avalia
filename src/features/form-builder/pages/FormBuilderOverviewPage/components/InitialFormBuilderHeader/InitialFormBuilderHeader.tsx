import React from "react";
import styles from "./InitialFormBuilderHeader.module.scss";
import { FcDocument } from "react-icons/fc";
import { InitialFormBuilderHeaderProps } from "./types";
import { LuClipboardPenLine } from "react-icons/lu";

const InitialFormBuilderHeader: React.FC<InitialFormBuilderHeaderProps> = ({
  title = "Form Builder",
  subtitle = "Crie e gerencie seus formulários",
  icon: Icon = LuClipboardPenLine,
  statLabel = "Formulários",
  statValue = 0
}) => {
  return <header className={styles.header}>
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
            <FcDocument />
          </div>
          <div className={styles.statInfo}>
            <span className={styles.statValue}>{statValue}</span>
            <span className={styles.statLabel}>{statLabel}</span>
          </div>
        </div>
      </div>
    </header>;
};
export default InitialFormBuilderHeader;