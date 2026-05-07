import React from "react";
import clsx from "clsx";
import styles from "./FloatingPanelFooter.module.scss";
import { FloatingPanelFooterProps } from "./types";

const FloatingPanelFooter: React.FC<FloatingPanelFooterProps> = ({
  children,
  className,
  alignment = "right",
}) => {
  return (
    <footer className={clsx(styles.footer, styles[alignment], className)}>
      <div className={styles.actionsContainer}>{children}</div>
    </footer>
  );
};

export default FloatingPanelFooter;