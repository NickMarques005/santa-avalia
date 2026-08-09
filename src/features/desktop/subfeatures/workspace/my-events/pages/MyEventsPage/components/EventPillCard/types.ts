import { EventPillItem } from "@/features/events/types/event.item.types";

export interface EventPillCardProps<T extends EventPillItem = EventPillItem> {
  event: T;
  onClick?: (event: T) => void;
  isActive?: boolean;
}
