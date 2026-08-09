import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";
import { MyTaskSortOrder } from "../types/task-controls.types";

export const myTaskSortOptions: SelectDropdownOption<MyTaskSortOrder>[] = [
  { value: "urgent", label: "Mais urgentes" },
  { value: "dueSoon", label: "Prazo mais próximo" },
  { value: "recent", label: "Mais recentes primeiro" },
  { value: "oldest", label: "Mais antigas primeiro" },
];
