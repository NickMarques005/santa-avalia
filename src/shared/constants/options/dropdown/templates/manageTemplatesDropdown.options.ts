
import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import { LuArchive, LuTrash2 } from "react-icons/lu";

export type ManageTemplatesOption = "archive" | "delete";

export const manageTemplatesDropdownOptions: ActionDropdownOption<ManageTemplatesOption>[] =
  [
    {
      label: "Arquivar Templates",
      value: "archive",
      icon: LuArchive,
    },
    {
      label: "Excluir Templates",
      value: "delete",
      icon: LuTrash2,
    },
  ];
