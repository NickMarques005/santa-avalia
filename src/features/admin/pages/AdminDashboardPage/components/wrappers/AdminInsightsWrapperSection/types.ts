import { ReportItem } from "@/shared/types/features/report/report.types";
import { SystemLog } from "@/shared/types/features/logs/log.types";

export interface AdminInsightsWrapperSectionProps {
  logs: SystemLog[];
  reports: ReportItem[];
  onViewAllLogs?: () => void;
  onViewAllReports?: () => void;
  onApproveReport?: (reportId: string) => void;
  onRejectReport?: (reportId: string) => void;
}
