import { CalendarEventItem } from "@/shared/types/features/event/event.item.types";

export interface EventPillCardProps {
  event: CalendarEventItem;
  onClick?: (event: CalendarEventItem) => void;
  isActive?: boolean;
}
