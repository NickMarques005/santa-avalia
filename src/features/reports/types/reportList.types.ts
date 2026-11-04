import type {
  ReportFormatType,
  ReportListOrigin,
  ReportListSort,
  ReportType,
} from "@/features/reports/types/report.types";

// Valores dos controles de listagem de relatórios (biblioteca e Recursos → Relatórios do evento).
export type ReportListViewType = "grid" | "list";

export type ReportSortValue = ReportListSort;

export type ReportTypeFilterValue = "all" | ReportType;

export type ReportFormatFilterValue = "all" | ReportFormatType;

export type ReportOriginFilterValue = "all" | ReportListOrigin;
