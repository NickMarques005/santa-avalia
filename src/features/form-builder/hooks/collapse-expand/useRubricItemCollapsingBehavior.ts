import { useState, useCallback, useMemo } from "react";

export interface UseRubricItemsCollapsingBehaviorReturn {
  // Estado
  collapsedItems: Set<string>;
  isCollapsed: (itemId: string) => boolean;
  allCollapsed: boolean;
  allExpanded: boolean;

  // Actions individuais
  toggleItem: (itemId: string) => void;
  collapseItem: (itemId: string) => void;
  expandItem: (itemId: string) => void;

  // Actions em massa
  collapseAll: () => void;
  expandAll: () => void;
  setAllCollapsed: (collapsed: boolean) => void;
}

/**
 * Hook para gerenciar estado de collapse de múltiplos rubric items
 */
export const useRubricItemsCollapsingBehavior = (
  itemIds: string[],
  defaultCollapsed: boolean = false
): UseRubricItemsCollapsingBehaviorReturn => {
  const [collapsedItems, setCollapsedItems] = useState<Set<string>>(() => {
    return defaultCollapsed ? new Set(itemIds) : new Set();
  });

  // Verifica se um item está colapsado
  const isCollapsed = useCallback(
    (itemId: string): boolean => {
      return collapsedItems.has(itemId);
    },
    [collapsedItems]
  );

  // Toggle individual
  const toggleItem = useCallback((itemId: string) => {
    setCollapsedItems((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(itemId)) {
        newSet.delete(itemId);
      } else {
        newSet.add(itemId);
      }
      return newSet;
    });
  }, []);

  // Colapsar item individual
  const collapseItem = useCallback((itemId: string) => {
    setCollapsedItems((prev) => {
      const newSet = new Set(prev);
      newSet.add(itemId);
      return newSet;
    });
  }, []);

  // Expandir item individual
  const expandItem = useCallback((itemId: string) => {
    setCollapsedItems((prev) => {
      const newSet = new Set(prev);
      newSet.delete(itemId);
      return newSet;
    });
  }, []);

  // Colapsar todos
  const collapseAll = useCallback(() => {
    setCollapsedItems(new Set(itemIds));
  }, [itemIds]);

  // Expandir todos
  const expandAll = useCallback(() => {
    setCollapsedItems(new Set());
  }, []);

  // Setter genérico
  const setAllCollapsed = useCallback(
    (collapsed: boolean) => {
      if (collapsed) {
        collapseAll();
      } else {
        expandAll();
      }
    },
    [collapseAll, expandAll]
  );

  // Estados derivados
  const allCollapsed = useMemo(() => {
    return itemIds.length > 0 && collapsedItems.size === itemIds.length;
  }, [itemIds, collapsedItems]);

  const allExpanded = useMemo(() => {
    return collapsedItems.size === 0;
  }, [collapsedItems]);

  return {
    collapsedItems,
    isCollapsed,
    allCollapsed,
    allExpanded,
    toggleItem,
    collapseItem,
    expandItem,
    collapseAll,
    expandAll,
    setAllCollapsed,
  };
};