import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";
import { CompletedEventsFilterType } from "@/shared/types/controls/filter.types";

export const completedEventFilterDropdownOptions: SelectDropdownOption<CompletedEventsFilterType>[] =
  [
    { label: "Todos os eventos", value: "all" },
    { label: "Último mês", value: "lastMonth" },
    { label: "Últimos 3 meses", value: "last3Months" },
    { label: "Este ano", value: "thisYear" },
  ];
