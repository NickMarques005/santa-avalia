import { GlobalSorterValue } from "@/shared/constants/controls/sorter/sorterMap";
import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";

export const evaluationSorterDropdownOptions: SelectDropdownOption<GlobalSorterValue>[] = [
  { label: "Mais recentes", value: "recent" },
  { label: "Mais antigos", value: "oldest" },
  { label: "A-Z", value: "name_asc" },
  { label: "Z-A", value: "name_desc" },
  { label: "Mais respondidas", value: "most_answered" },
  { label: "Menos respondidas", value: "least_answered" },
];
