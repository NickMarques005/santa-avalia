import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";
import { TbSortAscending, TbSortDescending } from "react-icons/tb";
import { FaCalendarPlus, FaClock } from "react-icons/fa6";

export type MyTaskSortType =
  | "priority_desc"
  | "priority_asc"
  | "due_soon"
  | "created_recent";

export const myTaskSortDropdownOptions: SelectDropdownOption<MyTaskSortType>[] =
  [
    {
      value: "priority_desc",
      label: "Prioridade: Alta → Baixa",
      icon: TbSortDescending,
    },
    {
      value: "priority_asc",
      label: "Prioridade: Baixa → Alta",
      icon: TbSortAscending,
    },
    {
      value: "due_soon",
      label: "Vencimento: mais urgente",
      icon: FaClock,
    },
    {
      value: "created_recent",
      label: "Mais recentes",
      icon: FaCalendarPlus,
    },
  ];
