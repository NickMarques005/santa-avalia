import { AcademicEvent } from "@/shared/types/features/event/event.types";
import { MotionValue } from "framer-motion";

export interface MobileCurrentEventEditHeaderProps {
  isLoading?: boolean;
  currentEvent?: AcademicEvent | null;
  notFound?: boolean;
  progressMotion?: MotionValue<number>;
}