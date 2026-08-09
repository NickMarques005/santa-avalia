import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";
import { TaskSortOrder } from "../hooks/useEventTaskControls";

export const eventTaskSortOptions: SelectDropdownOption<TaskSortOrder>[] = [
  { value: "recent", label: "Mais recentes primeiro" },
  { value: "oldest", label: "Mais antigas primeiro" },
  { value: "dueSoon", label: "Prazo mais próximo" },
];