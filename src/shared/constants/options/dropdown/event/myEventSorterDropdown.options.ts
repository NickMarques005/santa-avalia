import { GlobalSorterValue } from "@/shared/constants/controls/sorter/sorterMap";
import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";

export const myEventSorterDropdownOptions: SelectDropdownOption<GlobalSorterValue>[] = [
  { label: "Mais recentes", value: "recent" },
  { label: "Mais antigos", value: "oldest" },
  { label: "Nome A-Z", value: "name_asc" },
  { label: "Nome Z-A", value: "name_desc" },
];