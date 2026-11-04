import { useCallback, useState } from "react";
import { useSelection } from "@/shared/hooks/ui/selection/useSelection";
import type { SelectionState } from "@/shared/types/ui/selection.types";

export interface UseAdminReportSelectionReturn {
  // Modo
  selectionMode: boolean;
  enterSelectionMode: () => void;
  exitSelectionMode: () => void;
  // Seleção
  selection: SelectionState<string>;
  clearSelection: () => void;
  // Helpers de página
  togglePageSelection: (pageReports: { id: string }[]) => void;
  isPageFullySelected: (pageReports: { id: string }[]) => boolean;
}

// Seleção em lote das páginas de relatórios (gerenciamento e lixeira) — mesmo contrato do useAdminEventSelection.
export function useAdminReportSelection(): UseAdminReportSelectionReturn {
  const [selectionMode, setSelectionMode] = useState(false);

  // persistent: true — ids fora da página atual são mantidos no Set
  const selection = useSelection<string>({ persistent: true });

  const enterSelectionMode = useCallback(() => setSelectionMode(true), []);

  const exitSelectionMode = useCallback(() => {
    setSelectionMode(false);
    selection.deselectAll();
  }, [selection]);

  // Limpa a seleção sem sair do modo
  const clearSelection = useCallback(() => selection.deselectAll(), [selection]);

  const togglePageSelection = useCallback(
    (pageReports: { id: string }[]) => {
      const pageIds = pageReports.map((r) => r.id);
      if (pageIds.every((id) => selection.isSelected(id))) {
        pageIds.forEach((id) => selection.deselect(id));
      } else {
        selection.selectAll(pageIds);
      }
    },
    [selection],
  );

  const isPageFullySelected = useCallback(
    (pageReports: { id: string }[]) =>
      pageReports.length > 0 && pageReports.every((r) => selection.isSelected(r.id)),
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

export default useAdminReportSelection;
