import { ReportItem } from "@/shared/types/features/report/report.types";

export interface MobileEventReportsListProps {
  reports: ReportItem[];
  onClickReport: (id?: string | undefined) => void;
}