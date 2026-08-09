import React from "react";
import clsx from "clsx";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import styles from "./SortableItem.module.scss";
import { SortableItemProps } from "./types";

const SortableItem = ({
  id,
  children,
  className,
  wrapperClassName,
  style,
  useHandle = true,
  handleAriaLabel = "Arrastar",
  renderHandle,
  onMountRef,
}: SortableItemProps) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const mergedStyle: React.CSSProperties = {
    transform: transform ? CSS.Transform.toString(transform) : undefined,
    transition,
    zIndex: isDragging ? 9999 : undefined,
    ...style,
  };

  return (
    <div
      ref={(el) => {
        setNodeRef(el);
        if (onMountRef) onMountRef(el);
      }}
      className={clsx(
        styles.sortableItem,
        wrapperClassName,
        isDragging && styles.dragging,
        className,
      )}
      style={mergedStyle}
      data-sortable-id={id}
      aria-roledescription="item arrastável"
    >
      {useHandle ? (
        <div className={styles.header}>
          <div className={styles.handleWrapper}>
            {renderHandle ? (
              renderHandle({ attributes, listeners, isDragging })
            ) : (
              <button
                type="button"
                aria-label={handleAriaLabel}
                className={styles.handle}
                {...attributes}
                {...listeners}
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden
                >
                  <path
                    d="M10 6h.01M14 6h.01M10 11h.01M14 11h.01M10 16h.01M14 16h.01"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            )}
          </div>

          <div className={styles.content}>{children}</div>
        </div>
      ) : (
        <div className={styles.content} {...attributes} {...listeners}>
          {children}
        </div>
      )}
    </div>
  );
};

export default SortableItem;

SortableItem.displayName = "SortableItem";
