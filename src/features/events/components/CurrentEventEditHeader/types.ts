import { CurrentEventEditData } from "@/shared/types/features/event/event.edit.types";
import { MotionValue } from "framer-motion";

export type ComponentRef = React.RefObject<HTMLElement | null>;

export interface CurrentEventEditHeaderProps {
  height?: number;
  wrapperRef?: ComponentRef;
  progressMotion: MotionValue<number>;
  isLoading?: boolean;
  currentEvent?: CurrentEventEditData | null;
  notFound?: boolean;
  onVisualize?: () => void;
  onEdit?: () => void;
  onShare?: () => void;
  onMoreAction?: (value: string) => void;
}
