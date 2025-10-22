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

export const MOBILE_HEADER_COLLAPSED_HEIGHT = 200;
export  const MOBILE_HEADER_EXPANDED_HEIGHT = 280;

export  const MOBILE_HEADER_COLLAPSED_IMAGE_SIZE = 120;
export  const MOBILE_HEADER_EXPANDED_IMAGE_SIZE = 150;

export const useMobileCurrentEventHeaderAnimation = (
  progress: MotionValue<number>
): UseMobileCurrentEventHeaderAnimationReturn => {

  const headerHeight = useTransform(progress, [0, 1], [MOBILE_HEADER_COLLAPSED_HEIGHT, MOBILE_HEADER_EXPANDED_HEIGHT]);

  const imageSizeRaw = useTransform(
    progress,
    [0, 1],
    [MOBILE_HEADER_COLLAPSED_IMAGE_SIZE, MOBILE_HEADER_EXPANDED_IMAGE_SIZE]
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