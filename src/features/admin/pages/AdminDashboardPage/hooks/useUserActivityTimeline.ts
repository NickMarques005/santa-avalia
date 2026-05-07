import { useState, useCallback } from "react";
import { TimelinePeriodKey } from "@/shared/types/features/period/period.types";
import { WEEKDAY_LABELS } from "@/shared/constants/labels/default-period.labels";
import {
    userActivityMock,
    UserActivityRecord,
    ADMIN_ACTIVITY_NOW_MOCK,
} from "@/shared/mocks/adminUserActivityMockData";
import { PERIOD_TOTAL_LABEL } from "@/features/home/constants/timelinePeriodOptions";

export interface UserActivityPoint {
    label: string;
    logins: number;
    activeUsers: number; // usuários únicos no bucket
    formsEdited: number;
}

export interface UserActivityStats {
    totalLogins: number;
    totalActiveUsers: number;   // únicos no período inteiro
    totalFormsEdited: number;
}

function buildLabel(period: TimelinePeriodKey, date: Date): string {
    if (period === "last24h") {
        return `${String(date.getUTCHours()).padStart(2, "0")}h`;
    }
    if (period === "last7days") {
        return `${WEEKDAY_LABELS[date.getUTCDay()]} ${date.getUTCDate()}/${date.getUTCMonth() + 1}`;
    }
    // last30days
    return `${date.getUTCDate()}/${date.getUTCMonth() + 1}`;
}

function groupUserActivity(
    records: UserActivityRecord[],
    period: TimelinePeriodKey,
    now: Date = ADMIN_ACTIVITY_NOW_MOCK,
): { points: UserActivityPoint[]; stats: UserActivityStats } {
    // pré-popula buckets com Set de userIds para activeUsers
    const bucketMeta = new Map<string, { logins: number; users: Set<string>; formsEdited: number }>();

    const bucketCount =
        period === "last24h" ? 24 :
        period === "last7days" ? 7 : 30;

    for (let i = bucketCount - 1; i >= 0; i--) {
        let dt: Date;
        if (period === "last24h") {
            dt = new Date(now.getTime() - i * 3_600_000);
        } else {
            dt = new Date(now);
            dt.setUTCDate(dt.getUTCDate() - i);
        }
        bucketMeta.set(buildLabel(period, dt), { logins: 0, users: new Set(), formsEdited: 0 });
    }

    for (const rec of records) {
        const date = new Date(rec.occurredAt);
        const key = buildLabel(period, date);
        const bucket = bucketMeta.get(key);
        if (!bucket) continue;

        bucket.users.add(rec.userId);
        if (rec.eventType === "login")     bucket.logins++;
        if (rec.eventType === "form_edit") bucket.formsEdited++;
    }

    const points: UserActivityPoint[] = Array.from(bucketMeta.entries()).map(
        ([label, b]) => ({
            label,
            logins: b.logins,
            activeUsers: b.users.size,
            formsEdited: b.formsEdited,
        }),
    );

    const allUsers   = new Set(records.map((r) => r.userId));
    const totalLogins      = records.filter((r) => r.eventType === "login").length;
    const totalFormsEdited = records.filter((r) => r.eventType === "form_edit").length;

    return {
        points,
        stats: {
            totalLogins,
            totalActiveUsers: allUsers.size,
            totalFormsEdited,
        },
    };
}

interface UseUserActivityTimelineReturn {
    points: UserActivityPoint[];
    stats: UserActivityStats;
    period: TimelinePeriodKey;
    periodLabel: string;
    setPeriod: (p: TimelinePeriodKey) => void;
    isLoading: boolean;
}

export function useUserActivityTimeline(
    initial: TimelinePeriodKey = "last7days",
): UseUserActivityTimelineReturn {
    const [period, setPeriodState] = useState<TimelinePeriodKey>(initial);
    const [isLoading, setIsLoading] = useState(false);

    const [cache, setCache] = useState<
        Partial<Record<TimelinePeriodKey, { points: UserActivityPoint[]; stats: UserActivityStats }>>
    >(() => ({
        [initial]: groupUserActivity(userActivityMock[initial], initial),
    }));

    const setPeriod = useCallback(
        (next: TimelinePeriodKey) => {
            setPeriodState(next);
            if (cache[next]) return;
            setIsLoading(true);
            Promise.resolve(userActivityMock[next]).then((records) => {
                setCache((prev) => ({
                    ...prev,
                    [next]: groupUserActivity(records, next),
                }));
                setIsLoading(false);
            });
        },
        [cache],
    );

    const current = cache[period] ?? {
        points: [],
        stats: { totalLogins: 0, totalActiveUsers: 0, totalFormsEdited: 0 },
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