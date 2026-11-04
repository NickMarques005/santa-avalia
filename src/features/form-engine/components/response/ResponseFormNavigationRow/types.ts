import { FormThemeColor } from "@/features/form/types/form-theme.types";
import { ResponseFormNavigationMode } from "@/features/form/types/form.response.types";

interface BaseNavigationProps {
  mode: ResponseFormNavigationMode;
  currentPage: number;
  totalPages: number;
  progress: number;
  canGoBack: boolean;
  canGoForward: boolean;
  isLastPage: boolean;
  onBack: () => void;
  onForward: () => void;
  onSubmit: () => void;
  onClear: () => void;
  themeColor?: FormThemeColor;
  className?: string;
  isSubmitting?: boolean;
  showProgressBar?: boolean;
  // false: a tela entrega o envio por outro caminho (ex.: rodapé da avaliação) — na última página o botão some e
  // `submitHint` ocupa o lugar dele.
  showSubmitButton?: boolean;
  submitHint?: string;
}

/**
 * Props específicas do modo section
 */
interface SectionModeProps extends BaseNavigationProps {
  mode: "section";
  sectionInfo?: {
    currentSection: number;
    totalSections: number;
  };
}

/**
 * Props específicas do modo pagination
 */
interface PaginationModeProps extends BaseNavigationProps {
  mode: "pagination";
  questionInfo?: {
    currentQuestion: number;
    totalQuestions: number;
    currentSectionName?: string; // Nome da seção atual
  };
}

/**
 * Union type para props do componente de navegação
 */
export type ResponseFormNavigationRowProps =
  | SectionModeProps
  | PaginationModeProps;