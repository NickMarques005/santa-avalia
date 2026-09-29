import { useCallback, useLayoutEffect } from "react";
import type { RefObject } from "react";
import { useMotionValue, animate, MotionValue, PanInfo } from "framer-motion";
import { UISide } from "@/shared/types/ui/placement.types";

export interface UseSwipeToCloseOptions {
  side: UISide;
  containerRef?: RefObject<HTMLElement | null>;
  onClose: () => void;
  enabled?: boolean;
  threshold?: number;
  velocityThreshold?: number;
  spring?: { stiffness?: number; damping?: number; mass?: number };
}

export interface UseSwipeToCloseReturn {
  drag: "x" | "y";
  dragConstraints: { top?: number; bottom?: number; left?: number; right?: number };
  motionValue: MotionValue<number>;
  handleDrag: (event: PointerEvent | MouseEvent | TouchEvent, info: PanInfo) => void;
  handleDragEnd: (event: PointerEvent | MouseEvent | TouchEvent, info: PanInfo) => void;
  dragElastic: number;
}

export const useSwipeToClose = ({
  side,
  containerRef,
  onClose,
  enabled = true,
  threshold = 120,
  velocityThreshold = 800,
  spring = { stiffness: 220, damping: 28 },
}: UseSwipeToCloseOptions): UseSwipeToCloseReturn => {
  // eixo de arraste
  const drag: "x" | "y" = side === "left" || side === "right" ? "x" : "y";

  // motion value que será ligado ao style (x ou y)
  const mv = useMotionValue(0);

  // constraints calculadas a partir do tamanho do container DOM (px)
  const constraintsRef = { top: 0, bottom: 0, left: 0, right: 0 };

  // calcula constraints com base no bounding rect do drawer
  useLayoutEffect(() => {
    if (!containerRef?.current) {
      constraintsRef.top = 0;
      constraintsRef.bottom = 0;
      constraintsRef.left = 0;
      constraintsRef.right = 0;
      return;
    }

    const el = containerRef.current!;
    const rect = el.getBoundingClientRect();
    const buffer = 8;

    if (side === "bottom") {
      // fecha arrastando pra baixo (offset positivo)
      constraintsRef.top = 0;
      constraintsRef.bottom = Math.round(rect.height + buffer);
    } else if (side === "left") {
      // painel ancorado à esquerda fecha saindo pra esquerda (offset negativo)
      constraintsRef.left = -Math.round(rect.width + buffer);
      constraintsRef.right = 0;
    } else if (side === "right") {
      // painel ancorado à direita fecha saindo pra direita (offset positivo)
      constraintsRef.left = 0;
      constraintsRef.right = Math.round(rect.width + buffer);
    } else {
      // top fecha arrastando pra cima (offset negativo)
      constraintsRef.top = -Math.round(rect.height + buffer);
      constraintsRef.bottom = 0;
    }
  }, [containerRef, side]);

  const handleDrag = useCallback(
    (_event: PointerEvent | MouseEvent | TouchEvent, info: PanInfo) => {
      if (!enabled) return;
      const offset = info?.offset ?? { x: 0, y: 0 };
      const val = drag === "x" ? offset.x : offset.y;

      // bloqueia sinal contrário ao que faz sentido para o side — left/right
      // fecham em direções opostas (left sai pela esquerda, right pela direita)
      if ((side === "bottom" || side === "right") && val < 0) {
        mv.set(0);
      } else if ((side === "left" || side === "top") && val > 0) {
        mv.set(0);
      }
    },
    [enabled, mv, drag, side]
  );

  const handleDragEnd = useCallback(
    (_event: PointerEvent | MouseEvent | TouchEvent, info: PanInfo) => {
      if (!enabled) return;
      const ox = info?.offset?.x ?? 0;
      const oy = info?.offset?.y ?? 0;
      const vx = info?.velocity?.x ?? 0;
      const vy = info?.velocity?.y ?? 0;

      let shouldClose = false;

      if (side === "left") {
        shouldClose = ox < -threshold || vx < -velocityThreshold;
      } else if (side === "right") {
        shouldClose = ox > threshold || vx > velocityThreshold;
      } else if (side === "bottom") {
        shouldClose = oy > threshold || vy > velocityThreshold;
      } else if (side === "top") {
        shouldClose = oy < -threshold || vy < -velocityThreshold;
      }

      if (shouldClose) {
        onClose();
        return;
      }

      // Não fechou: anima de volta ao 0 com spring suavizado
      animate(mv, 0, { type: "spring", stiffness: spring.stiffness ?? 220, damping: spring.damping ?? 28, mass: spring.mass ?? 1 });
    },
    [enabled, mv, onClose, side, threshold, velocityThreshold, spring]
  );

  return {
    drag,
    dragConstraints: { top: constraintsRef.top, bottom: constraintsRef.bottom, left: constraintsRef.left, right: constraintsRef.right },
    motionValue: mv,
    handleDrag,
    handleDragEnd,
    dragElastic: 0.28,
  };
};

export default useSwipeToClose;