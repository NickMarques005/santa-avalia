import { ReportItem } from "@/features/reports/types/report.types";

export interface DefaultReportGridCardProps {
  report: ReportItem;
  className?: string;
  onToggleMenu?: () => void;
}