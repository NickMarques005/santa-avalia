import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";
import { FaBoxArchive, FaTrash } from "react-icons/fa6";

export type ManageTemplatesOption = "archive" | "delete";

export const manageTemplatesDropdownOptions: SelectDropdownOption<ManageTemplatesOption>[] =
  [
    {
      label: "Arquivar",
      value: "archive",
      icon: FaBoxArchive,
    },
    {
      label: "Excluir",
      value: "delete",
      icon: FaTrash,
    },
  ];
