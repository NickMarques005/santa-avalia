import { useCallback, useMemo, useState } from "react";
import { useSelection } from "@/shared/hooks/ui/selection/useSelection";

export interface PublishSelectionEligibility {
  canPublish: boolean;
  /** Por que NÃO dá para publicar (mostrado como dica no checkbox desabilitado). */
  reason?: string;
}

export interface UsePublishSelectionReturn<T extends { id: string }> {
  /** Modo "publicar vários" ligado — as listas trocam o checkbox padrão por este. */
  isActive: boolean;
  enter: () => void;
  /** Sai do modo e descarta a seleção. */
  exit: () => void;
  selectedIds: Set<string>;
  /** Só aceita ids de itens aptos da página atual — nunca marca um item que não pode ser publicado. */
  toggle: (id: string) => void;
  /** Aptidão do item (regra vem do chamador; o backend valida de novo em cada item). */
  getEligibility: (item: T) => PublishSelectionEligibility;
  /** Selecionados E ainda aptos, na página atual — é exatamente o que "Publicar" envia. */
  selectedItems: T[];
  /** Marca/desmarca só os aptos da página. */
  togglePage: () => void;
  isPageFullySelected: boolean;
  /** Quantos itens da página podem ser selecionados. */
  selectableCount: number;
}

// Seleção DEDICADA à publicação em lote, separada da seleção de arquivar/excluir (cada uma tem regra
// própria): só entram itens aptos. A lista de selecionados é DERIVADA dos itens visíveis + aptidão
// atual, então um item que deixou de ser apto (ex.: outro membro publicou/desvinculou via socket)
// sai sozinho da seleção, sem enviar nada indevido.
export function usePublishSelection<T extends { id: string }>(
  items: T[],
  getEligibility: (item: T) => PublishSelectionEligibility,
): UsePublishSelectionReturn<T> {
  const [isActive, setIsActive] = useState(false);
  const selection = useSelection<string>({ persistent: true });
  const { deselectAll, deselect, selectAll, toggle: toggleId } = selection;

  const selectableItems = useMemo(
    () => items.filter((item) => getEligibility(item).canPublish),
    [items, getEligibility],
  );

  const selectedItems = useMemo(
    () => selectableItems.filter((item) => selection.selectedIds.has(item.id)),
    [selectableItems, selection.selectedIds],
  );

  const isPageFullySelected =
    selectableItems.length > 0 && selectedItems.length === selectableItems.length;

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

export default usePublishSelection;
