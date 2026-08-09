import { GlobalSorterValue } from "@/shared/constants/controls/sorter/sorterMap";
import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";
import { FaClock, FaPen } from "react-icons/fa6";
import { FaSortAlphaDown, FaSortAlphaDownAlt } from "react-icons/fa";

export const appEvaluationSorterDropdownOptions: SelectDropdownOption<GlobalSorterValue>[] = [{
  label: "Última edição",
  value: "recent_edit",
  icon: FaPen
}, {
  label: "Mais recentes",
  value: "recent",
  icon: FaClock
}, {
  label: "Mais antigos",
  value: "oldest",
  icon: FaClock
}, {
  label: "A → Z",
  value: "name_asc",
  icon: FaSortAlphaDown
}, {
  label: "Z → A",
  value: "name_desc",
  icon: FaSortAlphaDownAlt
}];