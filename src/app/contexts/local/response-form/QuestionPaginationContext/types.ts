import { QuestionPageInfo } from "@/shared/types/form/form.response.types";
import { FormSection } from "@/shared/types/form/form.types";

export interface QuestionPaginationContextValue {
  isEnabled: boolean;
  currentPage: number;
  totalPages: number;
  currentPageContent: QuestionPageInfo | null;
  canGoBack: boolean;
  canGoForward: boolean;
  isLastPage: boolean;
  progress: number;
  goToNextPage: () => void;
  goToPreviousPage: () => void;
  goToPage: (page: number) => void;
}

export interface QuestionPaginationProviderProps {
  sections: FormSection[];
  isEnabled: boolean;
  children: React.ReactNode;
}