import React, { useCallback, useMemo } from "react";
import { useFormBuilderStore } from "@/app/stores/form-builder/hooks/useFormBuilderStore";
import { BuilderItemDisplacementContext } from "./BuilderItemDisplacementContext";
import { BuilderItemDisplacementContextValue, BuilderItemDisplacementProviderProps } from "./types";
import { scrollBuilderItemIntoView } from "../../helpers/builder/builderDataAttributes.helper";

const BuilderItemDisplacementProvider: React.FC<BuilderItemDisplacementProviderProps> = ({ children }) => {

  // Actions
  const moveSelectedItemUp = useFormBuilderStore((s) => s.moveSelectedItemUp);
  const moveSelectedItemDown = useFormBuilderStore((s) => s.moveSelectedItemDown);
  const moveSelectedQuestionOptionUp = useFormBuilderStore((s) => s.moveSelectedQuestionOptionUp);
  const moveSelectedQuestionOptionDown = useFormBuilderStore((s) => s.moveSelectedQuestionOptionDown);

  const selectedQuestionOption = useFormBuilderStore((s) => s.ui.selectedQuestionOption);
  const hasOptionSelected = selectedQuestionOption !== null;
  const selectedItem = useFormBuilderStore((s) => s.ui.selectedItem);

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
    moveSelectedItemUp();
    if (selectedItem) {
      requestAnimationFrame(() =>
        scrollBuilderItemIntoView(selectedItem.id, selectedItem.type, {
          block: "nearest",
        })
      );
    }
  }, [hasOptionSelected, moveSelectedQuestionOptionUp, moveSelectedItemUp, selectedItem]);

  const moveItemDown = useCallback(() => {
    if (hasOptionSelected) {
      return moveSelectedQuestionOptionDown();
    }
    moveSelectedItemDown();
    if (selectedItem) {
      requestAnimationFrame(() =>
        scrollBuilderItemIntoView(selectedItem.id, selectedItem.type, {
          block: "nearest",
        })
      );
    }
  }, [hasOptionSelected, moveSelectedQuestionOptionDown, moveSelectedItemDown, selectedItem]);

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