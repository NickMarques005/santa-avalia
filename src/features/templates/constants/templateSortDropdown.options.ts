import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";
import { GLOBAL_SORTER_MAP } from "@/shared/constants/controls/sorter/sorterMap";

// Valores canônicos do app (GLOBAL_SORTER_MAP) — não usar "createdAt"/
// "updatedAt" soltos aqui, mesmo padrão já corrigido pra listagem de
// disciplinas (dateAsc/dateDesc, não "recent"/"oldest"/"createdAt").
export type TemplateSortType =
  | "dateDesc"
  | "dateAsc"
  | "nameAsc"
  | "nameDesc"
  | "mostUsed";

const TEMPLATE_SORT_VALUES: TemplateSortType[] = [
  "dateDesc",
  "dateAsc",
  "nameAsc",
  "nameDesc",
  "mostUsed",
];

export const templateSortDropdownOptions: SelectDropdownOption<TemplateSortType>[] =
  TEMPLATE_SORT_VALUES.map((value) => ({
    value,
    label: GLOBAL_SORTER_MAP[value].label,
  }));
