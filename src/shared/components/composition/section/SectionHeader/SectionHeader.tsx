import React from "react";
import styles from "./SectionHeader.module.scss";
import { SectionHeaderProps } from "./types";

const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  description,
  topContent,
  titleRightContent,
  rightContent,
  bottomContent,
  className,
}) => {
  return (
    <header className={`${styles.header} ${className ?? ""}`}>
      {topContent && <div className={styles.topContent}>{topContent}</div>}

      <div className={styles.headerWrapper}>
        <div className={styles.titleRow}>
          <div className={styles.titleLeft}>
            <h1 className={styles.title}>{title}</h1>
            {titleRightContent && (
              <div className={styles.titleRight}>{titleRightContent}</div>
            )}
          </div>
          {description && <p className={styles.description}>{description}</p>}
        </div>

        {rightContent && (
          <div className={styles.rightContent}>{rightContent}</div>
        )}
      </div>

      {bottomContent && (
        <div className={styles.bottomContent}>{bottomContent}</div>
      )}
    </header>
  );
};

export default SectionHeader;
