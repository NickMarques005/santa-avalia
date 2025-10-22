import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";

export type ManageReportTemplatesOption = "export" | "archive" | "delete";

export const manageReportTemplatesDropdownOptions: SelectDropdownOption<ManageReportTemplatesOption>[] = [
  { label: "Exportar", value: "export", iconName: "FaFileExport" },
  { label: "Arquivar", value: "archive", iconName: "FaBoxArchive" },
  { label: "Excluir", value: "delete", iconName: "FaTrash" },
];