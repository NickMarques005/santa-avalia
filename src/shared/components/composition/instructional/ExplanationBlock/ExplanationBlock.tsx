import React from "react";
import { ExplanationBlockProps } from "./types";
import styles from "./ExplanationBlock.module.scss";
import clsx from "clsx";

const ExplanationBlock: React.FC<ExplanationBlockProps> = ({
  title,
  subTitle,
  variant = "default",
  size = "lg",
  align = "center",
}) => {
  return (
    <div
      className={clsx(
        styles.blockWrapper,
        styles[variant],
        styles[`align_${align}`],
      )}
    >
      <h2 className={clsx(styles.title, styles[`title_${size}`])}>{title}</h2>
      <span className={clsx(styles.subTitle, styles[`subTitle_${size}`])}>
        {subTitle}
      </span>
    </div>
  );
};

export default ExplanationBlock;
