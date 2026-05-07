import { UseRubricDndHandlingReturn } from "@/features/form-builder/hooks/builder-drag/useRubricDndHandling";
import { RubricLevel } from "@/shared/types/features/form/form-scoring.types";
import { Modifier } from "@dnd-kit/core";

export interface RubricDndContextWrapperProps {
  dndLogic: UseRubricDndHandlingReturn;
  children: React.ReactNode;
  renderDragOverlay?: (level: RubricLevel) => React.ReactNode;
  containerRef?: React.RefObject<HTMLDivElement | null>; // Ref do container que delimita a área de drag 
  modifiers?: Modifier[];   // Array de modifiers para customizar o comportamento do drag
}
