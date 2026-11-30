import { GRID_PAGE_SIZE } from "@shared/constants/layout/grid.constants";
import { useSearchInput } from "@/shared/hooks/controls/useSearchInput";
import { useFilter } from "@/shared/hooks/controls/useFilter";
import { useSorter } from "@/shared/hooks/controls/useSorter";
import { useViewToggle } from "@/shared/hooks/controls/useViewToggle";
import { usePagination } from "@/shared/hooks/pagination/usePagination";
import type { GlobalPeriodFilterValue } from "@/shared/constants/controls/filter/filterMap";
import type { EventLifecycleFilterValue } from "@/shared/types/controls/filter.types";
import type { AvailableEventSorterValue } from "../constants/availableEventsSorter.options";
import type { RenderViewType } from "@/shared/types/controls/view.types";
import type { ToggleOption } from "@/shared/types/components/toggle.types";
import { LuGrid2X2, LuList } from "react-icons/lu";

export type AvailableEventCategory = "all" | "published" | "draft";

export const PAGE_SIZE = GRID_PAGE_SIZE;

const VIEW_TOGGLE_OPTIONS: ToggleOption<RenderViewType>[] = [
  { value: "grid", icon: LuGrid2X2, ariaLabel: "Visualizar em grade" },
  { value: "list", icon: LuList, ariaLabel: "Visualizar em lista" },
];

export function useAvailableEventControls() {
  const searchControls = useSearchInput({ debounceMs: 400 });

  const categoryControls = useFilter<AvailableEventCategory>({
    allowUndefined: false,
    initialValue: "all",
  });

  // Filtra por status de lifecycle (upcoming/in_progress/completed/cancelled)
  const statusFilterControls = useFilter<EventLifecycleFilterValue>({
    allowUndefined: true,
  });

  // Filtra por data de início do evento ("Quando")
  const periodFilterControls = useFilter<GlobalPeriodFilterValue>({
    allowUndefined: true,
  });

  // Filtra por data de última modificação ("Atualizado")
  const updatedFilterControls = useFilter<GlobalPeriodFilterValue>({
    allowUndefined: true,
  });

  // Aba "Salvos" — eixo independente de categoryControls (publicado/rascunho)
  const savedOnlyControls = useFilter<"all" | "saved">({
    allowUndefined: false,
    initialValue: "all",
  });

  const sorterControls = useSorter<AvailableEventSorterValue>({
    allowUndefined: false,
    initialValue: "dateDesc",
  });

  const viewToggleControls = useViewToggle<RenderViewType>({
    initialValue: "grid",
  });

  const paginationControls = usePagination({ pageSize: PAGE_SIZE });

  const isFilterActive =
    categoryControls.selected !== "all" ||
    !!searchControls.debouncedSearch ||
    statusFilterControls.selected !== undefined ||
    periodFilterControls.selected !== undefined ||
    updatedFilterControls.selected !== undefined ||
    savedOnlyControls.selected !== "all";

  const isSearching = searchControls.search.trim().length > 0;

  return {
    searchControls,
    categoryControls,
    statusFilterControls,
    periodFilterControls,
    updatedFilterControls,
    savedOnlyControls,
    sorterControls,
    viewToggleControls,
    viewToggleOptions: VIEW_TOGGLE_OPTIONS,
    paginationControls,
    isFilterActive,
    isSearching,
  };
}
