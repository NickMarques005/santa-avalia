import { FileActivityData } from "../types/features/file/file-activity.types";

export const mockFileActivityData: FileActivityData = {
  totalExports: 47,
  totalImports: 12,
  totalSizeMb: 138.4,
  topUser: "Rafael Andrade",
  topUserCount: 11,
  trend: "up",
  trendPct: 23,
  byFormat: [
    { format: "pdf", count: 24, pct: 51 },
    { format: "csv", count: 14, pct: 30 },
    { format: "xlsx", count: 9, pct: 19 },
  ],
  byDay: [
    { label: "seg", exports: 5, imports: 1 },
    { label: "ter", exports: 11, imports: 3 },
    { label: "qua", exports: 7, imports: 2 },
    { label: "qui", exports: 14, imports: 4 },
    { label: "sex", exports: 6, imports: 1 },
    { label: "sáb", exports: 2, imports: 0 },
    { label: "dom", exports: 2, imports: 1 },
  ],
};
