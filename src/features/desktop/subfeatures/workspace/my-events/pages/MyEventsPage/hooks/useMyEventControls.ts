import { useSorter } from "@/shared/hooks/controls/useSorter";
import { useFilter } from "@/shared/hooks/controls/useFilter";
import { useViewToggle } from "@/shared/hooks/controls/useViewToggle";
import { useSearchInput } from "@/shared/hooks/controls/useSearchInput";
import type { MyEventStatusFilterValue } from "@/shared/constants/controls/filter/eventTypeFilterMap";
import type { GlobalSorterValue } from "@/shared/constants/controls/sorter/sorterMap";
import type { GlobalPeriodFilterValue } from "@/shared/constants/controls/filter/filterMap";
import type { RenderViewType } from "@/shared/types/controls/view.types";
import { PublicationStatusFilter } from "@/features/events/types/event-controls.types";

export function useMyEventControls() {
  const sorterControls = useSorter<GlobalSorterValue>({
    allowUndefined: true,
    initialValue: "dateDesc",
  });

  const statusFilterControls = useFilter<MyEventStatusFilterValue>({
    allowUndefined: true,
    initialValue: "all",
  });

  // Filtro específico da calendar view: só distingue publicado/rascunho
  const lifecycleFilterControls = useFilter<PublicationStatusFilter>({
    allowUndefined: true,
    initialValue: "all",
  });

  const updatedFilterControls = useFilter<GlobalPeriodFilterValue>({
    allowUndefined: true,
  });

  // Arquivamento — eixo ortogonal ao status (um evento upcoming pode estar
  // arquivado). Não reaproveita o nome "lifecycleFilterControls" acima, que
  // já significa publicado/rascunho na view de calendário.
  const archiveFilterControls = useFilter<"active" | "archived">({
    allowUndefined: false,
    initialValue: "active",
  });

  const viewToggleControls = useViewToggle<RenderViewType>({
    initialValue: "grid",
  });

  const searchControls = useSearchInput({ debounceMs: 400 });

  const isCalendarView = viewToggleControls.selected === "calendar";

  const isFilterActive = isCalendarView
    ? lifecycleFilterControls.selected !== "all" ||
      !!searchControls.debouncedSearch
    : statusFilterControls.selected !== "all" ||
      !!searchControls.debouncedSearch ||
      !!updatedFilterControls.selected ||
      archiveFilterControls.selected !== "active";

  // params prontos para passar ao service de listagem paginada
  const queryParams = {
    sort: sorterControls.selected,
    statusFilter: statusFilterControls.selected,
    search: searchControls.debouncedSearch || undefined,
    updatedFilter: updatedFilterControls.selected,
    lifecycle: archiveFilterControls.selected,
  };

  return {
    sorterControls,
    statusFilterControls,
    lifecycleFilterControls,
    archiveFilterControls,
    updatedFilterControls,
    viewToggleControls,
    searchControls,
    isFilterActive,
    queryParams,
  };
}