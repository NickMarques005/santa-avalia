import { useState, useCallback } from "react";
import { FormSelectionOrigin } from "@/features/form-builder/types/form-builder-import.types";

// Hook para gerenciar seleção de formulários
// Controla quais forms estão selecionados para importação, junto da origem
// de cada um ("own": recent/events, mock local; "google": Picker, endpoint
// real) — necessário pra useFormInsertion rotear cada id pra fonte certa.
export const useFormSelectionBehavior = () => {
  const [selectedFormIds, setSelectedFormIds] = useState<Map<string, FormSelectionOrigin>>(
    new Map()
  );

  const toggleForm = useCallback((formId: string, origin: FormSelectionOrigin = "own") => {
    setSelectedFormIds((prev) => {
      const next = new Map(prev);
      if (next.has(formId)) {
        next.delete(formId);
      } else {
        next.set(formId, origin);
      }
      return next;
    });
  }, []);

  const selectAll = useCallback((formIds: string[], origin: FormSelectionOrigin = "own") => {
    setSelectedFormIds(new Map(formIds.map((id) => [id, origin])));
  }, []);

  const clearAll = useCallback(() => {
    setSelectedFormIds(new Map());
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
