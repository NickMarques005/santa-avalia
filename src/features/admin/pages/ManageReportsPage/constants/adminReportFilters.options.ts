import { LuCircleCheck, LuCircleX, LuClock, LuGlobe, LuLoader } from "react-icons/lu";
import type { CategoryItem } from "@/shared/types/controls/category.types";
import type { SelectDropdownOption } from "@/shared/types/components/dropdown.types";
import { REPORT_STATUS_CONFIG } from "@/features/admin/constants/report-status.map.labels";
import type { ReportContext, ReportStatus } from "@/features/reports/types/report.types";
import { REPORT_CONTEXT_CONFIG } from "@/features/reports/constants/reportContext.constants";
import type { AdminReportLifecycleFilter } from "@/features/admin/types/adminReport.types";
import type { AdminReportStatusFilterValue } from "../hooks/useAdminReportFilters";

// "Todos" não inclui os efêmeros (link de 1h do avaliador) — eles ficam no pill "Efêmeros".
export const ADMIN_REPORT_LIFECYCLE_CATEGORIES: CategoryItem<AdminReportLifecycleFilter>[] = [
  { label: "Todos", value: "all", icon: LuGlobe },
  { label: "Salvos", value: "saved", icon: LuCircleCheck },
  { label: "Em andamento", value: "in_progress", icon: LuLoader },
  { label: "Falhas", value: "failed", icon: LuCircleX },
  { label: "Efêmeros", value: "ephemeral", icon: LuClock },
];

const STATUSES = Object.keys(REPORT_STATUS_CONFIG) as ReportStatus[];

export const ADMIN_REPORT_STATUS_OPTIONS: SelectDropdownOption<AdminReportStatusFilterValue>[] = [
  { label: "Todos os status", value: "all" },
  ...STATUSES.map((status) => ({ label: REPORT_STATUS_CONFIG[status].label, value: status })),
];

export type AdminReportContextFilterValue = ReportContext | "all";

export const ADMIN_REPORT_CONTEXT_OPTIONS: SelectDropdownOption<AdminReportContextFilterValue>[] = [
  { label: "Eventos e apresentações", value: "all" },
  ...(Object.keys(REPORT_CONTEXT_CONFIG) as ReportContext[]).map((context) => ({
    label: REPORT_CONTEXT_CONFIG[context].label,
    value: context,
    icon: REPORT_CONTEXT_CONFIG[context].icon,
  })),
];

// Eventos/autores com relatórios vêm do servidor (`GET /admin/reports/filter-options`).
export const buildAllOption = (label: string, options: { id: string; name: string }[] = []): SelectDropdownOption<string>[] => [
  { label, value: "all" },
  ...options.map((o) => ({ label: o.name, value: o.id })),
];
