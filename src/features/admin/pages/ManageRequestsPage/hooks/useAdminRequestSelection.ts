import { useCallback, useState } from "react";
import { useSelection } from "@/shared/hooks/ui/selection/useSelection";
import type { RequestData } from "@/shared/types/features/request/request.types";
import type { SelectionState } from "@/shared/types/ui/selection.types";

export interface UseAdminRequestSelectionReturn {
  selectionMode: boolean;
  enterSelectionMode: () => void;
  exitSelectionMode: () => void;
  selection: SelectionState<string>;
  clearSelection: () => void;
  togglePageSelection: (pageRequests: RequestData[]) => void;
  isPageFullySelected: (pageRequests: RequestData[]) => boolean;
}

export function useAdminRequestSelection(): UseAdminRequestSelectionReturn {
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
    (pageRequests: RequestData[]) => {
      const pageIds = pageRequests.map((r) => r.id);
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
    (pageRequests: RequestData[]) =>
      pageRequests.length > 0 &&
      pageRequests.every((r) => selection.isSelected(r.id)),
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
