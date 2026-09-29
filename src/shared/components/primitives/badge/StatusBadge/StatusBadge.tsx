import React from "react";
import clsx from "clsx";
import styles from "./StatusBadge.module.scss";
import { StatusBadgeProps } from "./types";

const StatusBadge: React.FC<StatusBadgeProps> = ({
  label,
  tone = "neutral",
  size = "md",
  className,
}) => {
  return (
    <span
      className={clsx(
        styles.badge,
        styles[`tone-${tone}`],
        styles[`size-${size}`],
        className,
      )}
    >
      {label}
    </span>
  );
};

export default StatusBadge;
