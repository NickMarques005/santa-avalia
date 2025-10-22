import { FilterOption } from "@/shared/types/components/filter.types";

export const evaluationStatusFilterOptions: FilterOption[] = [
  { label: "Todas", value: "all", icon: "FaListCheck" },
  { label: "Disponíveis", value: "available", icon: "FaCirclePlay" },
  { label: "Em Progresso", value: "in_progress", icon: "FaSpinner" },
  { label: "Pausadas", value: "paused", icon: "FaPause" },
  { label: "Concluídas", value: "completed", icon: "FaCircleCheck" },
  { label: "Não Avaliadas", value: "not_evaluated", icon: "FaCircleXmark" },
];