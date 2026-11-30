import { CalendarEventItem } from "@/shared/types/event/event.item.types";

export interface DayEventsDrawerProps {
  date: Date | null;
  events: CalendarEventItem[];
  open: boolean;
  onClose: () => void;
}