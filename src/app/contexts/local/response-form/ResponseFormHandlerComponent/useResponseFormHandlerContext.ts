import { useOutletContext } from "react-router-dom";
import {
  FormResponses,
  QuestionNavigationConfig,
  QuestionResponseValue,
  SectionNavigationConfig,
} from "@/shared/types/features/form/form.response.types";
import { FormSection } from "@/shared/types/features/form/form.types";
import { FormScoreResult } from "@/shared/types/features/form/form-scoring-response.types";

/**
 * Context disponibilizado pelo ResponseFormHandlerComponent via Outlet.
 */
export interface ResponseFormHandlerOutletContext {
  // Respostas
  responses: FormResponses;
  updateResponse: (questionId: string, value: QuestionResponseValue) => void;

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
 * Hook para consumir o context do ResponseFormHandlerComponent.
 *
 * Use nas rotas filhas renderizadas dentro do Outlet do handler.
 */
export const useResponseFormHandlerContext = (): ResponseFormHandlerOutletContext => {
  return useOutletContext<ResponseFormHandlerOutletContext>();
};