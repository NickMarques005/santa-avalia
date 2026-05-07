import { FormResponses, FormScoringData } from "@/shared/types/features/form/form.response.types";
import { FormScoreResult } from "./form-scoring-response.types";

/**
 * Estrutura do rascunho salvo no localStorage para o preview.
 * Inclui tanto respostas quanto dados de scoring para restauração completa.
 */
export interface FormPreviewDraft {
  responses: FormResponses;
  scoringData?: FormScoringData;
  savedAt: string;
}

export interface FormPreviewResult {
  responses: FormResponses;
  scoringData?: FormScoringData;
  scoreResult: FormScoreResult | null;
  submittedAt: string;
}