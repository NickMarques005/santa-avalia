import React from "react";
import clsx from "clsx";
import styles from "./DropIndicator.module.scss";
import { DropIndicatorProps } from "./types";

// Extraído de BuilderDropIndicator (form-builder) — já era quase 100%
// genérico; só troca as classes de tema globais (theme-drop-indicator-*)
// por uma CSS var configurável via prop `color`.
const DropIndicator: React.FC<DropIndicatorProps> = ({
  size = "default",
  color,
  className,
}) => {
  return (
    <div
      className={clsx(styles.dropIndicator, size === "large" && styles.large, className)}
      style={color ? ({ "--drop-indicator-color": color } as React.CSSProperties) : undefined}
    >
      <div className={styles.line} />
      <div className={styles.areaHighlight} />
    </div>
  );
};

export default DropIndicator;
