import { EvaluationStatus } from "@/features/evaluations/types/evaluation.types";
import { useMemo } from "react";

const statusLabels: Record<EvaluationStatus, string> = {
  scheduled: "Agendada",
  completed: "Completa",
  available: "Disponível",
  overdue: "Atrasada",
  in_progress: "Pendente",
  not_evaluated: "Não avaliada",
  no_show: "Grupo não compareceu"
};

export function useEvaluationStatusLabel(status: EvaluationStatus): string {
  return useMemo(() => statusLabels[status] || status, [status]);
}