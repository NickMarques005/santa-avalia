import type {
  ReportContext,
  ReportFormatType,
  ReportItem,
  ReportListOrigin,
  ReportListSort,
  ReportStatus,
  ReportType,
} from "@/features/reports/types/report.types";

// Lifecycle (pills da página de gerenciamento)

// "Todos" = salvos + em andamento + falhos; os efêmeros (link de 1h do avaliador) só aparecem em "ephemeral".
export type AdminReportLifecycleFilter =
  | "all"
  | "saved"
  | "in_progress"
  | "failed"
  | "ephemeral";

// Entidades

export interface AdminReportItem extends ReportItem {
  createdByAvatar: string | null;
  activeShareCount: number;
  // requested/generating sem andamento há mais de 15 min.
  isStuck: boolean;
}

/**
 * Relatório na lixeira — deletedAt sempre presente; `purgeAt` é quando a purga automática o apaga de vez.
 */
export interface BinReportItem extends AdminReportItem {
  deletedAt: string;
  deletedBy: string | null;
  deletedByName: string | null;
  purgeAt: string;
}

// Query params

export interface ListAdminReportsQuery {
  search?: string;
  lifecycle?: AdminReportLifecycleFilter;
  type?: ReportType;
  format?: ReportFormatType;
  status?: ReportStatus;
  origin?: ReportListOrigin;
  // Evento ou apresentação.
  context?: ReportContext;
  eventId?: string;
  createdBy?: string;
  // AAAA-MM-DD (dia inteiro, fuso do admin)
  from?: string;
  to?: string;
  sharedOnly?: boolean;
  sort?: ReportListSort;
  page?: number;
  limit?: number;
}

export interface ListBinReportsQuery {
  search?: string;
  type?: ReportType;
  format?: ReportFormatType;
  deletedBy?: string;
  page?: number;
  limit?: number;
}

// Stats

export interface AdminReportSeriesPoint {
  date: string;
  manual: number;
  scheduled: number;
  auto: number;
}

export interface AdminReportStats {
  total: number;
  persisted: number;
  failed: number;
  inProgress: number;
  stuck: number;
  // falhos + travados — o banner "precisam de atenção"
  attention: number;
  storageKb: number;
  last30d: { total: number; series: AdminReportSeriesPoint[] };
  byType: Partial<Record<ReportType, number>>;
  byFormat: Partial<Record<ReportFormatType, number>>;
  byOrigin: Record<ReportListOrigin, number>;
  topEventsByStorage: {
    eventId: string;
    eventName: string;
    sizeKb: number;
    count: number;
  }[];
  activeShares: number;
  activeSchedules: number;
  trash: { count: number; sizeKb: number };
}

export interface AdminReportFilterOptions {
  events: { id: string; name: string }[];
  creators: { id: string; name: string }[];
}

export interface AdminReportBinStats {
  count: number;
  sizeKb: number;
  expiringSoonCount: number;
}

// Resultado de operações em lote

export interface BulkTrashReportsResult {
  movedCount: number;
  // ignorados: inexistentes, já na lixeira, em andamento ou efêmeros
  notFoundIds?: string[];
}

export interface BulkRevokeReportSharesResult {
  revokedCount: number;
  notFoundIds?: string[];
}

export interface BulkRestoreReportsResult {
  restoredCount: number;
  notFoundIds?: string[];
}

export interface RestoreAllReportsResult {
  restoredCount: number;
}

export interface BulkPermanentDeleteReportsResult {
  deletedCount: number;
  notFoundIds?: string[];
}

export interface EmptyReportsBinResult {
  deletedCount: number;
}
