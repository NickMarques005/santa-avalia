import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import { LuCopy, LuPen, LuTrash2 } from "react-icons/lu";
export type SectionActionValue =
  | "edit-section"
  | "duplicate-section"
  | "remove-section";

export const builderSectionCardActionDropdownOptions: ActionDropdownOption<SectionActionValue>[] =
  [
    {
      value: "edit-section",
      label: "Editar seção",
      icon: LuPen,
    },
    {
      value: "duplicate-section",
      label: "Duplicar seção",
      icon: LuCopy,
    },
    {
      value: "remove-section",
      label: "Remover seção",
      icon: LuTrash2,
      variant: "danger",
    },
  ];
