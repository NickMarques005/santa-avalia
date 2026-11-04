import type { EventStatus } from "@/features/events/types/event.structure.types";

export interface EventStatusIndicatorProps {
  status?: EventStatus | null;
  className?: string;
}
