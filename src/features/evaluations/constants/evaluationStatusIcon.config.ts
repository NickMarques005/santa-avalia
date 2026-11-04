import { IconType } from "react-icons";
import {
  LuCalendarClock,
  LuCircleDot,
  LuClockAlert,
  LuPencilLine,
  LuCircleCheck,
  LuTriangleAlert,
  LuUserX,
} from "react-icons/lu";
import { EvaluationStatus } from "@/features/evaluations/types/evaluation.types";

// Ícone por status — usado no badge circular do EvaluationPageHeader e no
// EvaluationStatusPopover. Tom/cor vem de EVALUATION_RESOURCE_STATUS.
export const EVALUATION_STATUS_ICON: Record<EvaluationStatus, IconType> = {
  scheduled: LuCalendarClock,
  available: LuCircleDot,
  overdue: LuClockAlert,
  in_progress: LuPencilLine,
  completed: LuCircleCheck,
  not_evaluated: LuTriangleAlert,
  no_show: LuUserX,
};
