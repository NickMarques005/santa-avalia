import { useCallback, useState } from "react";
import { useSelection } from "@/shared/hooks/ui/selection/useSelection";
import type { AppUser } from "@/features/user/types/user.types";
import type { SelectionState } from "@/shared/types/ui/selection.types";

export interface UseAdminUserSelectionReturn {
  // Modo
  selectionMode: boolean;
  enterSelectionMode: () => void;
  exitSelectionMode: () => void;
  // Seleção
  selection: SelectionState<string>;
  clearSelection: () => void;
  // Helpers de página
  togglePageSelection: (pageUsers: AppUser[]) => void;
  isPageFullySelected: (pageUsers: AppUser[]) => boolean;
}

export function useAdminUserSelection(): UseAdminUserSelectionReturn {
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

  // Seleciona/deseleciona todos os usuários da página atual
  const togglePageSelection = useCallback(
    (pageUsers: AppUser[]) => {
      const pageIds     = pageUsers.map((u) => u.id);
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
    (pageUsers: AppUser[]) =>
      pageUsers.length > 0 && pageUsers.every((u) => selection.isSelected(u.id)),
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