import { useEffect, useMemo, useState } from "react";
import { ActivityEntityType } from "@/features/activities/types/activity.types";
import { RenderViewType } from "@/shared/types/controls/view.types";
import type { ActivitySortOrder } from "@/features/activities/services/activity.dto.types";
import { useGetMyActivityStats } from "@/features/activities/services/useGetMyActivityStats.api";
import { resolvePeriodUnitInterval } from "@/features/activities/helpers/activityPeriod.helpers";
import type { ActivityPeriodUnit } from "@/features/activities/constants/activity-period-unit.options";

interface UseMyActivityControlsOptions {
  initialEntityFilter?: ActivityEntityType | "all";
}

// Dono do estado de UI (tipo/não-lidas/período/ordenação/view) + dos
// contadores agregados (stats endpoint). Não filtra nada em memória — os
// parâmetros resolvidos são o que a página passa a useGetMyActivities.
export function useMyActivityControls(
  { initialEntityFilter = "all" }: UseMyActivityControlsOptions = {},
) {
  const [entityFilter, setEntityFilter] = useState<ActivityEntityType | "all">(
    initialEntityFilter,
  );
  const [showUnreadOnly, setShowUnreadOnly] = useState(false);
  const [sortOrder, setSortOrder] = useState<ActivitySortOrder>("recent");
  const [view, setView] = useState<RenderViewType>("list");

  const [periodUnit, setPeriodUnit] = useState<ActivityPeriodUnit>("day");
  const [isRangeActive, setIsRangeActive] = useState(false);
  const [anchorDate, setAnchorDate] = useState<Date>(new Date());

  useEffect(() => {
    setAnchorDate(new Date());
  }, [periodUnit, isRangeActive]);

  const { startDate, endDate } = useMemo(() => {
    if (!isRangeActive) return { startDate: undefined, endDate: undefined };
    const interval = resolvePeriodUnitInterval(periodUnit, anchorDate);
    return { startDate: interval.start.toISOString(), endDate: interval.end.toISOString() };
  }, [isRangeActive, periodUnit, anchorDate]);

  const statsQuery = useGetMyActivityStats();
  const stats = statsQuery.data;
  const entityCounts = stats?.byEntityType ?? {};
  const total = stats?.total ?? 0;
  const unreadCount = stats?.unread ?? 0;
  const todayCount = stats?.todayCount ?? 0;
  const lastActivityAt = stats?.lastActivityAt ?? null;

  return {
    entityFilter,
    setEntityFilter,
    showUnreadOnly,
    setShowUnreadOnly,
    sortOrder,
    setSortOrder,
    entityCounts,
    total,
    unreadCount,
    todayCount,
    lastActivityAt,
    view,
    setView,
    periodUnit,
    setPeriodUnit,
    isRangeActive,
    setIsRangeActive,
    anchorDate,
    setAnchorDate,
    startDate,
    endDate,
    isLoadingStats: statsQuery.isLoading,
  };
}
