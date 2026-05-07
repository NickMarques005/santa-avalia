import { useMemo } from "react";
import { evaluationInsightEvents } from "@/shared/mocks/evaluationInsightsMockData";
import { CompletionSlice } from "../types";

interface UseEvaluationCompletionDataReturn {
    slices: CompletionSlice[];
    total: number;
}

export function useEvaluationCompletionData(
    eventId: string
): UseEvaluationCompletionDataReturn {
    const slices = useMemo<CompletionSlice[]>(() => {
        const evt = evaluationInsightEvents.find((e) => e.id === eventId);
        if (!evt) return [];

        const absent  = Math.max(0, Math.round(evt.totalEvaluations * 0.08));
        const pending = Math.max(0, evt.totalEvaluations - evt.completedEvaluations - absent);

        return [
            { key: "completed", value: evt.completedEvaluations },
            { key: "pending",   value: pending },
            { key: "absent",    value: absent  },
        ];
    }, [eventId]);

    const total = useMemo(
        () => slices.reduce((sum, s) => sum + s.value, 0),
        [slices]
    );

    return { slices, total };
}