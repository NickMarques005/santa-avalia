import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";

export type DisciplineResourceActionType = "create" | "delete" | "export";

export const disciplineResourceActionDropdownOptions: SelectDropdownOption<DisciplineResourceActionType>[] =
  [
    { value: "export", label: "Exportar lista" },
    { value: "delete", label: "Excluir selecionadas" },
  ];
