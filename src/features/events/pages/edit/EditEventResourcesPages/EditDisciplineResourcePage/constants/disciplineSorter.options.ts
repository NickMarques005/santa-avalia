import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";

// dateAsc/dateDesc é o padrão global de "mais antigos/mais recentes" (ver
// GLOBAL_SORTER_MAP) — não usar nomes tipo "recent"/"oldest" aqui.
export type DisciplineSortValue =
  | "nameAsc"
  | "nameDesc"
  | "dateDesc"
  | "dateAsc"
  | "mostProjects";

const DISCIPLINE_SORT_MAP = {
  nameAsc: { label: "Nome (A-Z)", value: "nameAsc" },
  nameDesc: { label: "Nome (Z-A)", value: "nameDesc" },
  dateDesc: { label: "Mais recentes", value: "dateDesc" },
  dateAsc: { label: "Mais antigas", value: "dateAsc" },
  mostProjects: { label: "Mais projetos", value: "mostProjects" },
} as const satisfies Record<DisciplineSortValue, SelectDropdownOption<DisciplineSortValue>>;

export const disciplineSorterOptions: SelectDropdownOption<DisciplineSortValue>[] =
  Object.values(DISCIPLINE_SORT_MAP);