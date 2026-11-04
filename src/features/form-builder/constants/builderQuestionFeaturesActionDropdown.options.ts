import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import { FormQuestionFeature } from "@/features/form/types/form-feature.types";
import { FormQuestionType } from "@/features/form/types/form-question-config.types";
import {
  LuCalendar,
  LuClock,
  LuFileText,
  LuGitBranch,
  LuShieldCheck,
  LuShuffle,
} from "react-icons/lu";
import { TbColumns1 } from "react-icons/tb";

export interface QuestionFeatureOption extends ActionDropdownOption<FormQuestionFeature> {
  // Propriedades adicionais
}

// Opção de descrição - disponível para todos os tipos
const DESCRIPTION_OPTION: QuestionFeatureOption = {
  label: "Descrição",
  value: "description",
  icon: LuFileText,
  variant: "default",
};

// Lógica condicional - disponível para todos os tipos (a origem da condição é sempre uma pergunta anterior)
const CONDITIONAL_LOGIC_OPTION: QuestionFeatureOption = {
  label: "Lógica condicional",
  value: "conditionalLogic",
  icon: LuGitBranch,
  variant: "default",
};

// Mapeamento de funcionalidades por tipo de questão
const TYPE_QUESTION_FEATURES: Record<
  FormQuestionType,
  QuestionFeatureOption[]
> = {
  // Short Text e Long Text - Validação de resposta
  short_text: [
    DESCRIPTION_OPTION,
    {
      label: "Validação da resposta",
      value: "validation",
      icon: LuShieldCheck,
      variant: "default",
    },
  ],
  long_text: [
    DESCRIPTION_OPTION,
    {
      label: "Validação da resposta",
      value: "validation",
      icon: LuShieldCheck,
      variant: "default",
    },
  ],
  multiple_choice: [
    DESCRIPTION_OPTION,
    {
      label: "Ordenar as opções aleatoriamente",
      value: "randomizeOptions",
      icon: LuShuffle,
      variant: "default",
    },
  ],
  // Checkboxes - Ordenar aleatoriamente
  checkboxes: [
    DESCRIPTION_OPTION,
    {
      label: "Validação da resposta",
      value: "validation",
      icon: LuShieldCheck,
      variant: "default",
    },
    {
      label: "Ordenar as opções aleatoriamente",
      value: "randomizeOptions",
      icon: LuShuffle,
      variant: "default",
    },
  ],
  // Dropdown - Ordenar aleatoriamente
  dropdown: [
    DESCRIPTION_OPTION,
    {
      label: "Ordenar as opções aleatoriamente",
      value: "randomizeOptions",
      icon: LuShuffle,
      variant: "default",
    },
  ],
  // Date - Incluir hora e ano
  date: [
    DESCRIPTION_OPTION,
    {
      label: "Validação da resposta",
      value: "validation",
      icon: LuShieldCheck,
      variant: "default",
    },
    {
      label: "Incluir hora",
      value: "includeTime",
      icon: LuClock,
      variant: "default",
    },
    {
      label: "Incluir ano",
      value: "includeYear",
      icon: LuCalendar,
      variant: "default",
    },
  ],
  // apenas descrição
  time: [DESCRIPTION_OPTION, { label: "Validação da resposta", value: "validation", icon: LuShieldCheck, variant: "default", },],
  linear_scale: [DESCRIPTION_OPTION],
  number: [DESCRIPTION_OPTION],
  rating: [DESCRIPTION_OPTION],
  file_upload: [DESCRIPTION_OPTION],
  signature: [DESCRIPTION_OPTION],
  email: [DESCRIPTION_OPTION, { label: "Validação da resposta", value: "validation", icon: LuShieldCheck, variant: "default", },],
  // Multiple Choice Grid - Ordenar aleatoriamente + Limitar resposta
  multiple_choice_grid: [
    DESCRIPTION_OPTION,
    {
      label: "Validação da resposta",
      value: "validation",
      icon: LuShieldCheck,
      variant: "default",
    },
    {
      label: "Ordenar as opções aleatoriamente",
      value: "randomizeOptions",
      icon: LuShuffle,
      variant: "default",
    },
    {
      label: "Limitar a uma resposta por coluna",
      value: "limitOneResponsePerColumn",
      icon: TbColumns1,
      variant: "default",
    },
  ],
  // Checkbox Grid - Ordenar + Limitar resposta
  checkbox_grid: [
    DESCRIPTION_OPTION,
    {
      label: "Validação da resposta",
      value: "validation",
      icon: LuShieldCheck,
      variant: "default",
    },
    {
      label: "Ordenar as opções aleatoriamente",
      value: "randomizeOptions",
      icon: LuShuffle,
      variant: "default",
    },
    {
      label: "Limitar a uma resposta por coluna",
      value: "limitOneResponsePerColumn",
      icon: TbColumns1,
      variant: "default",
    },
  ],
};

export const QUESTION_FEATURES_MAP = Object.fromEntries(
  Object.entries(TYPE_QUESTION_FEATURES).map(([type, options]) => [
    type,
    [...options, CONDITIONAL_LOGIC_OPTION],
  ]),
) as Record<FormQuestionType, QuestionFeatureOption[]>;

//Retorna as opções de funcionalidades disponíveis para um tipo de questão
export function getQuestionFeatures(
  questionType: FormQuestionType,
): QuestionFeatureOption[] {
  return QUESTION_FEATURES_MAP[questionType] || [DESCRIPTION_OPTION];
}
