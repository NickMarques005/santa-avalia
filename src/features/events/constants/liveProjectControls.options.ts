import { LuCircleCheck, LuCircleDashed, LuDoorOpen, LuLoader, LuUserX } from "react-icons/lu";
import type { SelectDropdownOption } from "@/shared/types/components/dropdown.types";
import type { ViewToggleOption } from "@/shared/types/controls/view.types";
import type {
  LiveProjectEvaluationState,
  LiveProjectScope,
  LiveProjectSortType,
  LiveProjectStateFilter,
} from "@/features/events/types/event.live.project.types";

export const LIVE_PROJECT_SCOPE_VALUES = ["mine", "all"] as const satisfies readonly LiveProjectScope[];

export const liveProjectScopeOptions: ViewToggleOption<LiveProjectScope>[] = [
  { value: "mine", label: "Meus" },
  { value: "all", label: "Todos" },
];

export const LIVE_PROJECT_SORT_VALUES = [
  "nameAsc",
  "nameDesc",
  "progressDesc",
  "progressAsc",
] as const satisfies readonly LiveProjectSortType[];

export const liveProjectSorterOptions: SelectDropdownOption<LiveProjectSortType>[] = [
  { value: "nameAsc", label: "Nome A-Z" },
  { value: "nameDesc", label: "Nome Z-A" },
  { value: "progressDesc", label: "Mais avaliados" },
  { value: "progressAsc", label: "Menos avaliados" },
];

export const LIVE_PROJECT_STATE_FILTER_VALUES = [
  "all",
  "pending",
  "in_progress",
  "completed",
  "open",
  "unassigned",
] as const satisfies readonly LiveProjectStateFilter[];

export const liveProjectStateFilterOptions: SelectDropdownOption<LiveProjectStateFilter>[] = [
  { value: "all", label: "Todos os status" },
  { value: "pending", label: "Pendente", icon: LuCircleDashed },
  { value: "in_progress", label: "Em andamento", icon: LuLoader },
  { value: "completed", label: "Concluído", icon: LuCircleCheck },
  { value: "open", label: "Aberto", icon: LuDoorOpen },
  { value: "unassigned", label: "Sem avaliador", icon: LuUserX },
];

// Cor do texto/ponto/barra de progresso de cada estado — compartilhada entre
// o card, o resumo e o filtro pra que o mesmo estado tenha sempre a mesma cor.
export const LIVE_PROJECT_STATE_CONFIG: Record<
  LiveProjectEvaluationState,
  { label: string; color: string }
> = {
  completed: { label: "Concluído", color: "#059669" },
  in_progress: { label: "Em andamento", color: "#2563eb" },
  pending: { label: "Pendente", color: "#d97706" },
  open: { label: "Aberto · aguardando avaliador", color: "#2563eb" },
  unassigned: { label: "Sem avaliador", color: "#6b7280" },
};
