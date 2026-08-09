import { useEffect, useMemo, useState } from "react";
import {
  EventActivity,
  EventActivityScope,
} from "@/features/activities/types/activity.types";
import type { ActivityLastSeen } from "@/features/activities/types/activity-last-seen.types";
import useFilter from "@/shared/hooks/controls/useFilter";
import useSorter from "@/shared/hooks/controls/useSorter";
import { useViewToggle } from "@/shared/hooks/controls/useViewToggle";
import { countActivitiesByScope } from "../helpers/activityGrouping";
import { RenderViewType } from "@/shared/types/controls/view.types";
import {
  filterActivitiesByDateRange,
  sortActivitiesByDate,
} from "../helpers/event-activity.helpers";
import {
  countUnreadEventActivities,
  isEventActivityUnread,
} from "@/features/activities/helpers/activityLastSeen.helpers";
import type { ActivityPeriodUnit } from "@/features/activities/constants/activity-period-unit.options";

const PERIOD_UNIT_VALUES: ActivityPeriodUnit[] = [
  "day",
  "week",
  "month",
  "semester",
  "year",
];

type SortOrder = "recent" | "oldest";

interface UseEventActivityControlsOptions {
  initialPeriodUnit?: ActivityPeriodUnit;
  initialIsRangeActive?: boolean;
  initialScope?: EventActivityScope | "all";
  initialShowUnreadOnly?: boolean;
  initialView?: RenderViewType;
  storageKeyPrefix?: string | null;
  activityLastSeen?: ActivityLastSeen | null;
}

export function useEventActivityControls(
  activities: EventActivity[],
  searchTerm: string,
  options: UseEventActivityControlsOptions = {},
) {
  const {
    initialPeriodUnit = "day",
    initialIsRangeActive = false,
    initialScope = "all",
    initialShowUnreadOnly = false,
    initialView = "list",
    storageKeyPrefix = null,
    activityLastSeen = null,
  } = options;

  const periodUnitFilter = useFilter<ActivityPeriodUnit>({
    initialValue: initialPeriodUnit,
    allowedValues: PERIOD_UNIT_VALUES,
    storageKey: storageKeyPrefix ? `${storageKeyPrefix}:periodUnit` : null,
    allowUndefined: false,
  });

  const [isRangeActive, setIsRangeActive] =
    useState<boolean>(initialIsRangeActive);

  // "Não lidas" — eixo independente de scope/período, igual isRangeActive:
  // não é uma opção dentro de outro filtro, é um toggle próprio que corta
  // por cima de tudo o resto (aplicado por último, depois de scope+busca).
  const [showUnreadOnly, setShowUnreadOnly] = useState<boolean>(
    initialShowUnreadOnly,
  );

  const scopeFilterHook = useFilter<EventActivityScope | "all">({
    initialValue: initialScope,
    storageKey: storageKeyPrefix ? `${storageKeyPrefix}:scope` : null,
    allowUndefined: false,
  });

  const sorterHook = useSorter<SortOrder>({
    initialValue: "recent",
    allowedValues: ["recent", "oldest"],
    storageKey: storageKeyPrefix ? `${storageKeyPrefix}:sort` : null,
    allowUndefined: false,
  });

  const viewToggle = useViewToggle<RenderViewType>({
    initialValue: initialView,
  });

  const [anchorDate, setAnchorDate] = useState<Date>(new Date());

  useEffect(() => {
    setAnchorDate(new Date());
  }, [periodUnitFilter.selected, isRangeActive]);

  const byDateRange = useMemo(
    () =>
      filterActivitiesByDateRange(
        activities,
        periodUnitFilter.selected,
        anchorDate,
        isRangeActive,
      ),
    [activities, periodUnitFilter.selected, anchorDate, isRangeActive],
  );

  const scopeCounts = useMemo(
    () => countActivitiesByScope(byDateRange),
    [byDateRange],
  );

  const byScope = useMemo(() => {
    if (scopeFilterHook.selected === "all") return byDateRange;
    return byDateRange.filter((a) => a.scope === scopeFilterHook.selected);
  }, [byDateRange, scopeFilterHook.selected]);

  const bySearch = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    if (!term) return byScope;
    return byScope.filter(
      (a) =>
        a.message.toLowerCase().includes(term) ||
        a.actor?.name?.toLowerCase().includes(term) ||
        a.entity?.label?.toLowerCase().includes(term),
    );
  }, [byScope, searchTerm]);

  // Total de não lidas no recorte atual (período+scope+busca), ANTES de
  // aplicar o próprio toggle — é o número que o botão "Não lidas" mostra,
  // então precisa existir mesmo quando o toggle está desligado. Calculado
  // via watermark (activityLastSeen), não mais via campo isRead.
  const unreadInScopeCount = useMemo(
    () => countUnreadEventActivities(bySearch, activityLastSeen),
    [bySearch, activityLastSeen],
  );

  const byUnread = useMemo(() => {
    if (!showUnreadOnly) return bySearch;
    return bySearch.filter((a) => isEventActivityUnread(a, activityLastSeen));
  }, [bySearch, showUnreadOnly, activityLastSeen]);

  const filteredActivities = useMemo(
    () =>
      sortActivitiesByDate(
        byUnread,
        sorterHook.selected === "recent" ? "desc" : "asc",
      ),
    [byUnread, sorterHook.selected],
  );

  return {
    periodUnit: periodUnitFilter.selected,
    setPeriodUnit: periodUnitFilter.onChange,
    isRangeActive,
    setIsRangeActive,
    anchorDate,
    setAnchorDate,
    scopeFilter: scopeFilterHook.selected,
    setScopeFilter: scopeFilterHook.onChange,
    showUnreadOnly,
    setShowUnreadOnly,
    unreadInScopeCount,
    sortOrder: sorterHook.selected,
    setSortOrder: sorterHook.onChange,
    view: viewToggle.selected ?? "list",
    setView: viewToggle.onChange,
    scopeCounts,
    totalInTimeRange: byDateRange.length,
    filteredActivities,
  };
}
