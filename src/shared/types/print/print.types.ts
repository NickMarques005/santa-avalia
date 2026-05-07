/**
 * Tipos genéricos para funcionalidades de impressão no app
 * Reutilizáveis para forms, documentos, relatórios, etc.
 */

// Opções para impressão de documento
export interface PrintDocumentOptions {
  htmlContent: string;
  docTitle?: string;
  printCss?: string;
  openPreview?: boolean;
  timeout?: number;
  onStatusChange?: (status: PrintStatus) => void;
}

// Tamanhos de página suportados
export type PageSize = "A4" | "Letter" | "Legal" | "A3";

// Orientação da página
export type PageOrientation = "portrait" | "landscape";

// Qualidade da impressão
export type PrintQuality = "draft" | "normal" | "high";

// Tamanhos de espaços para resposta
export type AnswerSpaceSize = "small" | "medium" | "large";

// Configurações de margens
export interface PrintMargins {
  top: string; // ex: "16mm"
  right: string;
  bottom: string;
  left: string;
}

// Configurações genéricas de impressão
export interface BasePrintOptions {
  // Layout
  pageSize: PageSize;
  orientation: PageOrientation;
  margins?: PrintMargins;

  // Qualidade
  quality: PrintQuality;

  // Header/Footer
  includeHeader: boolean;
  includeFooter: boolean;
  headerText?: string;
  footerText?: string;

  // Metadados
  title?: string;
  author?: string;
  date?: string;

  // Comportamento
  openPreview: boolean; // Abre em nova aba antes de imprimir
}

// Tipo de documento
export type PrintDocumentType = "form" | "report" | "document";

// Estado de impressão
export type PrintStatus =
  | "idle"
  | "preparing"
  | "rendering"
  | "ready"
  | "printing"
  | "completed"
  | "error";

// Resultado de impressão
export interface PrintResult {
  success: boolean;
  status: PrintStatus;
  error?: Error;
  timestamp: string;
}

// Metadados de documento impresso
export interface PrintedDocumentMetadata {
  title: string;
  generatedAt: string;
  generatedBy?: string;
  documentId?: string;
  version?: string;
}

// Configuração de quebras de página
export interface PageBreakConfig {
  avoidBreakInside: string[]; // Classes CSS que não devem quebrar
  forceBreakBefore: string[]; // Classes CSS que forçam quebra antes
  forceBreakAfter: string[]; // Classes CSS que forçam quebra depois
}

// Defaults para margens A4
export const DEFAULT_A4_MARGINS: PrintMargins = {
  top: "16mm",
  right: "16mm",
  bottom: "16mm",
  left: "16mm",
};

// Defaults para margens Letter
export const DEFAULT_LETTER_MARGINS: PrintMargins = {
  top: "0.75in",
  right: "0.75in",
  bottom: "0.75in",
  left: "0.75in",
};

// Estado do print

export interface PrintState {
  status: PrintStatus;
  error: Error | null;
  documentType: PrintDocumentType | null;
  isPanelOptionsOpen: boolean;
}