import { LuCircleCheck, LuCircleDashed, LuCircleSlash, LuCircleX, LuClockAlert } from "react-icons/lu";
import type { SelectDropdownOption } from "@/shared/types/components/dropdown.types";
import type { LiveEvaluationStatusFilter } from "@/features/events/types/event.live.evaluation.types";

export const LIVE_EVALUATION_STATUS_FILTER_VALUES = [
  "all",
  "open",
  "overdue",
  "completed",
  "discarded",
  "notDone",
] as const satisfies readonly LiveEvaluationStatusFilter[];

export const liveEvaluationStatusFilterOptions: SelectDropdownOption<LiveEvaluationStatusFilter>[] = [
  { value: "all", label: "Todos os status" },
  { value: "open", label: "Abertas", icon: LuCircleDashed },
  { value: "overdue", label: "Atrasadas", icon: LuClockAlert },
  { value: "completed", label: "Concluídas", icon: LuCircleCheck },
  { value: "discarded", label: "Descartadas", icon: LuCircleSlash },
  { value: "notDone", label: "Não realizadas", icon: LuCircleX },
];
