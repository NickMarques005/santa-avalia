import type { EventStatus } from "@/shared/types/event/event.structure.types";

export interface EventStatusIndicatorProps {
  status?: EventStatus | null;
  className?: string;
}
