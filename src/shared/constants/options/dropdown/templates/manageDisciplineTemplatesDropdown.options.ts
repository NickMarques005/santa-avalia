import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";
import { FaBoxArchive, FaTrash } from "react-icons/fa6";

export type ManageDisciplineTemplatesOption = "export" | "archive" | "delete";

export const manageDisciplineTemplatesDropdownOptions: SelectDropdownOption<ManageDisciplineTemplatesOption>[] = [{
  label: "Arquivar",
  value: "archive",
  icon: FaBoxArchive
}, {
  label: "Excluir",
  value: "delete",
  icon: FaTrash
}];