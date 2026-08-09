import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import { LuArchive, LuEye, LuTrash2, LuCalendarPlus } from "react-icons/lu";

export type ManageDisciplineTemplateOption =
  | "view"
  | "addToEvent"
  | "archive"
  | "delete";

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
