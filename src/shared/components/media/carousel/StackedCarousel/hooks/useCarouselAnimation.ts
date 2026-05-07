import { useMemo, useEffect, useState } from "react";

interface UseCarouselAnimationArgs {
  activeIndex: number;
  cardWidth: number;
  gap: number;
  maxVisible: number;
  totalItems: number;
}

export const useCarouselAnimation = ({
  activeIndex,
  cardWidth,
  gap,
  maxVisible,
  totalItems,
}: UseCarouselAnimationArgs) => {
  const [viewportWidth, setViewportWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1200
  );

  useEffect(() => {
    const handleResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const responsiveFactors = useMemo(() => {
    const isMobile = viewportWidth < 640;
    const isTablet = viewportWidth >= 640 && viewportWidth < 1024;

    const activeOffset = isMobile
      ? -cardWidth / 2
      : isTablet
      ? -cardWidth * 0.8
      : -cardWidth * 1.2;

    const stackSpacing = isMobile
      ? cardWidth * 0.15
      : isTablet
      ? cardWidth * 0.22
      : cardWidth * 0.35;

    const scaleReduction = isMobile ? 0.1 : isTablet ? 0.07 : 0.05;
    const opacityReduction = isMobile ? 0.2 : isTablet ? 0.15 : 0.12;

    return {
      activeOffset,
      stackSpacing,
      scaleReduction,
      opacityReduction,
    };
  }, [viewportWidth, cardWidth]);

  const calculateCardTransform = useMemo(() => {
    return (index: number) => {
      if (totalItems === 0) return null;

      // Distância linear simples
      const rawDistance = index - activeIndex;

      // Distância circular: pega o caminho mais curto ao redor do loop
      // Ex: com 10 items, distância de index=0 ao activeIndex=9 é -1
      let circularDistance = rawDistance;
      if (totalItems > 1) {
        // Normaliza para o range [-half, +half]
        const half = totalItems / 2;
        if (rawDistance > half) {
          circularDistance = rawDistance - totalItems;
        } else if (rawDistance < -half) {
          circularDistance = rawDistance + totalItems;
        }
      }

      const absDistance = Math.abs(circularDistance);

      // Só renderiza os cards dentro da janela visível
      if (absDistance > maxVisible) {
        return null;
      }

      const { activeOffset, stackSpacing, scaleReduction, opacityReduction } =
        responsiveFactors;

      const isActive = circularDistance === 0;

      let translateX: number;
      if (circularDistance === 0) {
        translateX = activeOffset;
      } else if (circularDistance > 0) {
        // Cards à direita (próximos na ordem)
        const baseRight = cardWidth * 0.6;
        const stackOffset = (absDistance - 1) * stackSpacing;
        translateX = activeOffset + baseRight + stackOffset;
      } else {
        // Cards à esquerda (anteriores na ordem)
        const baseLeft = cardWidth * 0.9;
        const stackOffset = (absDistance - 1) * (stackSpacing * 0.8);
        translateX = activeOffset - baseLeft - stackOffset;
      }

      const scale = isActive
        ? 1
        : Math.max(0.7, 1 - absDistance * scaleReduction);

      const opacity = isActive
        ? 1
        : Math.max(0.25, 1 - absDistance * opacityReduction);

      const translateY =
        absDistance *
        (viewportWidth < 640 ? 15 : viewportWidth < 1024 ? 10 : 6);

      const zIndex = maxVisible - absDistance;

      return {
        scale,
        opacity,
        x: translateX,
        y: translateY,
        zIndex,
        isVisible: true,
        circularDistance,
      };
    };
  }, [
    activeIndex,
    cardWidth,
    gap,
    maxVisible,
    totalItems,
    responsiveFactors,
    viewportWidth,
  ]);

  return { calculateCardTransform };
};