import { AcademicEvent } from "@/shared/types/features/event/event.types";

export interface PublicEventCardProps {
  event: AcademicEvent;
  colorIndex?: number;
  onClick?: () => void;
  onMenuClick?: () => void;
  compact?: boolean;
}