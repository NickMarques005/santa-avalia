import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";
import { EventFormStatusFilterValue } from "../types.ts/event-form.types";

export const formStatusFilterOptions: SelectDropdownOption<EventFormStatusFilterValue>[] = [
  { label: "Todos os status", value: "all" },
  { label: "Publicado", value: "published" },
  { label: "Rascunho", value: "draft" },
  { label: "Arquivado", value: "archived" },
  { label: "Encerrado", value: "closed" },
];