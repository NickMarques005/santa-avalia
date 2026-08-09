import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";
import { NextEventsSortType } from "@/shared/types/controls/filter.types";
import {
  FaArrowDownAZ,
  FaArrowUpAZ,
  FaCalendarDay,
  FaUsers,
} from "react-icons/fa6";

export const nextEventSorterDropdownOptions: SelectDropdownOption<NextEventsSortType>[] =
  [
    {
      value: "dateAsc",
      label: "Mais próximo",
      icon: FaCalendarDay,
    },
    {
      value: "dateDesc",
      label: "Mais distante",
      icon: FaCalendarDay,
    },
    {
      value: "nameAsc",
      label: "Nome (A - Z)",
      icon: FaArrowDownAZ,
    },
    {
      value: "nameDesc",
      label: "Nome (Z - A)",
      icon: FaArrowUpAZ,
    },
    {
      value: "members",
      label: "Mais membros",
      icon: FaUsers,
    },
  ];
