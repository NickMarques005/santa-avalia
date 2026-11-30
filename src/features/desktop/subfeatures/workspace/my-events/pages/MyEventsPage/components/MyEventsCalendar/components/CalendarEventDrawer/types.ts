import { CalendarEventItem } from "@/shared/types/event/event.item.types";

export interface CalendarEventDrawerProps {
  event: CalendarEventItem;
  open: boolean;
  onClose: () => void;
}