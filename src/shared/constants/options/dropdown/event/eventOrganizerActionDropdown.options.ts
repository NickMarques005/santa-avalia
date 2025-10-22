import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";

export type DefaultOrganizerActionType = "remove-organizer" | "export";

export const defaultOrganizerActionDropdownOptions : SelectDropdownOption<DefaultOrganizerActionType>[] = [
    { value: "remove-organizer", label: "Remover organizador(es)", iconName: "HiUserRemove" },
    { value: "export", label: "Exportar lista", iconName: "HiDownload" },
]