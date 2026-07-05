import { useCallback, useMemo, useState } from "react";
import type {
  SelectionConfig,
  SelectionState,
} from "@/shared/types/ui/selection.types";

export function useSelection<TId extends string = string>(
  config: SelectionConfig<TId> = {},
): SelectionState<TId> {
  const { initialIds = [] } = config;

  const [selectedIds, setSelectedIds] = useState<Set<TId>>(
    () => new Set(initialIds),
  );

  const isSelected = useCallback(
    (id: TId) => selectedIds.has(id),
    [selectedIds],
  );

  const toggle = useCallback((id: TId) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {   // Se o item existir, será retirado da seleção
        next.delete(id);
      } else {              // Caso ainda não exista no mapeamento, é adicionado na seleção
        next.add(id);
      }
      return next;
    });
  }, []);

  const select = useCallback((id: TId) => {
    setSelectedIds((prev) => {
      if (prev.has(id)) return prev;
      return new Set(prev).add(id);
    });
  }, []);

  const deselect = useCallback((id: TId) => {
    setSelectedIds((prev) => {
      if (!prev.has(id)) return prev;
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
  }, []);

  // Substitui a seleção atual pelos ids fornecidos (útil para "selecionar página inteira")
  const selectAll = useCallback((ids: TId[]) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      ids.forEach((id) => next.add(id));
      return next;
    });
  }, []);

  const deselectAll = useCallback(() => {
    setSelectedIds(new Set());
  }, []);

  const count = useMemo(() => selectedIds.size, [selectedIds]);
  const isEmpty = count === 0;

  return {
    selectedIds,
    isSelected,
    toggle,
    select,
    deselect,
    selectAll,
    deselectAll,
    count,
    isEmpty,
  };
}
