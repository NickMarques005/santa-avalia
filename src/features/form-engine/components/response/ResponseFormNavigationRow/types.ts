import { FormThemeColor } from "@/shared/types/features/form/form-theme.types";
import { ResponseFormNavigationMode } from "@/shared/types/features/form/form.response.types";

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