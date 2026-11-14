import React from "react";
import clsx from "clsx";
import { LuCalendarClock, LuSettings } from "react-icons/lu";
import { FaRegUser } from "react-icons/fa";
import type { IconType } from "react-icons";
import { TYPE_CONFIG } from "@/features/reports/constants/reportTypeConfig";
import { REPORT_STATUS_CONFIG } from "@/features/admin/constants/report-status.map.labels";
import type {
  ReportListOrigin,
  ReportStatus,
  ReportType,
} from "@/features/reports/types/report.types";
import styles from "./ReportBadges.module.scss";

// Badges de relatório do admin: fundo tingido + ícone, sem "dot" (regra de design do projeto).

interface BadgeBaseProps {
  className?: string;
  // Só o ícone (colunas estreitas / mobile).
  iconOnly?: boolean;
}

export const ReportTypeBadge: React.FC<BadgeBaseProps & { type: ReportType }> = ({
  type,
  className,
  iconOnly = false,
}) => {
  const { label, icon: Icon, accent, accentRgb } = TYPE_CONFIG[type];
  return (
    <span
      className={clsx(styles.badge, className)}
      style={{ color: accent, background: `rgba(${accentRgb},0.1)` }}
      title={iconOnly ? label : undefined}
    >
      <Icon size={14} />
      {!iconOnly && label}
    </span>
  );
};

export const ReportStatusBadge: React.FC<BadgeBaseProps & { status: ReportStatus }> = ({
  status,
  className,
  iconOnly = false,
}) => {
  const { label, color, bg, border, iconCompact: Icon } = REPORT_STATUS_CONFIG[status];
  return (
    <span
      className={clsx(styles.badge, styles.bordered, className)}
      style={{ color, background: bg, borderColor: border }}
      title={iconOnly ? label : undefined}
    >
      <Icon size={14} className={clsx(status === "generating" && styles.spin)} />
      {!iconOnly && label}
    </span>
  );
};

const ORIGIN_CONFIG: Record<ReportListOrigin, { label: string; icon: IconType }> = {
  manual: { label: "Manual", icon: FaRegUser },
  scheduled: { label: "Agendado", icon: LuCalendarClock },
  auto: { label: "Automático", icon: LuSettings },
};

export const ReportOriginBadge: React.FC<BadgeBaseProps & { origin: ReportListOrigin }> = ({
  origin,
  className,
  iconOnly = false,
}) => {
  const { label, icon: Icon } = ORIGIN_CONFIG[origin];
  return (
    <span className={clsx(styles.badge, styles.neutral, className)} title={iconOnly ? label : undefined}>
      <Icon size={14} />
      {!iconOnly && label}
    </span>
  );
};
