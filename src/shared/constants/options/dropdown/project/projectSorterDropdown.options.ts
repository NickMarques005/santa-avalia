import { GlobalSorterValue } from "@/shared/constants/controls/sorter/sorterMap";
import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";

export const projectSorterDropdownOptions: SelectDropdownOption<GlobalSorterValue>[] = [
  { label: "Mais recentes", value: "recent" },
  { label: "Mais antigos", value: "oldest" },
  { label: "Nome A-Z", value: "name_asc" },
  { label: "Nome Z-A", value: "name_desc" },
  { label: "Maior nota", value: "grade_desc" },
  { label: "Menor nota", value: "grade_asc" },
];