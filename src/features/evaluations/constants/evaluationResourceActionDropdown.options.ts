import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";

// Avaliações não se excluem (descartam-se da consolidação, uma a uma, pelo menu da linha) — só exportar a lista.
export type EvaluationResourceActionType = "export";

export const evaluationResourceActionDropdownOptions: SelectDropdownOption<EvaluationResourceActionType>[] =
  [
    { value: "export", label: "Exportar avaliações" },
  ];
