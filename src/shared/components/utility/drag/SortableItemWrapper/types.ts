import { DragAxis, DragHandlePosition } from "@/shared/types/ui/drag.types";

export interface SortableItemWrapperProps {
  id: string;
  children: React.ReactNode;
  disabled?: boolean;
  dragHandlePosition?: DragHandlePosition;
  axis?: DragAxis;
  className?: string;
}