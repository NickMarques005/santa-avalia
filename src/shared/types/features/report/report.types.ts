export type ReportMetricKey =
  | "avg_score"
  | "count_evaluations"
  | "avg_by_project"
  | "avg_by_discipline"
  | "custom_expression";

export type ReportMetricOptions =
  | { field: string; aggregation: "avg" | "sum" | "count" }
  | { expression: string; weight?: number }
  | { range?: [number, number]; precision?: number };

export interface ReportMetric {
  id: string;
  metric: ReportMetricKey;
  label: string;
  options?: ReportMetricOptions;
}

export type GroupByType = "project" | "discipline" | "event" | null;

export type ReportStatus = "ready" | "scheduled" | "failed" | "draft" | "running";

export interface ReportTemplate {
  id: string;
  title: string;
  description?: string;
  metrics: ReportMetric[];
  groupBy?: GroupByType;
  filters?: {
    eventId?: string;
    dateRange?: { start: string; end: string };
    disciplineId?: string;
  };
  createdBy?: string;
  createdAt?: string;
  updatedAt?: string;
  version?: number;
}

export interface ReportItem {
  id: string;
  title: string;
  description?: string;
  metrics: ReportMetric[];
  groupBy?: GroupByType;
  filters?: {
    eventId?: string;
    dateRange?: { start: string; end: string };
    disciplineId?: string;
    projectId?: string;
  };
  createdBy?: string;
  createdAt?: string;
  updatedAt?: string;
  lastRunAt?: string;
  version?: number;
  // UI-only / infra
  status?: ReportStatus;
  format?: "pdf" | "csv" | "xlsx";
  fileSizeKb?: number | null;
  previewSnapshot?: string;
}

export interface CompactReportView {
  id: string;
  title: string;
  description?: string;
  status?: ReportStatus;
  format?: "pdf" | "csv" | "xlsx";
}