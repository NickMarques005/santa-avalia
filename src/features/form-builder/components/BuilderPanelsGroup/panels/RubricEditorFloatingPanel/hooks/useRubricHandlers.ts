import { useCallback } from "react";
import { RubricLevel } from "@/shared/types/features/form/form-scoring.types";

export interface UseRubricHandlersOptions {
  updateLevel: (levelId: string, updates: Partial<RubricLevel>) => void;
  addLevel: (level: Omit<RubricLevel, "id" | "order">) => void;
  removeLevel: (levelId: string) => void;
  setEnabled: (enabled: boolean) => void;
  setRequireJustification: (value: boolean) => void;
  maxPoints: number;
  levelsLength: number;
}

export interface UseRubricHandlersReturn {
  handleUpdateLevel: (levelId: string, updates: Partial<RubricLevel>) => void;
  handleAddLevel: () => void;
  handleRemoveLevel: (levelId: string) => void;
  handleToggleJustification: (checked: boolean) => void;
  handleEnableRubric: () => void;
  handleDisableRubric: () => void;
}

// Hook para centralizar todos os handlers de manipulação de rubrica.
export function useRubricHandlers({
  updateLevel,
  addLevel,
  removeLevel,
  setEnabled,
  setRequireJustification,
  maxPoints,
  levelsLength,
}: UseRubricHandlersOptions): UseRubricHandlersReturn {
  const handleUpdateLevel = useCallback(
    (levelId: string, updates: Partial<RubricLevel>) => {
      updateLevel(levelId, updates);
    },
    [updateLevel]
  );

  const handleAddLevel = useCallback(() => {
    addLevel({
      label: "",
      description: "",
      minPoints: 0,
      maxPoints: maxPoints,
    });
  }, [addLevel, maxPoints]);

  const handleRemoveLevel = useCallback(
    (levelId: string) => {
      removeLevel(levelId);
    },
    [removeLevel]
  );

  const handleToggleJustification = useCallback(
    (checked: boolean) => {
      setRequireJustification(checked);
    },
    [setRequireJustification]
  );

  const handleEnableRubric = useCallback(() => {
    setEnabled(true);

    // Adiciona um nível inicial se não houver nenhum
    if (levelsLength === 0) {
      addLevel({
        label: "",
        description: "",
        minPoints: 0,
        maxPoints: maxPoints,
      });
    }
  }, [setEnabled, levelsLength, addLevel, maxPoints]);

  const handleDisableRubric = useCallback(() => {
    setEnabled(false);
  }, [setEnabled]);

  return {
    handleUpdateLevel,
    handleAddLevel,
    handleRemoveLevel,
    handleToggleJustification,
    handleEnableRubric,
    handleDisableRubric,
  };
}