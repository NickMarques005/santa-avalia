import { ReportItem } from "@/shared/types/features/report/report.types";

export interface AdminReportsSectionProps {
    reports: ReportItem[];
    onApprove?: (reportId: string) => void;
    onReject?: (reportId: string) => void;
    onViewAll?: () => void;
}