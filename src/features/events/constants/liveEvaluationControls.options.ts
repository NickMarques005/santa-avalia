import { LuCircleCheck, LuCircleDashed, LuCircleX, LuClockAlert } from "react-icons/lu";
import type { SelectDropdownOption } from "@/shared/types/components/dropdown.types";
import type { ViewToggleOption } from "@/shared/types/controls/view.types";
import type {
  LiveEvaluationStatusFilter,
  LiveEvaluationsScope,
} from "@/features/events/types/event.live.evaluation.types";

export const LIVE_EVALUATION_SCOPE_VALUES = ["mine", "all"] as const satisfies readonly LiveEvaluationsScope[];

export const liveEvaluationScopeOptions: ViewToggleOption<LiveEvaluationsScope>[] = [
  { value: "mine", label: "Minhas" },
  { value: "all", label: "Todas" },
];

export const LIVE_EVALUATION_STATUS_FILTER_VALUES = [
  "all",
  "open",
  "overdue",
  "completed",
  "notDone",
] as const satisfies readonly LiveEvaluationStatusFilter[];

export const liveEvaluationStatusFilterOptions: SelectDropdownOption<LiveEvaluationStatusFilter>[] = [
  { value: "all", label: "Todos os status" },
  { value: "open", label: "Abertas", icon: LuCircleDashed },
  { value: "overdue", label: "Atrasadas", icon: LuClockAlert },
  { value: "completed", label: "Concluídas", icon: LuCircleCheck },
  { value: "notDone", label: "Não realizadas", icon: LuCircleX },
];
