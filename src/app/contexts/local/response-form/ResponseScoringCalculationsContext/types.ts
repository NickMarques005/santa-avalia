import { FormSection } from "@/shared/types/form/form.types";
import { FormSettings } from "@/shared/types/form/form-settings.types";
import { FormScoringConfig } from "@/shared/types/form/form-scoring.types";
import {
  FormScoreResult,
  QuestionScoreResult,
  SectionScoreResult,
  AverageScoreValidation,
} from "@/shared/types/form/form-scoring-response.types";
import { ReactNode } from "react";

// Props do Provider de Scoring Calculations
export interface ResponseScoringCalculationsProviderProps {
  formId: string | null;
  sections: FormSection[];
  formSettings: FormSettings;
  scoringConfig: FormScoringConfig;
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
  validateAverageScore: (finalScoreOverride?: number) => AverageScoreValidation;
}