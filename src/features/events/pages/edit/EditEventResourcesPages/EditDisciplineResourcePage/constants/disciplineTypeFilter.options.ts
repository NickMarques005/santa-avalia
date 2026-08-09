import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";

export type DisciplineTypeFilterValue = "all" | "template" | "custom";

export const disciplineTypeFilterOptions: SelectDropdownOption<DisciplineTypeFilterValue>[] = [
  { label: "Todos os tipos", value: "all" },
  { label: "Personalizada", value: "custom" },
  { label: "Template", value: "template" },
];