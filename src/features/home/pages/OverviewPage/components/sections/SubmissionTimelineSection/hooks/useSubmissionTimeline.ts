import { useMemo, useState } from "react";
import { TimelinePeriodKey } from "@/shared/types/features/period/period.types";
import { SubmissionChartPoint, SubmissionRecord } from "@/features/evaluations/types/evaluation-submission.types";
import { groupSubmissionsByPeriod } from "@/features/home/helpers/groupSubmissionsByPeriod";
import { useInsightSubmissions } from "@/features/home/services/homeInsights.api";
import { PERIOD_TOTAL_LABEL } from "../../../../../../constants/timelinePeriodOptions";

const NO_RECORDS: SubmissionRecord[] = [];

interface UseSubmissionTimelineReturn {
    points: SubmissionChartPoint[];
    total: number;
    period: TimelinePeriodKey;
    periodLabel: string;
    setPeriod: (period: TimelinePeriodKey) => void;
    isLoading: boolean;
}

/** Envios no período (todos os eventos que gerencio) — o back devolve os registros, o agrupamento é daqui. */
export function useSubmissionTimeline(
    initialPeriod: TimelinePeriodKey = "last30days",
): UseSubmissionTimelineReturn {
    const [period, setPeriod] = useState<TimelinePeriodKey>(initialPeriod);
    const { data, isLoading, isFetching } = useInsightSubmissions(period);

    // Enquanto o período novo carrega, o placeholder ainda é do anterior: não agrupar com a régua errada.
    const records = data?.period === period ? data.records : NO_RECORDS;
    const points = useMemo(() => groupSubmissionsByPeriod(records, period), [records, period]);

    return {
        points,
        total: records.length,
        period,
        periodLabel: PERIOD_TOTAL_LABEL[period],
        setPeriod,
        isLoading: isLoading || (isFetching && data?.period !== period),
    };
}
