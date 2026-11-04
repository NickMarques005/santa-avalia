import type { AdminEventItem } from "@/features/events/types/event.item.types";
import type { EventStatus } from "@/features/events/types/event.structure.types";

// Lifecycle (gestão administrativa)

export type AdminEventLifecycleFilter = "all" | "active" | "archived";

// Entidades

/**
 * Evento na lixeira — deletedAt sempre presente.
 */
export interface BinEventItem extends AdminEventItem {
  deletedAt: string;
  deletedBy?: string;
}

// Query params

export interface ListAdminEventsQuery {
  search?: string;
  status?: EventStatus;
  lifecycle?: AdminEventLifecycleFilter;
  page?: number;
  limit?: number;
}

export interface ListBinEventsQuery {
  search?: string;
  page?: number;
  limit?: number;
}

// Stats

export interface AdminEventManagementStats {
  totalEvents: number;
  activeEvents: number;
  archivedEvents: number;
  inProgressEvents: number;
  draftEvents: number;
}

// Resultado de operações em lote

export interface RestoreAllEventsResult {
  restoredCount: number;
}

export interface EmptyEventsBinResult {
  deletedCount: number;
}

export interface BulkArchiveEventsResult {
  archivedCount: number;
  notFoundIds?: string[];
}

export interface BulkUnarchiveEventsResult {
  unarchivedCount: number;
  notFoundIds?: string[];
}

export interface BulkTrashEventsResult {
  movedCount: number;
  notFoundIds?: string[];
}

export interface BulkRestoreEventsResult {
  restoredCount: number;
  notFoundIds?: string[];
}

export interface BulkPermanentDeleteEventsResult {
  deletedCount: number;
  notFoundIds?: string[];
}
