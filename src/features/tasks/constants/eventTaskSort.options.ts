
import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";
import { EventTasksSortOrder } from "../types/task-controls.types";

export const eventTasksSortOptions: SelectDropdownOption<EventTasksSortOrder>[] =
  [
    { value: "recent", label: "Mais recentes primeiro" },
    { value: "oldest", label: "Mais antigas primeiro" },
    { value: "dueSoon", label: "Prazo mais próximo" },
  ];
