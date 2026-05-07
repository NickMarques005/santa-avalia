import { ReportItem } from "@/shared/types/features/report/report.types";

export interface EventReportsGridProps {
  reports: ReportItem[];
  initialLoading?: boolean;
  onClickReport?: (id?: string) => void;
}