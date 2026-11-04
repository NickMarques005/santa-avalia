// Espelho de `reportDocument.types.ts` do backend: o conteúdo (neutro de formato) que originou o arquivo do relatório.
// `GET /reports/:id/preview` devolve exatamente isto — a prévia da tela de detalhe renderiza o mesmo conteúdo que os
// renderizadores (CSV/PDF/XLSX/Word) formataram, não uma suposição de como o arquivo ficou.

export type ReportCell = string | number | boolean | null;

export type ReportValueKind = "text" | "integer" | "score" | "percent" | "date";

export interface ReportColumn {
  key: string;
  label: string;
  kind?: ReportValueKind;
  align?: "left" | "right" | "center";
  weight?: number;
}

export type ReportRow = Record<string, ReportCell>;

export interface ReportKeyValueEntry {
  label: string;
  value: ReportCell;
  kind?: ReportValueKind;
}

export type ReportPart =
  | { type: "heading"; text: string }
  | { type: "keyValue"; entries: ReportKeyValueEntry[] }
  | { type: "table"; columns: ReportColumn[]; rows: ReportRow[]; highlightRows?: number[]; totalRows?: number[] }
  | { type: "paragraphs"; items: string[] }
  | { type: "note"; tone: "info" | "muted"; text: string }
  | { type: "barChart"; title?: string; items: { label: string; value: number; max: number }[]; valueKind: ReportValueKind }
  | { type: "columnChart"; title?: string; bins: { label: string; value: number }[]; xLabel: string; yLabel: string }
  | {
      type: "scatterChart";
      title?: string;
      points: { label: string; x: number; y: number }[];
      xLabel: string;
      yLabel: string;
      xMax?: number;
      yMax?: number;
    };

export interface ReportSection {
  id: string;
  title: string;
  sheetName?: string;
  description?: string;
  parts: ReportPart[];
}

export interface ReportContent {
  title: string;
  subtitle: string | null;
  generatedAt: string;
  sections: ReportSection[];
}
