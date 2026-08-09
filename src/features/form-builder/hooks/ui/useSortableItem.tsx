import { CSS } from "@dnd-kit/utilities";
import { useSortable } from "@dnd-kit/sortable";
import React from "react";
import { DragAxis } from "@/shared/types/ui/drag.types";

export interface UseSortableItemOptions {
  id: string;
  axis?: DragAxis;
  disabled?: boolean;
}

export const useSortableItem = (options: UseSortableItemOptions | string) => {
  const config =
    typeof options === "string"
      ? { id: options, axis: "both" as DragAxis }
      : options;

  const { id, axis = "both", disabled = false } = config;

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id,
    disabled,
  });

  let constrainedTransform = transform;
  if (transform && axis !== "both") {
    constrainedTransform = {
      ...transform,
      x: axis === "y" ? 0 : transform.x,
      y: axis === "x" ? 0 : transform.y,
    };
  }

  const style: React.CSSProperties = {
    // aplica a transformação apenas se houver uma transformação válida
    transform: constrainedTransform
      ? CSS.Translate.toString(constrainedTransform)
      : undefined,
    transition,
    zIndex: isDragging ? 1 : undefined,
  };

  return {
    attributes,
    listeners,
    setNodeRef,
    style,
    isDragging,
  };
};
