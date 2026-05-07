import { useState, useCallback } from "react";
import { TimelinePeriodKey } from "@/shared/types/features/period/period.types";
import { SubmissionChartPoint, SubmissionTimelineResponse } from "@/shared/types/features/evaluation/evaluation-submission.types";
import { groupSubmissionsByPeriod } from "@/features/home/helpers/groupSubmissionsByPeriod";
import { submissionTimelineMock } from "@/shared/mocks/evaluationSubmissionMockData";
import { PERIOD_TOTAL_LABEL } from "../../../../../../constants/timelinePeriodOptions";

interface UseSubmissionTimelineReturn {
    points: SubmissionChartPoint[];
    total: number;
    period: TimelinePeriodKey;
    periodLabel: string;
    setPeriod: (period: TimelinePeriodKey) => void;
    isLoading: boolean;
}

export function useSubmissionTimeline(initialPeriod: TimelinePeriodKey = "last7days"): UseSubmissionTimelineReturn {
    const [period, setPeriodState] = useState<TimelinePeriodKey>(initialPeriod);
    const [isLoading, setIsLoading] = useState(false);

    const [cache, setCache] = useState<Partial<Record<TimelinePeriodKey, { points: SubmissionChartPoint[]; total: number }>>>(() => {
        const initial = submissionTimelineMock[initialPeriod] as SubmissionTimelineResponse;
        const points = groupSubmissionsByPeriod(initial.records, initialPeriod);
        return { [initialPeriod]: { points, total: initial.records.length } };
    });

    const setPeriod = useCallback((next: TimelinePeriodKey) => {
        setPeriodState(next);
        if (cache[next]) return;

        setIsLoading(true);

        // Substituir por: GET /submissions?period=next
        Promise.resolve(submissionTimelineMock[next] as SubmissionTimelineResponse).then((response) => {
            const points = groupSubmissionsByPeriod(response.records, next);
            setCache((prev) => ({
                ...prev,
                [next]: { points, total: response.records.length },
            }));
            setIsLoading(false);
        });
    }, [cache]);

    const current = cache[period] ?? { points: [], total: 0 };

    return {
        points: current.points,
        total: current.total,
        period,
        periodLabel: PERIOD_TOTAL_LABEL[period],
        setPeriod,
        isLoading,
    };
}