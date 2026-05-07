import React, { useState } from "react";
import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
  closestCenter,
} from "@dnd-kit/core";
import { ToolboxDndContext } from "./ToolboxDndContext";
import { ToolboxDndProviderProps } from "./types";
import { DragActiveToolboxItem } from "../../types/builder-drag.types";
import ToolboxItemPreview from "../../pages/BuildFormMainPage/components/field-toolbox/ToolboxItemPreview/ToolboxItemPreview";
import { FormQuestionType } from "@/shared/types/features/form/form-question-config.types";

const ToolboxDndProvider: React.FC<ToolboxDndProviderProps> = ({
  children,
  onDropField,
  themeColor = "blue",
}) => {
  const [activeToolboxItem, setActiveToolboxItem] = useState<DragActiveToolboxItem | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    const id = active.id as string;

    // Detectar se é item da toolbox
    if (id.startsWith("toolbox:")) {
      const fieldType = id.replace("toolbox:", "");
      const data = active.data.current;

      setActiveToolboxItem({
        type: "toolbox",
        fieldType: fieldType as FormQuestionType,
        label: data?.label || fieldType,
        icon: data?.icon,
      });
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    setActiveToolboxItem(null);

    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    console.log("Drag FINALIZADO. Active ID:", activeId, "Over ID:", overId);

    // Item da toolbox sendo dropado
    if (activeId.startsWith("toolbox:")) {
      const fieldType = activeId.replace("toolbox:", "");

      // Detectar onde foi dropado
      if (overId.startsWith("section:")) {
        // Dropped em uma section (adiciona no final)
        const sectionId = overId.split(":")[1];
        onDropField(fieldType, sectionId);
      } else if (overId.startsWith("question:")) {
        // Dropped sobre uma question (insere antes)
        const [, sectionId, questionId] = overId.split(":");
        onDropField(fieldType, sectionId, questionId);
      }
    }
  };

  const handleDragCancel = () => {
    setActiveToolboxItem(null);
  };

  const contextValue = {
    activeToolboxItem,
  };

  return (
    <ToolboxDndContext.Provider value={contextValue}>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        onDragCancel={handleDragCancel}
      >
        {children}

        <DragOverlay dropAnimation={null}>
          {activeToolboxItem && (
            <ToolboxItemPreview
              label={activeToolboxItem.label}
              icon={activeToolboxItem.icon}
              themeColor={themeColor}
            />
          )}
        </DragOverlay>
      </DndContext>
    </ToolboxDndContext.Provider>
  );
};

export default ToolboxDndProvider;