import { FormScoreResult } from "@/shared/types/form/form-scoring-response.types";
import { FormPreviewResult } from "@/shared/types/form/form.draft.types";
import { FormResponses, FormScoringData } from "@/shared/types/form/form.response.types";

export interface ResponseFormResultContextValue {
  /** Resultado do último submit. Null se ainda não houve submit. */
  result: FormPreviewResult | null;
  hasResult: boolean;
  /** Salva o resultado após submit bem-sucedido */
  saveResult: (
    responses: FormResponses,
    scoreResult: FormScoreResult | null,
    scoringData?: FormScoringData,
  ) => void;
  /** Limpa o resultado (ex: ao resetar o preview) */
  clearResult: () => void;
}

export interface ResponseFormResultProviderProps {
  formId: string | null;
  children: React.ReactNode;
}