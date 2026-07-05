import { CalendarEventItem } from "@/shared/types/features/event/event.item.types";

export interface EventPillsRowProps {
  events: CalendarEventItem[];
  activeEventId?: string | null;
  onSelectEvent: (event: CalendarEventItem) => void;
  isLoading?: boolean;
}
