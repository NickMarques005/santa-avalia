import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";

export type DisciplineSortValue = "nameAsc" | "nameDesc" | "recent" | "mostProjects";

const DISCIPLINE_SORT_MAP = {
  nameAsc: { label: "Nome (A-Z)", value: "nameAsc" },
  nameDesc: { label: "Nome (Z-A)", value: "nameDesc" },
  recent: { label: "Mais recentes", value: "recent" },
  mostProjects: { label: "Mais projetos", value: "mostProjects" },
} as const satisfies Record<DisciplineSortValue, SelectDropdownOption<DisciplineSortValue>>;

export const disciplineSorterOptions: SelectDropdownOption<DisciplineSortValue>[] =
  Object.values(DISCIPLINE_SORT_MAP);