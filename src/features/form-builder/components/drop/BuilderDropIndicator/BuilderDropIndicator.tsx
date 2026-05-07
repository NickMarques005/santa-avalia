import React from "react";
import clsx from "clsx";
import styles from "./BuilderDropIndicator.module.scss";
import { BuilderDropIndicatorProps } from "./types";

const BuilderDropIndicator: React.FC<BuilderDropIndicatorProps> = ({
  isSection = false,
}) => {
  return (
    <div className={clsx(styles.dropIndicator, isSection && styles.section)}>
      <div className={clsx(styles.line, "theme-drop-indicator-line")} />
      <div
        className={clsx(styles.areaHighlight, "theme-drop-indicator-highlight")}
      />
    </div>
  );
};

export default BuilderDropIndicator;
