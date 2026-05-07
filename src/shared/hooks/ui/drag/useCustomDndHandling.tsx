import { useState, useCallback } from "react";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
  DragStartEvent,
  DragOverlay,
  defaultDropAnimationSideEffects,
  UniqueIdentifier,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  horizontalListSortingStrategy,
  rectSortingStrategy,
} from "@dnd-kit/sortable";
import {
  restrictToVerticalAxis,
  restrictToHorizontalAxis,
  restrictToParentElement,
} from "@dnd-kit/modifiers";

type DragAxis = "x" | "y" | "both";

interface UseCustomDndHandlingOptions<T extends { id: string }> {
  items: T[];
  onReorder: (newOrderIds: string[]) => void;
  axis?: DragAxis;
  activationDistance?: number;
  onDragStart?: () => void;
  onDragEnd?: () => void;
  renderDragOverlay?: (item: T) => React.ReactNode;
}

const dropAnimationConfig = {
  sideEffects: defaultDropAnimationSideEffects({
    styles: {
      active: {
        opacity: "0.5",
      },
    },
  }),
};

export const useCustomDndHandling = <T extends { id: string }>({
  items,
  onReorder,
  axis = "y",
  activationDistance = 5,
  onDragStart,
  onDragEnd,
  renderDragOverlay,
}: UseCustomDndHandlingOptions<T>) => {
  const [activeId, setActiveId] = useState<UniqueIdentifier | null>(null);

  // Configuração dos sensores
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: activationDistance,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  // Determina modificadores baseado no eixo
  const modifiers = [];
  if (axis === "y") {
    modifiers.push(restrictToVerticalAxis);
  } else if (axis === "x") {
    modifiers.push(restrictToHorizontalAxis);
  }
  modifiers.push(restrictToParentElement);

  // Determina estratégia baseada no eixo
  const strategy =
    axis === "y"
      ? verticalListSortingStrategy
      : axis === "x"
      ? horizontalListSortingStrategy
      : rectSortingStrategy;

  const handleDragStart = useCallback(
    (event: DragStartEvent) => {
      onDragStart?.();
      setActiveId(event.active.id);
    },
    [onDragStart]
  );

  const handleDragEnd = useCallback(
    (event: DragEndEvent) => {
      const { active, over } = event;

      setActiveId(null);
      onDragEnd?.();

      if (!over || active.id === over.id) return;

      const oldIndex = items.findIndex((item) => item.id === active.id);
      const newIndex = items.findIndex((item) => item.id === over.id);

      if (oldIndex === -1 || newIndex === -1) return;

      const reordered = arrayMove(items, oldIndex, newIndex);
      const newOrderIds = reordered.map((item) => item.id);
      onReorder(newOrderIds);
    },
    [items, onReorder, onDragEnd]
  );

  const handleDragCancel = useCallback(() => {
    setActiveId(null);
    onDragEnd?.();
  }, [onDragEnd]);

  // Wrapper do contexto
  const DndContextWrapper = useCallback(
    ({ children }: { children: React.ReactNode }) => {
      const activeItem = items.find((item) => item.id === activeId);

      return (
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
          onDragCancel={handleDragCancel}
          modifiers={modifiers}
        >
          <SortableContext items={items.map((item) => item.id)} strategy={strategy}>
            {children}
          </SortableContext>

          {renderDragOverlay && (
            <DragOverlay dropAnimation={dropAnimationConfig}>
              {activeId && activeItem ? renderDragOverlay(activeItem) : null}
            </DragOverlay>
          )}
        </DndContext>
      );
    },
    [
      items,
      activeId,
      sensors,
      handleDragStart,
      handleDragEnd,
      handleDragCancel,
      modifiers,
      strategy,
      renderDragOverlay,
    ]
  );

  return {
    isDragging: activeId !== null,
    activeId,
    DndContextWrapper,
  };
};