import { FormQuestionType } from "@/shared/types/features/form/form-question-config.types";
import { QuestionScoringType } from "@/shared/types/features/form/form-scoring.types";

// Mapeamento de tipos de questão para tipos de scoring
export const QUESTION_SCORING_TYPE_MAP: Record<
  FormQuestionType,
  QuestionScoringType
> = {
  // Auto scoring - questões com pontuação objetiva/automática
  linear_scale: "auto",
  rating: "auto",
  multiple_choice: "auto",
  checkboxes: "auto",
  dropdown: "auto",
  multiple_choice_grid: "auto",
  checkbox_grid: "auto",

  // Manual scoring - questões abertas que exigem avaliação humana
  short_text: "manual",
  long_text: "manual",
  file_upload: "manual",

  // None - questões que não participam da pontuação
  email: "none",
  date: "none",
  time: "none",
  signature: "none",
  number: "none", // number pode ser "auto" se tiver validação de valor correto, mas por padrão é "none"
};

export const getQuestionScoringType = (
  questionType: FormQuestionType,
): QuestionScoringType => {
  return QUESTION_SCORING_TYPE_MAP[questionType];
};

// Verifica se um tipo de questão pode ter pontuação automática
export function canQuestionHaveAutoScoring(
  questionType: FormQuestionType,
): boolean {
  return QUESTION_SCORING_TYPE_MAP[questionType] === "auto";
}

// Verifica se um tipo de questão pode ter rubrica
// Apenas questões manuais podem ter rubrica
export function canQuestionHaveRubric(questionType: FormQuestionType): boolean {
  return QUESTION_SCORING_TYPE_MAP[questionType] === "manual";
}

// Verifica se um tipo de questão pode ter peso/pontuação
// Todos exceto "none" podem ter peso
export function canQuestionHaveWeight(questionType: FormQuestionType): boolean {
  return QUESTION_SCORING_TYPE_MAP[questionType] !== "none";
}

// Verifica se um tipo de questão não participa da pontuação
export function isNonScoringQuestion(questionType: FormQuestionType): boolean {
  return QUESTION_SCORING_TYPE_MAP[questionType] === "none";
}

// Obtém label descritivo do tipo de scoring
export function getScoringTypeLabel(scoringType: QuestionScoringType): string {
  const labels: Record<QuestionScoringType, string> = {
    auto: "Pontuação automática",
    manual: "Pontuação manual (com rubrica)",
    none: "Não pontuável",
  };
  return labels[scoringType];
}

// Obtém descrição do tipo de scoring
export function getScoringTypeDescription(
  scoringType: QuestionScoringType,
): string {
  const descriptions: Record<QuestionScoringType, string> = {
    auto: "A pontuação é calculada automaticamente com base na resposta do avaliado",
    manual:
      "O avaliador atribui pontuação manualmente usando rubricas como referência",
    none: "Esta questão não participa do cálculo de pontuação (dados informativos)",
  };
  return descriptions[scoringType];
}


