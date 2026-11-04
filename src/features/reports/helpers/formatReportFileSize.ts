// `fileSizeKb` vem em KB; abaixo de 1 MB fica em KB, acima vira MB com 1 casa. Sem tamanho (ainda não gerado) → "—".
export function formatReportFileSize(kb?: number | null): string {
  if (typeof kb !== "number" || !Number.isFinite(kb) || kb <= 0) return "—";
  if (kb < 1024) return `${Math.round(kb)} KB`;
  return `${(kb / 1024).toFixed(1)} MB`;
}
