import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";

export type InvitationSortType =
  | "dateDesc"
  | "dateAsc"
  | "priorityDesc"
  | "priorityAsc"
  | "nameAsc"
  | "nameDesc";

export const invitationSortOptions: SelectDropdownOption<InvitationSortType>[] =
  [
    { label: "Data (mais recente)", value: "dateDesc" },
    { label: "Data (mais antiga)", value: "dateAsc" },
    { label: "Prioridade (maior)", value: "priorityDesc" },
    { label: "Prioridade (menor)", value: "priorityAsc" },
    { label: "Nome (A-Z)", value: "nameAsc" },
    { label: "Nome (Z-A)", value: "nameDesc" },
  ];
