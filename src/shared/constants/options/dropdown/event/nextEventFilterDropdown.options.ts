import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";
import { NextEventsFilterType } from "@/shared/types/controls/filter.types";

export const nextEventFilterDropdownOptions: SelectDropdownOption<NextEventsFilterType>[] = [
  { value: 'all', label: 'Todos os eventos', iconName: 'FaListCheck' },
  { value: 'thisWeek', label: 'Esta semana', iconName: 'FaCalendarWeek' },
  { value: 'thisMonth', label: 'Este mês', iconName: 'FaCalendarDays' },
];