import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";

export type DefaultEventMemberActionType = "invite-member" | "remove-member" | "export";

export const defaultMemberActionDropdownOptions: SelectDropdownOption<DefaultEventMemberActionType>[] = [
    { value: "invite-member", label: "Convidar membro", iconName: "HiUserAdd" },
    { value: "remove-member", label: "Remover membro(s)", iconName: "HiUserRemove" },
    { value: "export", label: "Exportar lista", iconName: "HiDownload" },
];