import { useState, useCallback } from "react";
import {
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
  DragStartEvent,
} from "@dnd-kit/core";
import { arrayMove } from "@dnd-kit/sortable";
import { RubricLevel } from "@/shared/types/features/form/form-scoring.types";

export interface UseRubricDndHandlingOptions {
  levels: RubricLevel[];
  onReorder: (newOrderIds: string[]) => void;
  onDragStart?: () => void;
  onDragEnd?: () => void;
}

export interface UseRubricDndHandlingReturn {
  // Estado
  activeId: string | null;
  isDragging: boolean;
  activeLevel: RubricLevel | null;

  // Sensores
  sensors: ReturnType<typeof useSensors>;

  // Handlers
  handleDragStart: (event: DragStartEvent) => void;
  handleDragEnd: (event: DragEndEvent) => void;
  handleDragCancel: () => void;

  // IDs dos itens
  itemIds: string[];
}

/**
 * Hook de lógica pura para drag and drop de rubricas.
 * Não contém nenhum componente React - apenas lógica de estado e handlers.
 */
export function useRubricDndHandling({
  levels,
  onReorder,
  onDragStart,
  onDragEnd,
}: UseRubricDndHandlingOptions): UseRubricDndHandlingReturn {
  const [activeId, setActiveId] = useState<string | null>(null);

  // Configuração do sensor - apenas PointerSensor para simplicidade
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8, // Pequena distância para evitar ativação acidental
      },
    })
  );

  // Handler de início do drag
  const handleDragStart = useCallback(
    (event: DragStartEvent) => {
      setActiveId(event.active.id as string);
      onDragStart?.();
    },
    [onDragStart]
  );

  // Handler de fim do drag
  const handleDragEnd = useCallback(
    (event: DragEndEvent) => {
      const { active, over } = event;

      // Limpa o estado
      setActiveId(null);

      // Callback de fim
      onDragEnd?.();

      // Se não tem over ou é o mesmo item, não faz nada
      if (!over || active.id === over.id) {
        return;
      }

      // Encontra os índices
      const oldIndex = levels.findIndex((level) => level.id === active.id);
      const newIndex = levels.findIndex((level) => level.id === over.id);

      // Valida índices
      if (oldIndex === -1 || newIndex === -1) {
        return;
      }

      // Reordena
      const reordered = arrayMove(levels, oldIndex, newIndex);
      const newOrderIds = reordered.map((level) => level.id);

      onReorder(newOrderIds);
    },
    [levels, onReorder, onDragEnd]
  );

  // Handler de cancelamento
  const handleDragCancel = useCallback(() => {
    setActiveId(null);
    onDragEnd?.();
  }, [onDragEnd]);

  // Encontra o item ativo
  const activeLevel = activeId
    ? levels.find((level) => level.id === activeId) ?? null
    : null;

  return {
    // Estado
    activeId,
    isDragging: activeId !== null,
    activeLevel,

    // Sensores
    sensors,

    // Handlers
    handleDragStart,
    handleDragEnd,
    handleDragCancel,

    // IDs dos itens
    itemIds: levels.map((level) => level.id),
  };
}