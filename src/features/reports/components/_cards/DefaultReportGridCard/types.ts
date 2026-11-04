import { ReportItem } from "@/features/reports/types/report.types";
import type { ActionDropdownOption } from "@/shared/types/components/dropdown.types";

export interface DefaultReportGridCardProps {
  report: ReportItem;
  className?: string;
  onClick?: () => void;
  menuOptions?: ActionDropdownOption[];
  // Atalhos do hover no preview — só aparecem se o handler existe e o estado do relatório permite.
  onDownload?: (report: ReportItem) => void;
  onShare?: (report: ReportItem) => void;
  // Versão enxuta pro mobile (2 por linha): preview menor, sem peças/ações de hover.
  compact?: boolean;
}
