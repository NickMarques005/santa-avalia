import { EventPillItem } from "@/shared/types/event/event.item.types";

export interface EventPillsRowProps<T extends EventPillItem = EventPillItem> {
  events: T[];
  activeEventId?: string | null;
  onSelectEvent: (event: T) => void;
  isInitialLoading?: boolean;
  isFetching?: boolean;
  title?: string;
  subtitle?: string;
}
