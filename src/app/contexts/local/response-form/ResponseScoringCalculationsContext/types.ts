import { FormSection } from "@/shared/types/features/form/form.types";
import { FormSettings } from "@/shared/types/features/form/form-settings.types";
import { FormScoringConfig } from "@/shared/types/features/form/form-scoring.types";
import {
  FormScoreResult,
  QuestionScoreResult,
  SectionScoreResult,
  AverageScoreValidation,
} from "@/shared/types/features/form/form-scoring-response.types";
import { ReactNode } from "react";

// Props do Provider de Scoring Calculations
export interface ResponseScoringCalculationsProviderProps {
  formId: string | null;
  sections: FormSection[];
  formSettings: FormSettings;
  scoringConfig: FormScoringConfig;
  isPreview?: boolean;
  children: ReactNode;
}

// Context Value
export interface ResponseScoringCalculationsContextValue {
  isEnabled: boolean;
  showWeightsToEvaluator: boolean;

  // Score calculations (resultados derivados)
  currentScore: FormScoreResult | null;
  getQuestionScore: (questionId: string) => QuestionScoreResult | null;
  getSectionScore: (sectionId: string) => SectionScoreResult | null;

  // Validações
  validateAverageScore: () => AverageScoreValidation;

  // Submit
  submitWithScoring: (generalComment?: string) => Promise<FormScoreResult | null>;
}