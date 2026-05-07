import { FormQuestion } from "@/shared/types/features/form/form-content.types";
import { QuestionScoreResult } from "@/shared/types/features/form/form-scoring-response.types";
import { FormThemeColor } from "@/shared/types/features/form/form-theme.types";
import {
  QuestionResponseValue,
  QuestionScoringData,
} from "@/shared/types/features/form/form.response.types";

export interface ResponseQuestionCardProps {
  sectionId: string;
  question: FormQuestion;
  questionNumber: number | null;

  // Resposta do usuário
  value?: QuestionResponseValue;
  onChange?: (value: QuestionResponseValue) => void;

  // Scoring/Rubrica (separado)
  scoringData?: QuestionScoringData | null;
  onScoringChange?: (data: QuestionScoringData | null) => void;

  readOnly?: boolean;
  showValidation?: boolean;
  validationError?: string;
  themeColor?: FormThemeColor;
  className?: string;
  scoringEnabled?: boolean;
  showWeightsToEvaluator?: boolean;
  questionScore?: QuestionScoreResult | null;
}
