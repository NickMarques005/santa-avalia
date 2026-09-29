import { useCallback, useState } from "react";
import { useSelection } from "@/shared/hooks/ui/selection/useSelection";
import type { SelectionState } from "@/shared/types/ui/selection.types";
import type { AdminEventCardEvent } from "@/features/admin/components/_cards/adminEventCard.types";

export interface UseBinEventSelectionReturn {
  selectionMode: boolean;
  enterSelectionMode: () => void;
  exitSelectionMode: () => void;
  selection: SelectionState<string>;
  clearSelection: () => void;
  togglePageSelection: (pageEvents: AdminEventCardEvent[]) => void;
  isPageFullySelected: (pageEvents: AdminEventCardEvent[]) => boolean;
}

export function useBinEventSelection(): UseBinEventSelectionReturn {
  const [selectionMode, setSelectionMode] = useState(false);

  const selection = useSelection<string>({ persistent: true });

  const enterSelectionMode = useCallback(() => setSelectionMode(true), []);

  const exitSelectionMode = useCallback(() => {
    setSelectionMode(false);
    selection.deselectAll();
  }, [selection]);

  const clearSelection = useCallback(
    () => selection.deselectAll(),
    [selection],
  );

  const togglePageSelection = useCallback(
    (pageEvents: AdminEventCardEvent[]) => {
      const pageIds = pageEvents.map((e) => e.id);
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
    (pageEvents: AdminEventCardEvent[]) =>
      pageEvents.length > 0 &&
      pageEvents.every((e) => selection.isSelected(e.id)),
    [selection],
  );

  return {
    selectionMode,
    enterSelectionMode,
    exitSelectionMode,
    selection,
    clearSelection,
    togglePageSelection,
    isPageFullySelected,
  };
}

export default useBinEventSelection;
