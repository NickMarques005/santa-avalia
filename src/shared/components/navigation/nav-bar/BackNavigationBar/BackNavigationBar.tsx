import React from "react";
import styles from "./BackNavigationBar.module.scss";
import { BackNavigationBarProps } from "./types";
import { FaArrowLeft } from "react-icons/fa6";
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
        <FaArrowLeft size={18} color="currentColor" />
        {backLabel && <span className={styles.backLabel}>{backLabel}</span>}
      </button>
      {title && (
        <div className={styles.viewInfo}>
          <h2 className={styles.viewTitle}>{title}</h2>
          {description && (
            <p className={styles.viewDescription}>{description}</p>
          )}
        </div>
      )}
    </div>
  );
};
export default BackNavigationBar;
