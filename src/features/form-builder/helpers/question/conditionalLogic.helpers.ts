// conditionalLogic.helpers.ts
// Apoio dos editores de lógica condicional do builder (visibilidade da pergunta e regras do fluxo da seção).

import type {
  ConditionGroup,
  ConditionOperator,
  FormCondition,
  FormQuestionType,
} from "@/features/form/types/form-question-config.types";
import type { FormSection } from "@/features/form/types/form.types";
import { isFormQuestion } from "@/features/form/types/form-content.types";
import type { FormQuestion } from "@/features/form/types/form-content.types";
import type { SelectDropdownOption } from "@/shared/types/components/dropdown.types";

export const OTHER_OPTION_ID = "__other__";

export type ConditionValueKind = "choice" | "numeric" | "textual" | "none";

const CHOICE_TYPES: FormQuestionType[] = ["multiple_choice", "dropdown", "checkboxes"];
const NUMERIC_TYPES: FormQuestionType[] = ["number", "linear_scale", "rating"];
const TEXTUAL_TYPES: FormQuestionType[] = ["short_text", "long_text", "email"];

export const getValueKind = (questionType: FormQuestionType): ConditionValueKind => {
  if (CHOICE_TYPES.includes(questionType)) return "choice";
  if (NUMERIC_TYPES.includes(questionType)) return "numeric";
  if (TEXTUAL_TYPES.includes(questionType)) return "textual";
  return "none";
};

const PRESENCE: SelectDropdownOption<ConditionOperator>[] = [
  { value: "is_answered", label: "foi respondida" },
  { value: "is_empty", label: "não foi respondida" },
];

export const getOperatorOptions = (
  questionType: FormQuestionType,
): SelectDropdownOption<ConditionOperator>[] => {
  switch (getValueKind(questionType)) {
    case "choice":
      return [
        { value: "equals", label: questionType === "checkboxes" ? "é só" : "é" },
        { value: "not_equals", label: questionType === "checkboxes" ? "não é só" : "não é" },
        ...(questionType === "checkboxes"
          ? ([
              { value: "contains", label: "inclui" },
              { value: "not_contains", label: "não inclui" },
            ] as SelectDropdownOption<ConditionOperator>[])
          : []),
        ...PRESENCE,
      ];
    case "numeric":
      return [
        { value: "equals", label: "é igual a" },
        { value: "not_equals", label: "é diferente de" },
        { value: "gt", label: "é maior que" },
        { value: "gte", label: "é maior ou igual a" },
        { value: "lt", label: "é menor que" },
        { value: "lte", label: "é menor ou igual a" },
        ...PRESENCE,
      ];
    case "textual":
      return [
        { value: "equals", label: "é igual a" },
        { value: "not_equals", label: "é diferente de" },
        { value: "contains", label: "contém" },
        { value: "not_contains", label: "não contém" },
        ...PRESENCE,
      ];
    default:
      return PRESENCE;
  }
};

export const isPresenceOperator = (operator: ConditionOperator): boolean =>
  operator === "is_answered" || operator === "is_empty";

export interface LogicSourceQuestion {
  id: string;
  // "3. Participou antes?" — o número é a posição entre todas as perguntas do formulário.
  label: string;
  question: FormQuestion;
}

const questionLabel = (question: FormQuestion, position: number): string =>
  `${position}. ${question.question?.trim() || "Pergunta sem título"}`;

// Perguntas que podem ser origem de uma condição:
// - visibilidade (`beforeQuestionId`): só as que vêm ANTES da pergunta na ordem do formulário;
// - regra do fluxo (`throughSectionId`): as da seção e de todas as anteriores.
export const getLogicSources = (
  sections: FormSection[],
  scope: { beforeQuestionId: string } | { throughSectionId: string },
): LogicSourceQuestion[] => {
  const result: LogicSourceQuestion[] = [];
  let position = 0;
  const ordered = [...sections].sort((a, b) => a.order - b.order);
  for (const section of ordered) {
    for (const content of [...section.content].sort((a, b) => a.order - b.order)) {
      if (!isFormQuestion(content)) continue;
      if ("beforeQuestionId" in scope && content.id === scope.beforeQuestionId) return result;
      position += 1;
      result.push({ id: content.id, label: questionLabel(content, position), question: content });
    }
    if ("throughSectionId" in scope && section.id === scope.throughSectionId) return result;
  }
  return result;
};

export const getChoiceValueOptions = (question: FormQuestion): SelectDropdownOption<string>[] => {
  const options = (question.options ?? []).map((option) => ({
    value: option.id,
    label: option.label || "Opção sem texto",
  }));
  if (question.optionsConfig?.allowOther) {
    options.push({ value: OTHER_OPTION_ID, label: question.optionsConfig.otherLabel || "Outro" });
  }
  return options;
};

// Condição nova para a origem escolhida, já com operador/valor válidos para o tipo.
export const buildDefaultCondition = (source?: FormQuestion): FormCondition => {
  if (!source) return { questionId: "", operator: "is_answered" };
  const kind = getValueKind(source.questionType);
  if (kind === "choice") {
    return { questionId: source.id, operator: "equals", value: getChoiceValueOptions(source)[0]?.value };
  }
  if (kind === "numeric" || kind === "textual") return { questionId: source.id, operator: "equals", value: "" };
  return { questionId: source.id, operator: "is_answered" };
};

export const emptyConditionGroup = (): ConditionGroup => ({ match: "all", conditions: [] });
