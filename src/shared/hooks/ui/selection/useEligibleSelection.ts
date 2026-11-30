import { useCallback, useMemo, useState } from "react";
import { useSelection } from "./useSelection";

export interface SelectionEligibility {
  eligible: boolean;
  // Por que o item NÃO pode ser marcado (dica no checkbox desabilitado)
  reason?: string;
}

export interface UseEligibleSelectionReturn<T extends { id: string }> {
  // Modo ligado: as listas trocam o checkbox padrão por este
  isActive: boolean;
  enter: () => void;
  // Sai do modo e descarta a seleção
  exit: () => void;
  selectedIds: Set<string>;
  // Só aceita ids de itens aptos da página atual
  toggle: (id: string) => void;
  getEligibility: (item: T) => SelectionEligibility;
  // Selecionados E ainda aptos, na página atual: é exatamente o que a ação envia
  selectedItems: T[];
  // Marca/desmarca só os aptos da página
  togglePage: () => void;
  isPageFullySelected: boolean;
  // Quantos itens da página podem ser marcados
  selectableCount: number;
}

// Modo de seleção DEDICADO a uma ação em lote (publicar vários, desarquivar vários…), separado da seleção
// padrão de arquivar/excluir: só entram itens aptos pela regra do chamador. A lista de selecionados é
// DERIVADA dos itens visíveis + aptidão atual, então um item que deixou de ser apto (ex.: outro membro
// mudou o status via socket) sai sozinho da seleção, sem enviar nada indevido.
export function useEligibleSelection<T extends { id: string }>(
  items: T[],
  getEligibility: (item: T) => SelectionEligibility,
): UseEligibleSelectionReturn<T> {
  const [isActive, setIsActive] = useState(false);
  const selection = useSelection<string>({ persistent: true });
  const { deselectAll, deselect, selectAll, toggle: toggleId } = selection;

  const selectableItems = useMemo(
    () => items.filter((item) => getEligibility(item).eligible),
    [items, getEligibility],
  );

  const selectedItems = useMemo(
    () => selectableItems.filter((item) => selection.selectedIds.has(item.id)),
    [selectableItems, selection.selectedIds],
  );

  const isPageFullySelected = selectableItems.length > 0 && selectedItems.length === selectableItems.length;

  const enter = useCallback(() => {
    deselectAll();
    setIsActive(true);
  }, [deselectAll]);

  const exit = useCallback(() => {
    deselectAll();
    setIsActive(false);
  }, [deselectAll]);

  const toggle = useCallback(
    (id: string) => {
      if (!selectableItems.some((item) => item.id === id)) return;
      toggleId(id);
    },
    [selectableItems, toggleId],
  );

  const togglePage = useCallback(() => {
    const ids = selectableItems.map((item) => item.id);
    if (ids.length === 0) return;
    if (isPageFullySelected) ids.forEach((id) => deselect(id));
    else selectAll(ids);
  }, [selectableItems, isPageFullySelected, deselect, selectAll]);

  return {
    isActive,
    enter,
    exit,
    selectedIds: selection.selectedIds,
    toggle,
    getEligibility,
    selectedItems,
    togglePage,
    isPageFullySelected,
    selectableCount: selectableItems.length,
  };
}

export default useEligibleSelection;
