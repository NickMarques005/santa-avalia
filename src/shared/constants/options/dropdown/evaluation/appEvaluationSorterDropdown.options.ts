import { GlobalSorterValue } from "@/shared/constants/controls/sorter/sorterMap";
import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";

export const appEvaluationSorterDropdownOptions: SelectDropdownOption<GlobalSorterValue>[] = [
  { label: "Última edição", value: "recent_edit", iconName: "FaPen" },
  { label: "Mais recentes", value: "recent", iconName: "FaClock" },
  { label: "Mais antigos", value: "oldest", iconName: "FaClock" },
  { label: "A → Z", value: "name_asc", iconName: "FaSortAlphaDown" },
  { label: "Z → A", value: "name_desc", iconName: "FaSortAlphaDownAlt" },
];