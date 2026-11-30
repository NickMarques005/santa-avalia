import { useEffect, useMemo, useState } from "react";
import { EventActivityScope } from "@/features/activities/types/activity.types";
import useFilter from "@/shared/hooks/controls/useFilter";
import useSorter from "@/shared/hooks/controls/useSorter";
import { useViewToggle } from "@/shared/hooks/controls/useViewToggle";
import { RenderViewType } from "@/shared/types/controls/view.types";
import { resolvePeriodUnitInterval } from "@/features/activities/helpers/activityPeriod.helpers";
import type { ActivityPeriodUnit } from "@/features/activities/constants/activity-period-unit.options";
import type { ActivitySortOrder } from "@/features/activities/services/activity.dto.types";
import { useGetEventActivityStats } from "@/features/activities/services/useGetEventActivityStats.api";

const PERIOD_UNIT_VALUES: ActivityPeriodUnit[] = [
  "day",
  "week",
  "month",
  "semester",
  "year",
];

interface UseEventActivityControlsOptions {
  initialPeriodUnit?: ActivityPeriodUnit;
  initialIsRangeActive?: boolean;
  initialScope?: EventActivityScope | "all";
  initialShowUnreadOnly?: boolean;
  initialView?: RenderViewType;
  storageKeyPrefix?: string | null;
}

// Dono do estado de UI dos filtros (período/scope/não-lidas/ordenação/view)
// + dos contadores agregados (stats endpoint, não mais contados sobre um
// array carregado inteiro). Os parâmetros resolvidos (startDate/endDate/
// scope/unreadOnly/sort) são o que a página passa a useGetEventActivities —
// este hook não filtra nada em memória.
export function useEventActivityControls(
  eventId: string,
  options: UseEventActivityControlsOptions = {},
) {
  const {
    initialPeriodUnit = "day",
    initialIsRangeActive = false,
    initialScope = "all",
    initialShowUnreadOnly = false,
    initialView = "list",
    storageKeyPrefix = null,
  } = options;

  const periodUnitFilter = useFilter<ActivityPeriodUnit>({
    initialValue: initialPeriodUnit,
    allowedValues: PERIOD_UNIT_VALUES,
    storageKey: storageKeyPrefix ? `${storageKeyPrefix}:periodUnit` : null,
    allowUndefined: false,
  });

  const [isRangeActive, setIsRangeActive] = useState<boolean>(initialIsRangeActive);

  // "Não lidas" — eixo independente de scope/período: um toggle próprio,
  // não uma opção dentro de outro filtro.
  const [showUnreadOnly, setShowUnreadOnly] = useState<boolean>(initialShowUnreadOnly);

  const scopeFilterHook = useFilter<EventActivityScope | "all">({
    initialValue: initialScope,
    storageKey: storageKeyPrefix ? `${storageKeyPrefix}:scope` : null,
    allowUndefined: false,
  });

  const sorterHook = useSorter<ActivitySortOrder>({
    initialValue: "recent",
    allowedValues: ["recent", "oldest"],
    storageKey: storageKeyPrefix ? `${storageKeyPrefix}:sort` : null,
    allowUndefined: false,
  });

  const viewToggle = useViewToggle<RenderViewType>({ initialValue: initialView });

  const [anchorDate, setAnchorDate] = useState<Date>(new Date());

  useEffect(() => {
    setAnchorDate(new Date());
  }, [periodUnitFilter.selected, isRangeActive]);

  const { startDate, endDate } = useMemo(() => {
    if (!isRangeActive) return { startDate: undefined, endDate: undefined };
    const interval = resolvePeriodUnitInterval(periodUnitFilter.selected, anchorDate);
    return { startDate: interval.start.toISOString(), endDate: interval.end.toISOString() };
  }, [isRangeActive, periodUnitFilter.selected, anchorDate]);

  const { data: stats, isLoading: isStatsLoading } = useGetEventActivityStats(eventId);
  const scopeCounts = stats?.byScope ?? {};
  const totalInTimeRange = stats?.total ?? 0;
  const unreadInScopeCount = stats?.unread ?? 0;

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
    totalInTimeRange,
    // Resumo do cabeçalho e chips dependem das stats: a página espera a primeira resposta
    isStatsLoading,
    startDate,
    endDate,
  };
}
