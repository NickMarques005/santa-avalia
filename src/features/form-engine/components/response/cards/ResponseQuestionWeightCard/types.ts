import { QuestionScoreResult } from "@/shared/types/features/form/form-scoring-response.types";
import { FormThemeColor } from "@/shared/types/features/form/form-theme.types";

export interface ResponseQuestionWeightCardProps {
  questionScore: QuestionScoreResult;
  showEarnedPoints?: boolean; // true durante avaliação, false durante preenchimento
  themeColor?: FormThemeColor;
  className?: string;
  readOnly?: boolean; // se true, mostra a versão apenas leitura
}