import type { FeaturedEventItem } from "@/shared/types/event/event.item.types";

export interface FeaturedEventsSectionProps {
  items: FeaturedEventItem[];
  onSelectEvent?: (item: FeaturedEventItem) => void;
  onRequestJoin?: (item: FeaturedEventItem) => void;
  autoPlayInterval?: number;
  isLoading?: boolean;
}
