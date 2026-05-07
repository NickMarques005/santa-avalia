import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";
import { HiTrash } from "react-icons/hi2";
import { FaXmark } from "react-icons/fa6";
export type EventConversationActionType = "bin" | "deactivate";

export const eventConversationActionDropdownOptions: SelectDropdownOption<EventConversationActionType>[] =
  [
    {
      value: "bin",
      label: "Mover para lixeira",
      icon: HiTrash,
    },
    {
      value: "deactivate",
      label: "Desativar",
      icon: FaXmark,
    },
  ];
