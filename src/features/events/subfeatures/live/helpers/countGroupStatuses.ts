import type { OccurrenceEvaluationGroup } from "@/features/events/types/event.live.evaluation.types";

// Contagem das avaliações (avaliador × vínculo) de uma sessão a partir das linhas carregadas. Na aba paginada o
// total vem pronto em `summary` (as linhas de uma sessão podem estar em várias páginas).
export function countGroupStatuses(group: OccurrenceEvaluationGroup) {
  const rows = group.projects.flatMap((project) => project.formAssignments.flatMap((fa) => fa.evaluators));
  const count = (status: string) => rows.filter((row) => row.evaluation?.status === status).length;
  return {
    total: rows.length,
    completed: count("completed"),
    overdue: count("overdue"),
    inProgress: count("in_progress"),
  };
}
