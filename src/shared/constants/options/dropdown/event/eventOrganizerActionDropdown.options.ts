import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";
import { LuDownload, LuUserMinus } from "react-icons/lu";
export type DefaultOrganizerActionType = "remove-organizer" | "export";

export const defaultOrganizerActionDropdownOptions: SelectDropdownOption<DefaultOrganizerActionType>[] = [{
  value: "remove-organizer",
  label: "Remover organizador(es)",
  icon: LuUserMinus
}, {
  value: "export",
  label: "Exportar lista",
  icon: LuDownload
}];