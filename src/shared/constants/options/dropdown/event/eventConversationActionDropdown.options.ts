import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";

export type EventConversationActionType = "bin" | "deactivate";

export const eventConversationActionDropdownOptions: SelectDropdownOption<EventConversationActionType>[] = [
    { value: "bin", label: "Mover para lixeira", iconName: "HiTrash" },
    { value: "deactivate", label: "Desativar", iconName: "FaXmark" },
];