import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";

export type EvaluationResourceActionType = "create" | "export" | "delete";

export const evaluationResourceActionDropdownOptions: SelectDropdownOption<EvaluationResourceActionType>[] =
  [
    { value: "export", label: "Exportar avaliações" },
    { value: "delete", label: "Excluir selecionadas" },
  ];
