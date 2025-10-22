import { AcademicEvent } from "@/shared/types/features/event/event.types";
import { MotionValue } from "framer-motion";

export type ComponentRef = React.RefObject<HTMLElement | null>;

export interface CurrentEventEditHeaderProps {
  height?: number;
  wrapperRef?: ComponentRef;
  progressMotion: MotionValue<number>;
  isLoading?: boolean;
  currentEvent?: AcademicEvent | null;
  notFound?: boolean;
}
