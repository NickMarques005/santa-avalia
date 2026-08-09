import { ReportItem } from "@/features/reports/types/report.types";
import { SystemLog } from "@/features/log/types/log.types";

export interface AdminInsightsWrapperSectionProps {
  logs: SystemLog[];
  reports: ReportItem[];
  onViewAllLogs?: () => void;
  onViewAllReports?: () => void;
  onApproveReport?: (reportId: string) => void;
  onRejectReport?: (reportId: string) => void;
}
