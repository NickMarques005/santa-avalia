// Armazenamento agregado em KB → "340 KB", "120 MB", "1,8 GB" (vírgula decimal). Para um arquivo só, use formatReportFileSize.
export function formatStorageSize(kb?: number | null): string {
  if (typeof kb !== "number" || !Number.isFinite(kb) || kb <= 0) return "0 KB";
  if (kb < 1024) return `${Math.round(kb)} KB`;
  const mb = kb / 1024;
  if (mb < 1024) return `${mb >= 100 ? Math.round(mb) : mb.toFixed(1).replace(".", ",")} MB`;
  return `${(mb / 1024).toFixed(1).replace(".", ",")} GB`;
}
