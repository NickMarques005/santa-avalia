import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";

export type MyTaskSortType =
  | "priority_desc"
  | "priority_asc"
  | "due_soon"
  | "created_recent";

export const myTaskSortDropdownOptions: SelectDropdownOption<MyTaskSortType>[] = [
  { value: "priority_desc", label: "Prioridade: Alta → Baixa", iconName: "TbSortDescending" },
  { value: "priority_asc", label: "Prioridade: Baixa → Alta", iconName: "TbSortAscending" },
  { value: "due_soon", label: "Vencimento: mais urgente", iconName: "FaClock" },
  { value: "created_recent", label: "Mais recentes", iconName: "FaCalendarPlus" },
];