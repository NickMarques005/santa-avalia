import { ElementDimensions } from "@/shared/types/ui/size.types";
import { useEffect, useState, RefObject } from "react";

/**
 * Hook para observar e rastrear as dimensões de um elemento.
 * Útil para sincronizar tamanhos de componentes
 */
export function useElementDimensions(
  ref: RefObject<HTMLElement | null>,
  isActive: boolean = true
): ElementDimensions {
  const [dimensions, setDimensions] = useState<ElementDimensions>({
    width: 0,
    height: 0,
  });

  useEffect(() => {
    if (!ref.current || !isActive) return;

    const updateDimensions = () => {
      if (ref.current) {
        const rect = ref.current.getBoundingClientRect();
        setDimensions({
          width: rect.width,
          height: rect.height,
        });
      }
    };

    // Mede dimensões iniciais
    updateDimensions();

    // Observa mudanças de tamanho
    const resizeObserver = new ResizeObserver(updateDimensions);
    resizeObserver.observe(ref.current);

    return () => {
      resizeObserver.disconnect();
    };
  }, [ref, isActive]);

  return dimensions;
}