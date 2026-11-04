import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";
import { LuArchive, LuCopy, LuFilePlus, LuPencil, LuShare2, LuTrash2 } from "react-icons/lu";

export type ReportTemplateMenuOption = "use" | "edit" | "duplicate" | "share" | "archive" | "delete";

// Menu de um template de relatório (card). "edit", "share", "archive" e "delete" são filtrados por
// permissão em `getReportTemplateMenuOptions`.
export const reportTemplateMenuOptions: SelectDropdownOption<ReportTemplateMenuOption>[] = [
  { label: "Usar este modelo", value: "use", icon: LuFilePlus, hasBottomDivider: true },
  { label: "Editar", value: "edit", icon: LuPencil },
  { label: "Duplicar", value: "duplicate", icon: LuCopy },
  { label: "Compartilhar", value: "share", icon: LuShare2, hasBottomDivider: true },
  { label: "Arquivar", value: "archive", icon: LuArchive },
  { label: "Excluir", value: "delete", icon: LuTrash2 },
];
