import type { FeaturedEventItem } from "@/features/events/types/event.item.types";

export interface MainFeaturedSliderCardProps {
  item: FeaturedEventItem;
  onEnter?: (item: FeaturedEventItem) => void;
  onRequestJoin?: (item: FeaturedEventItem) => void;
}