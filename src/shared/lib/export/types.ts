
// Formatos suportados

export type ExportFormat = "xlsx" | "csv" | "pdf";

// Estrutura de célula (Excel / PDF tabular)

export type CellValue = string | number | boolean | Date | null | undefined;

export interface CellStyle {
  bold?: boolean;
  italic?: boolean;
  fontSize?: number;
  color?: string;       // hex sem '#', ex: "FFFFFF"
  bgColor?: string;     // hex sem '#', ex: "4F46E5"
  align?: "left" | "center" | "right";
  wrap?: boolean;
}

export interface StyledCell {
  value: CellValue;
  style?: CellStyle;
}

// Célula pode ser valor direto ou valor com estilo
export type Cell = CellValue | StyledCell;

export const isStyledCell = (cell: Cell): cell is StyledCell =>
  typeof cell === "object" &&
  cell !== null &&
  !(cell instanceof Date) &&
  "value" in cell;

// Estrutura de coluna

export interface ExportColumn {
  key: string;
  label: string;
  width?: number;       // largura em caracteres (Excel) ou pontos (PDF)
  style?: CellStyle;    // estilo aplicado a todas as células da coluna
}

// Linha de dados

export type ExportRow = Record<string, Cell>;

// Aba (sheet) — unidade de dados para Excel

export interface ExportSheet {
  name: string;
  columns: ExportColumn[];
  rows: ExportRow[];
  /** Linha de metadado exibida acima do cabeçalho (ex: "Exportado em ...") */
  metaRow?: string;
  /** Congelar primeira linha (cabeçalho) ao rolar */
  freezeHeader?: boolean;
}

// Payload para cada driver

export interface XlsxExportPayload {
  filename: string;
  sheets: ExportSheet[];
  theme?: XlsxThemeId;
  /** Metadado global do arquivo (autor, empresa) */
  meta?: {
    author?: string;
    company?: string;
    subject?: string;
  };
}

export interface CsvExportPayload {
  filename: string;
  /** CSV usa sempre a primeira sheet */
  sheet: ExportSheet;
  delimiter?: "," | ";" | "\t";
  encoding?: "utf-8" | "utf-8-bom"; // BOM garante abertura correta no Excel
}

export interface PdfTableExportPayload {
  filename: string;
  title?: string;
  subtitle?: string;
  sheets: ExportSheet[];
  orientation?: "portrait" | "landscape";
  /** Logo em base64 */
  logoBase64?: string;
  meta?: {
    author?: string;
    institution?: string;
    exportedAt?: string;
  };
}

// Adapter — contrato que cada feature implementa

export interface ExportAdapter<TFormat extends ExportFormat> {
  format: TFormat;
  payload: TFormat extends "xlsx"
    ? XlsxExportPayload
    : TFormat extends "csv"
      ? CsvExportPayload
      : PdfTableExportPayload;
}

// Resultado da exportação

export type ExportResult =
  | { success: true; filename: string }
  | { success: false; error: string };

// Opções do hook useExport

export interface UseExportOptions {
  onSuccess?: (filename: string) => void;
  onError?: (error: string) => void;
}

export type XlsxThemeId =
  | "none"
  | "blue"
  | "indigo"
  | "green"
  | "orange"
  | "yellow"
  | "red"
  | "purple";

export interface XlsxTheme {
  id: XlsxThemeId;
  label: string;
  // Cor do fundo do cabeçalho (hex sem #)
  headerBg: string;
  // Cor do texto do cabeçalho (hex sem #)
  headerText: string;
  // Cor da linha alternada (hex sem #)
  rowAltBg: string;
  // Cor da borda (hex sem #)
  borderColor: string;
  // Cor de preview para o seletor de UI
  previewColor: string;
}