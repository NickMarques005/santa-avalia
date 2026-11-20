import { useMemo, useState } from "react";
import {
    EventAverageScoreChartRow,
    MAX_COMPARABLE_EVENTS,
} from "@/features/events/types/event-average-score.types";
import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";
import { useEventAverages } from "@/features/home/services/homeInsights.api";

interface UseEventAverageScoreParams {
    /** Eventos pré-selecionados (os mais recentes) — chegam depois do carregamento do bloco de gestão. */
    defaultEventIds: string[];
    /** Opções do ComboBox. */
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

/** Seleção de eventos do comparativo + médias (0–10) do GET home/insights/averages. */
export function useEventAverageScore({
    defaultEventIds,
    availableEvents,
}: UseEventAverageScoreParams): UseEventAverageScoreReturn {
    // null = o usuário ainda não mexeu: segue os padrões (que chegam assíncronos).
    const [picked, setPicked] = useState<string[] | null>(null);
    const selectedEventIds = (picked ?? defaultEventIds).slice(0, MAX_COMPARABLE_EVENTS);

    const { data = [], isLoading } = useEventAverages(selectedEventIds);

    const rows = useMemo<EventAverageScoreChartRow[]>(() => {
        const byId = new Map(data.map((agg) => [agg.eventId, agg]));
        return selectedEventIds
            .map((id) => byId.get(id))
            .filter((agg): agg is NonNullable<typeof agg> => !!agg)
            .map((agg) => ({
                eventId: agg.eventId,
                name: agg.eventName.length > 12 ? agg.eventName.slice(0, 11).trimEnd() + "…" : agg.eventName,
                average:
                    agg.evaluatedProjectCount > 0
                        ? Math.round((agg.projectNormalizedScoreSum / agg.evaluatedProjectCount) * 10) / 10
                        : 0,
                evaluatedProjects: agg.evaluatedProjectCount,
                totalProjects: agg.totalProjectCount,
            }));
    }, [data, selectedEventIds]);

    return {
        rows,
        selectedEventIds,
        setSelectedEventIds: (ids) => setPicked(ids.slice(0, MAX_COMPARABLE_EVENTS)),
        availableEvents,
        isLoading,
        isAtLimit: selectedEventIds.length >= MAX_COMPARABLE_EVENTS,
    };
}
