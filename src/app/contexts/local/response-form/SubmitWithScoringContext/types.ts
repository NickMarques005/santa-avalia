import { FormScoreResult } from "@/shared/types/features/form/form-scoring-response.types";
import { FormSection } from "@/shared/types/features/form/form.types";

export interface SubmitWithScoringProviderProps {
  formId: string | null;
  sections: FormSection[];
  isPreview?: boolean;
  // Callbacks de lifecycle
  clearAutoSave?: () => void;
  markAsSaved?: () => void;
  children: React.ReactNode;
}

export interface SubmitWithScoringContextValue {
  // Estados
  isSubmitting: boolean;
  isSubmitSuccess: boolean;
  requiresJustification: boolean;
  scoreResult: FormScoreResult | null;

  // Funções separadas por etapa
  handleStartFormSubmission: () => Promise<void>;
  checkScoring: () => Promise<boolean>;
  submitWithoutJustification: () => Promise<void>;
  submitWithJustification: (justification: string) => Promise<void>;
  cancelSubmitJustification: () => void;
  resetFormSuccess: () => void;
}
