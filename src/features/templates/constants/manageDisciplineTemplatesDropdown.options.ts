import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import { LuArchive, LuEye, LuTrash2, LuCalendarPlus, LuPencil, LuCopy } from "react-icons/lu";

export type ManageDisciplineTemplateOption =
  | "view"
  | "edit"
  | "addToEvent"
  | "duplicate"
  | "archive"
  | "delete";

// Filtro por linha (edit/archive/delete) é feito em getDisciplineTemplateColumns
// via templatePermission.helper.ts — esta lista é o conjunto completo, não
// pré-filtrado por escopo.
export const manageDisciplineTemplatesDropdownOptions: ActionDropdownOption<ManageDisciplineTemplateOption>[] =
  [
    {
      label: "Ver Detalhes",
      value: "view",
      icon: LuEye,
      hasBottomDivider: true
    },
    {
      label: "Adicionar ao Evento",
      value: "addToEvent",
      icon: LuCalendarPlus,
      hasBottomDivider: true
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
