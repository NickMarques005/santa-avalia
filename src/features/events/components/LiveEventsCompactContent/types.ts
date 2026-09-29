import { LiveEventCompactItem } from "@/features/events/types/live-event.types";

export interface LiveEventsCompactContentProps {
  events: LiveEventCompactItem[];
  onNavigate: () => void;
  headerClassName?: string;
}
