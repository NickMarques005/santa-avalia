import { useMemo } from "react";
import { useSearchInput } from "@/shared/hooks/controls/useSearchInput";
import { useFilter } from "@/shared/hooks/controls/useFilter";
import { useSorter } from "@/shared/hooks/controls/useSorter";
import { useViewToggle } from "@/shared/hooks/controls/useViewToggle";
import { reportSortValues } from "@/features/reports/constants/reportListControls.constants";
import type {
  ReportFormatFilterValue,
  ReportListViewType,
  ReportOriginFilterValue,
  ReportSortValue,
  ReportTypeFilterValue,
} from "@/features/reports/types/reportList.types";
import type { UseListReportsParams } from "@/features/reports/services/useListReports.api";

const ALL = "all";

// Só o ESTADO dos controles de uma lista de relatórios — busca, tipo, formato, origem, evento e ordenação
// são resolvidos no servidor (`GET /reports`), nada é filtrado no cliente. Compartilhado pela biblioteca
// (com filtro de evento) e por Recursos → Relatórios do evento (o evento já é fixo, sem esse filtro).
export function useReportListControls() {
  const searchControls = useSearchInput({ debounceMs: 300 });

  const typeFilterControls = useFilter<ReportTypeFilterValue>({ allowUndefined: false, initialValue: ALL });
  const formatFilterControls = useFilter<ReportFormatFilterValue>({ allowUndefined: false, initialValue: ALL });
  const originFilterControls = useFilter<ReportOriginFilterValue>({ allowUndefined: false, initialValue: ALL });
  // "all" ou o id do evento — as opções vêm de quem usa (eventos encerrados do usuário).
  const eventFilterControls = useFilter<string>({ allowUndefined: false, initialValue: ALL });

  const sorterControls = useSorter<ReportSortValue>({
    allowUndefined: false,
    initialValue: "date_desc",
    // Sem allowedValues o useSorter valida contra o mapa global e rejeita estes valores.
    allowedValues: reportSortValues,
  });

  const viewToggleControls = useViewToggle<ReportListViewType>({ initialValue: "grid" });

  const filters = [typeFilterControls, formatFilterControls, originFilterControls, eventFilterControls];
  const activeFilterCount = filters.filter((control) => control.selected !== ALL).length;
  const isFilterActive = !!searchControls.debouncedSearch.trim() || activeFilterCount > 0;

  // Limpa filtros e busca (a ordenação e a visualização são preferências, não filtros).
  const resetFilters = () => {
    filters.forEach((control) => control.reset());
    searchControls.clearSearch();
  };

  // Query params prontos para `useListReports` (o chamador soma paginação e `eventId` fixo, se houver).
  const listParams = useMemo<Pick<UseListReportsParams, "type" | "format" | "origin" | "eventId" | "search" | "sort">>(
    () => ({
      type: typeFilterControls.selected === ALL ? undefined : typeFilterControls.selected,
      format: formatFilterControls.selected === ALL ? undefined : formatFilterControls.selected,
      origin: originFilterControls.selected === ALL ? undefined : originFilterControls.selected,
      eventId: eventFilterControls.selected === ALL ? undefined : eventFilterControls.selected,
      search: searchControls.debouncedSearch.trim() || undefined,
      sort: sorterControls.selected,
    }),
    [
      typeFilterControls.selected,
      formatFilterControls.selected,
      originFilterControls.selected,
      eventFilterControls.selected,
      searchControls.debouncedSearch,
      sorterControls.selected,
    ],
  );

  return {
    searchControls,
    typeFilterControls,
    formatFilterControls,
    originFilterControls,
    eventFilterControls,
    sorterControls,
    viewToggleControls,
    activeFilterCount,
    isFilterActive,
    resetFilters,
    listParams,
  };
}

export type ReportListControlsApi = ReturnType<typeof useReportListControls>;
