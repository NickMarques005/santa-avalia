import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";
import { FaBoxArchive, FaFileExport, FaFileImport, FaTrash } from "react-icons/fa6";
export type ManageFormTemplatesOption = "import" | "export" | "archive" | "delete";
export const manageFormTemplatesDropdownOptions: SelectDropdownOption<ManageFormTemplatesOption>[] = [{
  label: "Importar",
  value: "import",
  icon:FaFileImport
}, {
  label: "Exportar",
  value: "export",
  icon: FaFileExport
}, {
  label: "Arquivar",
  value: "archive",
  icon: FaBoxArchive
}, {
  label: "Excluir",
  value: "delete",
  icon: FaTrash
}];