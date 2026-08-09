// src/features/desktop/.../PeriodSection/hooks/useSlotControls.ts
import { useCallback } from "react";
import { EventPeriodSlot } from "@/shared/types/features/period/period.types";
import { useSlotCompactState } from "./useSlotCompactState";

interface UseSlotControlsArgs {
  removeSlot: (slotId: string) => void;
  updateSlot: (slotId: string, next: EventPeriodSlot) => void;
}

// Combina a compactação de UI (useSlotCompactState) com as mutações de
// slot já existentes (updateSlot/removeSlot), expondo uma API única para
// o SlotRow consumir. O estado de compactação vive fora do SlotRow para
// sobreviver a reconstruções do array (reorder via drag, replace do
// useFieldArray), que trocam a identidade do componente React mas não o
// id de negócio do slot.
export function useSlotControls({ removeSlot, updateSlot }: UseSlotControlsArgs) {
  const { isExpanded, toggle, forget } = useSlotCompactState(true);

  const handleRemove = useCallback(
    (slotId: string) => {
      forget(slotId);
      removeSlot(slotId);
    },
    [removeSlot, forget],
  );

  const handleUpdate = useCallback(
    (slotId: string, next: EventPeriodSlot) => {
      updateSlot(slotId, next);
    },
    [updateSlot],
  );

  return {
    isSlotExpanded: isExpanded,
    toggleSlotExpanded: toggle,
    handleRemove,
    handleUpdate,
  };
}