import { useState, useCallback } from "react";
import { TimelinePeriodKey } from "@/shared/types/features/period/period.types";
import { SubmissionChartPoint, SubmissionTimelineResponse } from "@/shared/types/features/evaluation/evaluation-submission.types";
import { groupSubmissionsByPeriod } from "@/features/home/helpers/groupSubmissionsByPeriod";
import { PERIOD_TOTAL_LABEL } from "@/features/home/constants/timelinePeriodOptions";
import { adminSubmissionTimelineMock } from "@/shared/mocks/adminEvaluationSubmissionMockData";

export interface SubmissionStats {
    total: number;
    avgPerDay: number;
    peak: { value: number; label: string } | null;
}

interface UseAdminActivityTimelineReturn {
    points: SubmissionChartPoint[];
    stats: SubmissionStats;
    period: TimelinePeriodKey;
    periodLabel: string;
    setPeriod: (p: TimelinePeriodKey) => void;
    isLoading: boolean;
}

function computeStats(
    points: SubmissionChartPoint[],
    total: number,
    period: TimelinePeriodKey,
): SubmissionStats {
    const DAY_COUNT: Record<TimelinePeriodKey, number> = {
        last24h: 1,
        last7days: 7,
        last30days: 30,
        semester: 180,
        year: 365,
    };

    const days = DAY_COUNT[period];
    const avgPerDay = days > 0 ? total / days : 0;

    const peakPoint = points.reduce<SubmissionChartPoint | null>(
        (best, p) => (best === null || p.submissions > best.submissions ? p : best),
        null,
    );

    return {
        total,
        avgPerDay,
        peak: peakPoint && peakPoint.submissions > 0
            ? { value: peakPoint.submissions, label: peakPoint.label }
            : null,
    };
}

function buildEntry(raw: SubmissionTimelineResponse, period: TimelinePeriodKey) {
    const now = new Date();
    const points = groupSubmissionsByPeriod(raw.records, period, now);
    const total = raw.records.length;
    return { points, total, stats: computeStats(points, total, period) };
}

export function useEvaluationAdminActivityTimeline(
    initial: TimelinePeriodKey = "last7days",
): UseAdminActivityTimelineReturn {
    const [period, setPeriodState] = useState<TimelinePeriodKey>(initial);
    const [isLoading, setIsLoading] = useState(false);

    const [cache, setCache] = useState<
        Partial<Record<TimelinePeriodKey, { points: SubmissionChartPoint[]; total: number; stats: SubmissionStats }>>
    >(() => {
        const raw = adminSubmissionTimelineMock[initial] as SubmissionTimelineResponse;
        return { [initial]: buildEntry(raw, initial) };
    });

    const setPeriod = useCallback(
        (next: TimelinePeriodKey) => {
            setPeriodState(next);
            if (cache[next]) return;
            setIsLoading(true);
            Promise.resolve(adminSubmissionTimelineMock[next] as SubmissionTimelineResponse).then((res) => {
                setCache((prev) => ({ ...prev, [next]: buildEntry(res, next) }));
                setIsLoading(false);
            });
        },
        [cache],
    );

    const current = cache[period] ?? {
        points: [],
        total: 0,
        stats: { total: 0, avgPerDay: 0, peak: null },
    };

    return {
        points: current.points,
        stats: current.stats,
        period,
        periodLabel: PERIOD_TOTAL_LABEL[period],
        setPeriod,
        isLoading,
    };
}