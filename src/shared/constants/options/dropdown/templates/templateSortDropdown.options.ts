import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";

export type TemplateSortType =
  | "createdAt"
  | "updatedAt"
  | "nameAsc"
  | "nameDesc"
  | "mostUsed";

export const templateSortDropdownOptions: SelectDropdownOption<TemplateSortType>[] =
  [
    { value: "createdAt", label: "Data de criação" },
    { value: "updatedAt", label: "Última edição" },
    { value: "nameAsc", label: "Nome (A - Z)" },
    { value: "nameDesc", label: "Nome (Z - A)" },
    { value: "mostUsed", label: "Mais usados" },
  ];
