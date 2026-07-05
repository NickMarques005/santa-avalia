import { GlobalSorterValue } from "@/shared/constants/controls/sorter/sorterMap";
import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";

export const myEventSorterDropdownOptions: SelectDropdownOption<GlobalSorterValue>[] = [
  { label: "Mais recentes", value: "dateDesc" },
  { label: "Mais antigos", value: "dateAsc" },
  { label: "Nome A-Z", value: "nameAsc" },
  { label: "Nome Z-A", value: "nameDesc" },
];