import { useMemo } from "react";
import { useSearchInput } from "@/shared/hooks/controls/useSearchInput";
import { useFilter } from "@/shared/hooks/controls/useFilter";
import type {
  ReportFormatFilterValue,
  ReportTypeFilterValue,
} from "@/features/reports/types/reportList.types";
import type { ListBinReportsQuery } from "@/features/admin/types/adminReport.types";

const ALL = "all";

// Estado dos controles da lixeira: busca + tipo + formato (tudo resolvido no servidor).
export function useBinReportFilters() {
  const searchControls = useSearchInput({ debounceMs: 400 });
  const typeFilterControls = useFilter<ReportTypeFilterValue>({ allowUndefined: false, initialValue: ALL });
  const formatFilterControls = useFilter<ReportFormatFilterValue>({ allowUndefined: false, initialValue: ALL });

  const activeFilterCount = [typeFilterControls, formatFilterControls].filter((c) => c.selected !== ALL).length;
  const isFilterActive = !!searchControls.debouncedSearch.trim() || activeFilterCount > 0;

  const resetFilters = () => {
    typeFilterControls.reset();
    formatFilterControls.reset();
    searchControls.clearSearch();
  };

  const queryParams = useMemo<Omit<ListBinReportsQuery, "page" | "limit">>(
    () => ({
      search: searchControls.debouncedSearch.trim() || undefined,
      type: typeFilterControls.selected === ALL ? undefined : typeFilterControls.selected,
      format: formatFilterControls.selected === ALL ? undefined : formatFilterControls.selected,
    }),
    [searchControls.debouncedSearch, typeFilterControls.selected, formatFilterControls.selected],
  );

  return {
    searchControls,
    typeFilterControls,
    formatFilterControls,
    activeFilterCount,
    isFilterActive,
    resetFilters,
    queryParams,
  };
}

export type BinReportFiltersApi = ReturnType<typeof useBinReportFilters>;

export default useBinReportFilters;
