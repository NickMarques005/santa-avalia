import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";

export type DisciplineLinkageFilterValue = "all" | "linked" | "unlinked";

export const disciplineLinkageFilterOptions: SelectDropdownOption<DisciplineLinkageFilterValue>[] = [
  { label: "Toda vinculação", value: "all" },
  { label: "Com projetos", value: "linked" },
  { label: "Sem vínculo", value: "unlinked" },
];