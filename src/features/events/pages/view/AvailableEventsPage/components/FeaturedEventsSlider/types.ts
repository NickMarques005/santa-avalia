import type { FeaturedEventItem } from "@/shared/types/features/event/event.item.types";

export interface FeaturedEventsSliderProps {
  items: FeaturedEventItem[];
  onSelectEvent?: (id: string) => void;
  autoPlayInterval?: number;
}