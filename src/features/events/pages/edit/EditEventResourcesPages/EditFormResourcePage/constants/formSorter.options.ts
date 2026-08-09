import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";
import { EventFormSortValue } from "../types.ts/event-form.types";

const FORM_SORT_MAP = {
  recent: { label: "Mais recentes", value: "recent" },
  nameAsc: { label: "Nome (A-Z)", value: "nameAsc" },
  nameDesc: { label: "Nome (Z-A)", value: "nameDesc" },
  mostFields: { label: "Mais campos", value: "mostFields" },
} as const satisfies Record<EventFormSortValue, SelectDropdownOption<EventFormSortValue>>;

export const formSorterOptions: SelectDropdownOption<EventFormSortValue>[] =
  Object.values(FORM_SORT_MAP);
