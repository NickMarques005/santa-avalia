import { DragAxis, SortableItem } from "@/shared/types/ui/drag.types";

export interface SortableContainerProps<T extends SortableItem> {
  items: T[];
  onReorder: (newItems: T[]) => void;
  children: React.ReactNode;
  dragActivationDistance?: number;
  limitToParentElement?: boolean;
  axis?: DragAxis;
}