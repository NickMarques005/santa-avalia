import React from "react";
import clsx from "clsx";
import styles from "./ActionsGroup.module.scss";

const GAP = {
  xs: "0.25rem",
  sm: "0.375rem",
  md: "0.5rem",
  lg: "0.75rem",
  xl: "1rem",
} as const;

type GapSize = keyof typeof GAP;

interface ActionsGroupProps {
  children: React.ReactNode;
  gap?: GapSize;
  // margin-left: auto para empurrar para a direita
  pushRight?: boolean;
  // align-self: stretch para herdar altura do row pai
  stretch?: boolean;
  className?: string;
}

const ActionsGroup: React.FC<ActionsGroupProps> = ({
  children,
  gap = "lg",
  pushRight = true,
  stretch = true,
  className,
}) => (
  <div
    className={clsx(
      styles.actionsGroup,
      pushRight && styles.pushRight,
      stretch && styles.stretch,
      className,
    )}
    style={{ gap: GAP[gap] }}
  >
    {children}
  </div>
);

export default ActionsGroup;
