import { useSorter } from "@/shared/hooks/controls/useSorter";
import { useFilter } from "@/shared/hooks/controls/useFilter";
import { useViewToggle } from "@/shared/hooks/controls/useViewToggle";
import { useSearchInput } from "@/shared/hooks/controls/useSearchInput";
import type { MyEventStatusFilterValue } from "@/shared/constants/controls/filter/eventTypeFilterMap";
import type { GlobalSorterValue } from "@/shared/constants/controls/sorter/sorterMap";
import type { GlobalPeriodFilterValue } from "@/shared/constants/controls/filter/filterMap";
import type { RenderViewType } from "@/shared/types/controls/view.types";

export function useMyEventControls() {
  const sorterControls = useSorter<GlobalSorterValue>({
    allowUndefined: true,
    initialValue: "dateDesc",
  });

  const statusFilterControls = useFilter<MyEventStatusFilterValue>({
    allowUndefined: true,
    initialValue: "all",
  });

  const updatedFilterControls = useFilter<GlobalPeriodFilterValue>({
    allowUndefined: true,
  });

  const viewToggleControls = useViewToggle<RenderViewType>({
    initialValue: "grid",
  });

  const searchControls = useSearchInput({ debounceMs: 400 });

  const isFilterActive =
    statusFilterControls.selected !== "all" ||
    !!searchControls.debouncedSearch ||
    !!updatedFilterControls.selected;

  // params prontos para useMyEventsService
  const queryParams = {
    sort: sorterControls.selected,
    statusFilter: statusFilterControls.selected,
    search: searchControls.debouncedSearch || undefined,
    updatedFilter: updatedFilterControls.selected,
  };

  return {
    sorterControls,
    statusFilterControls,
    updatedFilterControls,
    viewToggleControls,
    searchControls,
    isFilterActive,
    queryParams,
  };
}
