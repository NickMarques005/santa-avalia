export type FileExtension = "docx" | "csv" | "xlsx" | "pdf";

export type FileCategory =
  | "report"
  | "form_template"
  | "evaluation"
  | "form_structure"
  | "audit"
  | "other";

export type FileVisibility = "private" | "public" | "event";

export type FileStatus =
  | "queued"
  | "processing"
  | "ready"
  | "failed"
  | "approved"
  | "pendingApproval"
  | "published"
  | "archived";

export interface FileVersion {
  id: string;
  version: number;
  sizeKb: number;
  createdAt: string;
  status?: FileStatus;
  notes?: string;
}

export interface FilePreviewPoint {
  label: string;
  value: number;
}

export interface FileMetadata {
  pages?: number; // para pdf/docx
  rows?: number; // para csv/xlsx
  columns?: number;
  detectedSchema?: Record<string, string>; // coluna => tipo
}

export interface AppFile {
  id: string;
  name: string; // nome do arquivo no storage
  title?: string; // título amigável
  description?: string;
  extension: FileExtension;
  category: FileCategory;
  visibility?: FileVisibility;
  ownerId?: string;
  ownerName?: string;
  eventId?: string | null;
  projectId?: string | null;
  sizeKb: number;
  createdAt: string;
  updatedAt?: string;
  status: FileStatus;
  processingProgress?: number; // 0-100 quando em processing
  tags?: string[];
  versions?: FileVersion[];
  previewUrl?: string; // se tiver preview estático
  previewSnapshot?: FilePreviewPoint[]; // mini-dataset para mini-chart/preview
  metadata?: FileMetadata;
  folderId?: string | null;
}

export interface FilePreview {
  file: File;
  preview: string;
  isImage: boolean;
}