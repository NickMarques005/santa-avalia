import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import { FormQuestionFeature } from "@/shared/types/features/form/form-feature.types";
import { FormQuestionType } from "@/shared/types/features/form/form-question-config.types";
import {
  LuCalendar,
  LuClock,
  LuFileText,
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

// Mapeamento de funcionalidades por tipo de questão
export const QUESTION_FEATURES_MAP: Record<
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
  time: [DESCRIPTION_OPTION],
  linear_scale: [DESCRIPTION_OPTION],
  number: [DESCRIPTION_OPTION],
  rating: [DESCRIPTION_OPTION],
  file_upload: [DESCRIPTION_OPTION],
  signature: [DESCRIPTION_OPTION],
  email: [DESCRIPTION_OPTION],
  // Multiple Choice Grid - Ordenar aleatoriamente + Limitar resposta
  multiple_choice_grid: [
    DESCRIPTION_OPTION,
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

//Retorna as opções de funcionalidades disponíveis para um tipo de questão
export function getQuestionFeatures(
  questionType: FormQuestionType,
): QuestionFeatureOption[] {
  return QUESTION_FEATURES_MAP[questionType] || [DESCRIPTION_OPTION];
}
