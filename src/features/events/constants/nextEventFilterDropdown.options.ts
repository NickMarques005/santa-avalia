import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";
import { NextEventsFilterType } from "@/shared/types/controls/filter.types";
import { FaCalendarDays, FaCalendarWeek, FaListCheck } from "react-icons/fa6";

export const nextEventFilterDropdownOptions: SelectDropdownOption<NextEventsFilterType>[] =
  [
    {
      value: "all",
      label: "Todos os eventos",
      icon: FaListCheck,
    },
    {
      value: "thisWeek",
      label: "Esta semana",
      icon: FaCalendarWeek,
    },
    {
      value: "thisMonth",
      label: "Este mês",
      icon: FaCalendarDays,
    },
  ];
