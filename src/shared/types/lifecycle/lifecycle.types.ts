/**
 * Campos para soft-delete (remoção lógica).
 */
export interface SoftDeleteFields {
  isDeleted?: boolean;
  deletedAt?: string | null;
  deletedBy?: string | null;
}

/**
 * Campos para arquivamento (ocultar do fluxo usual mas manter histórico).
 */
export interface ArchiveFields {
  isArchived?: boolean;
  archivedAt?: string | null;
  archivedBy?: string | null;
  archiveReason?: string | null;
}

/**
 * Combinação útil para modelos que precisam dos dois comportamentos.
 */
export type LifecycleFields = SoftDeleteFields & ArchiveFields;

/**
 * Helper genérico para usar em tipos de documento
 */
export type WithLifecycle<T> = T & LifecycleFields;