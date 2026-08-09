import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import { LuBookOpen, LuFileText, LuFolderKanban } from "react-icons/lu";
export type EventResourceActionType = "project" | "discipline" | "report";

export const eventResourceActionDropdownOptions: ActionDropdownOption<EventResourceActionType>[] =
  [
    {
      value: "project",
      label: "Projeto",
      icon: LuFolderKanban,
    },
    {
      value: "discipline",
      label: "Disciplina",
      icon: LuBookOpen,
    },
    {
      value: "report",
      label: "Relatório",
      icon: LuFileText,
    },
  ];
