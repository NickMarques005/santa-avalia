import { LuDownload, LuEye, LuShare2, LuTrash2 } from "react-icons/lu";
import type { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import type { ReportItem } from "@/features/reports/types/report.types";
import { canDownloadReport, canShareReport } from "@/features/reports/hooks/useReportActions";

interface ReportMenuActions {
  onView?: (report: ReportItem) => void;
  onDownload?: (report: ReportItem) => void;
  onShare?: (report: ReportItem) => void;
  onDelete?: (report: ReportItem) => void;
}

// Menu de ações dos cards da biblioteca. Cada ação só aparece se o handler foi
// passado E o estado do relatório permite (baixar: ready/persisted; compartilhar:
// persisted não restrito) — a mesma régua que o backend aplica.
export function buildReportMenuOptions(
  report: ReportItem,
  { onView, onDownload, onShare, onDelete }: ReportMenuActions,
): ActionDropdownOption[] {
  const options: ActionDropdownOption[] = [];

  if (onView) {
    options.push({ value: "view", label: "Ver detalhes", icon: LuEye, onClick: () => onView(report) });
  }
  if (onDownload && canDownloadReport(report)) {
    options.push({ value: "download", label: "Baixar", icon: LuDownload, onClick: () => onDownload(report) });
  }
  if (onShare && canShareReport(report)) {
    options.push({ value: "share", label: "Compartilhar", icon: LuShare2, onClick: () => onShare(report) });
  }
  if (onDelete) {
    options.push({ value: "delete", label: "Excluir", icon: LuTrash2, onClick: () => onDelete(report), variant: "danger" });
  }

  return options;
}
