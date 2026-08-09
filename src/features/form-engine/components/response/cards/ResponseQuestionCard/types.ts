import { FormQuestion } from "@/features/form/types/form-content.types";
import { QuestionScoreResult } from "@/features/form/types/form-scoring-response.types";
import { FormThemeColor } from "@/features/form/types/form-theme.types";
import {
  QuestionResponseValue,
  QuestionScoringData,
} from "@/features/form/types/form.response.types";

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
