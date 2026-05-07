import React from "react";
import clsx from "clsx";
import styles from "./HeaderCollaboratorsContainer.module.scss";
import { HeaderCollaboratorsContainerProps } from "./types";

const HeaderCollaboratorsContainer: React.FC<HeaderCollaboratorsContainerProps> = ({
  title,
  description,
  rightContent,
  className,
}) => {
  return (
    <div className={clsx(styles.headerContainer, className)}>
      <div className={styles.leftSection}>
        <div className={styles.titleContainer}>
          <h2 className={styles.title}>{title}</h2>
          {description && <p className={styles.description}>{description}</p>}
        </div>
      </div>
      {rightContent && <div className={styles.rightContent}>{rightContent}</div>}
    </div>
  );
};

export default HeaderCollaboratorsContainer;