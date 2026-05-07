import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";

export type InvitationFilterType =
  | "all"
  | "pending"
  | "urgent"
  | "role_change"
  | "validation"
  | "team_join"
  | "permissions";

export const invitationFilterOptions: SelectDropdownOption<InvitationFilterType>[] =
  [
    { label: "Todos os convites", value: "all" },
    { label: "Pendentes", value: "pending" },
    { label: "Urgentes", value: "urgent" },
    { label: "Mudança de cargo", value: "role_change" },
    { label: "Validação de conta", value: "validation" },
    { label: "Entrada em equipe", value: "team_join" },
    { label: "Permissões", value: "permissions" },
  ];
