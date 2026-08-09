// SortableItemWrapper.tsx
import React from "react";
import clsx from "clsx";
import styles from "./SortableItemWrapper.module.scss";
import { SortableItemWrapperProps } from "./types";
import { useSortableItem } from "@/features/form-builder/hooks/ui/useSortableItem";
import { LuGripHorizontal, LuGripVertical } from "react-icons/lu";

const SortableItemWrapper: React.FC<SortableItemWrapperProps> = ({
  id,
  children,
  disabled = false,
  dragHandlePosition = "left",
  className,
  axis = "y",
}) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    style: sortableStyle,
    isDragging,
  } = useSortableItem({
    id,
    axis,
    disabled,
  });

  const style: React.CSSProperties = {
    ...sortableStyle,
    opacity: isDragging ? 0.5 : 1,
  };

  const positionClass = (() => {
    switch (dragHandlePosition) {
      case "right":
        return styles.positionRight;
      case "top":
        return styles.positionTop;
      case "bottom":
        return styles.positionBottom;
      case "left":
      default:
        return styles.positionLeft;
    }
  })();

  const isPositionVertical =
    dragHandlePosition === "top" || dragHandlePosition === "bottom";

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={clsx(
        styles.wrapper,
        positionClass,
        className,
        isDragging && styles.dragging,
        disabled && styles.disabled,
      )}
    >
      {!disabled && (
        <div
          className={clsx(styles.dragHandle, positionClass)}
          {...attributes}
          {...listeners}
          aria-hidden={false}
          role="button"
          tabIndex={0}
        >
          {isPositionVertical ? (
            <LuGripHorizontal color="currentColor" />
          ) : (
            <LuGripVertical color="currentColor" />
          )}
        </div>
      )}

      <div className={styles.content}>{children}</div>
    </div>
  );
};

export default SortableItemWrapper;
