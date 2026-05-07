import React from "react";
import clsx from "clsx";
import styles from "./UnsavedBadge.module.scss";
import { UnsavedBadgeProps } from "./types";

// Badge para indicar estado de alterações não salvas.

const UnsavedBadge: React.FC<UnsavedBadgeProps> = ({
  label = "Não salvo",
  variant = "warning",
  className,
  showDot = true,
}) => {
  return (
    <span className={clsx(styles.badge, styles[variant], className)}>
      {showDot && !label.startsWith("•") && "• "}
      {label}
    </span>
  );
};

export default UnsavedBadge;