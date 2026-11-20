import { useCallback, useRef } from "react";
import { registerFloatingObstacle } from "@/shared/lib/floating/floatingObstacles";

/**
 * Marca o elemento como obstáculo pros widgets flutuantes (DraggableFloating não fica por cima dele).
 * Use na raiz fixa de headers, sidebars de layout e bottom nav: `<div ref={obstacleRef}>`.
 */
export function useFloatingObstacle<T extends HTMLElement = HTMLDivElement>() {
  const cleanupRef = useRef<(() => void) | null>(null);

  return useCallback((el: T | null) => {
    cleanupRef.current?.();
    cleanupRef.current = el ? registerFloatingObstacle(el) : null;
  }, []);
}

export default useFloatingObstacle;
