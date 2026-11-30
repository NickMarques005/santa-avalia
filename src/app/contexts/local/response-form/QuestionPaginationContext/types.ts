import { QuestionPageInfo } from "@/features/form/types/form.response.types";
import { FormSection } from "@/features/form/types/form.types";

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