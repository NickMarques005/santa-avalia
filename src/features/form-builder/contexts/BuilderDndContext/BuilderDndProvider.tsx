import React, { useEffect, useMemo, useCallback, useRef, useTransition } from "react";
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
  MeasuringStrategy,
} from "@dnd-kit/core";
import { SortableContext } from "@dnd-kit/sortable";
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
import { createBuilderSortingStrategy } from "../../helpers/builder/builderSortingStrategy.helpers";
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
import { scrollBuilderItemIntoView } from "../../helpers/builder/builderDataAttributes.helper";
import { useFormBuilderYjs } from "@/features/form-builder/contexts/FormBuilderYjsContext";
import {
  buildContentDragPreviewItem,
  buildSectionDragPreviewItems,
} from "../../helpers/builder/builderDragPreview.helpers";
import { toCanvasRelativeCoords } from "../../helpers/builder/builderDragCoords.helpers";
import type { FormBuilderDraggingState } from "../../types/awareness.types";

// Throttle de publicação de posição do pointer durante drag remoto
// — bem abaixo do limite de 50 updates/s por conexão do servidor
// de colaboração, suficiente pro stack visual (não é cursor de precisão).
const DRAG_POINTER_PUBLISH_INTERVAL_MS = 80;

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

  // Publica no Awareness do Yjs o que este usuário está arrastando, para os outros verem o stack de preview
  // e o item original esmaecido. É só sinalização efêmera, limpa no drop/cancel; a reordenação em si
  // converge via CRDT/Zustand.
  const { setDraggingState } = useFormBuilderYjs();
  const draggingStaticRef = useRef<Omit<FormBuilderDraggingState, "pointer"> | null>(
    null,
  );
  const resetDragStateAndRemote = useCallback(() => {
    resetDragState();
    draggingStaticRef.current = null;
    setDraggingState(null);
  }, [resetDragState, setDraggingState]);

  // Ref (não state) com o overData mais recente — a estratégia de ordenação
  // (abaixo) precisa saber se o alvo atual é "appendAfter" pra posicionar o
  // ghost corretamente, mas não pode depender de overData como dependência
  // do useMemo (ver comentário logo abaixo). Lida dentro da própria função
  // de estratégia a cada chamada, sempre com o valor mais recente.
  const overDataRef = useRef<OverData | null>(null);

  // Altura real da seção ativa, capturada no início do drag antes de ela colapsar para o
  // BuilderDropIndicator. A estratégia de ordenação usa esse valor para compensar o reflow do colapso
  // (ver builderSortingStrategy.helpers.ts). Ref pelo mesmo motivo do overDataRef.
  const activeRealHeightRef = useRef<number | null>(null);

  // Estratégia de ordenação que não desloca headers/footers/marcadores de seção durante o drag de conteúdo
  // (ver builderSortingStrategy.helpers.ts). Depende só de allBuilderItemIds: se dependesse de algo que muda
  // a cada drag-over, o SortableContext receberia uma função nova por frame e remediria em loop.
  const sortingStrategy = useMemo(
    () => createBuilderSortingStrategy(allBuilderItemIds, overDataRef, activeRealHeightRef),
    [allBuilderItemIds]
  );

  // TRANSITION para operações não-urgentes
  const [, startTransition] = useTransition();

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

    // Zera a ref para não herdar o "appendAfter" de um drag anterior antes do primeiro onDragOver deste.
    overDataRef.current = null;

    // Altura real do item ativo, medida antes de qualquer colapso visual (mesmo valor de dropOverlayHeight).
    activeRealHeightRef.current = result.dropOverlayHeight;

    updateDragState({
      activeItem: result.activeItem,
      activeToolboxItem: result.activeToolboxItem,
      currentActiveId: result.currentActiveId,
      dropOverlayHeight: result.dropOverlayHeight,
    });

    // Monta a parte "estática" do preview de drag remoto (não muda até o
    // drop/cancel — só o pointer é atualizado depois, via loop throttled).
    // `ToolboxDndProvider` (contexto separado) não está montado em lugar
    // nenhum da árvore hoje — os itens da toolbox são arrastados dentro
    // deste mesmo DndContext, então o caso "toolbox" é tratado aqui também.
    if (result.activeToolboxItem) {
      draggingStaticRef.current = {
        source: "toolbox",
        items: [
          {
            id: result.activeToolboxItem.fieldType,
            kind: "toolbox-field",
            label: result.activeToolboxItem.label,
          },
        ],
      };
    } else if (result.activeItem?.type === "section") {
      draggingStaticRef.current = {
        source: "canvas",
        items: buildSectionDragPreviewItems(result.activeItem.data),
        sectionId: result.activeItem.id,
      };
    } else if (result.activeItem?.type === "content") {
      draggingStaticRef.current = {
        source: "canvas",
        items: [buildContentDragPreviewItem(result.activeItem.data)],
      };
    } else {
      draggingStaticRef.current = null;
    }
  }, [sections, updateDragState]);

  const handleDragOver = useCallback((event: DragOverEvent) => {
    const { overId, overData } = handleDragOverEvent(event);
    overDataRef.current = overData;
    updateDragState({ overId, overData });
  }, [updateDragState]);

  const handleDragEnd = useCallback((event: DragEndEvent) => {
    const { active, over } = event;
    const activeId = String(active.id);
    const overIdLocal = over ? String(over.id) : null;

    const activeParsed = parseBuilderDragId(activeId);

    if (!activeParsed) {
      resetDragStateAndRemote();
      return;
    }

    // IMPORTANTE: `over.data.current` reflete os dados ESTÁTICOS registrados
    // no droppable (useDroppable/useSortable), não o `data` dinâmico
    // retornado pela collisionDetection. Flags calculadas em tempo real (ex.
    // `appendAfter`) só chegam aqui via `event.collisions[0].data`.
    const overDataCurrent = (event.collisions?.[0]?.data as OverData) ?? null;

    // TRASH CAN DETECTION (prioridade máxima para toolbox)
    if (activeParsed.type === "toolbox" && isDropOnTrashCan(overIdLocal, overDataCurrent)) {
      resetDragStateAndRemote();
      return;
    }

    // CANVAS BOUNDARY VALIDATION (APENAS TOOLBOX)
    const canProceed = validateCanvasBoundaries(
      activeParsed,
      lastPointerCoords,
      canvasRef
    );

    if (!canProceed) {
      resetDragStateAndRemote();
      return;
    }

    // Reset do estado IMEDIATAMENTE (não espera operações pesadas)
    resetDragStateAndRemote();

    // Não faz nada se drop no mesmo lugar (sem appendAfter)
    if (activeId === overIdLocal && !overDataCurrent?.appendAfter) {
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
        const sourceSection = sections.find(
          (s) => s.id === activeParsed.sectionId
        );
        const contentType = sourceSection?.content.find(
          (c) => c.id === activeParsed.contentId
        )?.type;

        handleContentDrop({
          activeParsed,
          overIdLocal,
          overDataCurrent,
          sections,
          moveContent,
          moveContentToSection,
        });

        if (contentType) {
          requestAnimationFrame(() =>
            requestAnimationFrame(() =>
              scrollBuilderItemIntoView(activeParsed.contentId, contentType, {
                block: "nearest",
              })
            )
          );
        }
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

        requestAnimationFrame(() =>
          requestAnimationFrame(() =>
            scrollBuilderItemIntoView(activeParsed.sectionId, "section", {
              block: "nearest",
            })
          )
        );
        return;
      }
    });
  }, [
    sections,
    lastPointerCoords,
    canvasRef,
    resetDragStateAndRemote,
    onDropField,
    moveContent,
    moveContentToSection,
    moveSection,
  ]);

  const handleDragCancel = useCallback(() => {
    resetDragStateAndRemote();
  }, [resetDragStateAndRemote]);

  // Publica a posição do pointer (throttled) enquanto o drag estiver ativo
  // — só liga o intervalo durante o drag, nunca fora dele (nunca vira
  // cursor persistente).
  const isDraggingNow = !!(dragState.activeItem || dragState.activeToolboxItem);
  useEffect(() => {
    if (!isDraggingNow || !draggingStaticRef.current) return;

    const publishPointer = () => {
      if (!draggingStaticRef.current) return;
      const { x, y } = lastPointerCoords.current;
      setDraggingState({
        ...draggingStaticRef.current,
        pointer: toCanvasRelativeCoords(canvasRef, x, y),
      });
    };

    publishPointer();
    const intervalId = window.setInterval(
      publishPointer,
      DRAG_POINTER_PUBLISH_INTERVAL_MS,
    );
    return () => window.clearInterval(intervalId);
  }, [isDraggingNow, canvasRef, lastPointerCoords, setDraggingState]);

  // Por padrão o dnd-kit remede os droppables durante todo o drag ("WhileDragging"). Ao arrastar da toolbox
  // ou reordenar conteúdo, o placeholder entra no fluxo do documento, o que remede, muda o `over`, move o
  // placeholder e remede de novo: um loop que estoura "Maximum update depth exceeded" ao cruzar de seção.
  // A colisão desses casos (builderDndCollisionDetection.helpers.ts) usa só pointerY + rects estáticos,
  // então medir uma vez no início ("BeforeDragging") basta.
  //
  // Reordenar seção é diferente: todas as seções colapsam no início (`isDraggingAnySection` em
  // BuilderFormList) e os headers abaixo se deslocam, então a colisão precisa da remedição contínua.
  const activeDragType = parseBuilderDragId(dragState.currentActiveId)?.type;
  const measuring = useMemo(
    () => ({
      droppable: {
        strategy:
          activeDragType === "section"
            ? MeasuringStrategy.WhileDragging
            : MeasuringStrategy.BeforeDragging,
      },
    }),
    [activeDragType]
  );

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
        measuring={measuring}
      >
        <SortableContext
          items={allBuilderItemIds}
          strategy={sortingStrategy}
        >
          {children}
        </SortableContext>

        <DragOverlay dropAnimation={null}>{renderDragOverlay()}</DragOverlay>
      </DndContext>
    </BuilderDndContext.Provider>
  );
};

export default BuilderDndProvider;