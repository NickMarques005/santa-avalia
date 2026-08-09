import { AcademicEvent } from "@/features/events/types/event.types";

export interface PublicEventCardProps {
  event: AcademicEvent;
  colorIndex?: number;
  onClick?: () => void;
  onMenuClick?: () => void;
  compact?: boolean;
}