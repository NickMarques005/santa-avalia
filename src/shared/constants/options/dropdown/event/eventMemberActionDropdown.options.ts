import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";
import { LuDownload, LuUserMinus, LuUserPlus } from "react-icons/lu";
export type DefaultEventMemberActionType =
  | "invite-member"
  | "remove-member"
  | "export";

export const defaultMemberActionDropdownOptions: SelectDropdownOption<DefaultEventMemberActionType>[] =
  [
    {
      value: "invite-member",
      label: "Convidar membro",
      icon: LuUserPlus,
    },
    {
      value: "remove-member",
      label: "Remover membro(s)",
      icon: LuUserMinus,
    },
    {
      value: "export",
      label: "Exportar lista",
      icon: LuDownload,
    },
  ];
