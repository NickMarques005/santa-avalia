import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import {
  FaFileExport,
  FaFileImport,
  FaFolderOpen,
  FaTrash,
} from "react-icons/fa6";
export type ManageMyFormsOption =
  | "export"
  | "import"
  | "viewImports"
  | "delete";

export const manageMyFormsDropdownOptions: ActionDropdownOption<ManageMyFormsOption>[] =
  [
    {
      label: "Exportar",
      value: "export",
      icon: FaFileExport,
    },
    {
      label: "Importar",
      value: "import",
      icon: FaFileImport,
    },
    {
      label: "Ver importações",
      value: "viewImports",
      icon: FaFolderOpen,
    },
    {
      label: "Excluir",
      value: "delete",
      icon: FaTrash,
    },
  ];
