import { ReportType } from "./report.types";

export interface ReportTypeCount {
  type: ReportType;
  count: number;
  lastGeneratedAt?: string | null;
  exportedCount: number;
}

export interface ReportOverviewData {
  total: number;
  totalExported: number;
  counts: ReportTypeCount[];
}
