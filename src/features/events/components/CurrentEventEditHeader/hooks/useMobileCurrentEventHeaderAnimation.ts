import { useSpring, useTransform } from "framer-motion";
import type { MotionValue } from "framer-motion";
import { useMemo } from "react";

interface UseMobileCurrentEventHeaderAnimationReturn {
  headerHeight: MotionValue<number>;
  imageSize: MotionValue<number>;
  titleOpacity: MotionValue<number>;
  titleScale: MotionValue<number>;
  titleTranslateY: MotionValue<number>;
}

// Tablet — usado quando isTabletDown mas não isMobileLargeDown. Collapsed
// diminuído e expanded aumentado (imagem colapsada um pouco menor + o
// painel expandido agora reserva espaço extra pro setup do evento, exibido
// junto do título só quando expandido — ver titleShellVariants em
// MobileCurrentEventEditHeader).
export const TABLET_HEADER_COLLAPSED_HEIGHT = 180;
export const TABLET_HEADER_EXPANDED_HEIGHT = 356;

export const TABLET_HEADER_COLLAPSED_IMAGE_SIZE = 106;
export const TABLET_HEADER_EXPANDED_IMAGE_SIZE = 150;

// Mobile (isMobileLargeDown) — mais compacto, mesma proporção collapsed/expanded.
// Sem a faixa do tabbar (escondida nesse tier a favor do MobileEditEventSidebar
// via burger), então ~52px a menos que o tier tablet equivalente reservaria.
export const MOBILE_HEADER_COLLAPSED_HEIGHT = 100;
export const MOBILE_HEADER_EXPANDED_HEIGHT = 240;

export const MOBILE_HEADER_COLLAPSED_IMAGE_SIZE = 78;
export const MOBILE_HEADER_EXPANDED_IMAGE_SIZE = 122;

export const useMobileCurrentEventHeaderAnimation = (
  progress: MotionValue<number>,
  isMobileLarge: boolean,
): UseMobileCurrentEventHeaderAnimationReturn => {
  const collapsedHeight = isMobileLarge
    ? MOBILE_HEADER_COLLAPSED_HEIGHT
    : TABLET_HEADER_COLLAPSED_HEIGHT;
  const expandedHeight = isMobileLarge
    ? MOBILE_HEADER_EXPANDED_HEIGHT
    : TABLET_HEADER_EXPANDED_HEIGHT;
  const collapsedImageSize = isMobileLarge
    ? MOBILE_HEADER_COLLAPSED_IMAGE_SIZE
    : TABLET_HEADER_COLLAPSED_IMAGE_SIZE;
  const expandedImageSize = isMobileLarge
    ? MOBILE_HEADER_EXPANDED_IMAGE_SIZE
    : TABLET_HEADER_EXPANDED_IMAGE_SIZE;

  const headerHeight = useTransform(progress, [0, 1], [collapsedHeight, expandedHeight]);

  const imageSizeRaw = useTransform(
    progress,
    [0, 1],
    [collapsedImageSize, expandedImageSize]
  );

  const springConfig = useMemo(
    () => ({
      stiffness: 220,
      damping: 26,
      mass: 0.2,
    }),
    []
  );

  const imageSize = useSpring(imageSizeRaw, springConfig);
  const titleOpacity = useTransform(progress, [0, 0.5, 0.85, 1], [0, 0.25, 0.7, 1]);
  const titleScale = useTransform(progress, [0, 0.6, 1], [0.95, 0.98, 1]);
  const titleTranslateY = useTransform(progress, [0, 0.6, 1], [10, 4, 0]);

  return {
    headerHeight,
    imageSize,
    titleOpacity,
    titleScale,
    titleTranslateY,
  };
};