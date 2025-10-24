import { useLayoutEffect, useState } from "react";
import { Placement } from "@floating-ui/react";

export interface UsePopoverDimensionsOptions {
  x: number | null;
  y: number | null;
  placement: Placement;
  maxWidth?: number | string;
  floatingRef?: React.RefObject<HTMLElement | null>;
}

export interface PopoverDimensions {
  maxHeight: number | undefined;
  maxWidth: number | undefined;
  contentWidth: number | undefined;
}

export const usePopoverDimensions = ({
  x,
  y,
  placement,
  maxWidth: userMaxWidth,
  floatingRef,
}: UsePopoverDimensionsOptions): PopoverDimensions => {
  const [maxHeight, setMaxHeight] = useState<number | undefined>(undefined);
  const [maxWidth, setMaxWidth] = useState<number | undefined>(undefined);
  const [contentWidth, setContentWidth] = useState<number | undefined>(undefined);

  // Calcula largura do conteúdo
  useLayoutEffect(() => {
    if (!floatingRef?.current) return;

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        // Pega a largura natural do conteúdo (sem constraints)
        const width = entry.contentRect.width;
        if (width > 0) {
          setContentWidth(Math.ceil(width));
        }
      }
    });

    observer.observe(floatingRef.current);
    return () => observer.disconnect();
  }, [floatingRef]);

  useLayoutEffect(() => {
    if (typeof window === "undefined") return;

    const compute = () => {
      const padding = 12;
      const vpHeight = window.innerHeight;
      const vpWidth = window.innerWidth;

      const top = typeof y === "number" ? y : 0;

      // ===== CÁLCULO DE ALTURA =====
      let availableHeight: number;

      if (placement.startsWith("top")) {
        availableHeight = top - padding;
      } else if (placement.startsWith("bottom")) {
        availableHeight = vpHeight - top - padding;
      } else {
        availableHeight = vpHeight - padding * 2;
      }

      const finalHeight = Math.max(100, Math.floor(availableHeight));
      setMaxHeight(finalHeight);

      // ===== CÁLCULO DE LARGURA =====
      const availableWidth = vpWidth - padding * 2;

      if (userMaxWidth !== undefined) {
        // Se usuário passou maxWidth, usa como limite
        const userMaxWidthPx = typeof userMaxWidth === "number" 
          ? userMaxWidth 
          : parseInt(userMaxWidth);

        // MaxWidth final é o menor entre o userMaxWidth e o espaço disponível
        const finalWidth = Math.min(userMaxWidthPx, availableWidth);
        setMaxWidth(Math.max(200, Math.floor(finalWidth)));
      } else {
        // Se não passou maxWidth, não define maxWidth
        // (deixa o conteúdo definir, respeitando apenas viewport)
        setMaxWidth(Math.max(200, Math.floor(availableWidth)));
      }
    };

    compute();

    const onResize = () => compute();
    window.addEventListener("resize", onResize);
    window.addEventListener("orientationchange", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("orientationchange", onResize);
    };
  }, [x, y, placement, userMaxWidth]);

  return { maxHeight, maxWidth, contentWidth };
};