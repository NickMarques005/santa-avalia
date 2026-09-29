import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import { LuBookOpen, LuClipboardList, LuFileText, LuFolderOpen } from "react-icons/lu";
export type EventResourceActionType = "project" | "discipline" | "form" | "report";

export const eventResourceActionDropdownOptions: ActionDropdownOption<EventResourceActionType>[] =
  [
    {
      value: "project",
      label: "Projeto",
      icon: LuFolderOpen,
    },
    {
      value: "discipline",
      label: "Disciplina",
      icon: LuBookOpen,
    },
    {
      value: "form",
      label: "Formulário",
      icon: LuClipboardList,
    },
    {
      value: "report",
      label: "Relatório",
      icon: LuFileText,
    },
  ];
