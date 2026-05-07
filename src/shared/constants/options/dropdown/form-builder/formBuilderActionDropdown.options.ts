import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import { FormBuilderActionType } from "@/shared/types/features/builder/form-builder-actions.types";
import { LuCopy, LuKeyboard, LuPrinter, LuTrash2 } from "react-icons/lu";
import { TbWeight } from "react-icons/tb";
export const formBuilderActionDropdownOptions: ActionDropdownOption<FormBuilderActionType>[] = [{
  value: "copy",
  label: "Fazer uma Cópia",
  icon: LuCopy
}, {
  value: "trash",
  label: "Mover para lixeira",
  icon: LuTrash2,
  variant: "danger",
  hasBottomDivider: true
}, {
  value: "print",
  label: "Imprimir",
  icon: LuPrinter,
  hasBottomDivider: true
}, {
  value: "shortcuts",
  label: "Atalhos do teclado",
  icon: LuKeyboard
}];

/**
 * Opção de scoring (renderizada condicionalmente)
 */
export const scoringActionOption: ActionDropdownOption<FormBuilderActionType> = {
  value: "scoring",
  label: "Critérios e Pesos",
  icon: TbWeight
};