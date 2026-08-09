import { FilterOption } from "@/shared/types/components/filter.types";
import { FaCalendar, FaListCheck, FaUser } from "react-icons/fa6";

export const formTypeFilterOptions: FilterOption[] = [
  {
    label: "Todos",
    value: "all",
    icon: FaListCheck,
  },
  {
    label: "Próprio",
    value: "single",
    icon: FaUser,
  },
  {
    label: "Evento",
    value: "event",
    icon: FaCalendar,
  },
];
