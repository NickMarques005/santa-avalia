import { LiveEventCompactItem } from "@/features/events/types/live-event.types";

export interface LiveEventsContextValue {
  liveEvents: LiveEventCompactItem[];
  isLoading: boolean;
  // eventos com status "in_progress" — número mostrado no badge dos widgets
  notificationCount: number;
}
