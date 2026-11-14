import type { EvaluationEventSummary } from "@/features/evaluations/types/evaluation.detail.types";
import { buildCurrentEventLivePath } from "@/shared/constants/paths/app/event/currentEventLivePaths";
import { buildResourceEvaluationsPath } from "@/shared/constants/paths/app/event/currentEventResourcePaths";

// Lista de avaliações do evento a partir de uma avaliação: o live com o evento em andamento; senão (antes ou depois
// dele) Recursos → Avaliações. `onlyMine` = avaliação do próprio usuário → "Minhas" (live) / ?minhas=1 (recursos).
export const buildEventEvaluationsPath = (
  event: Pick<EvaluationEventSummary, "id" | "status">,
  onlyMine: boolean,
): string => {
  if (event.status === "in_progress") {
    return buildCurrentEventLivePath(onlyMine ? "EVALUATIONS_MINE" : "EVALUATIONS", event.id);
  }
  return buildResourceEvaluationsPath(event.id, onlyMine);
};
