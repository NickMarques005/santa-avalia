import type { IconType } from "react-icons";
import { LuCalendarClock, LuFlag, LuUser } from "react-icons/lu";
import type { ReportListOrigin } from "@/features/reports/types/report.types";
import type { ResourceBadgeVariant } from "@/features/events/types/edit/resource/resource-overview.types";

export interface ReportOriginBadge {
  label: string;
  variant: ResourceBadgeVariant;
  icon: IconType;
}

export const REPORT_ORIGIN_BADGE: Record<ReportListOrigin, ReportOriginBadge> = {
  manual: { label: "Manual", variant: "neutral", icon: LuUser },
  scheduled: { label: "Agendado", variant: "info", icon: LuCalendarClock },
  auto: { label: "Ao encerrar", variant: "success", icon: LuFlag },
};
