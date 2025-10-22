import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";
import { NextEventsSortType } from "@/shared/types/controls/filter.types";

export const nextEventSorterDropdownOptions: SelectDropdownOption<NextEventsSortType>[] = [
  { value: 'dateAsc', label: 'Mais próximo', iconName: 'FaCalendarDay' },
  { value: 'dateDesc', label: 'Mais distante', iconName: 'FaCalendarDay' },
  { value: 'nameAsc', label: 'Nome (A - Z)', iconName: 'FaArrowDownAZ' },
  { value: 'nameDesc', label: 'Nome (Z - A)', iconName: 'FaArrowUpAZ' },
  { value: 'members', label: 'Mais membros', iconName: 'FaUsers' },
];