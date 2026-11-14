import { useMemo, useState } from "react";
import { TimelinePeriodKey } from "@/shared/types/features/period/period.types";
import { PERIOD_TOTAL_LABEL } from "@/features/home/constants/timelinePeriodOptions";
import { useGetAdminUserActivity } from "@/features/admin/services/dashboard/adminDashboard.api";
import { dashboardBucketLabel } from "../helpers/dashboardBucketLabel";

export interface UserActivityPoint {
    label: string;
    logins: number;
    activeUsers: number; // usuários únicos no bucket
    formsEdited: number;
}

export interface UserActivityStats {
    totalLogins: number;
    totalActiveUsers: number; // únicos no período inteiro
    totalFormsEdited: number;
}

/** Logins, usuários ativos e formulários editados (`GET /admin/dashboard/user-activity`). */
export function useUserActivityTimeline(initial: TimelinePeriodKey = "last7days") {
    const [period, setPeriod] = useState<TimelinePeriodKey>(initial);
    const { data, isLoading } = useGetAdminUserActivity(period);
    const activity = data?.data;

    const points = useMemo<UserActivityPoint[]>(
        () =>
            (activity?.buckets ?? []).map(({ start, ...counts }) => ({
                label: dashboardBucketLabel(period, start),
                ...counts,
            })),
        [activity, period],
    );

    const stats: UserActivityStats = {
        totalLogins: activity?.totals.logins ?? 0,
        totalActiveUsers: activity?.totals.activeUsers ?? 0,
        totalFormsEdited: activity?.totals.formsEdited ?? 0,
    };

    return { points, stats, period, periodLabel: PERIOD_TOTAL_LABEL[period], setPeriod, isLoading };
}
