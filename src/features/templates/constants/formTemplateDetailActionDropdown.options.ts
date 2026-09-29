import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import { TbCalendarPlus } from "react-icons/tb";
import { ManageFormTemplatesOption } from "./manageFormTemplatesDropdown.options";

// Ações do ActionDropdown de FormTemplateViewHeader — "use-in-event" é
// aberta a qualquer usuário com acesso de visualização (não é uma ação de
// dono, ao contrário de edit/duplicate/export/archive/delete, que vêm de
// manageFormTemplatesDropdownOptions e são filtradas por permissão em
// FormTemplateViewActionsDropdown).
export type FormTemplateDetailActionType =
  | ManageFormTemplatesOption
  | "use-in-event";

export const useTemplateInEventActionOption: ActionDropdownOption<FormTemplateDetailActionType> = {
  value: "use-in-event",
  label: "Usar em um evento",
  icon: TbCalendarPlus,
};
