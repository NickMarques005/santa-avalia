import type { Evaluation } from "@/features/evaluations/types/evaluation.types";
import type { EventLiveDashboardStats, EventLiveUserStats } from "@/features/events/types/event.live.types";

export function computeLiveDashboardStats(evaluations: Evaluation[]): EventLiveDashboardStats {
  // projeto "avaliado" = todas as avaliações dele (em qualquer sessão) concluídas
  const evaluationsByProject = new Map<string, Evaluation[]>();
  for (const evaluation of evaluations) {
    const list = evaluationsByProject.get(evaluation.projectId) ?? [];
    list.push(evaluation);
    evaluationsByProject.set(evaluation.projectId, list);
  }
  const evaluatedProjectCount = [...evaluationsByProject.values()].filter((list) =>
    list.every((e) => e.status === "completed")
  ).length;

  return {
    totalScheduledEvaluations: evaluations.length,
    completedCount: evaluations.filter((e) => e.status === "completed").length,
    pendingCount: evaluations.filter((e) => e.status === "scheduled" || e.status === "available").length,
    inProgressCount: evaluations.filter((e) => e.status === "in_progress" || e.status === "paused").length,
    notEvaluatedCount: evaluations.filter((e) => e.status === "not_evaluated").length,
    noShowCount: evaluations.filter((e) => e.status === "no_show").length,
    evaluatedProjectCount,
    evaluatorCount: new Set(evaluations.map((e) => e.evaluatorId)).size,
  };
}

export function computeLiveUserStats(evaluations: Evaluation[], evaluatorId: string): EventLiveUserStats {
  const userEvaluations = evaluations.filter((e) => e.evaluatorId === evaluatorId);
  const completed = userEvaluations.filter((e) => e.status === "completed");
  return {
    evaluationsCompletedByUser: completed.length,
    projectsEvaluatedByUser: new Set(completed.map((e) => e.projectId)).size,
  };
}
