import { useCallback } from "react";
import { useSelection } from "@/shared/hooks/ui/selection/useSelection";
import type { ResourceOverviewItem } from "@/features/events/subfeatures/edit/types/resource/resource-overview.types";
import type { SelectionState } from "@/shared/types/ui/selection.types";

export interface UseOverviewResourceSelectionReturn {
  selection: SelectionState<string>;
  clearSelection: () => void;
  togglePageSelection: (pageItems: ResourceOverviewItem[]) => void;
  isPageFullySelected: (pageItems: ResourceOverviewItem[]) => boolean;
}

export function useOverviewResourceSelection(): UseOverviewResourceSelectionReturn {
  const selection = useSelection<string>({ persistent: true });

  const clearSelection = useCallback(() => {
    selection.deselectAll();
  }, [selection]);

  const togglePageSelection = useCallback(
    (pageItems: ResourceOverviewItem[]) => {
      const pageIds = pageItems.map((item) => item.id);
      const allSelected = pageIds.every((id) => selection.isSelected(id));

      if (allSelected) {
        pageIds.forEach((id) => selection.deselect(id));
      } else {
        selection.selectAll(pageIds);
      }
    },
    [selection],
  );

  const isPageFullySelected = useCallback(
    (pageItems: ResourceOverviewItem[]) =>
      pageItems.length > 0 &&
      pageItems.every((item) => selection.isSelected(item.id)),
    [selection],
  );

  return {
    selection,
    clearSelection,
    togglePageSelection,
    isPageFullySelected,
  };
}
