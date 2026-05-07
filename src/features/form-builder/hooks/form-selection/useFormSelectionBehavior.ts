import { useState, useCallback } from "react";

// Hook para gerenciar seleção de formulários
// Controla quais forms estão selecionados para importação
export const useFormSelectionBehavior = () => {
  const [selectedFormIds, setSelectedFormIds] = useState<Set<string>>(new Set());

  const toggleForm = useCallback((formId: string) => {
    setSelectedFormIds((prev) => {
      const next = new Set(prev);
      if (next.has(formId)) {
        next.delete(formId);
      } else {
        next.add(formId);
      }
      return next;
    });
  }, []);

  const selectAll = useCallback((formIds: string[]) => {
    setSelectedFormIds(new Set(formIds));
  }, []);

  const clearAll = useCallback(() => {
    setSelectedFormIds(new Set());
  }, []);

  const isSelected = useCallback(
    (formId: string) => {
      return selectedFormIds.has(formId);
    },
    [selectedFormIds]
  );

  return {
    selectedFormIds,
    toggleForm,
    selectAll,
    clearAll,
    isSelected,
  };
};