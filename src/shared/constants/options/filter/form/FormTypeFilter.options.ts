import { FilterOption } from "@/shared/types/components/filter.types";

export const formTypeFilterOptions: FilterOption[] = [
  { label: "Todos", value: "all", icon: "FaListCheck" },
  { label: "Próprio", value: "single", icon: "FaUser" },
  { label: "Evento", value: "event", icon: "FaCalendar" },
];
