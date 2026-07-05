// shared/constants/options/dropdown/ui/selectionDropdown.options.ts

import type { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import {
  PiSelectionBackgroundBold,
  PiSelectionSlashBold,
  PiSelectionAllBold,
  PiSelectionPlusBold,
} from "react-icons/pi";

export type SelectionActionType =
  | "select_all"
  | "deselect_all"
  | "clear_selection"
  | "exit_selection";

export interface SelectionOptionsConfig {
  // Quando true, exibe "Desselecionar todos" no lugar de "Selecionar todos"
  deselectAll?: boolean;
  // Quando true, exibe "Limpar seleção"
  clearSelection?: boolean;
  // Quando true, inclui "Sair da seleção"
  includeExit?: boolean;
}

export const getSelectionOptions = ({
  deselectAll = false,
  clearSelection = false,
  includeExit = true,
}: SelectionOptionsConfig = {}): ActionDropdownOption<SelectionActionType>[] => {
  const options: ActionDropdownOption<SelectionActionType>[] = [];

  if (deselectAll) {
    options.push({
      label: "Desselecionar todos",
      value: "deselect_all",
      icon: PiSelectionBackgroundBold,
      variant: "default",
    });
  } else {
    options.push({
      label: "Selecionar todos",
      value: "select_all",
      icon: PiSelectionAllBold,
      variant: "default",
    });
  }

  // Exibe "Limpar seleção" quando há ids selecionados
  if (clearSelection) {
    options.push({
      label: "Limpar seleção",
      value: "clear_selection",
      icon: PiSelectionPlusBold,
      variant: "default",
    });
  }

  if (includeExit) {
    options.push({
      label: "Sair da seleção",
      value: "exit_selection",
      icon: PiSelectionSlashBold,
      variant: "danger",
    });
  }

  return options;
};
