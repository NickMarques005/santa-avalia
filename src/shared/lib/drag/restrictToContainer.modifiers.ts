import { Modifier } from "@dnd-kit/core";

export interface RestrictToContainerOptions {
  /**
   * Padding interno do container (em pixels)
   * Útil para evitar que o overlay encoste nas bordas
   */
  padding?: number;
}

/**
 * Modifier customizado que restringe o DragOverlay a ficar dentro de um container específico.
 */
export const restrictToContainer = (
  containerRef: React.RefObject<HTMLElement | null>,
  options: RestrictToContainerOptions = {}
): Modifier => {
  const { padding = 0 } = options;

  return ({ transform, draggingNodeRect }) => {
    if (!containerRef.current || !draggingNodeRect) {
      return transform;
    }

    const containerRect = containerRef.current.getBoundingClientRect();

    // Calcula os limites do container com padding
    const containerTop = containerRect.top + padding;
    const containerBottom = containerRect.bottom - padding;
    const containerLeft = containerRect.left + padding;
    const containerRight = containerRect.right - padding;

    // Posição atual do overlay (relativa ao viewport)
    const overlayTop = draggingNodeRect.top + transform.y;
    const overlayBottom = draggingNodeRect.bottom + transform.y;
    const overlayLeft = draggingNodeRect.left + transform.x;
    const overlayRight = draggingNodeRect.right + transform.x;

    let { x, y } = transform;

    // Restringe verticalmente
    if (overlayTop < containerTop) {
      y = containerTop - draggingNodeRect.top;
    } else if (overlayBottom > containerBottom) {
      y = containerBottom - draggingNodeRect.bottom;
    }

    // Restringe horizontalmente
    if (overlayLeft < containerLeft) {
      x = containerLeft - draggingNodeRect.left;
    } else if (overlayRight > containerRight) {
      x = containerRight - draggingNodeRect.right;
    }

    return {
      ...transform,
      x,
      y,
    };
  };
};