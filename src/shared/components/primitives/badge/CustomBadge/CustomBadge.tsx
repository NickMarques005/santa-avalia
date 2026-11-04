import React from "react";
import clsx from "clsx";
import styles from "./CustomBadge.module.scss";
import { IconType } from "react-icons";
import { ControlSize } from "@/shared/types/ui/control.types";
import NameWithTooltip from "@/shared/components/display/tooltip/NameWithTooltip";

const BADGE_ICON_SIZE: Record<ControlSize, number> = {
  xs: 12,
  sm: 13,
  md: 14,
  lg: 15,
};

export interface CustomBadgeProps {
  label?: string;
  icon?: IconType;
  color?: string;
  bgColor?: string;
  emptyLabel?: string;
  size?: ControlSize;
  // Mostra o rótulo completo num tooltip quando ele é cortado por falta de espaço.
  tooltipOnTruncate?: boolean;
  className?: string;
}

const CustomBadge: React.FC<CustomBadgeProps> = ({
  label,
  icon: Icon,
  color = "#a1a1aa",
  bgColor = "#f0f0f0",
  emptyLabel = "—",
  size = "md",
  tooltipOnTruncate = false,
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
      {tooltipOnTruncate ? <NameWithTooltip text={label} /> : <span className={styles.label}>{label}</span>}
    </span>
  );
};

export default CustomBadge;
