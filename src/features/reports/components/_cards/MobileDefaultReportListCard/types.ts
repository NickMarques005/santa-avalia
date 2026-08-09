import { ReportItem } from "@/features/reports/types/report.types";

export interface MobileDefaultReportListCardProps {
  report: ReportItem;
  className?: string;
  onToggleMenu?: () => void;
  onClick?: () => void;
  cardHeight?: number | string;
}