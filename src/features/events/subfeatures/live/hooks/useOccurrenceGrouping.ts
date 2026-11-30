import { useMemo } from "react";
import type { OccurrenceEvaluationGroup } from "@/features/events/types/event.live.evaluation.types";
import {
  computeOccurrenceTemporalState,
  occurrenceDistanceFromNow,
} from "@/features/events/subfeatures/live/helpers/occurrenceTemporalState";

// Recalcula temporalState e ordena os grupos por proximidade de agora: sessão ativa primeiro, depois as
// demais pela distância mínima até now (passadas ou futuras). Só deriva, não busca dados.
export function useOccurrenceGrouping(
  groups: OccurrenceEvaluationGroup[],
  now: Date = new Date()
): OccurrenceEvaluationGroup[] {
  return useMemo(() => {
    const withFreshState = groups.map((group) => ({
      ...group,
      temporalState: computeOccurrenceTemporalState(group.occurrence, now),
    }));

    return [...withFreshState].sort((a, b) => {
      if (a.temporalState === "active" && b.temporalState !== "active") return -1;
      if (b.temporalState === "active" && a.temporalState !== "active") return 1;
      return occurrenceDistanceFromNow(a.occurrence, now) - occurrenceDistanceFromNow(b.occurrence, now);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [groups, now.getTime()]);
}
