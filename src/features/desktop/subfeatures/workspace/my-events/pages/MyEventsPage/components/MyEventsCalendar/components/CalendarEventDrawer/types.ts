import { CalendarEventItem } from "@/features/events/types/event.item.types";

export interface CalendarEventDrawerProps {
  event: CalendarEventItem;
  open: boolean;
  onClose: () => void;
}