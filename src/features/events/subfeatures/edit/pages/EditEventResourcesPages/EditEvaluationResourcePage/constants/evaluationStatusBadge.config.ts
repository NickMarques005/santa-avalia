import { IconType } from "react-icons";
import { LuClockAlert, LuLock, LuX } from "react-icons/lu";
import { EVALUATION_RESOURCE_STATUS } from "@/features/evaluations/constants/evaluationResourceStatus.config";
import { EVALUATION_STATUS_ICON } from "@/features/evaluations/constants/evaluationStatusIcon.config";
import type { BaseEvaluationItem } from "@/features/evaluations/types/evaluation.item.types";
import type { EvaluationStatus } from "@/shared/types/evaluation/evaluation.types";
import type { ResourceBadgeVariant } from "@/features/events/subfeatures/edit/types/resource/resource-overview.types";

export interface EvaluationBadge {
  label: string;
  variant: ResourceBadgeVariant;
  icon: IconType;
}

// Rótulo/tom vêm de EVALUATION_RESOURCE_STATUS e o ícone de EVALUATION_STATUS_ICON (fonte única das telas de avaliação);
// os tons do recurso são os mesmos da variante do badge.
export function getEvaluationStatusBadge(status: EvaluationStatus): EvaluationBadge {
  const { label, tone } = EVALUATION_RESOURCE_STATUS[status];
  return { label, variant: tone, icon: EVALUATION_STATUS_ICON[status] };
}

// Marcas da gestão/fluxo mostradas ao lado do status. Descartada vence bloqueada (uma descartada não está "em edição").
export function getEvaluationFlagBadges(evaluation: BaseEvaluationItem): EvaluationBadge[] {
  const badges: EvaluationBadge[] = [];
  if (evaluation.discarded) badges.push({ label: "Descartada", variant: "danger", icon: LuX });
  else if (evaluation.lockedAt) badges.push({ label: "Bloqueada", variant: "warning", icon: LuLock });
  if (evaluation.startedLate) badges.push({ label: "Com atraso", variant: "warning", icon: LuClockAlert });
  return badges;
}
