import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import { FaCheck, FaTrash } from "react-icons/fa6";
import { FaFileCsv } from "react-icons/fa";
export type ManageActionsMyTaskType =
  | "mark_all_done"
  | "export_csv"
  | "remove_done";

export const manageMyTasksDropdownOptions: ActionDropdownOption<ManageActionsMyTaskType>[] =
  [
    {
      label: "Marcar todas como concluídas",
      value: "mark_all_done",
      icon: FaCheck,
    },
    {
      label: "Exportar CSV",
      value: "export_csv",
      icon: FaFileCsv,
    },
    {
      label: "Remover concluídas",
      value: "remove_done",
      icon: FaTrash,
    },
  ];
