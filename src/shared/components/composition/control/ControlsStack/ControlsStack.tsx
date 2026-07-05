import React from "react";
import clsx from "clsx";
import styles from "./ControlsStack.module.scss";

const GAP = {
  xs: "0.25rem",
  sm: "0.375rem",
  md: "0.625rem",
  lg: "1rem",
} as const;

type GapSize = keyof typeof GAP;

interface ControlsStackProps {
  children: React.ReactNode;
  gap?: GapSize;
  className?: string;
}

const ControlsStack: React.FC<ControlsStackProps> = ({
  children,
  gap = "md",
  className,
}) => (
  <div className={clsx(styles.stack, className)} style={{ gap: GAP[gap] }}>
    {children}
  </div>
);

export default ControlsStack;
