import { useSearchInput } from "@/shared/hooks/controls/useSearchInput";
import { useFilter } from "@/shared/hooks/controls/useFilter";
import { useViewToggle } from "@/shared/hooks/controls/useViewToggle";
import type { RenderViewType } from "@/shared/types/controls/view.types";
import type { ToggleOption } from "@/shared/types/components/toggle.types";
import type { EventStatus } from "@/features/events/types/event.structure.types";
import type { AdminEventLifecycleFilter } from "@/features/admin/types/adminEvent.types";
import { LuGrid2X2, LuList } from "react-icons/lu";

const VIEW_TOGGLE_OPTIONS: ToggleOption<RenderViewType>[] = [
  { value: "grid", icon: LuGrid2X2, ariaLabel: "Visualizar em grade" },
  { value: "list", icon: LuList, ariaLabel: "Visualizar em lista" },
];

// "all" representa "Todos" no filtro de status — PillFilterGroup precisa de
// um valor de string concreto para a opção "Todos" (não aceita undefined).
export type AdminEventStatusFilterValue = EventStatus | "all";

export function useAdminEventFilters() {
  const searchControls = useSearchInput({ debounceMs: 400 });

  const lifecycleControls = useFilter<AdminEventLifecycleFilter>({
    allowUndefined: false,
    initialValue: "all",
  });

  const statusControls = useFilter<AdminEventStatusFilterValue>({
    allowUndefined: false,
    initialValue: "all",
  });

  const viewToggleControls = useViewToggle<RenderViewType>({
    initialValue: "grid",
  });

  // Valor pronto para enviar à API — "all" vira undefined (sem filtro)
  const statusQueryValue: EventStatus | undefined =
    statusControls.selected !== "all" ? statusControls.selected : undefined;

  const isFilterActive =
    !!searchControls.debouncedSearch.trim() ||
    lifecycleControls.selected !== "all" ||
    statusControls.selected !== "all";

  const resetFilters = () => {
    searchControls.clearSearch();
    lifecycleControls.reset();
    statusControls.reset();
  };

  return {
    searchControls,
    lifecycleControls,
    statusControls,
    statusQueryValue,
    viewToggleControls,
    viewToggleOptions: VIEW_TOGGLE_OPTIONS,
    isFilterActive,
    resetFilters,
  };
}

export default useAdminEventFilters;
