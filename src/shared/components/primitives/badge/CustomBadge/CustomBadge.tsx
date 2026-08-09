import React from "react";
import clsx from "clsx";
import styles from "./CustomBadge.module.scss";
import { IconType } from "react-icons";
import { ControlSize } from "@/shared/types/ui/control.types";

const BADGE_ICON_SIZE: Record<ControlSize, number> = {
  xs: 9,
  sm: 10,
  md: 12,
  lg: 14,
};

export interface CustomBadgeProps {
  label?: string;
  icon?: IconType;
  color?: string;
  bgColor?: string;
  emptyLabel?: string;
  size?: ControlSize;
  className?: string;
}

const CustomBadge: React.FC<CustomBadgeProps> = ({
  label,
  icon: Icon,
  color = "#a1a1aa",
  bgColor = "#f0f0f0",
  emptyLabel = "—",
  size = "md",
  className,
}) => {
  if (!label) {
    return (
      <span className={clsx(styles.empty, styles[`size-${size}`], className)}>
        {emptyLabel}
      </span>
    );
  }

  return (
    <span
      className={clsx(styles.badge, styles[`size-${size}`], className)}
      style={{ color, background: bgColor }}
    >
      {Icon && <Icon size={BADGE_ICON_SIZE[size]} color="currentColor" />}
      {label}
    </span>
  );
};

export default CustomBadge;
