import { useCallback, useState } from "react";

// Gerencia estado de expandido/colapsado para uma coleção de itens
// identificados por id estável.
export function useSlotCompactState(defaultExpanded = true) {
  const [collapsedIds, setCollapsedIds] = useState<Set<string>>(new Set());

  const isExpanded = useCallback(
    (id: string) => {
      const isCollapsed = collapsedIds.has(id);
      return defaultExpanded ? !isCollapsed : isCollapsed;
    },
    [collapsedIds, defaultExpanded],
  );

  const toggle = useCallback((id: string) => {
    setCollapsedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  const setExpanded = useCallback((id: string, expanded: boolean) => {
    setCollapsedIds((prev) => {
      const next = new Set(prev);
      if (expanded) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  // Remove o estado de um id que não existe mais na lista — evita que o
  // Set cresça indefinidamente conforme itens são removidos ao longo do
  // tempo (ex: slots deletados)
  const forget = useCallback((id: string) => {
    setCollapsedIds((prev) => {
      if (!prev.has(id)) return prev;
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
  }, []);

  return { isExpanded, toggle, setExpanded, forget };
}