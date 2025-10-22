import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";

export type ManageMyFormsOption = "export" | "import" | "viewImports" | "delete";

export const manageMyFormsDropdownOptions: ActionDropdownOption<ManageMyFormsOption>[] = [
  { label: "Exportar", value: "export", iconName: "FaFileExport" },
  { label: "Importar", value: "import", iconName: "FaFileImport" },
  { label: "Ver importações", value: "viewImports", iconName: "FaFolderOpen" },
  { label: "Excluir", value: "delete", iconName: "FaTrash" },
];