import React from "react";
import styles from "./BackNavigationBar.module.scss";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import { BackNavigationBarProps } from "./types";

const BackNavigationBar: React.FC<BackNavigationBarProps> = ({
  onBack,
  title,
  description,
  backLabel,
  className,
}) => {
  return (
    <div className={`${styles.backNavigationBar} ${className ?? ""}`}>
      <button
        type="button"
        onClick={onBack}
        className={styles.backButton}
        aria-label={backLabel}
      >
        <BaseIcon name="FaArrowLeft" size={18} />
        { backLabel && <span className={styles.backLabel}>{backLabel}</span>}
      </button>
      {
        title && (
          <div className={styles.viewInfo}>
            <h2 className={styles.viewTitle}>{title}</h2>
            {description && (
              <p className={styles.viewDescription}>{description}</p>
            )}
          </div>
        )
      }
    </div>
  );
};

export default BackNavigationBar;