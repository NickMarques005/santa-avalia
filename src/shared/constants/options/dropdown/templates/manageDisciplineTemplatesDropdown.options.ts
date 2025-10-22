import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";

export type ManageDisciplineTemplatesOption = "export" | "archive" | "delete";

export const manageDisciplineTemplatesDropdownOptions: SelectDropdownOption<ManageDisciplineTemplatesOption>[] = [
  { label: "Arquivar", value: "archive", iconName: "FaBoxArchive" },
  { label: "Excluir", value: "delete", iconName: "FaTrash" },
];