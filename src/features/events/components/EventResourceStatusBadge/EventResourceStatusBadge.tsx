import React from "react";
import clsx from "clsx";
import { IconType } from "react-icons";
import { LuArchive, LuCheck, LuX, LuTriangleAlert, LuMinus, LuInfo, LuFlag } from "react-icons/lu";
import { ResourceBadgeVariant } from "@/features/events/subfeatures/edit/types/resource/resource-overview.types";
import styles from "./EventResourceStatusBadge.module.scss";

interface EventResourceStatusBadgeProps {
  label?: string;
  variant?: ResourceBadgeVariant;
  icon?: IconType;
  emptyLabel?: string;
  className?: string;
  // Sobrepõe a cor da variante (texto/ícone/fundo) — útil quando o card que
  // hospeda o badge não combina com as cores padrão de variante.
  customColor?: string;
}

const VARIANT_ICON: Record<
  ResourceBadgeVariant,
  React.ComponentType<{ size?: number; color?: string }>
> = {
  success: LuCheck,
  warning: LuTriangleAlert,
  danger: LuX,
  info: LuInfo,
  purple: LuFlag,
  archived: LuArchive,
  neutral: LuMinus,
};

const EventResourceStatusBadge: React.FC<EventResourceStatusBadgeProps> = ({
  label,
  variant = "neutral",
  icon,
  emptyLabel = "—",
  className,
  customColor,
}) => {
  if (!label) {
    return (
      <span className={clsx(styles.statusEmpty, className)}>{emptyLabel}</span>
    );
  }

  const Icon = icon ?? VARIANT_ICON[variant];

  return (
    <span
      className={clsx(
        styles.statusItem,
        styles[`statusVariant_${variant}`],
        className,
      )}
      style={
        customColor
          ? {
              color: customColor,
              background: `color-mix(in srgb, ${customColor} 15%, white)`,
            }
          : undefined
      }
    >
      <Icon size={12} color="currentColor" />
      {label}
    </span>
  );
};

export default EventResourceStatusBadge;
