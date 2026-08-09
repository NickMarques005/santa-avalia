import { ReportItem } from "@/features/reports/types/report.types";

export interface AdminReportsSectionProps {
    reports: ReportItem[];
    onApprove?: (reportId: string) => void;
    onReject?: (reportId: string) => void;
    onViewAll?: () => void;
}