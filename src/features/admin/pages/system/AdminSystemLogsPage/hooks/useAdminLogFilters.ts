import { useMemo, useState } from "react";
import { format, subDays } from "date-fns";
import { useSearchInput } from "@/shared/hooks/controls/useSearchInput";
import { useFilter } from "@/shared/hooks/controls/useFilter";
import type { ListAdminLogsQuery } from "@/features/admin/types/adminOperations.types";
import { ALL, LOG_WINDOW_DAYS, type AdminLogCategoryFilter, type AdminLogLevelFilter } from "@/features/admin/pages/system/AdminSystemLogsPage/constants/adminLogs.options";

export const PAGE_SIZE = 30;
// Intervalo do modo "Ao vivo": a lista é buscada de novo nesse ritmo enquanto ele está ligado.
export const AUTO_REFRESH_MS = 15_000;

// Só o ESTADO dos controles da página de logs — a filtragem é toda no servidor (`GET /admin/logs`).
export function useAdminLogFilters() {
  const searchControls = useSearchInput({ debounceMs: 400 });
  const levelControls = useFilter<AdminLogLevelFilter>({ allowUndefined: false, initialValue: ALL });
  const categoryControls = useFilter<AdminLogCategoryFilter>({ allowUndefined: false, initialValue: ALL });
  const [page, setPage] = useState(1);
  const [autoRefresh, setAutoRefresh] = useState(false);

  // Mudou o filtro, volta para a primeira página.
  const withPageReset =
    <T,>(change: (value: T) => void) =>
    (value: T) => {
      change(value);
      setPage(1);
    };

  const queryParams = useMemo<Omit<ListAdminLogsQuery, "page" | "limit">>(() => {
    return {
      level: levelControls.selected === ALL ? undefined : levelControls.selected,
      category: categoryControls.selected === ALL ? undefined : categoryControls.selected,
      search: searchControls.debouncedSearch.trim() || undefined,
      from: format(subDays(new Date(), LOG_WINDOW_DAYS - 1), "yyyy-MM-dd"),
    };
  }, [levelControls.selected, categoryControls.selected, searchControls.debouncedSearch]);

  const activeFilterCount =
    (levelControls.selected !== ALL ? 1 : 0) +
    (categoryControls.selected !== ALL ? 1 : 0);
  const hasFilters = activeFilterCount > 0 || !!queryParams.search;

  const resetFilters = () => {
    levelControls.reset();
    categoryControls.reset();
    searchControls.clearSearch();
    setPage(1);
  };

  return {
    searchControls: { ...searchControls, onSearchChange: withPageReset(searchControls.onSearchChange) },
    levelControls: { ...levelControls, onChange: withPageReset(levelControls.onChange) },
    categoryControls: { ...categoryControls, onChange: withPageReset(categoryControls.onChange) },
    page,
    setPage,
    autoRefresh,
    setAutoRefresh,
    queryParams,
    activeFilterCount,
    hasFilters,
    resetFilters,
  };
}

export type AdminLogFiltersApi = ReturnType<typeof useAdminLogFilters>;
