import { useMemo, useState } from "react";
import { TimelinePeriodKey } from "@/shared/types/features/period/period.types";
import { SubmissionChartPoint } from "@/features/evaluations/types/evaluation-submission.types";
import { PERIOD_TOTAL_LABEL } from "@/features/home/constants/timelinePeriodOptions";
import { useGetAdminEvaluationsTimeline } from "@/features/admin/services/dashboard/adminDashboard.api";
import { dashboardBucketLabel } from "../helpers/dashboardBucketLabel";

export interface SubmissionStats {
    total: number;
    avgPerDay: number;
    peak: { value: number; label: string } | null;
}

const PERIOD_DAYS: Record<TimelinePeriodKey, number> = {
    last24h: 1,
    last7days: 7,
    last30days: 30,
    semester: 182,
    year: 365,
};

/** Avaliações enviadas no sistema todo, por período (`GET /admin/dashboard/evaluations-timeline`). */
export function useEvaluationAdminActivityTimeline(initial: TimelinePeriodKey = "last7days") {
    const [period, setPeriod] = useState<TimelinePeriodKey>(initial);
    const { data, isLoading } = useGetAdminEvaluationsTimeline(period);
    const timeline = data?.data;

    const { points, stats } = useMemo(() => {
        const points: SubmissionChartPoint[] = (timeline?.buckets ?? []).map((bucket) => ({
            label: dashboardBucketLabel(period, bucket.start),
            submissions: bucket.count,
        }));
        const total = timeline?.total ?? 0;
        const peak = points.reduce<SubmissionChartPoint | null>(
            (best, p) => (best === null || p.submissions > best.submissions ? p : best),
            null,
        );
        const stats: SubmissionStats = {
            total,
            avgPerDay: total / PERIOD_DAYS[period],
            peak: peak && peak.submissions > 0 ? { value: peak.submissions, label: peak.label } : null,
        };
        return { points, stats };
    }, [timeline, period]);

    return { points, stats, period, periodLabel: PERIOD_TOTAL_LABEL[period], setPeriod, isLoading };
}
