import type { FeaturedEventItem } from "@/features/events/types/event.item.types";

export interface FeaturedEventsSliderProps {
  items: FeaturedEventItem[];
  onSelectEvent?: (id: string) => void;
  autoPlayInterval?: number;
}