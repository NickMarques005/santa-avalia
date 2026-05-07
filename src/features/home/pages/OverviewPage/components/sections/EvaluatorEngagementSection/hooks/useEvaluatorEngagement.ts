import { useState, useCallback } from "react";
import { evaluationInsightEvents } from "@/shared/mocks/evaluationInsightsMockData";
import { evaluatorEngagementMock } from "@/shared/mocks/evaluatorEngagementMockData";
import {
  EvaluatorEngagementChartRow,
  EvaluatorEngagementResponse,
} from "@/shared/types/features/evaluation/evaluator.types";

interface UseEvaluatorEngagementReturn {
  rows: EvaluatorEngagementChartRow[];
  selectedEventId: string;
  setSelectedEventId: (id: string) => void;
  isLoading: boolean;
}

/**
 * Fetches evaluator engagement aggregates for a given event.
 * Caches per eventId — switching back to a visited event is instant.
 *
 * Replace the mock lookup with:
 *   const response = await api.get(`/events/${id}/evaluators/engagement`);
 */
export function useEvaluatorEngagement(): UseEvaluatorEngagementReturn {
  const defaultEventId = evaluationInsightEvents[0].id;

  const [selectedEventId, setSelectedEventIdState] = useState(defaultEventId);
  const [isLoading, setIsLoading] = useState(false);

  const [cache, setCache] = useState<
    Partial<Record<string, EvaluatorEngagementChartRow[]>>
  >(() => ({
    [defaultEventId]: mapToRows(evaluatorEngagementMock[defaultEventId]),
  }));

  const setSelectedEventId = useCallback(
    (id: string) => {
      setSelectedEventIdState(id);

      if (cache[id]) return;

      setIsLoading(true);

      Promise.resolve(
        evaluatorEngagementMock[id] as EvaluatorEngagementResponse,
      ).then((response) => {
        setCache((prev) => ({ ...prev, [id]: mapToRows(response) }));
        setIsLoading(false);
      });
    },
    [cache],
  );

  return {
    rows: cache[selectedEventId] ?? [],
    selectedEventId,
    setSelectedEventId,
    isLoading,
  };
}

function mapToRows(
  response: EvaluatorEngagementResponse,
): EvaluatorEngagementChartRow[] {
  return response.evaluators
    .map((e) => ({
      name: e.evaluatorName.split(" ")[0], // Primeiro nome cabe melhor no grafico
      completed: e.completedCount,
      assigned: e.assignedCount,
      completionRate:
        e.assignedCount > 0 ? e.completedCount / e.assignedCount : 0,
    }))
    .sort((a, b) => a.completionRate - b.completionRate); // lowest first — surfaces problems
}
