import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";

export type ManageTemplatesOption = "archive" | "delete";

export const manageTemplatesDropdownOptions: SelectDropdownOption<ManageTemplatesOption>[] = [
  { label: "Arquivar", value: "archive", iconName: "FaBoxArchive" },
  { label: "Excluir", value: "delete", iconName: "FaTrash" },
];