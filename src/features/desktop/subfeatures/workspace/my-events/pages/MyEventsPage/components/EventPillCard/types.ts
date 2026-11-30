import { EventPillItem } from "@/shared/types/event/event.item.types";

export interface EventPillCardProps<T extends EventPillItem = EventPillItem> {
  event: T;
  onClick?: (event: T) => void;
  isActive?: boolean;
}
