import type { FormType } from "@/features/form/types/form.types";
import type {
  BasePrintOptions,
  PrintedDocumentMetadata,
  AnswerSpaceSize,
} from "@/shared/types/print/print.types";
import type { FormQuestionType } from "@/features/form/types/form-question-config.types";

/**
 * Tipagens específicas para impressão de formulários
 */

// Opções de impressão específicas para formulários
export interface FormPrintOptions extends BasePrintOptions {
  // Numeração
  showQuestionNumbers: boolean;
  numberingStyle: "numeric" | "alphabetic" | "roman"; // 1,2,3 | a,b,c | i,ii,iii
  restartNumberingPerSection: boolean;

  // Espaços para resposta
  includeAnswerSpaces: boolean;
  answerSpaceSize: AnswerSpaceSize;

  // Conteúdo
  includeDescriptions: boolean;
  includeSectionTitles: boolean;
  includeImages: boolean;

  // Layout
  pageBreakBetweenSections: boolean;
  questionsPerPage?: number; // Opcional: limitar questões por página

  // Opções visuais
  showRequiredIndicator: boolean;
  highlightRequiredQuestions: boolean;
}

// Defaults para impressão de formulários
export const DEFAULT_FORM_PRINT_OPTIONS: FormPrintOptions = {
  // Base
  pageSize: "A4",
  orientation: "portrait",
  quality: "normal",
  includeHeader: true,
  includeFooter: true,
  openPreview: false,

  // funcionalidades especificas do formulário
  showQuestionNumbers: true,
  numberingStyle: "numeric",
  restartNumberingPerSection: false,
  includeAnswerSpaces: true,
  answerSpaceSize: "medium",
  includeDescriptions: true,
  includeSectionTitles: true,
  includeImages: true,
  pageBreakBetweenSections: false,
  showRequiredIndicator: true,
  highlightRequiredQuestions: false,
};

// Metadados do formulário impresso
export interface PrintableFormMetadata extends PrintedDocumentMetadata {
  formId?: string;
  formType?: FormType;
  totalSections: number;
  totalQuestions: number;
  eventId?: string;
}

// Questão preparada para impressão (versão simplificada)
export interface PrintableQuestion {
  id: string;
  type: "question";
  questionType: FormQuestionType;
  question: string;
  description?: string;
  isRequired?: boolean;
  order: number;

  // Numeração calculada
  displayNumber?: string;

  // Configs específicas (apenas o essencial)
  options?: Array<{ id: string; label: string; imageUrl?: string }>;
  scale?: {
    min: number;
    max: number;
    minLabel?: string;
    maxLabel?: string;
  };
  grid?: {
    rows: string[];
    cols: string[];
  };

  // Imagem inline (se existir)
  hasInlineImage?: boolean;
  inlineImageUrl?: string;
  inlineImageCaption?: string;
}

// Título/Descrição preparado para impressão
export interface PrintableTitleDescription {
  id: string;
  type: "title-description";
  title: string;
  description?: string;
  order: number;
}

// Imagem preparada para impressão
export interface PrintableImage {
  id: string;
  type: "image";
  title?: string;
  description?: string;
  imageUrl?: string;
  caption?: string;
  order: number;
}

// União de conteúdos imprimíveis
export type PrintableContent =
  | PrintableQuestion
  | PrintableTitleDescription
  | PrintableImage;

// Type guards
export function isPrintableQuestion(
  content: PrintableContent
): content is PrintableQuestion {
  return "questionType" in content;
}

export function isPrintableTitleDescription(
  content: PrintableContent
): content is PrintableTitleDescription {
  return content.type === "title-description";
}

export function isPrintableImage(
  content: PrintableContent
): content is PrintableImage {
  return content.type === "image";
}

// Seção preparada para impressão
export interface PrintableSection {
  id: string;
  title?: string;
  description?: string;
  order: number;
  content: PrintableContent[];
}

// Formulário completo preparado para impressão
export interface PrintableForm {
  metadata: PrintableFormMetadata;
  header?: {
    title: string;
    description?: string;
    bannerUrl?: string;
    imageReferenceUrl?: string;
  };
  sections: PrintableSection[];
}

// Tipos de questão que suportam espaços de resposta
export const QUESTION_TYPES_WITH_ANSWER_SPACE: FormQuestionType[] = [
  "short_text",
  "long_text",
  "email",
  "number",
  "date",
  "time",
];

// Tipos de questão que NÃO devem ser impressos
export const NON_PRINTABLE_QUESTION_TYPES: FormQuestionType[] = [
  "file_upload",
  "signature",
];

// Mapeamento de altura de espaço de resposta
export const ANSWER_SPACE_HEIGHTS: Record<AnswerSpaceSize, string> = {
  small: "15mm",
  medium: "25mm",
  large: "40mm",
};
