import { useState, useRef, useEffect, useCallback } from "react";
import { BuilderCanvasRef, DragState, PointerCoords } from "../../types/builder-drag.types";

/**
 * Hook que gerencia todo o estado relacionado ao drag and drop
 *
 * Responsabilidades:
 * - Estado de drag (activeItem, overId, etc)
 * - Tracking de pointer global
 * - Referência do canvas
 * - Observer de altura do overlay
 */
export const useBuilderDragState = () => {
  const [dragState, setDragState] = useState<DragState>({
    activeItem: null,
    activeToolboxItem: null,
    overId: null,
    overData: null,
    dropOverlayHeight: null,
    currentActiveId: "",
  });

  const [canvasRef, setCanvasRefState] = useState<BuilderCanvasRef | null>(null);

  const dragOverlayRef = useRef<HTMLDivElement | null>(null);
  const lastPointerCoords = useRef<PointerCoords>({ x: 0, y: 0 });

  // Observer para altura do drag overlay
  useEffect(() => {
    if (!dragOverlayRef.current) return;

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const height = Math.round(entry.contentRect.height);
        setDragState((prev) => ({ ...prev, dropOverlayHeight: height }));
      }
    });

    resizeObserver.observe(dragOverlayRef.current);
    return () => resizeObserver.disconnect();
  }, [dragOverlayRef.current]);

  // Rastreia posição do pointer globalmente
  useEffect(() => {
    const handlePointerMove = (event: MouseEvent | TouchEvent) => {
      if (event instanceof MouseEvent) {
        lastPointerCoords.current = {
          x: event.clientX,
          y: event.clientY,
        };
      } else if (event.touches && event.touches.length > 0) {
        lastPointerCoords.current = {
          x: event.touches[0].clientX,
          y: event.touches[0].clientY,
        };
      }
    };

    window.addEventListener("mousemove", handlePointerMove);
    window.addEventListener("touchmove", handlePointerMove);

    return () => {
      window.removeEventListener("mousemove", handlePointerMove);
      window.removeEventListener("touchmove", handlePointerMove);
    };
  }, []);

  // IMPORTANTE: memoizados com useCallback — sem isso, cada um vira uma
  // função NOVA a cada render deste hook. Como `setCanvasRef` é consumido
  // como dependência de um useEffect em BuilderCanvas, uma identidade
  // instável fazia esse efeito (e o setState dentro dele) rodar de novo a
  // cada render do provider — inclusive a cada evento de drag-over —
  // multiplicando renders desnecessários bem no momento (drag ativo) em que
  // menos podemos correr risco de instabilidade.
  const setCanvasRef = useCallback((ref: BuilderCanvasRef) => {
    setCanvasRefState(ref);
  }, []);

  const resetDragState = useCallback(() => {
    setDragState({
      activeItem: null,
      activeToolboxItem: null,
      overId: null,
      overData: null,
      dropOverlayHeight: null,
      currentActiveId: "",
    });
  }, []);

  const updateDragState = useCallback((updates: Partial<DragState>) => {
    setDragState((prev) => ({ ...prev, ...updates }));
  }, []);

  return {
    // Estado
    dragState,
    canvasRef,

    // Refs
    dragOverlayRef,
    lastPointerCoords,

    // Setters
    setCanvasRef,
    updateDragState,
    resetDragState,
  };
};
