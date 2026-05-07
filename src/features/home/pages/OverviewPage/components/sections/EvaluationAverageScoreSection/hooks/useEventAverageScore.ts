import { useState, useCallback, useMemo } from "react";
import {
    EventAverageScoreAggregate,
    EventAverageScoreChartRow,
    MAX_COMPARABLE_EVENTS,
} from "@/shared/types/features/event/event-average-score.types";
import { eventAverageScoreMock } from "@/shared/mocks/evaluationInsightsMockData";
import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";

interface UseEventAverageScoreParams {
    /** IDs dos eventos mais recentes — virão do backend no componente pai */
    defaultEventIds: string[];
    /** Opções do ComboBox — derivadas dos eventos disponíveis no backend */
    availableEvents: SelectDropdownOption<string>[];
}

interface UseEventAverageScoreReturn {
    rows: EventAverageScoreChartRow[];
    selectedEventIds: string[];
    setSelectedEventIds: (ids: string[]) => void;
    availableEvents: SelectDropdownOption<string>[];
    isLoading: boolean;
    isAtLimit: boolean;
}

/**
 * Gerencia a seleção de eventos e busca os agregados de média por evento.
 *
 * - `defaultEventIds`: os 6 eventos mais recentes, vindos do componente pai
 * - `availableEvents`: lista completa para o ComboBox, também do componente pai
 * - Cache por eventId — só busca o que ainda não foi carregado
 *
 * Para conectar ao backend, substitua o mock em `fetchMissing` por:
 *   GET /dashboard/events/average-score?eventIds=id1,id2
 *   retorna EventAverageScoreAggregate[]
 */
export function useEventAverageScore({
    defaultEventIds,
    availableEvents,
}: UseEventAverageScoreParams): UseEventAverageScoreReturn {
    const initial = defaultEventIds.slice(0, MAX_COMPARABLE_EVENTS);

    const [selectedEventIds, setSelectedEventIdsState] = useState<string[]>(initial);
    const [isLoading, setIsLoading] = useState(false);

    const [cache, setCache] = useState<Record<string, EventAverageScoreAggregate>>(() =>
        Object.fromEntries(
            initial.map((id) => [id, eventAverageScoreMock[id]]).filter(([, v]) => v)
        )
    );

    const setSelectedEventIds = useCallback((ids: string[]) => {
        const next = ids.slice(0, MAX_COMPARABLE_EVENTS);
        setSelectedEventIdsState(next);

        const missing = next.filter((id) => !cache[id]);
        if (missing.length === 0) return;

        setIsLoading(true);

        // Substituir por: GET /dashboard/events/average-score?eventIds=missing.join(",")
        Promise.resolve(
            Object.fromEntries(missing.map((id) => [id, eventAverageScoreMock[id]]).filter(([, v]) => v))
        ).then((fetched) => {
            setCache((prev) => ({ ...prev, ...fetched }));
            setIsLoading(false);
        });
    }, [cache]);

    const rows = useMemo<EventAverageScoreChartRow[]>(() =>
        selectedEventIds
            .map((id) => cache[id])
            .filter(Boolean)
            .map((agg): EventAverageScoreChartRow => ({
                eventId: agg.eventId,
                name: agg.eventName.length > 12
                    ? agg.eventName.slice(0, 11).trimEnd() + "…"
                    : agg.eventName,
                average: agg.evaluatedProjectCount > 0
                    ? Math.round((agg.projectNormalizedScoreSum / agg.evaluatedProjectCount) * 10) / 10
                    : 0,
                evaluatedProjects: agg.evaluatedProjectCount,
                totalProjects: agg.totalProjectCount,
            })),
        [selectedEventIds, cache]
    );

    return {
        rows,
        selectedEventIds,
        setSelectedEventIds,
        availableEvents,
        isLoading,
        isAtLimit: selectedEventIds.length >= MAX_COMPARABLE_EVENTS,
    };
}