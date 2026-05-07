// shared/components/floating-panel/FloatingPanelContent/FloatingPanelContent.tsx
import React from "react";
import clsx from "clsx";
import styles from "./FloatingPanelContent.module.scss";
import { FloatingPanelContentProps } from "./types";

const FloatingPanelContent: React.FC<FloatingPanelContentProps> = ({
  children,
  className,
}) => {
  return <div className={clsx(styles.content, className)}>{children}</div>;
};

export default FloatingPanelContent;