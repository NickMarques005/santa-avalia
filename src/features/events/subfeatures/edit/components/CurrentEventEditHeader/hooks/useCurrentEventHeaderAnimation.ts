import { useTransform } from "framer-motion";
import { useCurrentEventHeaderPosition } from "./useCurrentEventHeaderPosition";
import { useHoverProgress } from "./useHoverProgress";
import type { MotionValue } from "framer-motion";

export const DEFAULT_DESKTOP_HEADER_COLLAPSED_HEIGHT = 100;
export const DEFAULT_DESKTOP_HEADER_EXPANDED_HEIGHT = 360;
export const DEFAULT_LAPTOP_HEADER_EXPANDED_HEIGHT = 460;

interface UseCurrentEventHeaderAnimationArgs {
  progressMotion: MotionValue<number>;
  wrapperRef?: React.RefObject<HTMLElement | null>;
  expandedHeight: number;
}

export const useCurrentEventHeaderAnimation = ({
  progressMotion,
  wrapperRef,
  expandedHeight,
}: UseCurrentEventHeaderAnimationArgs) => {
  const { leftPx, widthPx } = useCurrentEventHeaderPosition(wrapperRef);

  const { progress, hovered: progressHovered, setHovered: setProgressHovered } = useHoverProgress(progressMotion);

  const expanded = progressHovered;
  const setExpanded = setProgressHovered;

  const headerHeight = useTransform(progress, [0, 1], [DEFAULT_DESKTOP_HEADER_COLLAPSED_HEIGHT, expandedHeight]);
  const innerOpacity = useTransform(progress, [0, 0.6, 1], [0, 0.55, 1]);
  const innerTranslateY = useTransform(progress, [0, 1], [8, 0]);
  const innerScale = useTransform(progress, [0, 1], [0.98, 1]);

  const placeholderScale = useTransform(progress, [0, 1], [0.7, 1]);
  const placeholderBorderRadius = useTransform(progress, [0, 1], ["50%", "18%"]);

  const style = {
    position: "fixed" as const,
    top: 0,
    left: leftPx !== null ? `${leftPx}px` : "50%",
    transform: "translateX(-50%)",
    width: widthPx !== null ? `${widthPx}px` : "100%",
    pointerEvents: "auto" as const,
  };

  return {
    style,
    transforms: {
      headerHeight,
      innerOpacity,
      innerTranslateY,
      innerScale,
      placeholderScale,
      placeholderBorderRadius,
    },
    expanded,
    setExpanded,
    progress,
  };
};