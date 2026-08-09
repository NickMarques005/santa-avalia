
import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import { FaBoxArchive, FaFileExport, FaTrash } from "react-icons/fa6";

export type ManageReportTemplatesOption = "export" | "archive" | "delete";

export const manageReportTemplatesDropdownOptions: ActionDropdownOption<ManageReportTemplatesOption>[] =
  [
    {
      label: "Exportar",
      value: "export",
      icon: FaFileExport,
    },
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
