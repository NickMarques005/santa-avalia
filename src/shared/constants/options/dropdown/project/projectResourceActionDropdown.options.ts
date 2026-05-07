import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";

export type ProjectResourceActionType =
  | "create"
  | "publish"
  | "delete"
  | "export";

export const projectResourceActionDropdownOptions: SelectDropdownOption<ProjectResourceActionType>[] =
  [
    { value: "publish", label: "Publicar selecionados" },
    { value: "export", label: "Exportar lista" },
    { value: "delete", label: "Excluir selecionados" },
  ];
