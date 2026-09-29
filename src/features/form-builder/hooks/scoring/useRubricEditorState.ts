import { useState, useEffect, useCallback, useMemo } from "react";
import { RubricLevel } from "@/features/form/types/form-scoring.types";
import { validateRubricLevels } from "@/shared/lib/scoring/rubrics";

/**
 * Estado local da rubrica para edição no painel flutuante.
 * Sincroniza com o estado global apenas ao abrir/salvar.
 */
export interface RubricEditorLocalState {
  enabled: boolean;
  levels: RubricLevel[];
  requireJustification: boolean;
  hasChanges: boolean;
}

export interface UseRubricEditorStateOptions {
  isOpen: boolean;
  initialEnabled: boolean;
  initialLevels: RubricLevel[];
  initialRequireJustification: boolean;
  maxPoints: number;
}

export interface UseRubricEditorStateReturn {
  // Estado local
  localState: RubricEditorLocalState;

  // Flags de controle
  hasChanges: boolean;
  canSave: boolean;
  canRemoveLevels: boolean;
  validationErrors: string[];

  // Setters individuais
  setEnabled: (enabled: boolean) => void;
  setRequireJustification: (value: boolean) => void;

  // Operações com níveis
  updateLevel: (levelId: string, updates: Partial<RubricLevel>) => void;
  addLevel: (level: Omit<RubricLevel, "id" | "order">) => void;
  removeLevel: (levelId: string) => void;
  reorderLevels: (newOrderIds: string[]) => void;

  // Operações gerais
  resetToInitial: () => void;
}

// Hook para gerenciar estado local do Editor de Rubrica.
export function useRubricEditorState(
  options: UseRubricEditorStateOptions,
): UseRubricEditorStateReturn {
  const {
    isOpen,
    initialEnabled,
    initialLevels,
    initialRequireJustification,
    maxPoints,
  } = options;

  // Estado local (cópia editável).
  const [localState, setLocalState] = useState<RubricEditorLocalState>({
    enabled: initialEnabled,
    levels: initialLevels,
    requireJustification: initialRequireJustification,
    hasChanges: false,
  });

  // Sincroniza estado local com props ao abrir o painel
  useEffect(() => {
    if (isOpen) {
      setLocalState({
        enabled: initialEnabled,
        levels: [...initialLevels].sort((a, b) => a.order - b.order),
        requireJustification: initialRequireJustification,
        hasChanges: false,
      });
    }
  }, [isOpen, initialEnabled, initialLevels, initialRequireJustification]);

  // Detecta mudanças comparando local vs initial
  const hasChanges = useMemo(() => {
    // Verifica mudanças básicas
    if (
      localState.enabled !== initialEnabled ||
      localState.requireJustification !== initialRequireJustification
    ) {
      return true;
    }

    // Verifica mudanças nos níveis
    if (localState.levels.length !== initialLevels.length) {
      return true;
    }

    // Compara cada nível
    return localState.levels.some((localLevel) => {
      const initialLevel = initialLevels.find((l) => l.id === localLevel.id);
      if (!initialLevel) return true;

      return (
        localLevel.label !== initialLevel.label ||
        localLevel.description !== initialLevel.description ||
        localLevel.points !== initialLevel.points ||
        localLevel.order !== initialLevel.order
      );
    });
  }, [localState, initialEnabled, initialLevels, initialRequireJustification]);

  // Validação de cobertura/consistência das faixas de pontuação em relação
  // ao maxPoints atual da questão (ver shared/lib/scoring/rubrics.ts)
  const validationErrors = useMemo(() => {
    if (!localState.enabled || localState.levels.length === 0) return [];
    return validateRubricLevels(localState.levels, maxPoints).errors;
  }, [localState.enabled, localState.levels, maxPoints]);

  // Validações
  const canSave = useMemo(() => {
    // Precisa ter mudanças
    if (!hasChanges) return false;

    // Se habilitado, precisa ter pelo menos 1 nível válido
    if (localState.enabled) {
      if (localState.levels.length === 0) return false;

      // Valida campos básicos de cada nível
      const levelsAreValid = localState.levels.every((level) => {
        return level.label.trim() !== "" && level.points >= 0;
      });

      return levelsAreValid && validationErrors.length === 0;
    }

    return true;
  }, [hasChanges, localState, validationErrors]);

  const canRemoveLevels = localState.levels.length > 1;

  // Setters individuais
  const setEnabled = useCallback((enabled: boolean) => {
    setLocalState((prev) => ({ ...prev, enabled }));
  }, []);

  const setRequireJustification = useCallback((value: boolean) => {
    setLocalState((prev) => ({ ...prev, requireJustification: value }));
  }, []);

  // Operações com níveis
  const updateLevel = useCallback(
    (levelId: string, updates: Partial<RubricLevel>) => {
      setLocalState((prev) => ({
        ...prev,
        levels: prev.levels.map((level) =>
          level.id === levelId ? { ...level, ...updates } : level,
        ),
      }));
    },
    [],
  );

  const addLevel = useCallback(
    (newLevel: Omit<RubricLevel, "id" | "order">) => {
      setLocalState((prev) => {
        const newId = `level-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
        const newOrder = prev.levels.length;

        return {
          ...prev,
          levels: [
            ...prev.levels,
            {
              id: newId,
              order: newOrder,
              ...newLevel,
            },
          ],
        };
      });
    },
    [],
  );

  const removeLevel = useCallback((levelId: string) => {
    setLocalState((prev) => {
      const filteredLevels = prev.levels.filter((l) => l.id !== levelId);

      // Reordena os níveis restantes
      const reorderedLevels = filteredLevels.map((level, index) => ({
        ...level,
        order: index,
      }));

      return {
        ...prev,
        levels: reorderedLevels,
      };
    });
  }, []);

  const reorderLevels = useCallback((newOrderIds: string[]) => {
    setLocalState((prev) => {
      const reorderedLevels = newOrderIds
        .map((id) => prev.levels.find((l) => l.id === id))
        .filter((l): l is RubricLevel => l !== undefined)
        .map((level, index) => ({
          ...level,
          order: index,
        }));

      return {
        ...prev,
        levels: reorderedLevels,
      };
    });
  }, []);

  // Reverte ao estado inicial
  const resetToInitial = useCallback(() => {
    setLocalState({
      enabled: initialEnabled,
      levels: [...initialLevels].sort((a, b) => a.order - b.order),
      requireJustification: initialRequireJustification,
      hasChanges: false,
    });
  }, [initialEnabled, initialLevels, initialRequireJustification]);

  return {
    localState,
    hasChanges,
    canSave,
    canRemoveLevels,
    validationErrors,
    setEnabled,
    setRequireJustification,
    updateLevel,
    addLevel,
    removeLevel,
    reorderLevels,
    resetToInitial,
  };
}
