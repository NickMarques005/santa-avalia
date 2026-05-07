import React from "react";
import { DndContext, closestCenter, DragOverlay } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { RubricDndContextWrapperProps } from "./types";
import styles from "./RubricListWrapper.module.scss";

/**
 * Componente wrapper que renderiza o contexto de DND.
 */
const RubricDndContextWrapper: React.FC<RubricDndContextWrapperProps> = ({
  dndLogic,
  children,
  renderDragOverlay,
  containerRef,
  modifiers,
}) => {
  const {
    sensors,
    handleDragStart,
    handleDragEnd,
    handleDragCancel,
    itemIds,
    activeLevel,
  } = dndLogic;

  return (
    <div ref={containerRef} className={styles.levelsList}>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        onDragCancel={handleDragCancel}
        modifiers={modifiers}
      >
        <SortableContext items={itemIds} strategy={verticalListSortingStrategy}>
          {children}
        </SortableContext>

        {/* Overlay do item sendo arrastado */}
        {renderDragOverlay && (
          <DragOverlay>
            {activeLevel ? renderDragOverlay(activeLevel) : null}
          </DragOverlay>
        )}
      </DndContext>
    </div>
  );
};

export default RubricDndContextWrapper;
