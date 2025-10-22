import { ReportItem } from "@/shared/types/features/report/report.types";

export interface DefaultReportGridCardProps {
  report: ReportItem;
  className?: string;
  onToggleMenu?: () => void;
}