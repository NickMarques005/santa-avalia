import { useOutletContext } from "react-router-dom";
import {
  FormResponses,
  QuestionNavigationConfig,
  SectionNavigationConfig,
} from "@/features/form/types/form.response.types";
import { FormSection } from "@/features/form/types/form.types";
import { FormScoreResult } from "@/features/form/types/form-scoring-response.types";

/**
 * Context passado pelo FormPreviewContent via Outlet
 */
export interface FormPreviewOutletContext {
  // Respostas
  responses: FormResponses;
  updateResponse: (questionId: string, value: unknown) => void;

  // Submit
  isSubmitting: boolean;
  isSubmitSuccess: boolean;
  resetFormSuccess: () => void;
  requiresJustification: boolean;
  scoreResult: FormScoreResult | null;

  // Navegação
  sectionNavigation: SectionNavigationConfig | null;
  questionNavigation: QuestionNavigationConfig | null;
  shuffledSections: FormSection[];
}

/**
 * Hook para consumir o context do FormPreviewContent
 */
export const useFormPreviewContext = (): FormPreviewOutletContext => {
  return useOutletContext<FormPreviewOutletContext>();
};