import { PageFormContent } from "@/shared/types/features/form/form.response.types";
import { FormSection } from "@/shared/types/features/form/form.types";

export interface QuestionPaginationContextValue {
  isEnabled: boolean;
  currentPage: number;
  totalPages: number;
  currentPageContent: PageFormContent | null;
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