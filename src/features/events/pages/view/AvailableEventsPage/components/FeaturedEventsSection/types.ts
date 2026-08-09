import type { FeaturedEventItem } from "@/features/events/types/event.item.types";

export interface FeaturedEventsSectionProps {
  items: FeaturedEventItem[];
  onSelectEvent?: (id: string) => void;
  autoPlayInterval?: number;
  isLoading?: boolean;
}
