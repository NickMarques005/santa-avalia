import { useCallback } from "react";
import { useSelection } from "@/shared/hooks/ui/selection/useSelection";
import type { EditProjectItem } from "@/features/events/subfeatures/edit/types/project/edit-project.types";
import type { SelectionState } from "@/shared/types/ui/selection.types";

export interface UseEventProjectSelectionReturn {
  selection: SelectionState<string>;
  clearSelection: () => void;
  togglePageSelection: (pageItems: EditProjectItem[]) => void;
  isPageFullySelected: (pageItems: EditProjectItem[]) => boolean;
}

export function useEventProjectSelection(): UseEventProjectSelectionReturn {
  const selection = useSelection<string>({ persistent: true });

  const clearSelection = useCallback(() => {
    selection.deselectAll();
  }, [selection]);

  const togglePageSelection = useCallback(
    (pageItems: EditProjectItem[]) => {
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
    (pageItems: EditProjectItem[]) =>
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
