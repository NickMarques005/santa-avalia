import { LuDownload, LuEye, LuShare2, LuTrash2 } from "react-icons/lu";
import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import type { ReportItem } from "@/features/reports/types/report.types";
import { canDownloadReport, canShareReport } from "@/features/reports/hooks/useReportActions";

export type ReportRowActionType = "open" | "download" | "share" | "delete";

export interface ReportItemActionHandlers {
  onOpenReport?: (report: ReportItem) => void;
  onDownloadReport?: (report: ReportItem) => void;
  onShareReport?: (report: ReportItem) => void;
  onDeleteReport?: (report: ReportItem) => void;
}

// Baixar/compartilhar seguem o mesmo estado que o backend aceita (ver useReportActions). A listagem do evento já
// exige canGenerateReports, então excluir não precisa de outro gate aqui — o backend ainda limita a dono/admin.
export function getReportItemActions(report: ReportItem): ActionDropdownOption<ReportRowActionType>[] {
  const actions: ActionDropdownOption<ReportRowActionType>[] = [
    { label: "Abrir", value: "open", icon: LuEye },
  ];
  if (canDownloadReport(report)) actions.push({ label: "Baixar", value: "download", icon: LuDownload });
  if (canShareReport(report)) actions.push({ label: "Compartilhar", value: "share", icon: LuShare2 });
  actions.push({ label: "Excluir", value: "delete", icon: LuTrash2, variant: "danger" });
  return actions;
}

export function handleReportItemAction(
  action: ReportRowActionType,
  report: ReportItem,
  handlers?: ReportItemActionHandlers,
) {
  switch (action) {
    case "open":
      return handlers?.onOpenReport?.(report);
    case "download":
      return handlers?.onDownloadReport?.(report);
    case "share":
      return handlers?.onShareReport?.(report);
    case "delete":
      return handlers?.onDeleteReport?.(report);
  }
}
