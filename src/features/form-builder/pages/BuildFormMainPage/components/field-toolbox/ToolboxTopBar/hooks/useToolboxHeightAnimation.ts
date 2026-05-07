import { useState, useEffect, useRef } from "react";

interface UseToolboxHeightAnimationReturn {
  containerRef: React.RefObject<HTMLDivElement | null>;
  contentHeight: number | "auto";
}

export const useToolboxHeightAnimation = (
  isExpanded: boolean
): UseToolboxHeightAnimationReturn => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [contentHeight, setContentHeight] = useState<number | "auto">("auto");

  useEffect(() => {
    if (!containerRef.current) return;

    // Mede a altura do conteúdo
    const measureHeight = () => {
      if (containerRef.current) {
        const height = containerRef.current.scrollHeight;
        setContentHeight(height);
      }
    };

    // Mede imediatamente
    measureHeight();

    // Observa mudanças no tamanho (quando campos mudam)
    const resizeObserver = new ResizeObserver(measureHeight);
    resizeObserver.observe(containerRef.current);

    return () => {
      resizeObserver.disconnect();
    };
  }, [isExpanded]);

  return {
    containerRef,
    contentHeight,
  };
};