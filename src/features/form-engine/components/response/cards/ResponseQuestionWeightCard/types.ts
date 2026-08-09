import { QuestionScoreResult } from "@/features/form/types/form-scoring-response.types";
import { FormThemeColor } from "@/features/form/types/form-theme.types";

export interface ResponseQuestionWeightCardProps {
  questionScore: QuestionScoreResult;
  showEarnedPoints?: boolean; // true durante avaliação, false durante preenchimento
  themeColor?: FormThemeColor;
  className?: string;
  readOnly?: boolean; // se true, mostra a versão apenas leitura
}