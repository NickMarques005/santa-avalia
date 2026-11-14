// Logs, saúde do sistema e armazenamento de arquivos (admin). Espelham os DTOs de /admin/logs, /admin/system e /admin/storage.

export type AdminLogLevel = "info" | "warn" | "error";
export type AdminLogCategory = "http" | "job" | "admin" | "system";

export interface AdminLogItem {
  id: string;
  level: AdminLogLevel;
  category: AdminLogCategory;
  action: string;
  message: string;
  actor?: { uid?: string; email?: string };
  request?: { method?: string; path?: string; status?: number; ip?: string };
  details?: Record<string, unknown>;
  createdAt: string;
}

export interface ListAdminLogsQuery {
  level?: AdminLogLevel;
  category?: AdminLogCategory;
  search?: string;
  from?: string;
  to?: string;
  page?: number;
  limit?: number;
}

export interface AdminLogSummary {
  last24h: Record<AdminLogLevel, number>;
  series: { date: string; info: number; warn: number; error: number }[];
  retentionDays: number;
}

export type SystemStatus = "healthy" | "warning" | "critical";
export type ServiceStatus = "ok" | "slow" | "down";

export interface SystemServiceCheck {
  key: "database" | "redis" | "storage";
  label: string;
  status: ServiceStatus;
  latencyMs: number | null;
  detail: string | null;
}

/** Uma amostra por minuto (última hora): latências em ms (`null` = fora do ar) e memória do Redis. */
export interface SystemHealthSample {
  at: string;
  database: number | null;
  redis: number | null;
  storage: number | null;
  redisUsedBytes: number | null;
}

export interface SystemQueueSnapshot {
  name: string;
  waiting: number;
  active: number;
  delayed: number;
  failed: number;
}

export interface SystemHealth {
  status: SystemStatus;
  statusLabel: string;
  checkedAt: string;
  services: SystemServiceCheck[];
  redis: {
    snapshot: { policy: string | null; usedBytes: number | null; maxBytes: number | null; usedRatio: number | null } | null;
    findings: { code: string; level: "info" | "warn" | "critical"; message: string }[];
  };
  queues: SystemQueueSnapshot[];
  process: {
    uptimeSeconds: number;
    nodeVersion: string;
    environment: string;
    rssBytes: number;
    heapUsedBytes: number;
    heapTotalBytes: number;
    socketClients: number | null;
  };
  errors24h: number;
  warnings24h: number;
  history: SystemHealthSample[];
}

export interface StorageFileItem {
  key: string;
  name: string;
  sizeBytes: number;
  lastModified: string;
  isImage: boolean;
  thumbnailUrl: string | null;
  // Versão maior (grade e painel de detalhes); a miniatura de 96 px fica pequena nesses tamanhos.
  previewUrl: string | null;
  // Nome legível vindo do banco (título do relatório, nome original do anexo); só no Navegar.
  label?: string | null;
}

export interface StorageGroupUsage {
  key: string;
  label: string;
  description: string;
  prefix: string;
  objects: number;
  bytes: number;
}

export interface StorageOverview {
  generatedAt: string;
  totalBytes: number;
  totalObjects: number;
  limitBytes: number | null;
  groups: StorageGroupUsage[];
  largestFiles: StorageFileItem[];
}

export interface StorageOrphanScan {
  generatedAt: string;
  totalObjects: number;
  totalBytes: number;
  scannedDocuments: number;
  items: StorageFileItem[];
}

export type StorageFileKind = "image" | "document" | "video" | "other";
export type StorageFileSort = "recent" | "oldest" | "largest" | "smallest" | "name";
export type StorageFileStatus = "in_use" | "unused";

export interface StorageListItem extends StorageFileItem {
  groupKey: string;
  groupLabel: string;
  kind: StorageFileKind;
  inUse: boolean;
}

export interface StorageFilesQuery {
  page: number;
  limit?: number;
  sort?: StorageFileSort;
  kind?: StorageFileKind;
  status?: StorageFileStatus;
  group?: string;
}

export interface StorageFilesPage {
  items: StorageListItem[];
  total: number;
  totalBytes: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface StorageFolderItem {
  prefix: string;
  name: string;
  // Nome do evento/projeto/avaliação quando a pasta é o id dele.
  label: string | null;
  objects: number;
  bytes: number;
}

export interface StorageBrowseQuery extends Omit<StorageFilesQuery, "group"> {
  prefix: string;
  q?: string;
}

export interface StorageBrowseResult extends StorageFilesPage {
  prefix: string;
  // Nome das pastas-id do caminho aberto, por prefixo (breadcrumb).
  pathLabels: Record<string, string>;
  folders: StorageFolderItem[];
}

// Registro que cita o arquivo (evento, projeto, perfil, formulário…); a lista vem cortada em 20.
export interface StorageUsagePlace {
  type: string;
  typeLabel: string;
  id: string | null;
  name: string | null;
}

export interface StorageFileUsages {
  total: number;
  places: StorageUsagePlace[];
}

export interface StorageDeleteResult {
  deleted: string[];
  skippedInUse: string[];
  failed: string[];
}
