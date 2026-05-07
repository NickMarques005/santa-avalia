import { ReportItem } from "@/shared/types/features/report/report.types";
export interface CompactHorizontalReportCardProps {
  report: ReportItem;
  className?: string;
  onClick?: () => void;
  onView?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  onDownload?: () => void;
}