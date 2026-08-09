import { ReportItem } from "@/features/reports/types/report.types";

export interface MobileEventReportsListProps {
  reports: ReportItem[];
  onClickReport: (id?: string | undefined) => void;
}