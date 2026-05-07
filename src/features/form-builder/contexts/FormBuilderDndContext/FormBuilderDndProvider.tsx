import React, { useState, useMemo, useRef, useEffect } from "react";
import {
  DndContext,
  DragStartEvent,
  DragOverEvent,
  DragEndEvent,
  DragOverlay,
  closestCenter,
  TouchSensor,
  MouseSensor,
  useSensor,
  useSensors,
  CollisionDetection,
} from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { restrictToVerticalAxis } from "@dnd-kit/modifiers";
import type { FormQuestion } from "@/shared/types/features/form/form-content.types";
import styles from "./FormBuilderDndContext.module.scss";
import BuilderQuestionCard from "@/features/form-builder/pages/BuildFormMainPage/components/cards/BuilderQuestionCard";
import BuilderSectionCard from "@/features/form-builder/pages/BuildFormMainPage/components/cards/BuilderSectionCard";
import { FormFieldBuilderRegistry } from "../../pages/BuildFormMainPage/components/fields/form-field-builder-registry";
import type { DragActiveItem } from "../../types/builder-drag.types";
import type { FormBuilderDndContextValue, FormBuilderDndProviderProps } from "./types";
import { FormBuilderDndContext } from "./FormBuilderDndContext";
import { useFormBuilderSelection } from "../FormBuilderSelectionContext";
import { useBuilderFormMapping } from "../BuilderFormMappingContext";
import { useFormBuilderStore } from "@/app/stores/form-builder/hooks/useFormBuilderStore";

const DEBUG = false;
const dbg = (...args: any[]) => {
  if (DEBUG) console.log("[DND] ", ...args);
};

// Parse de IDs compostos: section:ID ou content:sectionId:contentId
const parseId = (compositeId: string) => {
  const parts = compositeId.split(":");
  if (parts[0] === "section") {
    return { type: "section" as const, sectionId: parts[1] };
  }
  if (parts[0] === "content" && parts.length === 3) {
    return { type: "content" as const, sectionId: parts[1], contentId: parts[2] };
  }
  return null;
};

const FormBuilderDndProvider: React.FC<FormBuilderDndProviderProps> = ({
  sections,
  children,
  theme = "blue",
}) => {
  const [activeItem, setActiveItem] = useState<DragActiveItem | null>(null);
  const [overId, setOverId] = useState<string | null>(null);
  const [dropOverlayHeight, setDropOverlayHeight] = useState<number | null>(null);
  const dragOverlayRef = useRef<HTMLDivElement | null>(null);
  const { selectedItem } = useFormBuilderSelection();

  // Store actions para mover com histórico
  const moveSection = useFormBuilderStore((s) => s.moveSection);
  const moveContent = useFormBuilderStore((s) => s.moveContent);
  const moveContentToSection = useFormBuilderStore((s) => s.moveContentToSection);

  // Mapeamento
  const { allBuilderItemIds } = useBuilderFormMapping();

  const sensors = useSensors(
    useSensor(MouseSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(TouchSensor, {
      activationConstraint: {
        delay: 150,
        tolerance: 5,
      },
    })
  );

  const collisionDetection: CollisionDetection = (args) => {
    const { active, droppableContainers } = args;

    if (!active) return closestCenter(args);

    const activeId = String(active.id);
    const activeParsed = parseId(activeId);

    if (!activeParsed) return closestCenter(args);

    const filtered = Array.from(droppableContainers).filter((container) => {
      const containerId = String(container.id);
      const containerParsed = parseId(containerId);

      if (!containerParsed) {
        if (activeParsed.type === "content" && containerId.startsWith("section-empty:")) {
          return true;
        }
        return false;
      }

      if (activeParsed.type === "section") {
        return containerParsed.type === "section";
      }

      if (activeParsed.type === "content") {
        return containerParsed.type === "content";
      }

      return false;
    });

    return closestCenter({ ...args, droppableContainers: filtered });
  };

  useEffect(() => {
    if (!dragOverlayRef.current) return;

    const ro = new ResizeObserver((entries) => {
      for (const e of entries) {
        setDropOverlayHeight(Math.round(e.contentRect.height));
      }
    });

    ro.observe(dragOverlayRef.current);
    return () => ro.disconnect();
  }, [dragOverlayRef.current]);

  const handleDragStart = (event: DragStartEvent) => {
    const id = String(event.active.id);
    const parsed = parseId(id);
    if (!parsed) return;

    dbg("Drag Start:", id, parsed);

    if (parsed.type === "section") {
      const section = sections.find((s) => s.id === parsed.sectionId);
      if (section) {
        setActiveItem({
          type: "section",
          id: parsed.sectionId,
          data: section,
        });
      }
    } else if (parsed.type === "content") {
      const section = sections.find((s) => s.id === parsed.sectionId);
      const contentItem = section?.content.find((c) => c.id === parsed.contentId);
      if (section && contentItem) {
        setActiveItem({
          type: "content",
          id: parsed.contentId,
          sectionId: parsed.sectionId,
          contentType: contentItem.type,
          data: contentItem,
        });
      }
    }

    const rect = event.active.rect?.current;
    if (rect) setDropOverlayHeight(Math.round((rect as any).height || 0));
  };

  const handleDragOver = (event: DragOverEvent) => {
    const newOver = (event.over?.id as string) ?? null;
    setOverId(newOver);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    const activeId = String(active.id);
    const overIdLocal = over ? String(over.id) : null;

    dbg("Drag End:", { activeId, overIdLocal });

    setActiveItem(null);
    setOverId(null);
    setDropOverlayHeight(null);

    if (!over || activeId === overIdLocal) return;

    const activeParsed = parseId(activeId);

    // ======================================================================
    // CASO 1: Drop em section vazia
    // ======================================================================
    if (overIdLocal && overIdLocal.startsWith("section-empty:")) {
      const targetSectionId = overIdLocal.replace("section-empty:", "");

      if (activeParsed && activeParsed.type === "content") {
        dbg("Content drop in empty section:", {
          contentId: activeParsed.contentId,
          targetSectionId
        });

        // Move para section vazia (índice 0)
        moveContentToSection(activeParsed.contentId, targetSectionId, 0);
        return;
      }
    }

    const overParsed = overIdLocal ? parseId(overIdLocal) : null;
    if (!activeParsed || !overParsed) return;

    // Reordenação de sections
    if (activeParsed.type === "section" && overParsed.type === "section") {
      const oldIndex = sections.findIndex((s) => s.id === activeParsed.sectionId);
      const newIndex = sections.findIndex((s) => s.id === overParsed.sectionId);

      if (oldIndex === -1 || newIndex === -1) return;

      dbg("Section reorder:", {
        sectionId: activeParsed.sectionId,
        oldIndex,
        newIndex
      });

      moveSection(activeParsed.sectionId, newIndex);
      return;
    }

    // Reordenação de itens de conteúdo
    if (activeParsed.type === "content" && overParsed.type === "content") {

      // se  estiver na mesma section
      if (activeParsed.sectionId === overParsed.sectionId) {
        const section = sections.find((s) => s.id === activeParsed.sectionId);
        if (!section) return;

        const sourceIndex = section.content.findIndex((c) => c.id === activeParsed.contentId);
        const overIndex = section.content.findIndex((c) => c.id === overParsed.contentId);

        if (sourceIndex === -1 || overIndex === -1) return;

        dbg("Content reorder (same section):", {
          contentId: activeParsed.contentId,
          sectionId: activeParsed.sectionId,
          sourceIndex,
          overIndex
        });

        moveContent(activeParsed.sectionId, activeParsed.contentId, overIndex);
        return;
      }

      // deslocamento de sections diferentes (cross-section)
      const targetSection = sections.find((s) => s.id === overParsed.sectionId);
      if (!targetSection) return;

      const targetIndex = targetSection.content.findIndex((c) => c.id === overParsed.contentId);
      if (targetIndex === -1) return;

      dbg("Content move (cross-section):", {
        contentId: activeParsed.contentId,
        from: { sectionId: activeParsed.sectionId },
        to: { sectionId: overParsed.sectionId, index: targetIndex }
      });

      moveContentToSection(activeParsed.contentId, overParsed.sectionId, targetIndex);
    }
  };

  const handleDragCancel = () => {
    setActiveItem(null);
    setOverId(null);
    setDropOverlayHeight(null);
  };

  const renderDragOverlay = () => {
    if (!activeItem) return null;

    if (activeItem.type === "section") {
      return (
        <div ref={dragOverlayRef} className={styles.dragOverlayWrapper}>
          <BuilderSectionCard
            id={`section:${activeItem.id}`}
            title={activeItem.data.title}
            sectionNumber={1}
            totalSections={sections.length}
            theme={theme}
            collapsed
            className={styles.dragOverlaySection}
            sectionId={activeItem.id}
          >
            <div className={styles.collapsedIndicator}>
              {activeItem.data.content.length} item(ns)
            </div>
          </BuilderSectionCard>
        </div>
      );
    }

    if (activeItem.type === "content") {
      if (activeItem.contentType === "question") {
        const questionData = activeItem.data as FormQuestion;
        const FieldComponent = FormFieldBuilderRegistry[questionData.questionType];
        const isSelected = selectedItem?.id === activeItem.id;

        return (
          <div ref={dragOverlayRef} className={styles.dragOverlayWrapper}>
            <BuilderQuestionCard
              sectionId={activeItem.sectionId}
              questionId={activeItem.id}
              questionType={questionData.questionType}
              id={`content:${activeItem.sectionId}:${activeItem.id}`}
              themeColor={theme}
              className={styles.dragOverlayQuestion}
              isDragOverlayComponent
              isSelected={isSelected}
              isEditSelected={false}
            >
              {FieldComponent ? (
                <FieldComponent
                  fieldConfig={questionData}
                  isSelected={isSelected}
                  sectionId={activeItem.sectionId}
                  themeColor={theme}
                  preview
                />
              ) : (
                <div>Campo desconhecido</div>
              )}
            </BuilderQuestionCard>
          </div>
        );
      }

      return (
        <div ref={dragOverlayRef} className={styles.dragOverlayWrapper}>
          <div className={styles.dragOverlayGeneric}>
            {activeItem.contentType === "title-description" && "Título e Descrição"}
            {activeItem.contentType === "image" && "Imagem"}
          </div>
        </div>
      );
    }

    return null;
  };

  const contextValue: FormBuilderDndContextValue = useMemo(
    () => ({
      activeItem,
      overId,
      dropOverlayHeight,
      isDraggingAnySection: activeItem?.type === "section",
    }),
    [activeItem, overId, dropOverlayHeight]
  );

  return (
    <FormBuilderDndContext.Provider value={contextValue}>
      <DndContext
        sensors={sensors}
        collisionDetection={collisionDetection}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
        onDragCancel={handleDragCancel}
        modifiers={[restrictToVerticalAxis]}
      >
        <SortableContext items={allBuilderItemIds} strategy={verticalListSortingStrategy}>
          {children}
        </SortableContext>

        <DragOverlay dropAnimation={null}>{renderDragOverlay()}</DragOverlay>
      </DndContext>
    </FormBuilderDndContext.Provider>
  );
};

export default FormBuilderDndProvider;