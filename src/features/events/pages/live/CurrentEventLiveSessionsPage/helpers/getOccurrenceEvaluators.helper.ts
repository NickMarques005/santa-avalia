import type { OccurrenceEvaluationGroup } from "@/features/events/types/event.live.evaluation.types";
import type { FormAssignedEvaluator } from "@/features/form/types/form-assigned-evaluator.types";

// Avaliadores designados a QUALQUER vínculo desta sessão, sem repetir —
// mesma técnica usada em CurrentEventLiveEvaluationsPage pro banner da
// sessão atual (LiveSessionOverview não carrega identidade de avaliador, só
// progresso agregado).
export function getOccurrenceEvaluators(group: OccurrenceEvaluationGroup): FormAssignedEvaluator[] {
  const byId = new Map<string, FormAssignedEvaluator>();
  group.projects.forEach((project) =>
    project.formAssignments.forEach((fa) =>
      fa.evaluators.forEach((row) => byId.set(row.evaluator.userId, row.evaluator)),
    ),
  );
  return [...byId.values()];
}

export default getOccurrenceEvaluators;
