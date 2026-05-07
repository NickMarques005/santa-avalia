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

/**
 * Tipo do relatório — define o escopo do que está sendo reportado.
 * - evaluation: relatório de uma avaliação individual (avaliador × projeto)
 * - project: consolidado de todas as avaliações de um projeto
 * - event: visão geral de todo o evento (todos os projetos + avaliações)
 * - comparative: ranking/comparação entre projetos de um evento
 */
export type ReportType = "evaluation" | "project" | "event" | "comparative";

/** Formato de exportação do arquivo gerado */
export type ReportFormatType = "pdf" | "csv" | "xlsx";

/** Status do ciclo de vida do relatório — sem aprovação/rejeição */
export type ReportStatus = "generated" | "exported";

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
  type: ReportType;
  description?: string;
  metrics?: ReportMetric[];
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
  status?: ReportStatus;
  format?: ReportFormatType;
  fileSizeKb?: number | null;
  previewSnapshot?: string;
  eventName?: string;
  sizeLabel?: string;
}

export interface CompactReportView {
  id: string;
  title: string;
  type: ReportType;
  description?: string;
  status?: ReportStatus;
  format?: ReportFormatType;
}