import { EvaluationStatus } from "@/features/evaluations/types/evaluation.types";
import { ResourceStatusEntry } from "@/shared/constants/component/resource-status-tone.config";

// Mesmos rótulos de useEvaluationStatusLabel — só o tom muda, pra alinhar com a paleta do EventStatusBadge/ResourceStatusBadge.
export const EVALUATION_RESOURCE_STATUS: Record<
  EvaluationStatus,
  ResourceStatusEntry
> = {
  scheduled: { label: "Agendada", tone: "info" },
  available: { label: "Disponível", tone: "neutral" },
  overdue: { label: "Atrasada", tone: "danger" },
  in_progress: { label: "Pendente", tone: "warning" },
  completed: { label: "Completa", tone: "success" },
  not_evaluated: { label: "Não avaliada", tone: "danger" },
  no_show: { label: "Grupo não compareceu", tone: "danger" },
};
