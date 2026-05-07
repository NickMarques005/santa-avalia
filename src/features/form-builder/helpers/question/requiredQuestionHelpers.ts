import { FormQuestionType } from "@/shared/types/features/form/form-question-config.types";
import { IconType } from "react-icons";
import { LuAsterisk, LuTable } from "react-icons/lu";

// Tipos de questões que são grids
const GRID_QUESTION_TYPES: FormQuestionType[] = [
  "multiple_choice_grid",
  "checkbox_grid"
];

// Verifica se um tipo de questão é um grid
export function isGridQuestion(questionType: FormQuestionType): boolean {
  return GRID_QUESTION_TYPES.includes(questionType);
}

// Retorna o label apropriado para o botão de required baseado no tipo
export function getRequiredLabel(
  questionType: FormQuestionType,
  isRequired: boolean
): string {
  if (isGridQuestion(questionType)) {
    return isRequired
      ? "Exigir uma resposta em cada linha"
      : "Não exigir resposta em cada linha";
  }

  return isRequired ? "Obrigatória" : "Opcional";
}

// Retorna o título/tooltip para o botão de required
export function getRequiredTitle(
  questionType: FormQuestionType,
  isRequired?: boolean
): string {
  if (isGridQuestion(questionType)) {
    return isRequired
      ? "Remover exigência de resposta em cada linha"
      : "Exigir uma resposta em cada linha";
  }

  return isRequired ? "Remover obrigatoriedade" : "Tornar obrigatória";
}

// Retorna o aria-label para o botão de required
export function getRequiredAriaLabel(
  questionType: FormQuestionType,
  isRequired?: boolean
): string {
  if (isGridQuestion(questionType)) {
    return isRequired
      ? "Remover exigência de resposta em cada linha"
      : "Exigir uma resposta em cada linha";
  }

  return isRequired ? "Remover obrigatoriedade" : "Tornar obrigatória";
}

// Retorna o ícone apropriado para o botão de required/
export function getRequiredIcon(questionType: FormQuestionType): IconType {
  if (isGridQuestion(questionType)) {
    return LuTable; // Ícone de tabela para grids
  }

  return LuAsterisk; // Ícone padrão de asterisco
}
