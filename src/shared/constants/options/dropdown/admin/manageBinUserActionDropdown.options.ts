import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import { FaDownload, FaRotateLeft, FaTrashCan } from "react-icons/fa6";
export type ManageBinUserActionType = "restore-all" | "empty-bin" | "export";

export const manageBinUserActionDropdownOptions: ActionDropdownOption<ManageBinUserActionType>[] = [{
  label: "Restaurar Todos",
  value: "restore-all",
  icon: FaRotateLeft,
  variant: "default"
}, {
  label: "Exportar Lixeira",
  value: "export",
  icon: FaDownload,
  variant: "default"
}, {
  label: "Esvaziar Lixeira",
  value: "empty-bin",
  icon: FaTrashCan,
  variant: "danger"
}];