import React from "react";
import { useSortableItem } from "@/features/form-builder/hooks/ui/useSortableItem";
import EmptySectionFallback from "../../../pages/BuildFormMainPage/components/fallback/EmptySectionFallback";
import BuilderDropBackground from "../BuilderDropBackground";
import { EmptySectionDroppableProps } from "./types";
import { useBuilderDnd } from "@/features/form-builder/contexts/BuilderDndContext";

const EmptySectionDroppable: React.FC<EmptySectionDroppableProps> = ({
  sectionId,
  themeColor,
}) => {
  const { dropOverlayHeight, activeItem, activeToolboxItem, overId } =
    useBuilderDnd();

  // Só é droppable quando está arrastando uma question ou toolbox item
  const isDraggingQuestion = activeItem?.type === "content";
  const isDraggingToolboxItem = activeToolboxItem !== null;
  const isDraggingSomething = isDraggingQuestion || isDraggingToolboxItem;

  // ID especial para sections vazias
  const droppableId = `section-empty:${sectionId}`;

  const { setNodeRef, style } = useSortableItem({
    id: droppableId,
    axis: "y",
  });

  // Mostra placeholder quando over este droppable
  const isOver = overId === droppableId;

  if (!isDraggingSomething) {
    return <EmptySectionFallback message="Nenhuma questão adicionada" />;
  }

  return (
    <div ref={setNodeRef} style={style}>
      {isOver ? (
        <BuilderDropBackground
          themeColor={themeColor}
          minHeight={dropOverlayHeight || 120}
        />
      ) : (
        <EmptySectionFallback message="Arraste uma questão para cá" />
      )}
    </div>
  );
};

export default EmptySectionDroppable;
