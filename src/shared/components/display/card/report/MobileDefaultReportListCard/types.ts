import { ReportItem } from "@/shared/types/features/report/report.types";

export interface MobileDefaultReportListCardProps {
  report: ReportItem;
  className?: string;
  onToggleMenu?: () => void;
  onClick?: () => void;
  cardHeight?: number | string;
}