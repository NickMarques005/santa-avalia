import { useCallback } from "react";
import { useSelection } from "@/shared/hooks/ui/selection/useSelection";
import type { SessionFormAssignmentItem } from "@/features/events/subfeatures/edit/types/session/session-assignable-item.types";
import type { SelectionState } from "@/shared/types/ui/selection.types";

export interface UseFormLinksSelectionReturn {
  selection: SelectionState<string>;
  clearSelection: () => void;
  togglePageSelection: (pageItems: SessionFormAssignmentItem[]) => void;
  isPageFullySelected: (pageItems: SessionFormAssignmentItem[]) => boolean;
}

// Mesmo padrão de useEventProjectSelection — seleciona por assignmentId, não
// por id de projeto/form (um par pode aparecer só 1 vez na listagem, mas o
// mesmo projeto/form pode aparecer em várias linhas).
export function useFormLinksSelection(): UseFormLinksSelectionReturn {
  const selection = useSelection<string>({ persistent: true });

  const clearSelection = useCallback(() => {
    selection.deselectAll();
  }, [selection]);

  const togglePageSelection = useCallback(
    (pageItems: SessionFormAssignmentItem[]) => {
      const pageIds = pageItems.map((item) => item.assignmentId);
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
    (pageItems: SessionFormAssignmentItem[]) =>
      pageItems.length > 0 && pageItems.every((item) => selection.isSelected(item.assignmentId)),
    [selection],
  );

  return {
    selection,
    clearSelection,
    togglePageSelection,
    isPageFullySelected,
  };
}

export default useFormLinksSelection;
