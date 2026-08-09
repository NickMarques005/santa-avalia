import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";
import {
  LuEye,
  LuPencil,
  LuCopy,
  LuDownload,
  LuArchive,
  LuTrash2,
} from "react-icons/lu";

export type ManageFormTemplatesOption =
  | "view"
  | "edit"
  | "duplicate"
  | "export"
  | "archive"
  | "delete";

export const manageFormTemplatesDropdownOptions: SelectDropdownOption<ManageFormTemplatesOption>[] =
  [
    {
      label: "Ver Detalhes",
      value: "view",
      icon: LuEye,
      hasBottomDivider: true,
    },
    {
      label: "Editar",
      value: "edit",
      icon: LuPencil,
    },
    {
      label: "Duplicar",
      value: "duplicate",
      icon: LuCopy,
      hasBottomDivider: true,
    },
    {
      label: "Exportar",
      value: "export",
      icon: LuDownload,
      hasBottomDivider: true,
    },
    {
      label: "Arquivar",
      value: "archive",
      icon: LuArchive,
    },
    {
      label: "Excluir",
      value: "delete",
      icon: LuTrash2,
    },
  ];
