import { CalendarEventItem } from "@/features/events/types/event.item.types";

export interface DayEventsDrawerProps {
  date: Date | null;
  events: CalendarEventItem[];
  open: boolean;
  onClose: () => void;
}