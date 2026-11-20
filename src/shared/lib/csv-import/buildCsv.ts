import Papa from "papaparse";
import type { ImportIssue, ImportRecord } from "./types";

// Excel executa célula que começa com = + - @ como fórmula (CSV injection).
const neutralize = (cell: string) => (/^[=+\-@\t\r]/.test(cell) ? `'${cell}` : cell);

/** CSV com BOM e `;` — abre com acentos e colunas certas no Excel pt-BR. */
export function buildCsv(rows: string[][]): Blob {
  const text = Papa.unparse(rows.map((row) => row.map(neutralize)), { delimiter: ";" });
  return new Blob([String.fromCharCode(0xfeff), text], { type: "text/csv;charset=utf-8" });
}

/**
 * Linhas que não entraram, com o cabeçalho original + coluna "erro": o usuário
 * corrige e reimporta o próprio arquivo.
 */
export function buildRejectedRowsCsv(headers: string[], records: ImportRecord[], issues: ImportIssue[]): Blob {
  const messages = new Map<number, string[]>();
  for (const issue of issues) {
    if (issue.level !== "error") continue;
    messages.set(issue.line, [...(messages.get(issue.line) ?? []), issue.message]);
  }
  const rows = records
    .filter((r) => messages.has(r.line))
    .map((r) => [...headers.map((_, i) => r.cells[i] ?? ""), messages.get(r.line)!.join(" | ")]);
  return buildCsv([[...headers, "erro"], ...rows]);
}
