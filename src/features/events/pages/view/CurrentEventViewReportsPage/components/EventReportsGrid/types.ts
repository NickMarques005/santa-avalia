import { ReportItem } from "@/features/reports/types/report.types";

export interface EventReportsGridProps {
  reports: ReportItem[];
  initialLoading?: boolean;
  onClickReport?: (id?: string) => void;
}