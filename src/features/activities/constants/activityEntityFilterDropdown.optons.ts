import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";
import { ActivityEntityType } from "@/features/activities/types/activity.types";

export const activityEntityFilterDropdownOptions: SelectDropdownOption<ActivityEntityType | "all">[] = [
  { value: "all", label: "Todos" },
  { value: "event-info", label: "Evento" },
  { value: "project", label: "Projeto" },
  { value: "manage-user", label: "Usuários" },
  { value: "evaluation", label: "Avaliação" },
  { value: "form", label: "Formulário" },
  { value: "form-builder", label: "Construtor" },
  { value: "discipline", label: "Disciplina" },
  { value: "event-settings", label: "Configurações" },
  { value: "user", label: "Conta" },
  { value: "system", label: "Sistema" },
] as const;