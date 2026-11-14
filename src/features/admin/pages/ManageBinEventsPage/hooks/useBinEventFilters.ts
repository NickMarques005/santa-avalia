import { useSearchInput } from "@/shared/hooks/controls/useSearchInput";
import { useViewToggle } from "@/shared/hooks/controls/useViewToggle";
import type { RenderViewType } from "@/shared/types/controls/view.types";
import type { ToggleOption } from "@/shared/types/components/toggle.types";
import { LuGrid2X2, LuList } from "react-icons/lu";

const VIEW_TOGGLE_OPTIONS: ToggleOption<RenderViewType>[] = [
  { value: "grid", icon: LuGrid2X2, ariaLabel: "Visualizar em grade" },
  { value: "list", icon: LuList, ariaLabel: "Visualizar em lista" },
];

export function useBinEventFilters() {
  const searchControls = useSearchInput({ debounceMs: 400 });

  const viewToggleControls = useViewToggle<RenderViewType>({
    initialValue: "grid",
  });

  return {
    searchControls,
    viewToggleControls,
    viewToggleOptions: VIEW_TOGGLE_OPTIONS,
    isFilterActive: !!searchControls.debouncedSearch.trim(),
  };
}

export default useBinEventFilters;
