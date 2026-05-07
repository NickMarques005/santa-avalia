export type FileFormat = "pdf" | "csv" | "xlsx";

export type FileActivityTrend = "up" | "down" | "flat";

export interface FileFormatBreakdown {
  format: FileFormat;
  count: number;
  pct: number;
}

export interface DailyFileActivity {
  label: string;
  exports: number;
  imports: number;
}

export interface FileActivityData {
  totalExports: number;
  totalImports: number;
  totalSizeMb: number;
  topUser: string;
  topUserCount: number;
  trend: FileActivityTrend;
  trendPct: number;
  byFormat: FileFormatBreakdown[];
  byDay: DailyFileActivity[];
}