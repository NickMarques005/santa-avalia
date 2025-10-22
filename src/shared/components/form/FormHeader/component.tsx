import React from "react";
import styles from "./FormHeader.module.scss";
import { FormHeaderProps } from "./types";

const FormHeader: React.FC<FormHeaderProps> = ({
  title,
  description,
  rightContent,
}) => {
  return (
    <header className={styles.header}>
      <div className={styles.leftContent}>
        <h1 className={styles.title}>{title}</h1>
        {description && <p className={styles.description}>{description}</p>}
      </div>
      {rightContent && <div className={styles.rightContent}>{rightContent}</div>}
    </header>
  );
};

export default FormHeader;