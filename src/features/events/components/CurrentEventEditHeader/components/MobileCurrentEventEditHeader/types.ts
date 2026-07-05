import { CurrentEventEditData } from "@/shared/types/features/event/event.edit.types";
import { MotionValue } from "framer-motion";

export interface MobileCurrentEventEditHeaderProps {
  isLoading?: boolean;
  currentEvent?: CurrentEventEditData | null;
  notFound?: boolean;
  progressMotion: MotionValue<number>;
  backTo?: string;
  onVisualize?: () => void;
  onMoreAction?: (value: string) => void;
  onShare?: () => void;
}
