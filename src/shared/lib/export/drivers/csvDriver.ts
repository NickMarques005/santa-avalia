/**
 * csvDriver.ts
 *
 * Driver de exportação para CSV.
 * Zero dependências externas — usa Blob + URL.createObjectURL.
 * BOM UTF-8 garante abertura correta no Excel (especialmente no Windows).
 */

import type { CsvExportPayload, Cell } from "../types";
import { isStyledCell } from "../types";

// Helpers internos

const getCellValue = (cell: Cell): string => {
  if (cell === undefined || cell === null) return "";

  let raw: string;

  if (isStyledCell(cell)) {
    const v = cell.value;
    if (v === undefined || v === null) return "";
    if (v instanceof Date) return v.toLocaleDateString("pt-BR");
    raw = String(v);
  } else if (cell instanceof Date) {
    raw = cell.toLocaleDateString("pt-BR");
  } else {
    raw = String(cell);
  }

  return raw;
};

/**
 * Escapa um valor para CSV:
 * - Se contém delimiter, aspas ou quebra de linha → envolve em aspas duplas
 * - Aspas internas são escapadas dobrando ("")
 */
const escapeCell = (value: string, delimiter: string): string => {
  const needsQuoting =
    value.includes(delimiter) ||
    value.includes('"') ||
    value.includes("\n") ||
    value.includes("\r");

  if (!needsQuoting) return value;
  return `"${value.replace(/"/g, '""')}"`;
};

// Driver público

export const csvDriver = (payload: CsvExportPayload): void => {
  const { sheet, delimiter = ";", encoding = "utf-8-bom" } = payload;

  const lines: string[] = [];

  // Metadado (opcional)
  if (sheet.metaRow) {
    lines.push(escapeCell(sheet.metaRow, delimiter));
    lines.push(""); // linha em branco
  }

  // Cabeçalho
  const header = sheet.columns
    .map((col) => escapeCell(col.label, delimiter))
    .join(delimiter);
  lines.push(header);

  // Linhas de dados
  for (const row of sheet.rows) {
    const line = sheet.columns
      .map((col) => escapeCell(getCellValue(row[col.key]), delimiter))
      .join(delimiter);
    lines.push(line);
  }

  const csvContent = lines.join("\r\n"); // CRLF para compatibilidade Windows/Excel

  // BOM UTF-8 → garante que o Excel abre corretamente caracteres acentuados
  const bom = encoding === "utf-8-bom" ? "\uFEFF" : "";
  const blob = new Blob([bom + csvContent], {
    type: "text/csv;charset=utf-8;",
  });

  triggerDownload(blob, `${payload.filename}.csv`);
};

// Utilitário de download

export const triggerDownload = (blob: Blob, filename: string): void => {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.style.display = "none";
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);

  // Revoga a URL após 60s para liberar memória
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
};