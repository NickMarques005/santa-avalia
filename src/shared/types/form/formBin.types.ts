// Item da lixeira de formulários (GET forms/bin | events/:eventId/forms/bin)
export interface FormBinItem {
  id: string;
  title: string;
  description: string;
  type: "single" | "event";
  status: string;
  eventId: string | null;
  themeColor: string | null;
  formSnapshotUrl: string | null;
  deletedAt: string | null;
  deletedBy: { id: string; name: string } | null;
  // null = excluído antes de a lixeira existir e ainda sem prazo
  trashExpiresAt: string | null;
}

export interface FormBinStats {
  count: number;
  expiringSoonCount: number;
}

export type FormBinSort = "recent" | "oldest" | "expiring" | "title";

export interface FormBinRestoreManyResult {
  restoredCount: number;
  notFoundIds: string[];
}

export interface FormBinDeleteManyResult {
  deletedCount: number;
  notFoundIds: string[];
}
