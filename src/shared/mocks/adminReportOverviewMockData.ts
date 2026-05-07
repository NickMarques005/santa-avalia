import { ReportOverviewData } from "@/shared/types/features/report/report-overview.types";

export const mockReportOverviewData: ReportOverviewData = {
  total: 18,
  totalExported: 11,
  counts: [
    {
      type: "evaluation",
      count: 7,
      exportedCount: 5,
      lastGeneratedAt: new Date(Date.now() - 20 * 60 * 1000).toISOString(),
    },
    {
      type: "project",
      count: 5,
      exportedCount: 3,
      lastGeneratedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    },
    {
      type: "event",
      count: 4,
      exportedCount: 2,
      lastGeneratedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      type: "comparative",
      count: 2,
      exportedCount: 1,
      lastGeneratedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    },
  ],
};