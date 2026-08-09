import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";

export type InvitationFilterType =
  | "all"
  | "account_validation"
  | "account_reactivation"
  | "role_change"
  | "event_access"
  | "project_evaluation";

export const invitationFilterOptions: SelectDropdownOption<InvitationFilterType>[] =
  [
    { label: "Todos os tipos", value: "all" },
    { label: "Validação de Conta", value: "account_validation" },
    { label: "Reativação de Conta", value: "account_reactivation" },
    { label: "Mudança de Cargo", value: "role_change" },
    { label: "Acesso a Evento", value: "event_access" },
    { label: "Avaliação de Projeto", value: "project_evaluation" },
  ];
