import { EventStatus } from "@/shared/types/features/event/event.structure.types";

export interface EventStatusBadgeProps {
  status: EventStatus;
  isPublished?: boolean;
  className?: string;
}
