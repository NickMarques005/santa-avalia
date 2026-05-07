import { useRef, useMemo } from "react";
import { Modifier } from "@dnd-kit/core";
import { restrictToVerticalAxis } from "@dnd-kit/modifiers";
import { restrictToContainer } from "@/shared/lib/drag/restrictToContainer.modifiers";

export interface UseRestrictedDragContainerOptions {
  restrictVertical?: boolean;   // Se deve restringir o drag ao eixo vertical
  containerPadding?: number;    // Padding interno do container (em pixels)
  enabled?: boolean;    // Se deve habilitar a restrição ao container
}

export interface UseRestrictedDragContainerReturn {
  containerRef: React.RefObject<HTMLDivElement | null>;    // Ref que deve ser atribuída ao container de drag
  modifiers: Modifier[];    // Array de modifiers para passar ao DndContext
}

/**
 * Hook reutilizável para criar uma área de drag restrita a um container específico.
 * Combina automaticamente os modifiers de restrição vertical e de container.
 */
export function useRestrictedDragContainer(
  options: UseRestrictedDragContainerOptions = {}
): UseRestrictedDragContainerReturn {
  const {
    restrictVertical = true,
    containerPadding = 0,
    enabled = true,
  } = options;

  const containerRef = useRef<HTMLDivElement>(null);

  const modifiers = useMemo(() => {
    const mods: Modifier[] = [];

    // Adiciona restrição vertical se habilitado
    if (restrictVertical) {
      mods.push(restrictToVerticalAxis);
    }

    // Adiciona restrição ao container se habilitado
    if (enabled) {
      mods.push(restrictToContainer(containerRef, { padding: containerPadding }));
    }

    return mods;
  }, [restrictVertical, containerPadding, enabled]);

  return {
    containerRef,
    modifiers,
  };
}