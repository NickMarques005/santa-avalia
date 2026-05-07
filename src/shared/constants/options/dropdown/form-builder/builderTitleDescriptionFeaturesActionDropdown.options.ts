import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import { FormTitleDescriptionFeature } from "@/shared/types/features/form/form-feature.types";
import { LuFileText } from "react-icons/lu";

export interface TitleDescriptionFeatureOption extends ActionDropdownOption<FormTitleDescriptionFeature> {
  // Propriedades adicionais se necessário
}

// Mapeamento de funcionalidades para Title-Description
export const TITLE_DESCRIPTION_FEATURES: TitleDescriptionFeatureOption[] = [
  {
    label: "Descrição",
    value: "description",
    icon: LuFileText,
    variant: "default",
  },
];

// Retorna as opções de funcionalidades disponíveis para Title-Description
export function getTitleDescriptionFeatures(): TitleDescriptionFeatureOption[] {
  return TITLE_DESCRIPTION_FEATURES;
}
