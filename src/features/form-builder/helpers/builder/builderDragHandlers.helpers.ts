import { DragStartEvent, DragOverEvent } from "@dnd-kit/core";
import { FormSection } from "@/features/form/types/form.types";
import { FormQuestionType } from "@/features/form/types/form-question-config.types";
import {
  BuilderDragParsedId,
  BuilderCanvasRef,
  PointerCoords,
  DragStartResult,
  DragOverResult,
  ToolboxDropParams,
  ContentDropParams,
  SectionReorderParams,
  OverData,
} from "../../types/builder-drag.types";
import { parseBuilderDragId } from "./builderDnd.helpers";
import { isOverCanvas } from "./builderDndCollisionDetection.helpers";

const DEBUG = true;

const dbg = (...args: unknown[]) => {
  if (DEBUG) console.log("[DragHandlers]", ...args);
};

// DRAG START

export const handleDragStartEvent = (
  event: DragStartEvent,
  sections: FormSection[],
): DragStartResult => {
  const id = String(event.active.id);
  const parsed = parseBuilderDragId(id);

  dbg("Drag Start:", id, parsed);

  if (!parsed) {
    return {
      activeItem: null,
      activeToolboxItem: null,
      currentActiveId: "",
      dropOverlayHeight: 60,
    };
  }

  const rect = event.active.rect.current;
  const height = rect?.initial?.height ?? 60;

  // TOOLBOX ITEM
  if (parsed.type === "toolbox") {
    const data = event.active.data.current;
    return {
      activeItem: null,
      activeToolboxItem: {
        type: "toolbox",
        fieldType: parsed.fieldType as FormQuestionType,
        label: data?.label || parsed.fieldType,
        icon: data?.icon,
      },
      currentActiveId: id,
      dropOverlayHeight: Math.round(height),
    };
  }

  // SECTION
  if (parsed.type === "section") {
    const section = sections.find((s) => s.id === parsed.sectionId);
    if (section) {
      return {
        activeItem: {
          type: "section",
          id: parsed.sectionId,
          sectionId: parsed.sectionId,
          data: section,
        },
        activeToolboxItem: null,
        currentActiveId: id,
        dropOverlayHeight: Math.round(height),
      };
    }
  }

  // CONTENT
  if (parsed.type === "content") {
    const section = sections.find((s) => s.id === parsed.sectionId);
    const contentItem = section?.content.find((c) => c.id === parsed.contentId);

    if (section && contentItem) {
      return {
        activeItem: {
          type: "content",
          id: parsed.contentId,
          sectionId: parsed.sectionId,
          contentType: contentItem.type,
          data: contentItem,
        },
        activeToolboxItem: null,
        currentActiveId: id,
        dropOverlayHeight: Math.round(height),
      };
    }
  }

  return {
    activeItem: null,
    activeToolboxItem: null,
    currentActiveId: "",
    dropOverlayHeight: Math.round(height),
  };
};

// DRAG OVER

export const handleDragOverEvent = (event: DragOverEvent): DragOverResult => {
  const overId = event.over?.id ? String(event.over.id) : null;

  // IMPORTANTE: `over.data.current` vem dos dados ESTÁTICOS registrados no
  // droppable (via useDroppable/useSortable) — nunca do `data` retornado
  // dinamicamente pela função de collisionDetection. Por isso flags como
  // `appendAfter`, calculadas em tempo real conforme a posição do pointer,
  // precisam ser lidas de `event.collisions[0].data`, que é o array bruto
  // retornado pela collisionDetection naquele frame.
  const overData = (event.collisions?.[0]?.data as OverData) ?? null;

  return { overId, overData };
};

// DRAG END - VALIDAÇÃO DE CANVAS

/**
 * Detecta se o drop foi feito na lixeira
 * Retorna true se foi na lixeira (cancela operação)
 */
export const isDropOnTrashCan = (
  overIdLocal: string | null,
  overData: OverData | null,
): boolean => {
  if (!overIdLocal) return false;

  // Verifica se é a lixeira pelo ID ou pelos dados
  const isTrashCanId = overIdLocal === "drop-trash-can";
  const isTrashCanData =
    overData?.type === "trash-can" || overData?.cancelsDropOperation === true;

  if (isTrashCanId || isTrashCanData) {
    dbg("🗑️ Drop detectado na LIXEIRA - cancelando operação");
    return true;
  }

  return false;
};

/**
 * Valida se um drop de toolbox está dentro do canvas
 * Retorna true se pode continuar, false se deve cancelar
 */
export const validateCanvasBoundaries = (
  activeParsed: BuilderDragParsedId | null,
  lastPointerCoords: React.RefObject<PointerCoords>,
  canvasRef: BuilderCanvasRef | null,
): boolean => {
  if (!activeParsed) {
    return false;
  }

  // Apenas valida para toolbox items
  if (activeParsed.type !== "toolbox") {
    return true;
  }

  const canvasRect = canvasRef?.current?.getBoundingClientRect() ?? null;
  const pointerCoords = lastPointerCoords.current;
  const overCanvas = isOverCanvas(pointerCoords, canvasRect);

  dbg("Canvas boundary check:", {
    pointerCoords,
    hasCanvasRect: !!canvasRect,
    overCanvas,
  });

  if (!overCanvas) {
    dbg(" Drop FORA do canvas - cancelando operação");
    return false;
  }

  dbg("Drop DENTRO do canvas - processando");
  return true;
};

// DRAG END - TOOLBOX DROP

export const handleToolboxDrop = ({
  fieldType,
  overIdLocal,
  overDataCurrent,
  sections,
  onDropField,
}: ToolboxDropParams): void => {
  if (!overIdLocal) {
    // Fallback: append ao final da última seção
    const lastSection = sections[sections.length - 1];
    if (lastSection) {
      dbg("Toolbox - Fallback append to last section");
      onDropField(fieldType, lastSection.id);
    }
    return;
  }

  const overParsed = parseBuilderDragId(overIdLocal);
  if (!overParsed) return;

  const isAppendAfter = overDataCurrent?.appendAfter === true;

  // DROP EM CONTENT
  if (overParsed.type === "content") {
    if (isAppendAfter) {
      dbg("Toolbox - Append after content:", {
        fieldType,
        sectionId: overParsed.sectionId,
      });
      onDropField(fieldType, overParsed.sectionId);
    } else {
      dbg("Toolbox - Before content:", {
        fieldType,
        sectionId: overParsed.sectionId,
        contentId: overParsed.contentId,
      });
      onDropField(fieldType, overParsed.sectionId, overParsed.contentId);
    }
    return;
  }

  // DROP EM SECTION-EMPTY
  if (overParsed.type === "section-empty") {
    dbg("Toolbox - Empty section:", {
      fieldType,
      sectionId: overParsed.sectionId,
    });
    onDropField(fieldType, overParsed.sectionId);
    return;
  }
};

// DRAG END - CONTENT DROP

export const handleContentDrop = ({
  activeParsed,
  overIdLocal,
  overDataCurrent,
  sections,
  moveContent,
  moveContentToSection,
}: ContentDropParams): void => {
  if (!activeParsed || activeParsed.type !== "content") return;

  if (!overIdLocal) {
    // Fallback: append ao final da seção atual
    const currentSection = sections.find(
      (s) => s.id === activeParsed.sectionId,
    );
    if (currentSection) {
      const targetIndex = currentSection.content.length;
      dbg("Content - Fallback append to current section");
      moveContent(activeParsed.sectionId, activeParsed.contentId, targetIndex);
    }
    return;
  }

  const overParsed = parseBuilderDragId(overIdLocal);
  if (!overParsed) return;

  // DROP EM CONTENT
  if (overParsed.type === "content") {
    const targetSection = sections.find((s) => s.id === overParsed.sectionId);
    if (!targetSection) return;

    const overIndex = targetSection.content.findIndex(
      (c) => c.id === overParsed.contentId,
    );
    if (overIndex === -1) return;

    const isAppendAfter = overDataCurrent?.appendAfter === true;
    const isSameSection = activeParsed.sectionId === overParsed.sectionId;

    if (isSameSection) {
      // moveContent remove o item ativo do array ANTES de reinseri-lo, então
      // o índice "cru" do alvo (medido no array ainda com o item ativo) já
      // aponta para a posição "depois dele" quando o item ativo está sendo
      // arrastado para BAIXO (activeIndex < overIndex) — a remoção desloca
      // tudo que vem depois um índice pra trás. Ao arrastar para CIMA
      // (activeIndex > overIndex) o índice cru aponta para "antes dele", daí
      // precisamos +1 para expressar "depois". Sem essa distinção, mover um
      // item para cima e soltar na zona de "final da seção" o colocava ANTES
      // do último item em vez de depois.
      const activeIndex = targetSection.content.findIndex(
        (c) => c.id === activeParsed.contentId,
      );
      const targetIndex = isAppendAfter
        ? activeIndex !== -1 && activeIndex < overIndex
          ? overIndex
          : overIndex + 1
        : overIndex;

      dbg("Content - Same section:", {
        contentId: activeParsed.contentId,
        targetSectionId: overParsed.sectionId,
        targetIndex,
        isAppendAfter,
      });

      moveContent(overParsed.sectionId, activeParsed.contentId, targetIndex);
    } else {
      // targetSection.content aqui NÃO contém o item ativo (ele está em
      // outra seção), então "depois do item alvo" é sempre overIndex + 1.
      const targetIndex = isAppendAfter ? overIndex + 1 : overIndex;

      dbg("Content - Cross section:", {
        contentId: activeParsed.contentId,
        targetSectionId: overParsed.sectionId,
        targetIndex,
        isAppendAfter,
      });

      moveContentToSection(
        activeParsed.contentId,
        overParsed.sectionId,
        targetIndex,
      );
    }
    return;
  }

  // DROP EM SECTION-EMPTY
  if (overParsed.type === "section-empty") {
    dbg("Content - Empty section:", {
      contentId: activeParsed.contentId,
      targetSectionId: overParsed.sectionId,
    });
    moveContentToSection(activeParsed.contentId, overParsed.sectionId, 0);
    return;
  }
};

// DRAG END - SECTION REORDER

export const handleSectionReorder = ({
  activeParsed,
  overIdLocal,
  sections,
  moveSection,
}: SectionReorderParams): void => {
  if (!activeParsed || activeParsed.type !== "section" || !overIdLocal) return;

  const overParsed = parseBuilderDragId(overIdLocal);
  if (!overParsed || overParsed.type !== "section") return;

  const oldIndex = sections.findIndex((s) => s.id === activeParsed.sectionId);
  const newIndex = sections.findIndex((s) => s.id === overParsed.sectionId);

  if (oldIndex === -1 || newIndex === -1 || oldIndex === newIndex) return;

  dbg("Section reorder:", {
    sectionId: activeParsed.sectionId,
    oldIndex,
    newIndex,
  });

  moveSection(activeParsed.sectionId, newIndex);
};
