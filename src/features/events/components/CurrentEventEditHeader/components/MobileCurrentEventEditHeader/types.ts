import { CurrentEventEditData } from "@/features/events/types/event.edit.types";
import { MotionValue } from "framer-motion";

export interface MobileCurrentEventEditHeaderProps {
  isLoading?: boolean;
  currentEvent?: CurrentEventEditData | null;
  notFound?: boolean;
  progressMotion: MotionValue<number>;
  backTo?: string;
  // Abre a sidebar do app (o MobileAppHeader fica escondido no edit event).
  onOpenAppMenu?: () => void;
  onVisualize?: () => void;
  onMoreAction?: (value: string) => void;
  onShare?: () => void;
}
