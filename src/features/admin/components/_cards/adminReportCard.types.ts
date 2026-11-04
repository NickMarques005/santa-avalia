import type {
  AdminReportItem,
  BinReportItem,
} from "@/features/admin/types/adminReport.types";

export type AdminReportCardMode = "manage" | "bin";

export type AdminReportCardReport = AdminReportItem | BinReportItem;

export type AdminReportMenuAction =
  | "view"
  | "preview"
  | "download"
  | "share"
  | "go_event"
  | "retry"
  | "trash"
  | "restore"
  | "permanent_delete";

export type AdminReportCardActionHandler = (
  action: AdminReportMenuAction,
  report: AdminReportCardReport,
) => void;

// Props comuns dos cards (grade) e das linhas da lixeira.
export interface AdminReportCardBaseProps {
  report: AdminReportCardReport;
  selectionMode?: boolean;
  isSelected?: boolean;
  isPending?: boolean;
  onToggleSelect?: (id: string) => void;
  onAction: AdminReportCardActionHandler;
}
