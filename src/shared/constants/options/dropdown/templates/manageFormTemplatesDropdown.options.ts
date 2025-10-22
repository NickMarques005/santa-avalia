import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";

export type ManageFormTemplatesOption = "import" | "export" | "archive" | "delete";

export const manageFormTemplatesDropdownOptions: SelectDropdownOption<ManageFormTemplatesOption>[] = [
  { label: "Importar", value: "import", iconName: "FaFileImport" },
  { label: "Exportar", value: "export", iconName: "FaFileExport" },
  { label: "Arquivar", value: "archive", iconName: "FaBoxArchive" },
  { label: "Excluir", value: "delete", iconName: "FaTrash" },
];