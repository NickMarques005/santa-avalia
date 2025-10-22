import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";
import { CompletedEventsSortType } from "@/shared/types/controls/filter.types";

export const completedEventSorterDropdownOptions: SelectDropdownOption<CompletedEventsSortType>[] = [
  { label: "Data (mais recente)", value: "dateDesc" },
  { label: "Data (mais antigo)", value: "dateAsc" },
  { label: "Nome (A-Z)", value: "nameAsc" },
  { label: "Nome (Z-A)", value: "nameDesc" },
  { label: "Mais participantes", value: "members" },
];