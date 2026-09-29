import { LiveEventCompactItem } from "@/features/events/types/live-event.types";

export interface LiveEventsSidebarWidgetDrawerProps {
  events: LiveEventCompactItem[];
  isOpen: boolean;
  onClose: () => void;
}
