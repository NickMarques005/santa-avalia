import React, { useCallback, useMemo } from "react";
import { useFormBuilderStore } from "@/app/stores/form-builder/hooks/useFormBuilderStore";
import { BuilderItemDisplacementContext } from "./BuilderItemDisplacementContext";
import { BuilderItemDisplacementContextValue, BuilderItemDisplacementProviderProps } from "./types";

const BuilderItemDisplacementProvider: React.FC<BuilderItemDisplacementProviderProps> = ({ children }) => {

  // Actions
  const moveSelectedItemUp = useFormBuilderStore((s) => s.moveSelectedItemUp);
  const moveSelectedItemDown = useFormBuilderStore((s) => s.moveSelectedItemDown);
  const moveSelectedQuestionOptionUp = useFormBuilderStore((s) => s.moveSelectedQuestionOptionUp);
  const moveSelectedQuestionOptionDown = useFormBuilderStore((s) => s.moveSelectedQuestionOptionDown);

  const selectedQuestionOption = useFormBuilderStore((s) => s.ui.selectedQuestionOption);
  const hasOptionSelected = selectedQuestionOption !== null;

  const canMoveItemUp = useFormBuilderStore((s) =>
    s.ui.selectedQuestionOption !== null
      ? s.canMoveSelectedQuestionOptionUp()
      : s.canMoveSelectedItemUp()
  );

  const canMoveItemDown = useFormBuilderStore((s) =>
    s.ui.selectedQuestionOption !== null
      ? s.canMoveSelectedQuestionOptionDown()
      : s.canMoveSelectedItemDown()
  );

  const canMoveOptionUp = useFormBuilderStore((s) => s.canMoveSelectedQuestionOptionUp());
  const canMoveOptionDown = useFormBuilderStore((s) => s.canMoveSelectedQuestionOptionDown());

  // Wrappers de ações

  const moveItemUp = useCallback(() => {
    if (hasOptionSelected) {
      return moveSelectedQuestionOptionUp();
    }
    return moveSelectedItemUp();
  }, [hasOptionSelected, moveSelectedQuestionOptionUp, moveSelectedItemUp]);

  const moveItemDown = useCallback(() => {
    if (hasOptionSelected) {
      return moveSelectedQuestionOptionDown();
    }
    return moveSelectedItemDown();
  }, [hasOptionSelected, moveSelectedQuestionOptionDown, moveSelectedItemDown]);

  const moveOptionUp = useCallback(() => {
    return moveSelectedQuestionOptionUp();
  }, [moveSelectedQuestionOptionUp]);

  const moveOptionDown = useCallback(() => {
    return moveSelectedQuestionOptionDown();
  }, [moveSelectedQuestionOptionDown]);

  const value: BuilderItemDisplacementContextValue = useMemo(
    () => ({
      moveItemUp,
      moveItemDown,
      canMoveItemUp,
      canMoveItemDown,
      moveOptionUp,
      moveOptionDown,
      canMoveOptionUp,
      canMoveOptionDown,
    }),
    [
      moveItemUp,
      moveItemDown,
      canMoveItemUp,
      canMoveItemDown,
      moveOptionUp,
      moveOptionDown,
      canMoveOptionUp,
      canMoveOptionDown,
    ]
  );

  return (
    <BuilderItemDisplacementContext.Provider value={value}>
      {children}
    </BuilderItemDisplacementContext.Provider>
  );
};

export default BuilderItemDisplacementProvider;