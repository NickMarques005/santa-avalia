import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import { FormImageFeature } from "@/features/form/types/form-feature.types";
import { LuFileText, LuType } from "react-icons/lu";

export type ImageFeatureOption = ActionDropdownOption<FormImageFeature>;

// Mapeamento de funcionalidades para Image
export const IMAGE_FEATURES: ImageFeatureOption[] = [
  {
    label: "Descrição",
    value: "description",
    icon: LuFileText,
    variant: "default",
  },
  {
    label: "Legenda",
    value: "caption",
    icon: LuType,
    variant: "default",
  },
];

// Retorna as opções de funcionalidades disponíveis para Image
export function getImageFeatures(): ImageFeatureOption[] {
  return IMAGE_FEATURES;
}
