import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";

export type ReportResourceActionType = "create" | "export" | "delete";

export const reportResourceActionDropdownOptions: SelectDropdownOption<ReportResourceActionType>[] =
  [
    { value: "export", label: "Exportar relatórios" },
    { value: "delete", label: "Excluir selecionados" },
  ];
