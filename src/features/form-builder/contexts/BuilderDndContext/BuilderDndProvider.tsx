import React, { useMemo, useCallback, useTransition } from "react";
import {
  DndContext,
  DragStartEvent,
  DragOverEvent,
  DragEndEvent,
  DragOverlay,
  TouchSensor,
  MouseSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { useFormBuilderSelection } from "@/features/form-builder/contexts/FormBuilderSelectionContext";
import { useBuilderFormMapping } from "@/features/form-builder/contexts/BuilderFormMappingContext";
import { useFormBuilderStore } from "@/app/stores/form-builder/hooks/useFormBuilderStore";
import { BuilderDndContext } from "./BuilderDndContext";
import BuilderSectionDragOverlay from "../../components/drag-overlay/BuilderSectionDragOverlay";
import BuilderContentDragOverlay from "../../components/drag-overlay/BuilderContentDragOverlay";
import BuilderToolboxDragOverlay from "../../components/drag-overlay/BuilderToolboxDragOverlay";
import {
  OverData,
} from "../../types/builder-drag.types";
import { parseBuilderDragId } from "../../helpers/builder/builderDnd.helpers";
import { useBuilderDragHandling } from "../../hooks/builder-drag/useBuilderDragHandling";
import { useBuilderDragState } from "../../hooks/builder-drag/useBuilderDragState";
import {
  handleDragStartEvent,
  handleDragOverEvent,
  handleToolboxDrop,
  handleContentDrop,
  handleSectionReorder,
  validateCanvasBoundaries,
  isDropOnTrashCan,
} from "../../helpers/builder/builderDragHandlers.helpers";
import { BuilderDndContextValue, BuilderDndProviderProps } from "./types";

// Provider de Drag and Drop para o Form Builder
const BuilderDndProvider: React.FC<BuilderDndProviderProps> = ({
  sections,
  children,
  theme = "blue",
  onDropField,
}) => {
  // CONTEXTS

  const { selectedItem } = useFormBuilderSelection();
  const { allBuilderItemIds } = useBuilderFormMapping();

  // STORE ACTIONS

  const moveSection = useFormBuilderStore((s) => s.moveSection);
  const moveContent = useFormBuilderStore((s) => s.moveContent);
  const moveContentToSection = useFormBuilderStore((s) => s.moveContentToSection);

  // CUSTOM HOOKS

  const {
    dragState,
    canvasRef,
    dragOverlayRef,
    lastPointerCoords,
    setCanvasRef,
    updateDragState,
    resetDragState,
  } = useBuilderDragState();

  const { modifiers, collisionDetection } = useBuilderDragHandling(
    dragState.currentActiveId,
    canvasRef
  );

  // TRANSITION para operações não-urgentes
  const [isPending, startTransition] = useTransition();

  // SENSORS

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

  // DRAG HANDLERS (memoizados)

  const handleDragStart = useCallback((event: DragStartEvent) => {
    const result = handleDragStartEvent(event, sections);

    updateDragState({
      activeItem: result.activeItem,
      activeToolboxItem: result.activeToolboxItem,
      currentActiveId: result.currentActiveId,
      dropOverlayHeight: result.dropOverlayHeight,
    });
  }, [sections, updateDragState]);

  const handleDragOver = useCallback((event: DragOverEvent) => {
    const { overId, overData } = handleDragOverEvent(event);
    updateDragState({ overId, overData });
  }, [updateDragState]);

  const handleDragEnd = useCallback((event: DragEndEvent) => {
    const { active, over } = event;
    const activeId = String(active.id);
    const overIdLocal = over ? String(over.id) : null;

    const activeParsed = parseBuilderDragId(activeId);

    if (!activeParsed) {
      resetDragState();
      return;
    }

    // Cast seguro do overData
    const overDataCurrent = (over?.data?.current as OverData) ?? null;

    // TRASH CAN DETECTION (prioridade máxima para toolbox)
    if (activeParsed.type === "toolbox" && isDropOnTrashCan(overIdLocal, overDataCurrent)) {
      console.log("🗑️ Drop na lixeira - operação cancelada");
      resetDragState();
      return;
    }

    // CANVAS BOUNDARY VALIDATION (APENAS TOOLBOX)
    const canProceed = validateCanvasBoundaries(
      activeParsed,
      lastPointerCoords,
      canvasRef
    );

    if (!canProceed) {
      resetDragState();
      return;
    }

    // Reset do estado IMEDIATAMENTE (não espera operações pesadas)
    resetDragState();

    // Não faz nada se drop no mesmo lugar (sem appendAfter)
    if (activeId === overIdLocal && !over?.data?.current?.appendAfter) {
      return;
    }

    // OPERAÇÕES PESADAS em transition (não-bloqueante)
    startTransition(() => {
      // TOOLBOX ITEM DROP
      if (activeParsed.type === "toolbox") {
        handleToolboxDrop({
          fieldType: activeParsed.fieldType,
          overIdLocal,
          overDataCurrent,
          sections,
          onDropField,
        });
        return;
      }

      // CONTENT DROP
      if (activeParsed.type === "content") {
        handleContentDrop({
          activeParsed,
          overIdLocal,
          sections,
          moveContent,
          moveContentToSection,
        });
        return;
      }

      // SECTION REORDER
      if (activeParsed.type === "section") {
        handleSectionReorder({
          activeParsed,
          overIdLocal,
          sections,
          moveSection,
        });
        return;
      }
    });
  }, [
    sections,
    lastPointerCoords,
    canvasRef,
    resetDragState,
    onDropField,
    moveContent,
    moveContentToSection,
    moveSection,
  ]);

  const handleDragCancel = useCallback(() => {
    resetDragState();
  }, [resetDragState]);

  // DRAG OVERLAY (memoizado)

  const renderDragOverlay = useCallback(() => {
    const { activeItem, activeToolboxItem } = dragState;

    if (activeToolboxItem) {
      return (
        <BuilderToolboxDragOverlay
          ref={dragOverlayRef}
          label={activeToolboxItem.label}
          icon={activeToolboxItem.icon}
          themeColor={theme}
        />
      );
    }

    if (!activeItem) return null;

    if (activeItem.type === "section") {
      return (
        <BuilderSectionDragOverlay
          ref={dragOverlayRef}
          section={activeItem.data}
          totalSections={sections.length}
          themeColor={theme}
        />
      );
    }

    if (activeItem.type === "content") {
      return (
        <BuilderContentDragOverlay
          ref={dragOverlayRef}
          content={activeItem.data}
          sectionId={activeItem.sectionId}
          isSelected={selectedItem?.id === activeItem.id}
          themeColor={theme}
        />
      );
    }

    return null;
  }, [dragState, dragOverlayRef, theme, sections.length, selectedItem]);

  const contextValue: BuilderDndContextValue = useMemo(
    () => ({
      activeItem: dragState.activeItem,
      activeToolboxItem: dragState.activeToolboxItem,
      overId: dragState.overId,
      overData: dragState.overData,
      dropOverlayHeight: dragState.dropOverlayHeight,
      isDraggingAnySection: dragState.activeItem?.type === "section",
      isDraggingFromToolbox: dragState.activeToolboxItem !== null,
      isDraggingContent: dragState.activeItem?.type === "content",
      canvasRef,
      setCanvasRef,
    }),
    [dragState, canvasRef, setCanvasRef]
  );

  return (
    <BuilderDndContext.Provider value={contextValue}>
      <DndContext
        sensors={sensors}
        collisionDetection={collisionDetection}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
        onDragCancel={handleDragCancel}
        modifiers={modifiers}
      >
        <SortableContext
          items={allBuilderItemIds}
          strategy={verticalListSortingStrategy}
        >
          {children}
        </SortableContext>

        <DragOverlay dropAnimation={null}>{renderDragOverlay()}</DragOverlay>
      </DndContext>
    </BuilderDndContext.Provider>
  );
};

export default BuilderDndProvider;