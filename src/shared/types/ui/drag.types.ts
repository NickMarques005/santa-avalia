export type DragAxis = "x" | "y" | "both";

export type DragHandlePosition = "left" | "right" | "bottom" | "top";

export interface SortableItem {
  id: string;
  [key: string]: any;
}
