import { useMemo, useState } from "react";
import { format } from "date-fns";
import { useSearchInput } from "@/shared/hooks/controls/useSearchInput";
import { useFilter } from "@/shared/hooks/controls/useFilter";
import { useSorter } from "@/shared/hooks/controls/useSorter";
import { useViewToggle } from "@/shared/hooks/controls/useViewToggle";
import { reportSortValues } from "@/features/reports/constants/reportListControls.constants";
import type {
  ReportFormatFilterValue,
  ReportOriginFilterValue,
  ReportSortValue,
  ReportTypeFilterValue,
} from "@/features/reports/types/reportList.types";
import type { ReportStatus } from "@/features/reports/types/report.types";
import { resolvePeriodUnitInterval } from "@/features/activities/helpers/activityPeriod.helpers";
import type { ActivityPeriodUnit } from "@/features/activities/constants/activity-period-unit.options";
import type { ToggleOption } from "@/shared/types/components/toggle.types";
import type {
  AdminReportLifecycleFilter,
  ListAdminReportsQuery,
} from "@/features/admin/types/adminReport.types";
import { LuGrid2X2, LuTable2 } from "react-icons/lu";
import type { AdminReportContextFilterValue } from "../constants/adminReportFilters.options";

export type AdminReportViewType = "table" | "grid";

const ALL = "all";

const VIEW_TOGGLE_OPTIONS: ToggleOption<AdminReportViewType>[] = [
  { value: "table", icon: LuTable2, ariaLabel: "Visualizar em tabela" },
  { value: "grid", icon: LuGrid2X2, ariaLabel: "Visualizar em grade" },
];

export type AdminReportStatusFilterValue = ReportStatus | typeof ALL;

// Só o ESTADO dos controles da página de gerenciamento — tudo é filtrado no servidor (`GET /admin/reports`).
export function useAdminReportFilters() {
  const searchControls = useSearchInput({ debounceMs: 400 });

  const lifecycleControls = useFilter<AdminReportLifecycleFilter>({ allowUndefined: false, initialValue: "all" });
  const typeFilterControls = useFilter<ReportTypeFilterValue>({ allowUndefined: false, initialValue: ALL });
  const formatFilterControls = useFilter<ReportFormatFilterValue>({ allowUndefined: false, initialValue: ALL });
  const originFilterControls = useFilter<ReportOriginFilterValue>({ allowUndefined: false, initialValue: ALL });
  const statusFilterControls = useFilter<AdminReportStatusFilterValue>({ allowUndefined: false, initialValue: ALL });
  const contextFilterControls = useFilter<AdminReportContextFilterValue>({ allowUndefined: false, initialValue: ALL });
  // "all" ou o id (as opções vêm de `GET /admin/reports/filter-options`)
  const eventFilterControls = useFilter<string>({ allowUndefined: false, initialValue: ALL });
  const creatorFilterControls = useFilter<string>({ allowUndefined: false, initialValue: ALL });

  const sorterControls = useSorter<ReportSortValue>({
    allowUndefined: false,
    initialValue: "date_desc",
    // Sem allowedValues o useSorter valida contra o mapa global e rejeita estes valores.
    allowedValues: reportSortValues,
  });

  const viewToggleControls = useViewToggle<AdminReportViewType>({ initialValue: "table" });

  // Período (mesmo modelo do ActivityDateJumpNavigation) e "com link ativo"
  const [periodUnit, setPeriodUnit] = useState<ActivityPeriodUnit>("month");
  const [anchorDate, setAnchorDate] = useState<Date>(() => new Date());
  const [isRangeActive, setIsRangeActive] = useState(false);
  const [sharedOnly, setSharedOnly] = useState(false);

  // AAAA-MM-DD, undefined = sem limite
  const { dateFrom, dateTo } = useMemo(() => {
    if (!isRangeActive) return { dateFrom: undefined, dateTo: undefined };
    const { start, end } = resolvePeriodUnitInterval(periodUnit, anchorDate);
    return { dateFrom: format(start, "yyyy-MM-dd"), dateTo: format(end, "yyyy-MM-dd") };
  }, [isRangeActive, periodUnit, anchorDate]);

  const attributeFilters = [
    contextFilterControls,
    typeFilterControls,
    formatFilterControls,
    originFilterControls,
    statusFilterControls,
    eventFilterControls,
    creatorFilterControls,
  ];
  const activeFilterCount =
    attributeFilters.filter((control) => control.selected !== ALL).length +
    (isRangeActive ? 1 : 0) +
    (sharedOnly ? 1 : 0);
  const isFilterActive =
    !!searchControls.debouncedSearch.trim() || activeFilterCount > 0 || lifecycleControls.selected !== "all";

  // Limpa busca, pills e filtros (ordenação e visualização são preferências, não filtros).
  const resetFilters = () => {
    attributeFilters.forEach((control) => control.reset());
    lifecycleControls.reset();
    searchControls.clearSearch();
    setIsRangeActive(false);
    setPeriodUnit("month");
    setAnchorDate(new Date());
    setSharedOnly(false);
  };

  const pick = <T extends string>(value: T | typeof ALL) => (value === ALL ? undefined : value);

  // Query pronta para o service ("all" e vazios viram undefined; paginação vem de quem usa).
  const queryParams = useMemo<Omit<ListAdminReportsQuery, "page" | "limit">>(
    () => ({
      search: searchControls.debouncedSearch.trim() || undefined,
      lifecycle: lifecycleControls.selected,
      type: pick(typeFilterControls.selected),
      format: pick(formatFilterControls.selected),
      origin: pick(originFilterControls.selected),
      context: pick(contextFilterControls.selected),
      status: pick(statusFilterControls.selected),
      eventId: pick(eventFilterControls.selected),
      createdBy: pick(creatorFilterControls.selected),
      from: dateFrom,
      to: dateTo,
      sharedOnly: sharedOnly || undefined,
      sort: sorterControls.selected,
    }),
    [
      searchControls.debouncedSearch,
      lifecycleControls.selected,
      typeFilterControls.selected,
      formatFilterControls.selected,
      originFilterControls.selected,
      contextFilterControls.selected,
      statusFilterControls.selected,
      eventFilterControls.selected,
      creatorFilterControls.selected,
      dateFrom,
      dateTo,
      sharedOnly,
      sorterControls.selected,
    ],
  );

  return {
    searchControls,
    lifecycleControls,
    typeFilterControls,
    formatFilterControls,
    originFilterControls,
    contextFilterControls,
    statusFilterControls,
    eventFilterControls,
    creatorFilterControls,
    sorterControls,
    viewToggleControls,
    viewToggleOptions: VIEW_TOGGLE_OPTIONS,
    periodUnit,
    setPeriodUnit,
    anchorDate,
    setAnchorDate,
    isRangeActive,
    setIsRangeActive,
    dateFrom,
    dateTo,
    sharedOnly,
    setSharedOnly,
    activeFilterCount,
    isFilterActive,
    resetFilters,
    queryParams,
  };
}

export type AdminReportFiltersApi = ReturnType<typeof useAdminReportFilters>;

export default useAdminReportFilters;
