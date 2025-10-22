import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";
import { ActivityEntityType } from "@/shared/types/features/activity/activity.types";

export const activityEntityFilterDropdownOptions: SelectDropdownOption<ActivityEntityType | "all">[] = [
  { value: "all", label: "Todos" },
  { value: "project", label: "Projeto" },
  { value: "event", label: "Evento" },
  { value: "manage-user", label: "Usuários" },
  { value: "evaluation", label: "Avaliação" },
  { value: "form", label: "Formulário" },
  { value: "form-builder", label: "Construtor" },
  { value: "form-chat", label: "Chat" },
  { value: "settings", label: "Configurações" },
] as const;