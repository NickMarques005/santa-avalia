import React from "react";
import clsx from "clsx";
import { LuCheck, LuX, LuTriangleAlert, LuMinus } from "react-icons/lu";
import { ResourceBadgeVariant } from "@/features/events/types/edit/resource/resource-overview.types";
import styles from "./EventResourceStatusBadge.module.scss";

interface EventResourceStatusBadgeProps {
  label?: string;
  variant?: ResourceBadgeVariant;
  emptyLabel?: string;
  className?: string;
}

const VARIANT_ICON: Record<
  ResourceBadgeVariant,
  React.ComponentType<{ size?: number; color?: string }>
> = {
  success: LuCheck,
  warning: LuTriangleAlert,
  danger: LuX,
  neutral: LuMinus,
};

const EventResourceStatusBadge: React.FC<EventResourceStatusBadgeProps> = ({
  label,
  variant = "neutral",
  emptyLabel = "—",
  className,
}) => {
  if (!label) {
    return (
      <span className={clsx(styles.statusEmpty, className)}>{emptyLabel}</span>
    );
  }

  const Icon = VARIANT_ICON[variant];

  return (
    <span
      className={clsx(
        styles.statusItem,
        styles[`statusVariant_${variant}`],
        className,
      )}
    >
      <Icon size={16} color="currentColor" />
      {label}
    </span>
  );
};

export default EventResourceStatusBadge;
