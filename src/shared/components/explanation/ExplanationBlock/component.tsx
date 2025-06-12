import React from "react";
import { ExplanationBlockProps } from "./types";
import styles from "./ExplanationBlock.module.scss";
import clsx from "clsx";

const ExplanationBlock: React.FC<ExplanationBlockProps> = ({
  title,
  subTitle,
  variant = "default",
}) => {
  return (
    <div className={clsx(styles.blockWrapper, styles[variant])}>
      <h2 className={styles.title}>{title}</h2>
      <span className={styles.subTitle}>{subTitle}</span>
    </div>
  );
};

export default ExplanationBlock;
