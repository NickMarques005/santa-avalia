import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";

export type ManageActionsMyTaskType = "mark_all_done" | "export_csv" | "remove_done";

export const manageMyTasksDropdownOptions: ActionDropdownOption<ManageActionsMyTaskType>[] = [
  {
    label: "Marcar todas como concluídas",
    value: "mark_all_done",
    iconName: "FaCheck",
  },
  { label: "Exportar CSV", value: "export_csv", iconName: "FaFileCsv" },
  { label: "Remover concluídas", value: "remove_done", iconName: "FaTrash" },
];
