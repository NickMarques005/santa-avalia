import { ReportItem } from "@/features/reports/types/report.types";
export interface CompactHorizontalReportCardProps {
  report: ReportItem;
  className?: string;
  onClick?: () => void;
  onView?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  onDownload?: () => void;
}