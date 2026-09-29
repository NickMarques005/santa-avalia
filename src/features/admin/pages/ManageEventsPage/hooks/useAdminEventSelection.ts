import { useCallback, useState } from "react";
import { useSelection } from "@/shared/hooks/ui/selection/useSelection";
import type { SelectionState } from "@/shared/types/ui/selection.types";
import type { AdminEventCardEvent } from "@/features/admin/components/_cards/adminEventCard.types";

export interface UseAdminEventSelectionReturn {
  // Modo
  selectionMode: boolean;
  enterSelectionMode: () => void;
  exitSelectionMode: () => void;
  // Seleção
  selection: SelectionState<string>;
  clearSelection: () => void;
  // Helpers de página
  togglePageSelection: (pageEvents: AdminEventCardEvent[]) => void;
  isPageFullySelected: (pageEvents: AdminEventCardEvent[]) => boolean;
}

export function useAdminEventSelection(): UseAdminEventSelectionReturn {
  const [selectionMode, setSelectionMode] = useState(false);

  // persistent: true — ids fora da página atual são mantidos no Set
  const selection = useSelection<string>({ persistent: true });

  const enterSelectionMode = useCallback(() => {
    setSelectionMode(true);
  }, []);

  const exitSelectionMode = useCallback(() => {
    setSelectionMode(false);
    selection.deselectAll();
  }, [selection]);

  // Limpa seleção sem sair do modo
  const clearSelection = useCallback(() => {
    selection.deselectAll();
  }, [selection]);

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

export default useAdminEventSelection;
